import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import {
  acceptPageAction,
  acceptSectionAction,
  describePhotoAction,
  proposePageAction,
  proposeSectionAction,
} from "./section-actions";

const mocks = vi.hoisted(() => ({
  accept: vi.fn(),
  describe: vi.fn(),
  headers: vi.fn(),
  propose: vi.fn(),
}));
vi.mock("@/lib/pageforge/assistant/photo-description", () => ({ describePhoto: mocks.describe }));
vi.mock("@/lib/pageforge/assistant/page-assistant", () => ({
  acceptPageLayout: mocks.accept,
  proposePageLayout: mocks.propose,
}));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("@/lib/pageforge/assistant/section-assistant", () => ({
  acceptSectionCopy: mocks.accept,
  proposeSectionCopy: mocks.propose,
}));
const scope = { base: 1, pageId: crypto.randomUUID(), siteId: crypto.randomUUID() };

describe("Section assistant actions", () => {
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

  it("passes the page scope and review to the owner-checked operations", async () => {
    mocks.propose.mockResolvedValue({ ticket: "review" });
    mocks.accept.mockResolvedValue({ id: "proposal" });
    await expect(proposeSectionAction(scope, { revision: 3 })).resolves.toEqual({
      ticket: "review",
    });
    expect(mocks.propose).toHaveBeenCalledWith(scope, { revision: 3 });
    await expect(acceptSectionAction(scope, "review")).resolves.toEqual({
      section: { id: "proposal" },
    });
    expect(mocks.accept).toHaveBeenCalledWith(scope, "review");
  });

  it("refuses cross-origin or missing origins before calling the service", async () => {
    mocks.headers
      .mockResolvedValueOnce(new Headers({ host: "studio.test", origin: "https://elsewhere.test" }))
      .mockResolvedValueOnce(new Headers({ host: "studio.test" }));
    await expect(proposeSectionAction(scope, {})).resolves.toEqual({ error: "unavailable" });
    await expect(acceptSectionAction(scope, "review")).resolves.toEqual({ error: "unavailable" });
    expect(mocks.propose).not.toHaveBeenCalled();
    expect(mocks.accept).not.toHaveBeenCalled();
  });

  it("checks page request origin before metering and separates allowance failures from unexpected errors", async () => {
    mocks.headers.mockResolvedValueOnce(new Headers({ host: "studio.test" }));
    await expect(proposePageAction(scope, {})).resolves.toEqual({ error: "unavailable" });
    expect(mocks.propose).not.toHaveBeenCalled();
    mocks.propose.mockRejectedValueOnce(
      new Error("Premium access unavailable or allowance exhausted."),
    );
    await expect(proposePageAction(scope, {})).resolves.toEqual({ error: "quota" });
    mocks.accept.mockResolvedValueOnce({ sections: [] });
    await expect(acceptPageAction(scope, "valid")).resolves.toEqual({ page: { sections: [] } });
    expect(mocks.accept).toHaveBeenCalledWith(scope, "valid");
  });

  it("distinguishes stale suggestions and does not expose provider errors", async () => {
    mocks.propose.mockRejectedValue(new Error("private provider details"));
    mocks.accept.mockRejectedValue(new PageForgePersistenceError("40001"));
    await expect(proposeSectionAction(scope, {})).resolves.toEqual({ error: "unavailable" });
    await expect(acceptSectionAction(scope, "review")).resolves.toEqual({ error: "changed" });
  });

  it("binds a photo request to its page and refuses another origin first", async () => {
    mocks.headers.mockResolvedValueOnce(new Headers({ host: "studio.test" }));
    await expect(describePhotoAction("site", "page", "asset", "request")).resolves.toEqual({
      error: "unavailable",
    });
    expect(mocks.describe).not.toHaveBeenCalled();

    mocks.describe.mockResolvedValueOnce({ description: "A map" });
    await expect(describePhotoAction("site", "page", "asset", "request")).resolves.toEqual({
      description: "A map",
    });
    expect(mocks.describe).toHaveBeenCalledWith("site", {
      assetId: "asset",
      pageId: "page",
      requestId: "request",
    });
  });
});
