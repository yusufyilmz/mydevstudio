// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const mocks = vi.hoisted(() => ({
  enabled: vi.fn(),
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPreview: vi.fn(),
  readSite: vi.fn(),
}));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => mocks,
}));
vi.mock("@/lib/billing/server", () => ({ premiumAiConfigured: mocks.enabled }));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
const siteId = "10000000-0000-4000-8000-000000000001";
const pageId = "10000000-0000-4000-8000-000000000002";
const placementId = "10000000-0000-4000-8000-000000000003";
const open = (target?: string) =>
  Page({ params: Promise.resolve({ siteId }), searchParams: Promise.resolve({ pageId: target }) });

describe("Site assistant", () => {
  afterEach(cleanup);
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.readSite.mockResolvedValue({ settings: { title: "Kitchen" } });
    mocks.enabled.mockReturnValue(true);
    mocks.listPages.mockResolvedValue([{ id: pageId, slug: "menu", title: "Menu" }]);
    mocks.readPreview.mockResolvedValue({
      content: {
        document: { placements: [{ id: placementId, sectionId: "hero" }], schemaVersion: 1 },
        sections: [{ document: { heading: "Daily menu", kind: "hero" }, id: "hero" }],
      },
    });
  });
  it("only lists the selected owner's pages and returns to that site", async () => {
    render(await open());
    expect(mocks.listPages).toHaveBeenCalledWith(siteId);
    expect(screen.getByRole("link", { name: /Menu/ }).getAttribute("href")).toBe(
      `/studio/sites/${siteId}/assistant?pageId=${pageId}`,
    );
    expect(screen.getByRole("link", { name: "Back to Site Builder" }).getAttribute("href")).toBe(
      `/studio/sites/${siteId}`,
    );
    expect(mocks.readPreview).not.toHaveBeenCalled();
  });
  it("rejects foreign sites and pages before loading their contents", async () => {
    mocks.readSite.mockResolvedValueOnce(null);
    await expect(open()).rejects.toThrow();
    expect(mocks.listPages).not.toHaveBeenCalled();
    await expect(open(placementId)).rejects.toThrow();
    expect(mocks.readPreview).not.toHaveBeenCalled();
  });
  it("targets a stable original placement and never applies to a saved design's base page", async () => {
    const first = render(await open(pageId));
    expect(screen.getByRole("link", { name: /Daily menu/ }).getAttribute("href")).toBe(
      `/studio/sites/assistant?pageId=${pageId}&placementId=${placementId}&siteId=${siteId}`,
    );
    first.unmount();
    mocks.readBuilderRecord.mockResolvedValue({ record: { kind: "page" } });
    render(await open(pageId));
    expect(screen.queryByRole("link", { name: /Daily menu/ })).toBeNull();
    expect(screen.getByRole("link", { name: "Open page editor" }).getAttribute("href")).toBe(
      `/studio/sites/${siteId}/pages/${pageId}`,
    );
  });
  it("keeps the editor reachable when generation is disabled", async () => {
    mocks.enabled.mockReturnValue(false);
    render(await open(pageId));
    expect(screen.getByText(/assistant is unavailable/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Open page editor" })).toBeTruthy();
    expect(mocks.readPreview).not.toHaveBeenCalled();
  });
});
