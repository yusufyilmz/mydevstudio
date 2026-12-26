import { renderToStaticMarkup } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import AdminLayout from "./layout";

const mocks = vi.hoisted(() => ({ path: "/studio", signedIn: true }));

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-profile-path": mocks.path }),
}));
vi.mock("@/lib/platform/home/get-home-links", () => ({
  getHomeAction: async () => ({ href: "/studio", label: "Open", signedIn: mocks.signedIn }),
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("@/components/assistant/StudioRouteCompanion", () => ({
  StudioRouteCompanion: () => <aside>Companion</aside>,
}));

const render = async () => renderToStaticMarkup(await AdminLayout({ children: <div>Screen</div> }));

describe("Studio layout", () => {
  beforeEach(() => {
    mocks.path = "/studio";
    mocks.signedIn = true;
  });

  it("styles Studio screens without drawing a second page frame", async () => {
    const html = await render();

    expect(html).toContain('data-page="studio"');
    expect(html).toContain("admin-shell");
    expect(html).toContain("Screen");
    expect(html).toContain("<aside>Companion</aside>");
    for (const tag of ["<main", "<header", "<footer", 'data-slot="skip-link"'])
      expect(html).not.toContain(tag);
  });

  it("offers no companion in an editor or to a signed-out visitor", async () => {
    mocks.path = "/ada/edit";
    expect(await render()).not.toContain("Companion");
    mocks.path = "/studio";
    mocks.signedIn = false;
    expect(await render()).not.toContain("Companion");
  });

  it("leaves the full-screen chat and page preview bare", async () => {
    for (const path of ["/studio/chat", "/studio/sites/a/pages/b/preview"]) {
      mocks.path = path;
      expect(await render()).toBe("<div>Screen</div>");
    }
  });
});
