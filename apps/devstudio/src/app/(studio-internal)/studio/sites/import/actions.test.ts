import { beforeEach, describe, expect, it, vi } from "vitest";

import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import { createPageForgeTransfer } from "@internal/pageforge/transfer";

import { applySiteImport, reviewSiteImport } from "./actions";

const drafts = vi.hoisted(() => ({ applyTemplate: vi.fn(), usage: vi.fn() }));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => drafts,
}));
vi.mock("@internal/lib/services/profile", () => ({ readOwnedPortfolioTransferSource: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));

const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
function submission(source = png) {
  const site = instantiatePageForgeTemplate({
    choices: ["intro"],
    home: "intro",
    key: "photographer@1",
    title: "Studio",
  });
  const section = site.pages[0]!.sections.find((s) => s.document.kind === "gallery")!;
  if (section.document.kind !== "gallery") throw new Error();
  const id = crypto.randomUUID();
  section.document.images = [{ alt: "Sea", assetId: id }];
  const resources = { assets: [{ id, label: "Sunset", png: source }], collections: [] };
  const form = new FormData();
  form.set("raw", JSON.stringify(createPageForgeTransfer({ ...site, resources }, true)));
  form.set("mode", "file");
  return form;
}

describe("reviewed resource imports", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    drafts.applyTemplate.mockResolvedValue("copy");
  });
  it("only sends the confirmed, revalidated image to the new site allocator", async () => {
    const form = submission();
    const result = await reviewSiteImport(null, form);
    if ("error" in result) throw new Error(result.error);
    form.set("digest", result.digest);
    form.set("requestId", result.requestId);
    form.set("handle", "new-photos");
    form.set("confirmed", "yes");
    const raw = String(form.get("raw"));
    form.set("raw", raw.replace("Sunset", "Different"));
    await expect(applySiteImport(form)).rejects.toThrow("error=changed");
    expect(drafts.applyTemplate).not.toHaveBeenCalled();
    form.set("raw", raw);
    await expect(applySiteImport(form)).rejects.toThrow("/sites/copy");
    expect(drafts.applyTemplate).toHaveBeenCalledWith(
      "site-import@3",
      "new-photos",
      expect.objectContaining({
        resources: {
          assets: [
            expect.objectContaining({ label: "Sunset", png: expect.stringMatching(/^iVBOR/) }),
          ],
          collections: [],
        },
      }),
      undefined,
      { id: result.requestId, selection: { digest: result.digest } },
    );
  });
  it("copies a confirmed bundle privately without reserving an address", async () => {
    const form = submission();
    const result = await reviewSiteImport(null, form);
    if ("error" in result) throw new Error(result.error);
    form.set("digest", result.digest);
    form.set("requestId", result.requestId);
    form.set("confirmed", "yes");
    form.set("handle", "");
    await expect(applySiteImport(form)).rejects.toThrow("/sites/copy");
    expect(drafts.applyTemplate).toHaveBeenCalledWith(
      "site-import@3",
      undefined,
      expect.anything(),
      undefined,
      { id: result.requestId, selection: { digest: result.digest } },
    );
  });
  it("refuses a corrupt image even with a valid PNG signature", async () => {
    expect(await reviewSiteImport(null, submission(png.slice(0, 68)))).toHaveProperty("error");
    expect(drafts.applyTemplate).not.toHaveBeenCalled();
  });
});
