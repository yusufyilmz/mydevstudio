// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({}),
}));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("../actions", () => ({ applyStarter: vi.fn() }));

describe("Studio templates", () => {
  afterEach(cleanup);
  it("never substitutes a different starter for a missing selection", async () => {
    render(await Page({ searchParams: Promise.resolve({ starter: "retired-starter" }) }));
    expect(screen.getByRole("alert").textContent).toContain("unavailable");
    expect(screen.queryByRole("textbox", { name: "Site name" })).toBeNull();
    expect(screen.getByRole("link", { name: /template/i }).getAttribute("href")).toBe(
      "/studio/sites/templates",
    );
  });

  it("opens Make it yours with a look and pages behind the simple editor flag", async () => {
    render(
      await Page({
        searchParams: Promise.resolve({ editor: "simple", starter: "editorial-portfolio" }),
      }),
    );
    expect(screen.getByRole("radio", { name: "Warm" })).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Site name" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Back" }).getAttribute("href")).toBe(
      "/studio/sites/new?editor=simple",
    );
  });

  it("keeps the current apply form without the flag", async () => {
    render(await Page({ searchParams: Promise.resolve({ starter: "editorial-portfolio" }) }));
    expect(screen.queryByRole("radio", { name: "Warm" })).toBeNull();
    expect(screen.getByRole("textbox", { name: "Site name" })).toBeTruthy();
  });
});
