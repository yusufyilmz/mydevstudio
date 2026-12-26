import { beforeEach, describe, expect, it, vi } from "vitest";

import { describePhoto, photoDescriptionsEnabled } from "./photo-description";

const mocks = vi.hoisted(() => ({
  assets: vi.fn(),
  bill: vi.fn(),
  env: {} as Record<string, string>,
  photo: vi.fn(),
  read: vi.fn(),
  site: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/env/index", () => ({ env: mocks.env }));
vi.mock("@/env", () => ({ env: mocks.env }));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../../auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({ readSite: mocks.site }),
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ listAssets: mocks.assets, readDraftAsset: mocks.read }),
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
    photo = mocks.photo;
  },
}));

const siteId = crypto.randomUUID();
const assetId = crypto.randomUUID();
const pageId = crypto.randomUUID();
const input = () => ({ assetId, pageId, requestId: crypto.randomUUID() });

describe("describePhoto", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(mocks.env, {
      PAGEFORGE_AI_PHOTOS: "true",
      SUPABASE_SERVICE_ROLE_KEY: "local-photo-test",
    });
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: crypto.randomUUID() }),
      user: { id: crypto.randomUUID() },
    });
    mocks.assets.mockResolvedValue([{ id: assetId, status: "approved" }]);
    mocks.read.mockResolvedValue("cG5n");
    mocks.site.mockResolvedValue({ settings: { language: "en" } });
    mocks.photo.mockResolvedValue("A map on a table");
    mocks.bill.mockResolvedValue(true);
  });

  it("sends nothing while the photo switch is off", async () => {
    mocks.env.PAGEFORGE_AI_PHOTOS = "";

    expect(photoDescriptionsEnabled()).toBe(false);
    await expect(describePhoto(siteId, input())).rejects.toThrow("Assistant unavailable");
    expect(mocks.read).not.toHaveBeenCalled();
    expect(mocks.photo).not.toHaveBeenCalled();
  });

  it("describes a photo of the owner's site in the language of the page", async () => {
    mocks.site.mockResolvedValue({
      settings: {
        language: "en",
        translations: [{ locale: "tr", pageId, sourcePageId: crypto.randomUUID() }],
      },
    });

    await expect(describePhoto(siteId, input())).resolves.toEqual({
      description: "A map on a table",
    });
    expect(mocks.read).toHaveBeenCalledWith(siteId, assetId);
    expect(mocks.photo).toHaveBeenCalledWith("cG5n", "tr", expect.any(AbortSignal));
    expect(mocks.bill).toHaveBeenCalledOnce();
  });

  it.each([
    ["another site's", [{ id: crypto.randomUUID(), status: "approved" }]],
    ["a withdrawn", [{ id: assetId, status: "revoked" }]],
  ])("refuses %s photo before reading it", async (_, assets) => {
    mocks.assets.mockResolvedValue(assets);

    await expect(describePhoto(siteId, input())).rejects.toMatchObject({ code: "40001" });
    expect(mocks.read).not.toHaveBeenCalled();
    expect(mocks.bill).not.toHaveBeenCalled();
  });
});
