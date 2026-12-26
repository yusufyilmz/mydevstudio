// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import PageAccess from "./page";

const { review } = vi.hoisted(() => ({ review: vi.fn() }));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({}),
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ review }),
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));
const siteId = "10000000-0000-4000-8000-000000000001";
const pageId = "10000000-0000-4000-8000-000000000002";
const access = () =>
  PageAccess({ params: Promise.resolve({ pageId, siteId }), searchParams: Promise.resolve({}) });

describe("Owner page access settings", () => {
  afterEach(cleanup);
  it("keeps live and pending translated URLs separate", async () => {
    review.mockResolvedValueOnce({
      handle: "olive",
      livePages: [{ id: pageId, path: "tr/team", title: "Ekip" }],
      pages: [
        { audience: "public", id: pageId, title: "Ekibimiz" },
        { id: "source", included: true, slug: "people" },
      ],
      settings: {
        navigation: [],
        translations: [{ locale: "tr", pageId, sourcePageId: "source" }],
      },
      token: "1".repeat(32),
    });
    render(await access());
    expect(screen.getByText("/olive/tr/team")).toBeTruthy();
    expect(screen.getByText("/olive/tr/people")).toBeTruthy();
    expect(screen.getByText(/stays out of the menu/)).toBeTruthy();
  });
  it("does not grant access through a foreign site, missing page or unsupported schema", async () => {
    for (const value of [null, { pages: [] }, { pages: [{ id: pageId }] }]) {
      review.mockResolvedValueOnce(value);
      await expect(access()).rejects.toThrow("not found");
    }
  });
});
