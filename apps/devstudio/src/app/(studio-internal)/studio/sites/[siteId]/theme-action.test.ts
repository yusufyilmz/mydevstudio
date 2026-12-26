import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { saveSiteTheme } from "./theme-action";

const mocks = vi.hoisted(() => ({ readSite: vi.fn(), updateSiteSettings: vi.fn() }));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => mocks,
}));
const siteId = "10000000-0000-4000-8000-000000000001";
const settings = {
  appearance: { brand: "burgundy", theme: "winter" },
  homePageId: null,
  navigation: [],
  schemaVersion: 1,
  theme: "system",
  title: "Forma",
};
describe("site theme selection", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.readSite.mockResolvedValue({ settings });
  });

  it.each(["amarena", "riviera", "canopy", "kiln"])(
    "saves %s only to the owner's draft",
    async (theme) => {
      const next = { ...settings.appearance, theme };
      expect(await saveSiteTheme(siteId, settings.appearance, next)).toBe("saved");
      expect(mocks.updateSiteSettings).toHaveBeenCalledExactlyOnceWith(
        siteId,
        { ...settings, appearance: next },
        settings,
      );
    },
  );

  it("rejects foreign sites, unexpected theme values and stale settings", async () => {
    mocks.readSite.mockResolvedValueOnce(null);
    const next = { theme: "canopy" };
    expect(await saveSiteTheme(siteId, settings.appearance, next)).toBe("failed");
    expect(await saveSiteTheme(siteId, settings.appearance, { theme: "unknown" })).toBe("failed");
    expect(await saveSiteTheme(siteId, {}, next)).toBe("stale");
    expect(mocks.updateSiteSettings).not.toHaveBeenCalled();
    mocks.updateSiteSettings.mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    expect(await saveSiteTheme(siteId, settings.appearance, next)).toBe("stale");
    expect(mocks.updateSiteSettings).toHaveBeenCalledTimes(1);
  });
});
