"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { createStartingLayout, draftPageSlug } from "@internal/pageforge/pages";
import {
  addablePageLayouts,
  instantiatePageForgeTemplate,
  pageForgeAcceptedStarters,
  pageForgeLookSchema,
  pageForgeTemplateKey,
} from "@internal/pageforge/templates";
import type { StarterApplyIssue } from "@internal/pageforge/templates/ui";
import {
  pageForgeAuthoringSlugSchema,
  pageForgeHandleSchema,
  pageForgeIdSchema,
  reservedUsernames,
} from "@internal/types";
import { pageForgeSiteAppearanceSchema } from "@internal/types/page";
import { logger } from "@internal/utils/logger";

import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import {
  newPagePath,
  newSitePath,
  pagePath,
  sitePath,
  sitesPath,
  starterSetupPath,
} from "@/lib/pageforge/routes";
import { optionalSiteHandle } from "@/lib/pageforge/site-builder/optional-site-handle";
import { saveFirstDesign } from "@/lib/pageforge/site-builder/save-first-design";
import {
  saveStarterDesigns,
  saveStarterPageDesign,
} from "@/lib/pageforge/site-builder/save-starter-designs";

function reason(error: unknown) {
  if (error instanceof z.ZodError) return "invalid";
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "PFG02") return "paused";
    if (error.code === "PFG01") {
      logger.info("PageForge quota reached");
      return "capacity";
    }
    if (error.code === "23505") return "duplicate";
    if (error.code === "P0002") notFound();
    if (error.code === "22023" || error.code === "23514" || error.code === "23502")
      return "invalid";
  }
  throw error;
}

export async function createSite(form: FormData) {
  const drafts = await requirePageForgeBuilder();
  let destination: string;
  try {
    const handle = optionalSiteHandle.parse(form.get("handle"));
    const title = z.string().trim().min(1).max(120).parse(form.get("title"));
    const requestId = pageForgeIdSchema.parse(form.get("requestId"));
    const language = await getInterfaceLocale(sitesPath);
    if (!handle) {
      const first = await drafts.createFirstPage(title, "home", language, requestId);
      destination = pagePath(first.siteId, first.pageId);
    } else {
      const id = await drafts.createSite(
        handle,
        {
          homePageId: null,
          language,
          navigation: [],
          schemaVersion: 1,
          theme: "system",
          title,
        },
        requestId,
      );
      destination = sitePath(id);
    }
  } catch (error) {
    redirect(`${sitesPath}?error=${reason(error)}`);
  }
  redirect(destination);
}

function startingDesign(name: string, form: FormData) {
  const layout = form.get("layout") ?? "single";
  const sections = form.getAll("section");
  // A title alone keeps the existing empty-page path, including pre-upgrade clients.
  if (layout === "single" && !sections.length) return undefined;
  try {
    return createStartingLayout(name, { layout, sections });
  } catch (error) {
    if (error instanceof z.ZodError || error instanceof RangeError) return null;
    throw error;
  }
}

/** A starting layout is saved as a design when it is allocated; an empty page is not. */
async function saveBlankDesign(
  drafts: Parameters<typeof saveFirstDesign>[0],
  { siteId, pageId }: { siteId: string; pageId: string },
  start: ReturnType<typeof startingDesign>,
  form: FormData,
) {
  if (!start && form.get("editor") === "simple") await saveFirstDesign(drafts, siteId, pageId);
}

export async function createPageFromTitle(
  siteId: string | null,
  _previous: { error?: string; title: string },
  form: FormData,
) {
  const path = siteId ? newPagePath(siteId) : newSitePath;
  const drafts = await requirePageForgeBuilder(path);
  const input = form.get("title");
  const title = typeof input === "string" ? input.slice(0, 120) : "";
  let destination: string;
  try {
    const name = z.string().trim().min(1).max(120).parse(input);
    const requestId = pageForgeIdSchema.parse(form.get("requestId"));
    const start = startingDesign(name, form);
    if (start === null) return { error: "layout", title };
    const rawPath = form.get("slug");
    const pathSlug = typeof rawPath === "string" ? rawPath.trim().replace(/^\//, "") : "";
    const pathResult = pageForgeAuthoringSlugSchema.safeParse(pathSlug);
    if (rawPath && !pathResult.success) return { error: "invalidPath", title };
    const draftSlug = pathResult.data ?? draftPageSlug(name, requestId);
    if (siteId) {
      const id = pageForgeIdSchema.parse(siteId);
      const page = await drafts.createTitledPage(
        id,
        name,
        draftSlug,
        requestId,
        start,
        pathResult.success,
      );
      destination = pagePath(id, page);
    } else {
      const locale = await getInterfaceLocale(path);
      const result = await drafts.createFirstPage(name, draftSlug, locale, requestId, start);
      await saveBlankDesign(drafts, result, start, form);
      destination = pagePath(result.siteId, result.pageId);
    }
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "PFG03")
      return { error: "pathTaken", title };
    if (!(error instanceof z.ZodError) && !(error instanceof PageForgePersistenceError))
      throw error;
    if (
      error instanceof PageForgePersistenceError &&
      !["PFG01", "PFG02", "23505", "P0002", "22023", "23514", "23502"].includes(error.code)
    ) {
      logger.warn("PageForge could not create a draft");
      return { error: "save", title };
    }
    return { error: reason(error), title };
  }
  redirect(`${destination}${form.get("editor") === "simple" ? "?editor=simple" : ""}`);
}

