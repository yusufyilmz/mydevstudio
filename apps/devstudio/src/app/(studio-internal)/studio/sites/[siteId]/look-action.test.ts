import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { applySiteLookAction, proposeSiteLookAction } from "./look-action";

const mocks = vi.hoisted(() => ({ apply: vi.fn(), headers: vi.fn(), propose: vi.fn() }));
vi.mock("@/lib/pageforge/assistant/look-assistant", () => ({
  applySiteBrand: mocks.apply,
  proposeSiteLook: mocks.propose,
}));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
const siteId = crypto.randomUUID();

describe("Site look actions", () => {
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
    await expect(proposeSiteLookAction(siteId, {})).resolves.toEqual({ error: "unavailable" });
    await expect(applySiteLookAction(siteId, "copper", "aqua")).resolves.toBe("failed");
    expect(mocks.propose).not.toHaveBeenCalled();
    expect(mocks.apply).not.toHaveBeenCalled();
  });

  it("reports the allowance, stale writes and hidden failures", async () => {
    mocks.propose
      .mockRejectedValueOnce(new Error("Premium access unavailable or allowance exhausted."))
      .mockRejectedValueOnce(new Error("private provider details"));
    await expect(proposeSiteLookAction(siteId, {})).resolves.toEqual({ error: "quota" });
    await expect(proposeSiteLookAction(siteId, {})).resolves.toEqual({ error: "unavailable" });
    mocks.apply
      .mockResolvedValueOnce("saved")
      .mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    await expect(applySiteLookAction(siteId, "copper", "aqua")).resolves.toBe("saved");
    await expect(applySiteLookAction(siteId, "copper", "aqua")).resolves.toBe("stale");
  });
});
