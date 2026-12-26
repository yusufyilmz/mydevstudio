import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { HomeHeader } from "./HomeHeader";

const mocks = vi.hoisted(() => ({ signedIn: true }));

vi.mock("@/lib/platform/home/get-home-links", () => ({
  getHomeAction: async () => ({ href: "/studio", label: "Open", signedIn: mocks.signedIn }),
}));
vi.mock("@/actions/account/save-account-locale", () => ({ saveAccountLocaleAction: vi.fn() }));
vi.mock("@/components/account-menu", () => ({
  ProfileMenu: () => <button type="button">Profile menu</button>,
}));
vi.mock("../PlatformHeader", () => ({
  PlatformHeader: ({ accountMenu, locale }: { accountMenu?: ReactNode; locale: string }) => (
    <div>
      {locale}
      {accountMenu}
    </div>
  ),
}));

const render = async () => renderToStaticMarkup(await HomeHeader({ locale: "tr" }));

describe("HomeHeader", () => {
  beforeEach(() => {
    mocks.signedIn = true;
  });

  it("passes the page language and shows a profile menu only when signed in", async () => {
    expect(await render()).toContain("Profile menu");
    mocks.signedIn = false;
    expect(await render()).toBe("<div>tr</div>");
  });
});
