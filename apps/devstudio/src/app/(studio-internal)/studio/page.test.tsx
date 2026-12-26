import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ action: vi.fn() }));
vi.mock("@/lib/platform/home/get-home-links", () => ({
  getHomeAction: mocks.action,
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({
  getInterfaceLocale: async () => "en",
}));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  isPageForgeEnabled: () => false,
}));

import StudioPage from "./page";

describe("Studio entry", () => {
  beforeEach(() => vi.resetAllMocks());

  it("shows the owner's portfolio editor as a workspace action", async () => {
    mocks.action.mockResolvedValue({ href: "/alice/edit", signedIn: true });
    expect((await StudioPage()).props).toMatchObject({
      builderEnabled: false,
      portfolioHref: "/alice/edit",
    });
    expect(mocks.action).toHaveBeenCalledOnce();
  });

  it("redirects unauthenticated visitors to login", async () => {
    mocks.action.mockResolvedValue({ href: "/login", signedIn: false });
    await expect(StudioPage()).rejects.toMatchObject({
      digest: expect.stringContaining(";/login;"),
    });
  });

  it("opens the workspace for a signed-in account without an existing portfolio", async () => {
    mocks.action.mockResolvedValue({ href: "/studio", signedIn: true });
    expect((await StudioPage()).props.portfolioHref).toBeUndefined();
  });
});
