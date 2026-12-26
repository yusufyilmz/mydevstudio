import { beforeEach, describe, expect, it, vi } from "vitest";

import SiteDomainPage from "./page";

const mocks = vi.hoisted(() => ({
  claim: vi.fn(),
  read: vi.fn(),
  review: vi.fn(),
  route: vi.fn(),
  usage: vi.fn(),
}));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({ readSite: mocks.read, usage: mocks.usage }),
}));
vi.mock("@/env", () => ({ env: { PAGEFORGE_BUILDER: "true", PAGEFORGE_CUSTOM_DOMAINS: "true" } }));
vi.mock("@internal/lib/services/pageforge-domains", () => ({
  getPageForgeDomains: async () => ({ read: mocks.claim }),
  readPageForgeDomainRoute: mocks.route,
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ review: mocks.review }),
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));
const siteId = "10000000-0000-4000-8000-000000000001";
const load = async () =>
  (await SiteDomainPage({ params: Promise.resolve({ siteId }), searchParams: Promise.resolve({}) }))
    .props;
const published = { active: "release", earlierHandles: ["original"], handle: "olive" };
const claim = { active: true, hostname: "www.example.com" };
describe("address routing", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.read.mockResolvedValue({ handle: "olive" });
    mocks.usage.mockResolvedValue({ plan: "pro" });
    mocks.review.mockResolvedValue(published);
    mocks.claim.mockResolvedValue(claim);
    mocks.route.mockResolvedValue({ ...claim, handle: "olive" });
  });
  it("shows a verified custom domain only for its own released handle", async () => {
    const page = await load();
    expect(page.primary).toBe("https://www.example.com/");
    expect(page.hosted).toMatch(/\/olive$/);
    expect(page.aliases).toEqual([expect.stringMatching(/\/original$/)]);
    expect(mocks.route).toHaveBeenCalledWith({ handle: "olive" });
    mocks.route.mockResolvedValueOnce({ ...claim, handle: "other" });
    expect((await load()).primary).toBe(page.hosted);
  });
  it("keeps the hosted address on lookup failure, pending claim, detachment or downgrade", async () => {
    mocks.route.mockRejectedValueOnce(new Error("offline"));
    const hosted = (await load()).hosted;
    mocks.route.mockRejectedValueOnce(new Error("offline"));
    expect((await load()).primary).toBe(hosted);
    mocks.claim.mockResolvedValueOnce(null).mockResolvedValueOnce({ ...claim, active: false });
    expect((await load()).primary).toBe(hosted);
    expect((await load()).primary).toBe(hosted);
    mocks.usage.mockResolvedValueOnce({ plan: "free" });
    expect((await load()).primary).toBe(hosted);
    expect(mocks.route).toHaveBeenCalledTimes(2);
  });
  it("keeps unpublished addresses private and never reads a foreign site's claim", async () => {
    mocks.review.mockResolvedValueOnce({ ...published, active: null });
    expect((await load()).primary).toBeUndefined();
    expect(mocks.route).not.toHaveBeenCalled();
    mocks.read.mockResolvedValueOnce(null);
    await expect(load()).rejects.toThrow("not found");
    expect(mocks.claim).toHaveBeenCalledOnce();
  });
});
