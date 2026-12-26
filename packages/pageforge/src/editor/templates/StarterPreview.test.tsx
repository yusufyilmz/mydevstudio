// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { pageForgeStarters } from "../../catalog/templates/templates";
import { StarterPreview } from "./StarterPreview";

const restaurant = pageForgeStarters.find(({ id }) => id === "restaurant-menu");

describe("StarterPreview", () => {
  afterEach(cleanup);

  it("renders the real first page of a starter and hides it from assistive technology", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    const { container } = render(<StarterPreview size="card" starter={restaurant} />);
    const preview = container.querySelector("[data-starter-preview]");
    expect(preview).not.toBeNull();
    expect(preview?.getAttribute("aria-hidden")).toBe("true");
    // Once in the site header and once in the footer.
    expect(screen.getAllByText("Olive & Ember")).toHaveLength(2);
  });

  it("shows the finished design with its pictures in the colours it was drawn in", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    const { container } = render(<StarterPreview size="card" starter={restaurant} />);
    expect(screen.getByText("Fire, olive oil and whatever came in this morning.")).toBeTruthy();
    expect(container.querySelector('img[src$="olive-dish.webp"]')).not.toBeNull();
    expect(container.querySelector('[data-brand="copper"]')).not.toBeNull();
  });

  it("leaves out a button to a page that is not chosen", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    render(<StarterPreview pages={["intro"]} size="large" starter={restaurant} />);
    expect(screen.queryByText("See the menu")).toBeNull();
    cleanup();
    render(<StarterPreview pages={["intro", "menu"]} size="large" starter={restaurant} />);
    expect(screen.getByText("See the menu")).toBeTruthy();
  });

  it("marks the device it was drawn for", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    const { container } = render(
      <StarterPreview device="phone" size="large" starter={restaurant} />,
    );
    expect(container.querySelector("[data-device='phone']")).not.toBeNull();
  });
});
