import { notFound } from "next/navigation";

import { z } from "zod";

import { getPageForgeCollections } from "@internal/lib/services/pageforge-collections";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { type PageForgeCollectionProjection, pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "../access/builder-access";

const scopeSchema = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });

type Params = Promise<z.output<typeof scopeSchema>>;
type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;
async function load<T>(
  params: Params,
  read: (drafts: Drafts, scope: z.output<typeof scopeSchema>) => Promise<T | null>,
) {
  const drafts = await requirePageForgeBuilder();
  const scope = scopeSchema.safeParse(await params);
  if (!scope.success) notFound();

  const { siteId, pageId } = scope.data;
  const [site, page] = await Promise.all([
    drafts.readSite(siteId),
    read(drafts, scope.data).catch(unreadableDraft),
  ]);
  if (!site || !page) notFound();
  const recovery = { pageId, siteId, unreadable: true } as const;
  if (page === unreadable) return recovery;
  const [pages, snapshot] = await Promise.all([
    drafts.listPages(siteId).catch(unreadableDraft),
    drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId }).catch((error: unknown) => {
      // Only a missing RPC permits fallback during a rolling deployment.
      if (error instanceof PageForgePersistenceError && error.code === "PGRST202") return undefined;
      return unreadableDraft(error);
    }),
  ]);
  if (pages === unreadable || snapshot === unreadable) return recovery;
  const design =
    snapshot?.record.kind === "page"
      ? { base: snapshot.basePageRevision, page: snapshot.record.page, revision: snapshot.revision }
      : null;
  return {
    design,
    designAvailable: snapshot !== undefined,
    page,
    pageId,
    pages,
    recoveryOwner: drafts.recoveryOwner,
    setupOwner: drafts.setupOwner,
    site,
    siteId,
  };
}

const unreadable = Symbol("unreadable draft");
function unreadableDraft(error: unknown): typeof unreadable {
  if (error instanceof z.ZodError) return unreadable;
  throw error;
}

async function pageCollections(siteId: string, pageId: string) {
  const drafts = await (await getPageForgeCollections()).list(siteId);
  // Match pageforge_read_release, which embeds the first six published summaries by slug.
  return drafts
    .filter((item) => item.pageIds.includes(pageId))
    .map(({ slug, kind, title, entries }): PageForgeCollectionProjection => {
      const published = entries
        .filter((entry) => entry.status === "published")
        .sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
      return {
        entries: published.slice(0, 6).map(({ status, revision, body, ...summary }) => summary),
        kind,
        page: 1,
        slug,
        tags: [...new Set(published.flatMap((entry) => entry.tags))].sort().slice(0, 50),
        title,
        total: published.length,
      };
    });
}

export async function readPageForgeBuilderPage(params: Params) {
  const context = await load(params, (drafts, scope) => drafts.readPage(scope));
  if ("unreadable" in context) return context;
  const collections = context.designAvailable
    ? await pageCollections(context.siteId, context.pageId)
    : [];
  return { ...context, collections };
}

export async function readPageForgePreview(params: Params) {
  const context = await load(params, (drafts, scope) => drafts.readPreview(scope));
  if ("unreadable" in context) return context;
  const page = { ...context.page, content: context.design?.page ?? context.page.content };
  if (page.content.document.schemaVersion !== 2)
    return { ...context, assets: [], collections: [], page };
  const [media, collections] = await Promise.all([
    (await getPageForgeReleases()).listAssets(context.siteId),
    pageCollections(context.siteId, context.pageId),
  ]);
  const assets = media.filter((asset) => asset.status !== "revoked").map((asset) => asset.id);
  return { ...context, assets, collections, page };
}