export async function claimSiteHandle(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  const input = form.get("handle");
  const handle = pageForgeHandleSchema.safeParse(input);
  if (!handle.success) {
    const reserved =
      typeof input === "string" &&
      reservedUsernames.some((name) => name === input.trim().toLowerCase());
    redirect(`${sitePath(id)}?error=${reserved ? "reserved" : "invalidHandle"}#public-handle`);
  }
  try {
    await drafts.claimHandle(id, handle.data);
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}#public-handle`);
  }
  redirect(`${sitePath(id)}?handle=saved#public-handle`);
}

const appearanceField = z
  .string()
  .max(8192)
  .transform((raw, ctx) => {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      ctx.addIssue({ code: "custom", message: "Invalid appearance settings" });
      return z.NEVER;
    }
  })
  .pipe(pageForgeSiteAppearanceSchema);

export async function saveSiteSettings(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    const site = await drafts.readSite(id);
    if (!site) notFound();
    const navigation = z
      .string()
      .parse(form.get("navigation"))
      .split(/[\s,]+/)
      .filter(Boolean);
    const language = z.string().parse(form.get("language"));
    const raw = form.get("appearance");
    const appearance = raw === null ? site.settings.appearance : appearanceField.parse(raw);
    await drafts.updateSiteSettings(id, {
      ...site.settings,
      appearance: appearance && Object.keys(appearance).length ? appearance : undefined,
      footer: z.string().parse(form.get("footer")),
      homePageId: z.string().parse(form.get("homePageId")) || null,
      language,
      navigation,
      theme: z.enum(["system", "light", "dark"]).parse(form.get("theme")),
      title: z.string().parse(form.get("title")),
    });
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}`);
  }
  redirect(`${sitePath(id)}?settings=saved#settings`);
}

export async function saveSiteTranslations(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  const path = `${sitePath(id)}/languages`;
  try {
    const site = await drafts.readSite(id);
    if (!site) notFound();
    const sourcePageId = pageForgeIdSchema.parse(form.get("sourcePageId"));
    const pageId = form.get("pageId");
    const locale = z.enum(["en", "tr"]).parse(form.get("locale"));
    const translations = (site.settings.translations ?? []).filter(
      (item) => item.sourcePageId !== sourcePageId || item.locale !== locale,
    );
    if (pageId !== "")
      translations.push({ locale, pageId: pageForgeIdSchema.parse(pageId), sourcePageId });
    await drafts.updateSiteSettings(id, { ...site.settings, translations });
  } catch (error) {
    redirect(`${path}?error=${reason(error)}`);
  }
  redirect(`${path}?saved=1`);
}

function redirectPageError(
  id: string,
  operation: string,
  pageId: string | undefined,
  error: unknown,
): never {
  if (
    operation === "duplicate" &&
    error instanceof PageForgePersistenceError &&
    ["22023", "40001"].includes(error.code)
  )
    redirect(`${sitePath(id)}?error=copyUnavailable`);
  if (
    operation === "rename" &&
    pageId &&
    error instanceof PageForgePersistenceError &&
    error.code === "40001"
  )
    redirect(pagePath(id, pageId));
  const issue = reason(error);
  redirect(
    `${sitePath(id)}?error=${operation === "archive" && issue === "invalid" ? "archive" : issue}`,
  );
}

