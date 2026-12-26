import { z } from "zod";

import { PageForgeProposalModel } from "@internal/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageForgeLookSchema, pageForgeLooks } from "@internal/pageforge/templates";
import { pageForgeIdSchema as id, pageForgeSiteAppearanceSchema } from "@internal/types/page";

import { runStudioOperation } from "@/lib/assistant/studio-operation";
import { premiumAiConfigured } from "@/lib/billing/server";

import { requireWorkspace } from "../../auth/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";

const inputSchema = z.strictObject({ prompt: z.string().trim().min(1).max(500), requestId: id });
const brandSchema = pageForgeSiteAppearanceSchema.shape.brand.unwrap().nullable();

async function ownedSite(siteId: unknown) {
  const drafts = await requirePageForgeBuilder();
  const target = id.parse(siteId);
  const site = await drafts.readSite(target);
  if (!site) throw new PageForgePersistenceError("P0002");
  return { drafts, site, target };
}

/** The model picks one of the fixed looks. It receives the request and nothing from the site. */
export async function proposeSiteLook(siteId: unknown, raw: unknown) {
  if (!premiumAiConfigured()) throw new Error("Assistant unavailable");
  const { prompt, requestId } = inputSchema.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const { site } = await ownedSite(siteId);
  const profile = await readProfile();
  if (!profile?.id) throw new Error("Assistant unavailable");
  const expected = site.settings.appearance?.brand ?? null;
  const current = pageForgeLooks.find((look) => look.brand === expected)?.id ?? "none";
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId, resourceId: profile.id, signal },
    async () => {
      const output = await new PageForgeProposalModel().look(prompt, current, signal);
      const look = pageForgeLookSchema.parse(output.look);
      const brand = pageForgeLooks.find((entry) => entry.id === look)?.brand;
      if (!brand) throw new Error("Unavailable look");
      return { brand, expected, look, summary: output.summary };
    },
  );
}

/** Writes the colour and nothing else, so a suggestion or its undo cannot change the design. */
export async function applySiteBrand(siteId: unknown, expected: unknown, next: unknown) {
  const previous = brandSchema.parse(expected);
  const brand = brandSchema.parse(next);
  const { drafts, site, target } = await ownedSite(siteId);
  const current = site.settings.appearance?.brand ?? null;
  if (current === brand) return "saved" as const;
  if (current !== previous) return "stale" as const;
  const { brand: _replaced, ...rest } = site.settings.appearance ?? {};
  const appearance = brand ? { ...rest, brand } : rest;
  await drafts.updateSiteSettings(
    target,
    { ...site.settings, appearance: Object.keys(appearance).length ? appearance : undefined },
    site.settings,
  );
  return "saved" as const;
}
