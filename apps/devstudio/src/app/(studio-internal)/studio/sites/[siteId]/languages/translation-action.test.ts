import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { createTranslationAction, proposeTranslationAction } from "./translation-action";

const mocks = vi.hoisted(() => ({ create: vi.fn(), headers: vi.fn(), propose: vi.fn() }));
vi.mock("@/lib/pageforge/assistant/translation", () => ({
  createTranslation: mocks.create,
  proposeTranslation: mocks.propose,
}));
vi.mock("next/headers", () => ({ headers: mocks.headers }));

describe("Translation actions", () => {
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

  it("refuses another origin before spending or writing", async () => {
    mocks.headers.mockResolvedValue(new Headers({ host: "studio.test" }));
    await expect(proposeTranslationAction("site", {})).resolves.toEqual({ error: "unavailable" });
    await expect(createTranslationAction("site", "ticket")).resolves.toEqual({
      error: "unavailable",
    });
    expect(mocks.propose).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("names what the owner can act on", async () => {
    mocks.propose
      .mockRejectedValueOnce(new PageForgePersistenceError("23505"))
      .mockRejectedValueOnce(new RangeError("Page is too long to translate"))
      .mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    await expect(proposeTranslationAction("site", {})).resolves.toEqual({ error: "taken" });
    await expect(proposeTranslationAction("site", {})).resolves.toEqual({ error: "tooLong" });
    await expect(proposeTranslationAction("site", {})).resolves.toEqual({ error: "changed" });
  });
});
