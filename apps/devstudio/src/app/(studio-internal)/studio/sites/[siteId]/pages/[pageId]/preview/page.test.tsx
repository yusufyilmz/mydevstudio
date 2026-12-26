// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import OwnerPreview from "./page";

const mocks = vi.hoisted(() => ({ headers: vi.fn(), read: vi.fn() }));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("@/lib/pageforge/page-builder/read-builder-page", () => ({
  readPageForgePreview: mocks.read,
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("@internal/pageforge/renderer", () => ({
  PageDocument: ({ hrefForPage }: { hrefForPage: (id: string) => string | undefined }) => (
    <div>
      <a href={hrefForPage("menu")}>Menu</a>
      <a href={hrefForPage("foreign")}>Outside</a>
    </div>
  ),
}));

async function preview(from?: string, iframe = false, builder?: string) {
  const params = { pageId: "home", siteId: "olive" };
  mocks.read.mockResolvedValue({
    ...params,
    design: { revision: 3 },
    page: { content: { document: { title: "Home" } }, revision: 2 },
    pages: [
      { id: "home", title: "Home" },
      { id: "menu", title: "Menu" },
    ],
    site: { settings: { title: "Olive Kitchen" } },
  });
  mocks.headers.mockResolvedValue(
    new Headers({ "sec-fetch-dest": iframe ? "iframe" : "document" }),
  );
  render(
    await OwnerPreview({
      params: Promise.resolve(params),
      searchParams: Promise.resolve({ builder, from }),
    }),
  );
}

describe("Saved draft preview", () => {
  afterEach(cleanup);
  it("displays the saved revision outside the page and carries its editor through draft links", async () => {
    await preview();
    expect(screen.getByText(/Saved draft · Revision 2 · Design 3/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Back to editor" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/home",
    );
    expect(screen.getByRole("link", { name: "Menu" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/menu/preview?from=home",
    );
    expect(screen.queryByRole("link", { name: "Outside" })).toBeNull();
  });
  it.each([
    ["menu", "menu"],
    ["https://example.com", "home"],
  ])("resolves %s only against authorized pages", async (from, expected) => {
    await preview(from);
    expect(screen.getByRole("link", { name: "Back to editor" }).getAttribute("href")).toBe(
      `/studio/sites/olive/pages/${expected}`,
    );
  });
  it("keeps the original editor across the draft navigation", async () => {
    await preview("menu", false, "original");
    expect(screen.getByRole("link", { name: "Back to editor" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/menu?builder=original",
    );
    expect(screen.getByRole("link", { name: "Menu" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/menu/preview?from=menu&builder=original",
    );
  });

  it("omits editor controls inside inert site thumbnails", async () => {
    await preview(undefined, true);
    expect(screen.queryByRole("link", { name: "Back to editor" })).toBeNull();
    expect(screen.getByRole("link", { name: "Menu" })).toBeTruthy();
  });
});
