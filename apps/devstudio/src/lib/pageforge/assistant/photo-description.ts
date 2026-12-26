import { z } from "zod";

import { PageForgeProposalModel } from "@internal/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema as id } from "@internal/types/page";

import { env } from "@/env/index";
import { runStudioOperation } from "@/lib/assistant/studio-operation";
import { premiumAiConfigured } from "@/lib/billing/server";

import { requireWorkspace } from "../../auth/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";

const input = z.strictObject({ assetId: id, pageId: id, requestId: id });

/** Off unless the operator turns it on, because the picture leaves this service. */
export function photoDescriptionsEnabled() {
  return env.PAGEFORGE_AI_PHOTOS === "true" && premiumAiConfigured();
}

export async function describePhoto(siteId: string, raw: unknown) {
  if (!photoDescriptionsEnabled()) throw new Error("Assistant unavailable");
  const site = id.parse(siteId);
  const { assetId, pageId, requestId } = input.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const drafts = await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  const [owned, assets, profile] = await Promise.all([
    drafts.readSite(site),
    releases.listAssets(site),
    readProfile(),
  ]);
  if (!owned || !assets.some((item) => item.id === assetId && item.status !== "revoked"))
    throw new PageForgePersistenceError("40001");
  if (!profile?.id) throw new Error("Assistant unavailable");
  const png = await releases.readDraftAsset(site, assetId);
  if (!png) throw new PageForgePersistenceError("40001");
  const translation = owned.settings.translations?.find((item) => item.pageId === pageId);
  const language = translation?.locale ?? owned.settings.language;
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId, resourceId: profile.id, signal },
    async () => ({
      description: await new PageForgeProposalModel().photo(
        png,
        language?.startsWith("tr") ? "tr" : "en",
        signal,
      ),
    }),
  );
}
