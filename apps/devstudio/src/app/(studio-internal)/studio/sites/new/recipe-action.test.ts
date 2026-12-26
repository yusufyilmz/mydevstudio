import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { createSiteDraftAction, proposeSiteDraftAction } from "./recipe-action";

const mocks = vi.hoisted(() => ({ create: vi.fn(), headers: vi.fn(), propose: vi.fn() }));
vi.mock("@/lib/pageforge/assistant/site-recipe", () => ({
  createRecipeSite: mocks.create,
  proposeRecipeSite: mocks.propose,
}));
vi.mock("next/headers", () => ({ headers: mocks.headers }));

describe("New site draft actions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "studio.test",
        origin: "https://studio.test",
        "x-forwarded-proto": "https",
      }),
    );
  });

  it("refuses another origin before spending or creating", async () => {
    mocks.headers.mockResolvedValue(new Headers({ host: "studio.test" }));
    await expect(proposeSiteDraftAction({})).resolves.toEqual({ error: "unavailable" });
    await expect(createSiteDraftAction("ticket")).resolves.toEqual({ error: "unavailable" });
    expect(mocks.propose).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("says when the plan is full and keeps other failures private", async () => {
    mocks.propose
      .mockRejectedValueOnce(new PageForgePersistenceError("PFG01"))
      .mockRejectedValueOnce(new Error("private provider details"));
    await expect(proposeSiteDraftAction({})).resolves.toEqual({ error: "capacity" });
    await expect(proposeSiteDraftAction({})).resolves.toEqual({ error: "unavailable" });
    mocks.create
      .mockRejectedValueOnce(new PageForgePersistenceError("PFG01"))
      .mockRejectedValueOnce(new PageForgePersistenceError("40001"))
      .mockResolvedValueOnce({ pageId: "page", path: "/editor" });
    await expect(createSiteDraftAction("ticket")).resolves.toEqual({ error: "capacity" });
    await expect(createSiteDraftAction("ticket")).resolves.toEqual({ error: "changed" });
    await expect(createSiteDraftAction("ticket")).resolves.toEqual({
      pageId: "page",
      path: "/editor",
    });
  });
});
