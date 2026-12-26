"use server";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageForgeIdSchema, pageForgeSiteAppearanceSchema } from "@internal/types/page";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

export async function saveSiteTheme(siteId: string, expected: unknown, proposed: unknown) {
  const drafts = await requirePageForgeBuilder();
  try {
    const id = pageForgeIdSchema.parse(siteId);
    const previous = pageForgeSiteAppearanceSchema.parse(expected);
    const appearance = pageForgeSiteAppearanceSchema.parse(proposed);
    const site = await drafts.readSite(id);
    if (!site || !appearance.theme) return "failed" as const;
    const current = JSON.stringify(site.settings.appearance ?? {});
    if (current === JSON.stringify(appearance)) return "saved" as const;
    if (current !== JSON.stringify(previous)) return "stale" as const;
    await drafts.updateSiteSettings(id, { ...site.settings, appearance }, site.settings);
    return "saved" as const;
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "40001")
      return "stale" as const;
    return "failed" as const;
  }
}
