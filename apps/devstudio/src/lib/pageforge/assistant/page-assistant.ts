import { createHash } from "node:crypto";

import { z } from "zod";

import { PageForgeProposalModel } from "@internal/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { checkPageResources, pageEditor } from "@internal/pageforge/pages";
import {
  type PageLayoutProposal,
  pageCreateWire,
  pageEditWire,
  pageLayoutInput,
  pageLayoutOutline,
  reviewPageLayout,
} from "@internal/pageforge/pages/assistant";
import { sectionCapabilities } from "@internal/pageforge/sections";
import {
  pageForgeIdSchema as id,
  type PageForgePageDraft,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import { env } from "@/env/index";
import { runStudioOperation } from "@/lib/assistant/studio-operation";
import { premiumAiConfigured } from "@/lib/billing/server";

import { requireWorkspace } from "../../auth/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";
import { openAssistantTicket, sealAssistantTicket } from "./assistant-ticket";

const purpose = "page-layout-proposal-v1";
const scopeSchema = z.strictObject({ base: z.int().positive(), pageId: id, siteId: id });
type Scope = z.output<typeof scopeSchema>;

const receipt = z.strictObject({
  ...scopeSchema.shape,
  ...pageLayoutInput.omit({ prompt: true }).shape,
  digest: z.string(),
  expires: z.int(),
  owner: id,
  plan: z.discriminatedUnion("kind", [pageCreateWire, pageEditWire]),
  registryVersion: z.literal(sectionCapabilities.version),
  schemaVersion: z.literal(sectionCapabilities.schemaVersion),
  sourceDigest: z.string(),
  // New sections get fresh IDs once. Only the server-generated ones are replayable.
  start: pageForgePageDraftSchema.optional(),
});

function changed(): never {
  throw new PageForgePersistenceError("40001");
}

function digest(page: PageForgePageDraft) {
  return createHash("sha256").update(JSON.stringify(page)).digest("base64url");
}

async function currentPage({ base, siteId, pageId }: Scope, revision: number) {
  const drafts = await requirePageForgeBuilder();
  const [page, saved] = await Promise.all([
    drafts.readPage({ pageId, siteId }),
    drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId }),
  ]);
  if (
    !page ||
    page.revision !== base ||
    (saved?.revision ?? 0) !== revision ||
    (saved && (saved.basePageRevision !== base || saved.record.kind !== "page"))
  )
    changed();
  // Grouping a populated v1 page creates fresh row IDs. Require its normal save first.
  if (!saved && page.sections.length) changed();
  const source = pageForgePageDraftSchema.parse(
    saved?.record.kind === "page" ? saved.record.page : pageEditor.groupOriginal(page),
  );
  const [assets, pages] = await Promise.all([
    (await getPageForgeReleases()).listAssets(siteId),
    drafts.listPages(siteId),
  ]);
  const resources = {
    assets: assets.filter((asset) => asset.status !== "revoked").map((asset) => asset.id),
    pages: pages.map((item) => item.id),
  };
  try {
    checkPageResources(source, resources);
  } catch (error) {
    if (error instanceof RangeError) changed();
    throw error;
  }
  return { resources, source };
}

export async function proposePageLayout(scope: Scope, raw: unknown): Promise<PageLayoutProposal> {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !premiumAiConfigured()) throw new Error("Assistant unavailable");
  const target = scopeSchema.parse(scope);
  const { prompt, ...input } = pageLayoutInput.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const { source } = await currentPage(target, input.revision);
  const outline = pageLayoutOutline(source, input.rowId);
  const profile = await readProfile();
  if (!profile?.id) throw new Error("Assistant unavailable");
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId: input.requestId, resourceId: profile.id, signal },
    async () => {
      const output = await new PageForgeProposalModel().pageLayout(
        prompt,
        outline,
        signal,
        !input.rowId,
      );
      const latest = await currentPage(target, input.revision);
      if (digest(latest.source) !== digest(source)) changed();
      const { before, after, plan, start } = reviewPageLayout(latest.source, input.rowId, output);
      checkPageResources(after, latest.resources);
      const ticket = sealAssistantTicket(
        receipt.parse({
          ...target,
          ...input,
          digest: digest(after),
          expires: Date.now() + 20 * 60_000,
          owner: user.id,
          plan,
          registryVersion: sectionCapabilities.version,
          schemaVersion: sectionCapabilities.schemaVersion,
          sourceDigest: digest(before),
          start,
        }),
        key,
        purpose,
      );
      return {
        after,
        before,
        missingFacts: plan.missingFacts,
        requestId: input.requestId,
        rowId: input.rowId,
        summary: plan.summary,
        ticket,
      };
    },
  );
}

/** Acceptance returns one snapshot for the existing editor history. It never writes or meters. */
export async function acceptPageLayout(scope: Scope, ticket: string) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !premiumAiConfigured() || typeof ticket !== "string" || ticket.length > 100_000)
    changed();
  const { user } = await requireWorkspace();
  const target = scopeSchema.parse(scope);
  const saved = receipt.safeParse(openAssistantTicket(ticket, key, purpose));
  if (!saved.success) changed();
  const review = saved.data;
  if (
    review.expires <= Date.now() ||
    review.owner !== user.id ||
    review.siteId !== target.siteId ||
    review.pageId !== target.pageId ||
    review.base !== target.base
  )
    changed();
  const { source, resources } = await currentPage(target, review.revision);
  if (digest(source) !== review.sourceDigest) changed();
  const { after } = reviewPageLayout(source, review.rowId, review.plan, review.start);
  if (digest(after) !== review.digest) changed();
  checkPageResources(after, resources);
  return after;
}
