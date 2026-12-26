import { createHash } from "node:crypto";

import { z } from "zod";

import { PageForgeProposalModel } from "@internal/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageTexts, withPageTexts } from "@internal/pageforge/pages";
import { pageForgeIdSchema as id, type PageForgePageDraft } from "@internal/types/page";

import { env } from "@/env/index";
import { runStudioOperation } from "@/lib/assistant/studio-operation";
import { premiumAiConfigured } from "@/lib/billing/server";

import { requireWorkspace } from "../../auth/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";
import { openAssistantTicket, sealAssistantTicket } from "./assistant-ticket";

const purpose = "page-translation-v1";
const textLimit = 10_000;
const inputSchema = z.strictObject({
  locale: z.enum(["en", "tr"]),
  requestId: id,
  sourcePageId: id,
});
const receipt = z.strictObject({
  ...inputSchema.shape,
  expires: z.int(),
  owner: id,
  siteId: id,
  sourceDigest: z.string(),
  texts: z.array(z.string()),
  title: z.string(),
});

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;

function changed(): never {
  throw new PageForgePersistenceError("40001");
}

function signingKey() {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Assistant unavailable");
  return key;
}

const values = (page: PageForgePageDraft) => JSON.stringify(pageTexts(page).map((t) => t.value));
const digest = (page: PageForgePageDraft) =>
  createHash("sha256")
    .update(JSON.stringify([page.document.title, values(page)]))
    .digest("base64url");

async function savedDesign(drafts: Drafts, siteId: string, pageId: string) {
  const saved = await drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId });
  if (saved?.record.kind !== "page") return changed();
  return { ...saved, design: saved.record.page };
}

/** Only a saved, current design is translated, so the owner sees the words that will be copied. */
async function source(drafts: Drafts, siteId: string, pageId: string) {
  const [page, saved] = await Promise.all([
    drafts.readPage({ pageId, siteId }),
    savedDesign(drafts, siteId, pageId),
  ]);
  if (!page || saved.basePageRevision !== page.revision) changed();
  return { design: saved.design, slug: page.slug };
}

async function untranslatedSite(
  drafts: Drafts,
  siteId: string,
  input: z.output<typeof inputSchema>,
) {
  const site = await drafts.readSite(siteId);
  if (!site) throw new PageForgePersistenceError("P0002");
  const taken = site.settings.translations?.find(
    (item) => item.sourcePageId === input.sourcePageId && item.locale === input.locale,
  );
  return { settings: site.settings, taken };
}

export async function proposeTranslation(siteId: unknown, raw: unknown) {
  if (!premiumAiConfigured()) throw new Error("Assistant unavailable");
  const key = signingKey();
  const input = inputSchema.parse(raw);
  const site = id.parse(siteId);
  const { user, readProfile } = await requireWorkspace();
  const drafts = await requirePageForgeBuilder();
  if ((await untranslatedSite(drafts, site, input)).taken)
    throw new PageForgePersistenceError("23505");
  const { design } = await source(drafts, site, input.sourcePageId);
  const texts = [
    ...pageTexts(design).map(({ label, value }) => ({ label, text: value })),
    { label: "Page title", text: design.document.title },
  ];
  if (texts.reduce((total, { text }) => total + text.length, 0) > textLimit)
    throw new RangeError("Page is too long to translate");
  const profile = await readProfile();
  if (!profile?.id) throw new Error("Assistant unavailable");
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId: input.requestId, resourceId: profile.id, signal },
    async () => {
      const output = await new PageForgeProposalModel().translate(texts, input.locale, signal);
      // Show exactly what the page will hold, after each field's own length limit.
      const body = pageTexts(withPageTexts(design, output.slice(0, -1))).map((t) => t.value);
      const title = output.at(-1)?.trim().slice(0, 120);
      if (!title) throw new Error("Assistant unavailable");
      const translated = [...body, title];
      const ticket = sealAssistantTicket(
        receipt.parse({
          ...input,
          expires: Date.now() + 20 * 60_000,
          owner: user.id,
          siteId: site,
          sourceDigest: digest(design),
          texts: body,
          title,
        }),
        key,
        purpose,
      );
      return {
        rows: texts.map(({ text }, index) => ({ from: text, to: translated[index] ?? "" })),
        ticket,
      };
    },
  );
}

function reviewed(ticket: unknown, owner: string, siteId: string) {
  const raw =
    typeof ticket === "string" ? openAssistantTicket(ticket, signingKey(), purpose) : null;
  const review = raw ? receipt.parse(raw) : null;
  if (!review || review.owner !== owner || review.siteId !== siteId || review.expires <= Date.now())
    return changed();
  return review;
}

async function writeCopy(
  drafts: Drafts,
  siteId: string,
  pageId: string,
  original: PageForgePageDraft,
  texts: string[],
) {
  const copy = await savedDesign(drafts, siteId, pageId);
  // A repeated accept finds the words already written.
  if (values(copy.design) === JSON.stringify(texts)) return;
  if (values(copy.design) !== values(original)) changed();
  await drafts.saveBuilderRecord({
    basePageRevision: copy.basePageRevision,
    expectedRevision: copy.revision,
    record: { kind: "page", page: withPageTexts(copy.design, texts), schemaVersion: 1 },
    recordId: pageId,
    siteId,
  });
}

export async function createTranslation(siteId: unknown, ticket: unknown) {
  const site = id.parse(siteId);
  const { user } = await requireWorkspace();
  const review = reviewed(ticket, user.id, site);
  const drafts = await requirePageForgeBuilder();
  const { design, slug } = await source(drafts, site, review.sourcePageId);
  if (digest(design) !== review.sourceDigest) changed();
  const pageId = id.parse(
    await drafts.managePage(site, "duplicate", {
      pageId: review.sourcePageId,
      requestId: review.requestId,
      slug: `${slug.slice(0, 60)}-${review.locale}`,
      title: review.title,
    }),
  );
  await writeCopy(drafts, site, pageId, design, review.texts);
  const { settings, taken } = await untranslatedSite(drafts, site, review);
  if (taken && taken.pageId !== pageId) throw new PageForgePersistenceError("23505");
  if (!taken) {
    const translations = [
      ...(settings.translations ?? []),
      { locale: review.locale, pageId, sourcePageId: review.sourcePageId },
    ];
    await drafts.updateSiteSettings(site, { ...settings, translations }, settings);
  }
  return { pageId };
}
