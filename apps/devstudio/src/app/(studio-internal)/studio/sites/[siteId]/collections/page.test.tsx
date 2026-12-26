import { beforeEach, describe, expect, it, vi } from "vitest";

import CollectionsPage from "./page";

const mocks = vi.hoisted(() => ({ list: vi.fn(), review: vi.fn(), site: vi.fn() }));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({ listPages: async () => [], readSite: mocks.site }),
}));
vi.mock("@internal/lib/services/pageforge-collections", () => ({
  getPageForgeCollections: async () => ({ list: mocks.list }),
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ review: mocks.review }),
}));
vi.mock("@/lib/pageforge/publishing/domain-routing", () => ({
  getPageForgeCustomOrigin: async () => "https://example.com",
  pageForgePublicUrl: (_handle: string, path: string, origin: string) => `${origin}/${path}`,
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));
const siteId = "10000000-0000-4000-8000-000000000001";
const load = async (collection = "journal", entry = "first") =>
  (
    await CollectionsPage({
      params: Promise.resolve({ siteId }),
      searchParams: Promise.resolve({ collection, entry }),
    })
  ).props;
const live = { entries: [{ changed: true, slug: "first" }], slug: "journal" };
describe("collection scope", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.site.mockResolvedValue({ handle: "olive" });
    mocks.list.mockResolvedValue([{ entries: [{ slug: "first" }], slug: "journal" }]);
    mocks.review.mockResolvedValue({
      active: "release",
      collections: [],
      handle: "olive",
      liveCollections: [live],
    });
  });
  it("links only the active release while an assigned page is becoming private", async () => {
    expect(await load()).toMatchObject({
      live,
      publicUrl: "https://example.com/journal",
      staged: false,
    });
    expect(mocks.review).toHaveBeenCalledWith(siteId);
    mocks.review.mockResolvedValueOnce({
      active: null,
      collections: [{ slug: "journal" }],
      handle: "olive",
      liveCollections: [],
    });
    expect(await load()).toMatchObject({ live: undefined, publicUrl: undefined, staged: true });
  });
  it("does not load release data for a foreign site, collection or entry", async () => {
    mocks.site.mockResolvedValueOnce(null);
    await expect(load()).rejects.toThrow("not found");
    expect(mocks.list).not.toHaveBeenCalled();
    await expect(load("unknown")).rejects.toThrow("not found");
    await expect(load("journal", "missing")).rejects.toThrow("not found");
    expect(mocks.review).not.toHaveBeenCalled();
  });
});
