import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { savePageAudience } from "./actions";

const { authorize, setAudience } = vi.hoisted(() => ({ authorize: vi.fn(), setAudience: vi.fn() }));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: authorize,
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ setAudience }),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
  redirect: (path: string) => {
    throw new Error(path);
  },
}));

const siteId = "10000000-0000-4000-8000-000000000001";
const pageId = "10000000-0000-4000-8000-000000000002";
const token = "1".repeat(32);
function submit(audience = "private") {
  const form = new FormData();
  form.set("audience", audience);
  form.set("token", token);
  return savePageAudience(siteId, pageId, form);
}
describe("Save PageForge audience", () => {
  beforeEach(() => vi.resetAllMocks());
  it("requires the builder session and validates the input before writing", async () => {
    authorize.mockRejectedValueOnce(new Error("login"));
    await expect(submit()).rejects.toThrow("login");
    await expect(submit("hidden")).rejects.toThrow("result=invalid");
    expect(setAudience).not.toHaveBeenCalled();
  });
  it("saves the reviewed page decision without publishing", async () => {
    await expect(submit()).rejects.toThrow(
      `/studio/sites/${siteId}/pages/${pageId}/audience?result=saved`,
    );
    expect(setAudience).toHaveBeenCalledWith(siteId, pageId, "private", token);
  });
  it("rejects stale reviews and doesn't reveal missing pages", async () => {
    setAudience.mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    await expect(submit()).rejects.toThrow("result=stale");
    setAudience.mockRejectedValueOnce(new PageForgePersistenceError("P0002"));
    await expect(submit()).rejects.toThrow("not found");
  });
});
