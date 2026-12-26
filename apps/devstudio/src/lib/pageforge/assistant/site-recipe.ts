import { z } from "zod";

import {
  generatePageForgeRecipe,
  pageRecipeBriefLimit,
} from "@internal/assistant/pageforge-recipe";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { clonePageForgeDraft } from "@internal/pageforge/transfer";
import { pageLimits } from "@internal/types";
import { pageForgeIdSchema as id } from "@internal/types/page";

import { env } from "@/env/index";
import { runStudioOperation } from "@/lib/assistant/studio-operation";
import { premiumAiConfigured } from "@/lib/billing/server";

import { requireWorkspace } from "../../auth/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";
import { pagePath } from "../routes";
import { readPageForgeProposal, sealPageForgeProposal } from "./assistant-ticket";

const inputSchema = z.strictObject({
  brief: z.string().trim().min(1).max(pageRecipeBriefLimit),
  requestId: id,
});

function signingKey() {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Assistant unavailable");
  return key;
}

/** Draft a new site from the owner's words. Nothing is saved until the owner accepts it. */
export async function proposeRecipeSite(raw: unknown) {
  if (!premiumAiConfigured()) throw new Error("Assistant unavailable");
  const key = signingKey();
  const { brief, requestId } = inputSchema.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const drafts = await requirePageForgeBuilder();
  const usage = await drafts.usage();
  if (!usage || usage.sites.used >= usage.sites.limit) throw new PageForgePersistenceError("PFG01");
  const profile = await readProfile();
  if (!profile?.id) throw new Error("Assistant unavailable");
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId, resourceId: profile.id, signal },
    async () => {
      const limit = Math.min(usage.pages.limit, pageLimits.pages);
      const recipe = await generatePageForgeRecipe({ brief, limit, signal });
      const missingFacts = recipe.missingFacts.slice(0, 12).map((fact) => fact.slice(0, 240));
      const ticket = sealPageForgeProposal(
        {
          expires: Date.now() + 20 * 60_000,
          owner: user.id,
          proposal: { draft: recipe.draft, kind: "site", missingFacts, summary: recipe.summary },
          requestId,
        },
        key,
      );
      return {
        missingFacts,
        pages: recipe.draft.pages.map(({ document, sections }) => ({
          sections: sections.length,
          title: document.title,
        })),
        summary: recipe.summary,
        ticket,
      };
    },
  );
}

export async function createRecipeSite(ticket: unknown) {
  const key = signingKey();
  const { user } = await requireWorkspace();
  const reviewed = typeof ticket === "string" ? readPageForgeProposal(ticket, user.id, key) : null;
  if (reviewed?.proposal.kind !== "site") throw new PageForgePersistenceError("40001");
  const drafts = await requirePageForgeBuilder();
  const { proposal, requestId } = reviewed;
  // The request ID makes a repeated accept return the same site.
  const site = await drafts.applyTemplate(
    "site-ai@1",
    undefined,
    clonePageForgeDraft(proposal.draft),
    undefined,
    { id: requestId, selection: { proposal: requestId } },
  );
  const pageId = (await drafts.readSite(site))?.settings.homePageId;
  if (!pageId) throw new PageForgePersistenceError("P0002");
  return { pageId, path: `${pagePath(site, pageId)}?editor=simple` };
}
