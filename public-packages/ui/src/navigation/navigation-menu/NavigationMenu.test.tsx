// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavigationMenu } from "./NavigationMenu";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

describe("NavigationMenu", () => {
  afterEach(cleanup);

  it("labels the menu and opens a panel from its item", () => {
    render(
      <NavigationMenu aria-label="Main">
        <NavigationMenuNavbarItem label="Explore" showChevron value="explore">
          <NavigationMenuPanel>
            <p>Templates and pages</p>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
    const trigger = screen.getByRole("button", { name: "Explore" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Templates and pages")).toBeTruthy();
  });

  it("drops an inline panel below the bar instead of widening the row", () => {
    render(
      <NavigationMenu aria-label="Main" viewport={false}>
        <NavigationMenuNavbarItem label="Explore" value="explore">
          <NavigationMenuPanel>
            <p>Templates and pages</p>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Explore" }));
    const content = screen.getByText("Templates and pages").parentElement?.parentElement;
    expect(content?.className).toContain("in-data-[viewport=false]:absolute");
  });

  it("gives an inline panel the width of the bar on small screens, not of its trigger", () => {
    const { rerender } = render(
      <NavigationMenu aria-label="Main" viewport={false}>
        <li>Explore</li>
      </NavigationMenu>,
    );
    const bar = screen.getByRole("navigation", { name: "Main" });
    // Radix positions inline panels against its own wrapper around the list.
    expect(screen.getByRole("list").parentElement?.parentElement).toBe(bar);
    expect(bar.className).toContain("max-lg:[&>div]:w-full");

    rerender(
      <NavigationMenu aria-label="Main">
        <li>Explore</li>
      </NavigationMenu>,
    );
    expect(bar.className).not.toContain("max-lg:[&>div]:w-full");
  });
});
