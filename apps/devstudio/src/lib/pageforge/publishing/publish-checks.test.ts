import { describe, expect, it, vi } from "vitest";

import { readPublishChecks } from "./publish-checks";

const image = "40000000-0000-4000-8000-000000000001";
const pageWith = (heading: string) => ({
  document: { placements: [{ sectionId: "s", visible: true }] },
  sections: [{ document: { heading }, id: "s" }],
});
const pages = [
  { audience: "public" as const, id: "saved" },
  { audience: "public" as const, id: "plain" },
  { audience: "private" as const, id: "hidden" },
];

describe("publish checks for a site", () => {
  it("checks the saved design, else the page, and skips private pages", async () => {
    const drafts = {
      readBuilderRecord: vi.fn(async ({ recordId }: { recordId: string }) =>
        recordId === "saved" ? { record: { kind: "page", page: pageWith("Welcome") } } : null,
      ),
      readPage: vi.fn(async () => pageWith("Maps of Izmir")),
    };
    await expect(
      readPublishChecks(drafts as never, "site", pages, [{ bytes: 1, id: image }]),
    ).resolves.toEqual({ saved: ["heading"] });
    expect(drafts.readPage).toHaveBeenCalledExactlyOnceWith({ pageId: "plain", siteId: "site" });
  });

  it("leaves the review usable when a page cannot be read", async () => {
    const drafts = {
      readBuilderRecord: vi.fn(async () => {
        throw new Error("unreadable");
      }),
      readPage: vi.fn(),
    };
    await expect(readPublishChecks(drafts as never, "site", pages, [])).resolves.toEqual({});
  });
});
