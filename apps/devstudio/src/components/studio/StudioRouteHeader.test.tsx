import { renderToStaticMarkup } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { StudioRouteHeader } from "./StudioRouteHeader";

const site = "3f8b1a52-6a0e-4a53-9a3a-0c6d8b1a2f10";
const mocks = vi.hoisted(() => ({ readSite: vi.fn(), signedIn: true }));

vi.mock("@internal/lib/services/pageforge-drafts", () => ({
  getPageForgeDrafts: async () => ({ readSite: mocks.readSite }),
}));
vi.mock("@/lib/platform/home/get-home-links", () => ({
  getHomeAction: async () => ({ href: "/studio", label: "Open", signedIn: mocks.signedIn }),
}));
vi.mock("@/lib/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("@/actions/account/save-account-locale", () => ({ saveStudioLocaleAction: vi.fn() }));
vi.mock("@/components/account/InterfaceLanguageForm", () => ({
  InterfaceLanguageForm: () => null,
}));
vi.mock("@/components/account-menu", () => ({ ProfileMenu: () => null }));
vi.mock("./StudioHeader", () => ({
  StudioHeader: ({ links }: { links: { label: string }[] }) => (
    <nav>{links.map(({ label }) => label).join("|")}</nav>
  ),
}));

const render = async (path = `/studio/sites/${site}`) =>
  renderToStaticMarkup(await StudioRouteHeader({ path }));

describe("StudioRouteHeader", () => {
  beforeEach(() => {
    mocks.signedIn = true;
    mocks.readSite.mockReset().mockResolvedValue({ id: site, settings: { title: "My site" } });
  });

  it("links the member's open site beside the site list", async () => {
    expect(await render()).toBe("<nav>Sites|My site</nav>");
  });

  it("links only the site list outside a site", async () => {
    expect(await render("/studio/account")).toBe("<nav>Sites</nav>");
    expect(mocks.readSite).not.toHaveBeenCalled();
  });

  it("reads no drafts and links no sites for a signed-out visitor", async () => {
    mocks.signedIn = false;

    expect(await render()).toBe("<nav></nav>");
    expect(mocks.readSite).not.toHaveBeenCalled();
  });
});
