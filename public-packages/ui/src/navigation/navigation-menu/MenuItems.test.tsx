// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuItems } from "./MenuItems";

describe("MenuItems", () => {
  afterEach(cleanup);

  it("marks the current item and calls onSelect for items without a link", () => {
    const onSelect = vi.fn();
    render(
      <MenuItems
        aria-label="Portfolio sections"
        items={[
          { active: true, href: "/about", label: "About" },
          { label: "Skills", onSelect },
        ]}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Portfolio sections" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "About" }).getAttribute("aria-current")).toBe("page");

    fireEvent.click(screen.getByRole("button", { name: "Skills" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("draws the tabs layout as links with an icon and both label lengths", () => {
    render(
      <MenuItems
        aria-label="Account views"
        items={[
          {
            active: true,
            href: "/purchases",
            icon: <svg data-testid="purchases-icon" />,
            label: "My purchases",
            shortLabel: "Purchases",
          },
          { href: "/settings", label: "Settings" },
        ]}
        layout="tabs"
      />,
    );

    const list = screen.getByRole("list");
    expect(list.getAttribute("data-layout")).toBe("tabs");
    expect(list.classList).toContain("menu-items-tabs");

    const current = screen.getByRole("link", { current: "page" });
    expect(current.contains(screen.getByTestId("purchases-icon"))).toBe(true);
    // Only one label is displayed at a time, so the hidden one stays out of the accessible name.
    expect(screen.getByText("Purchases").classList).toContain("@4xl:hidden");
    expect(screen.getByText("My purchases").classList).toContain("hidden");
    expect(screen.getByRole("link", { name: "Settings" }).hasAttribute("aria-current")).toBe(false);
  });

  it.each([
    [2, "grid-cols-2"],
    [3, "grid-cols-3"],
    [4, "grid-cols-2"],
    [6, "grid-cols-3"],
  ])("fills the narrow tab rows evenly with %i items", (count, columns) => {
    render(
      <MenuItems
        aria-label="Views"
        items={Array.from({ length: count }, (_, index) => ({
          href: `/${index}`,
          label: `View ${index}`,
        }))}
        layout="tabs"
      />,
    );

    expect(screen.getByRole("list").classList).toContain(columns);
  });

  it("keeps the short label and the tab styles out of the other layouts", () => {
    render(
      <MenuItems
        aria-label="Views"
        items={[{ href: "/", label: "My purchases", shortLabel: "Purchases" }]}
      />,
    );

    expect(screen.getByRole("link", { name: "My purchases" })).toBeTruthy();
    expect(screen.queryByText("Purchases")).toBeNull();
    expect(screen.getByRole("list").classList).not.toContain("menu-items-tabs");
  });
});