export async function manageSitePage(
  siteId: string,
  operation: "create" | "rename" | "duplicate" | "archive",
  pageId: string | undefined,
  form: FormData,
) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let target: string;
  try {
    const action = z.enum(["create", "rename", "duplicate", "archive"]).parse(operation);
    const recordId = action === "create" ? undefined : pageForgeIdSchema.parse(pageId);
    // A rename must update the saved design and its base page in one transaction.
    let expectedRevision: number | undefined;
    let expectedBuilderRevision: number | undefined;
    if (action === "rename" && recordId) {
      const [page, design] = await Promise.all([
        drafts.readPreview({ pageId: recordId, siteId: id }),
        drafts.readBuilderRecord({ kind: "page", recordId, siteId: id }),
      ]);
      if (!page) notFound();
      expectedRevision = page.revision;
      expectedBuilderRevision = design?.revision;
    }
    target = await drafts.managePage(id, action, {
      expectedBuilderRevision,
      expectedRevision,
      pageId: recordId,
      requestId:
        action === "create" || action === "duplicate"
          ? pageForgeIdSchema.parse(form.get("requestId"))
          : undefined,
      ...(action === "archive"
        ? {
            replacementHome: form.get("replacementHome")
              ? pageForgeIdSchema.parse(form.get("replacementHome"))
              : undefined,
          }
        : {
            slug: z.string().parse(form.get("slug")),
            title: z.string().parse(form.get("title")),
          }),
    });
  } catch (error) {
    redirectPageError(id, operation, pageId, error);
  }
  redirect(
    operation === "create" || operation === "duplicate" ? pagePath(id, target) : sitePath(id),
  );
}

const starterPersistenceIssues: Readonly<Record<string, StarterApplyIssue>> = {
  "23505": "duplicate",
  PFG01: "capacity",
  PFG02: "paused",
};

export async function applyStarter(
  key: string,
  _previous: StarterApplyIssue | null,
  form: FormData,
): Promise<StarterApplyIssue> {
  const starter = pageForgeAcceptedStarters.find((entry) => pageForgeTemplateKey(entry) === key);
  // Signing in again returns to the simple setup screen, which still holds the choices.
  const drafts = await requirePageForgeBuilder(
    starter && form.get("editor") === "simple" ? starterSetupPath(starter.id) : undefined,
  );
  if (!starter) return "starter";

  const title = z.string().trim().min(1).max(120).safeParse(form.get("title"));
  if (!title.success) return "title";
  const handle = optionalSiteHandle.safeParse(form.get("handle"));
  if (!handle.success) return "handle";
  const pages = z
    .object({ choices: z.array(z.string()).min(1).max(50), home: z.string() })
    .safeParse({ choices: form.getAll("page"), home: form.get("home") });
  if (!pages.success) return "pages";
  const look = parseLook(form.get("look"));
  if (!look) return "look";
  const id = pageForgeIdSchema.safeParse(form.get("requestId"));
  if (!id.success) return "save";

  const selection = {
    ...pages.data,
    ...(handle.data && { handle: handle.data }),
    ...(look.look && { look: look.look }),
    key,
    title: title.data,
  };
  const simple = form.get("editor") === "simple";
  let template: ReturnType<typeof instantiatePageForgeTemplate>;
  try {
    template = instantiatePageForgeTemplate({ ...selection, footer: simple });
  } catch {
    return "pages";
  }

  let siteId: string;
  try {
    siteId = await drafts.applyTemplate(key, handle.data, template, undefined, {
      id: id.data,
      selection,
    });
  } catch (error) {
    if (
      error instanceof PageForgePersistenceError &&
      Object.hasOwn(starterPersistenceIssues, error.code)
    )
      return starterPersistenceIssues[error.code] ?? "save";
    return "save";
  }
  const saved = pageForgeIdSchema.safeParse(siteId);
  if (!saved.success) return "save";
  if (simple) await saveStarterDesigns(drafts, saved.data, starter);
  return redirectToNewSite(drafts, saved.data, selection.choices.length, simple);
}

type StarterDrafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;

/** Opens the new site: the home page in the simple editor, otherwise the page or site as before. */
async function redirectToNewSite(
  drafts: StarterDrafts,
  siteId: string,
  pageCount: number,
  simple: boolean,
): Promise<never> {
  const suffix = simple ? "?editor=simple" : "";
  if (simple) {
    const site = await drafts.readSite(siteId).catch(() => null);
    const home = site?.settings.homePageId;
    if (home) redirect(`${pagePath(siteId, home)}${suffix}`);
  }
  if (pageCount === 1) {
    // Retries can return a previously created site with different IDs than this invocation generated.
    // The creation succeeded even if the follow-up read fails. Keep the site accessible.
    const persisted = await drafts.listPages(siteId).catch(() => []);
    if (persisted.length === 1 && persisted[0])
      redirect(`${pagePath(siteId, persisted[0].id)}${suffix}`);
  }
  redirect(`${sitePath(siteId)}${suffix}`);
}

