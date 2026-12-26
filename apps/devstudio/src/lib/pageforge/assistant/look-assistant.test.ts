import { beforeEach, describe, expect, it, vi } from "vitest";

import { applySiteBrand, proposeSiteLook } from "./look-assistant";

const mocks = vi.hoisted(() => ({
  bill: vi.fn(),
  look: vi.fn(),
  site: vi.fn(),
  update: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({
    readSite: mocks.site,
    updateSiteSettings: mocks.update,
  }),
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowStudioAssistant: async () => true }));
vi.mock("@/lib/billing/server", () => ({
  createPremiumUsage: () => ({
    cancel: vi.fn(),
    finish: vi.fn(async () => undefined),
    reserve: mocks.bill,
  }),
  premiumAiConfigured: () => true,
}));
vi.mock("@internal/assistant/pageforge-proposal", () => ({
  PageForgeProposalModel: class {
    look = mocks.look;
  },
}));

const siteId = crypto.randomUUID();
const settings = {
  appearance: { brand: "copper", theme: "amarena" },
  homePageId: null,
  navigation: [],
  schemaVersion: 1,
  theme: "system",
  title: "Mira Sato Studio",
};
const input = { prompt: "Something calm, like the sea", requestId: crypto.randomUUID() };

describe("Site look assistant", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile" }),
      user: { id: crypto.randomUUID() },
    });
    mocks.bill.mockResolvedValue(true);
    mocks.site.mockResolvedValue({ settings });
    mocks.look.mockResolvedValue({ look: "calm", summary: "A quiet blue" });
  });

  it("sends only the request and current look, and returns a look from the list", async () => {
    await expect(proposeSiteLook(siteId, input)).resolves.toEqual({
      brand: "aqua",
      expected: "copper",
      look: "calm",
      summary: "A quiet blue",
    });
    expect(mocks.look).toHaveBeenCalledExactlyOnceWith(input.prompt, "warm", expect.anything());
    expect(mocks.bill).toHaveBeenCalledOnce();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("refuses a look that is not in the list", async () => {
    mocks.look.mockResolvedValue({ look: "neon", summary: "Bright" });
    await expect(proposeSiteLook(siteId, input)).rejects.toThrow();
  });

  it("checks the owner's site before spending an AI request", async () => {
    mocks.site.mockResolvedValue(null);
    await expect(proposeSiteLook(siteId, input)).rejects.toThrow();
    expect(mocks.bill).not.toHaveBeenCalled();
    expect(mocks.look).not.toHaveBeenCalled();
  });

  it("changes only the colour", async () => {
    await expect(applySiteBrand(siteId, "copper", "aqua")).resolves.toBe("saved");
    expect(mocks.update).toHaveBeenCalledExactlyOnceWith(
      siteId,
      { ...settings, appearance: { brand: "aqua", theme: "amarena" } },
      settings,
    );
  });

  it("removes the colour when undoing to none", async () => {
    await expect(applySiteBrand(siteId, "copper", null)).resolves.toBe("saved");
    expect(mocks.update.mock.calls[0]?.[1]).toEqual({
      ...settings,
      appearance: { theme: "amarena" },
    });
  });

  it("does not replace a colour changed somewhere else", async () => {
    await expect(applySiteBrand(siteId, "green", "aqua")).resolves.toBe("stale");
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("refuses a colour that does not exist", async () => {
    await expect(applySiteBrand(siteId, "copper", "neon")).rejects.toThrow();
    expect(mocks.update).not.toHaveBeenCalled();
  });
});