/** The look is optional; an unknown value is rejected rather than ignored. */
function parseLook(raw: FormDataEntryValue | null) {
  if (raw === null || raw === "") return { look: undefined };
  const parsed = pageForgeLookSchema.safeParse(raw);
  return parsed.success ? { look: parsed.data } : null;
}

const simplePageIssues: Readonly<Record<string, "capacity" | "pathTaken" | "paused">> = {
  "23505": "pathTaken",
  PFG01: "capacity",
  PFG02: "paused",
  PFG03: "pathTaken",
};

/** Adds one finished page layout to a site. Its homepage and menu stay as they are. */
export async function addSimplePage(
  siteId: string,
  layout: string,
  _previous: "capacity" | "pathTaken" | "paused" | "save" | "title" | null,
  form: FormData,
): Promise<"capacity" | "pathTaken" | "paused" | "save" | "title"> {
  const drafts = await requirePageForgeBuilder(newPagePath(siteId));
  const id = pageForgeIdSchema.parse(siteId);
  const chosen = addablePageLayouts.find((entry) => entry.id === layout);
  const title = z.string().trim().min(1).max(120).safeParse(form.get("title"));
  if (!title.success) return "title";
  const request = pageForgeIdSchema.safeParse(form.get("requestId"));
  if (!chosen || !request.success) return "save";
  const pageId = request.data;
  const { page, starter } = chosen;
  const slug = draftPageSlug(title.data, pageId);
  try {
    const key = pageForgeTemplateKey(starter);
    const template = instantiatePageForgeTemplate({
      choices: [page.key],
      home: page.key,
      key,
      singlePageId: pageId,
      slug,
      title: "Page starter",
    });
    const pages = template.pages.map((entry) => ({
      ...entry,
      document: { ...entry.document, title: title.data },
    }));
    await drafts.applyTemplate(key, undefined, { ...template, pages }, id, {
      id: pageId,
      selection: { slug, source: page.key, title: title.data },
    });
  } catch (error) {
    if (error instanceof PageForgePersistenceError) return simplePageIssues[error.code] ?? "save";
    return "save";
  }
  await saveStarterPageDesign(drafts, id, pageId, page, title.data);
  redirect(`${pagePath(id, pageId)}?editor=simple`);
}

export async function addStarterPage(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let pageId: string;
  try {
    pageId = pageForgeIdSchema.parse(form.get("requestId"));
    const [key, source] = z
      .tuple([z.string().min(1), z.string().min(1)])
      .parse(z.string().parse(form.get("page")).split("/"));
    const template = instantiatePageForgeTemplate({
      choices: [source],
      home: source,
      key,
      singlePageId: pageId,
      slug: z.string().parse(form.get("slug")),
      title: "Page starter",
    });
    await drafts.applyTemplate(key, undefined, template, id, {
      id: pageId,
      selection: { slug: form.get("slug") as string, source },
    });
  } catch (error) {
    const result = error instanceof PageForgePersistenceError ? reason(error) : "invalid";
    redirect(`${sitePath(id)}?error=${result}`);
  }
  // Follow the original page even if its slug has since been reused by another page.
  const pages = await drafts.listPages(id).catch(() => []);
  const saved = pages.find((page) => page.id === pageId);
  redirect(saved ? pagePath(id, saved.id) : sitePath(id));
}

export async function changeImageApproval(
  siteId: string,
  assetId: string,
  approved: boolean,
  _form: FormData,
) {
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    await releases.setAssetApproval(id, pageForgeIdSchema.parse(assetId), approved);
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}#images`);
  }
  redirect(`${sitePath(id)}#images`);
}

/** Approve or revoke a site image from the page editor without leaving it. */
export async function setEditorImageApproval(
  siteId: string,
  assetId: string,
  approved: boolean,
): Promise<{ ok: true } | { ok: false; error: string }> {
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  try {
    await releases.setAssetApproval(
      pageForgeIdSchema.parse(siteId),
      pageForgeIdSchema.parse(assetId),
      approved,
    );
    return { ok: true };
  } catch (error) {
    return { error: reason(error), ok: false };
  }
}

export async function restoreDraftPage(siteId: string, pageId: string) {
  const drafts = await requirePageForgeBuilder();
  try {
    await drafts.restorePage(pageForgeIdSchema.parse(siteId), pageForgeIdSchema.parse(pageId));
  } catch (error) {
    redirect(`${sitePath(siteId)}?error=${reason(error)}`);
  }
  redirect(sitePath(siteId));
}
