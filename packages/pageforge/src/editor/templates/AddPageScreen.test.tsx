// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type AddPageIssue, AddPageLayouts, AddPageScreen } from "./AddPageScreen";
import { addPagePages, addPageSite } from "./starter-story-helpers";

const requestId = "10000000-0000-4000-8000-000000000011";

function addAction(issue: AddPageIssue) {
  return vi.fn<(previous: AddPageIssue | null, form: FormData) => Promise<AddPageIssue>>(
    async () => issue,
  );
}

describe("AddPageLayouts", () => {
  afterEach(cleanup);

  it("offers finished inner pages and a blank page, never a second homepage", () => {
    render(
      <AddPageLayouts
        back="/back"
        blankHref="/blank"
        layoutHref={(layout) => `/add/${layout}`}
        site={addPageSite}
      />,
    );
    const links = screen
      .getAllByRole("link", { name: "Use this layout" })
      .map((link) => link.getAttribute("href"));
    expect(links).toEqual(["/add/portfolio.contact", "/add/restaurant-menu.menu"]);
    expect(screen.getByRole("link", { name: "Start with a blank page" }).getAttribute("href")).toBe(
      "/blank",
    );
  });
});

describe("AddPageScreen", () => {
  afterEach(cleanup);

  function renderScreen(action = addAction("pathTaken")) {
    return render(
      <AddPageScreen
        action={action}
        back="/layouts"
        layout="restaurant-menu.menu"
        pages={addPagePages}
        requestId={requestId}
        site={addPageSite}
      />,
    );
  }

  it("says what stays the same and previews the page with the site's name and menu", () => {
    renderScreen();
    expect(screen.getByRole("heading", { name: "Add a page to Fictional Table" })).toBeTruthy();
    expect(screen.getByText("Look · Warm, same as every page")).toBeTruthy();
    expect(screen.getByText("Homepage · Home, unchanged")).toBeTruthy();
    expect(screen.getByText("Navigation · not added until you choose")).toBeTruthy();
    const preview = screen.getByRole("region", { name: "Page preview" });
    expect(preview.querySelector("[data-brand='copper']")).not.toBeNull();
    expect(preview.querySelector("header")?.textContent).toContain("Fictional Table");
  });

  it("sends the typed title and keeps it when saving fails", async () => {
    const action = addAction("pathTaken");
    renderScreen(action);
    const title = screen.getByRole<HTMLInputElement>("textbox", { name: "Page title" });
    fireEvent.change(title, { target: { value: "Seasonal dishes" } });
    fireEvent.click(screen.getByRole("button", { name: "Create private page" }));
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    const form = action.mock.calls[0]?.[1];
    expect(form?.get("title")).toBe("Seasonal dishes");
    expect(form?.get("requestId")).toBe(requestId);
    expect(await screen.findByText(/already exists/)).toBeTruthy();
    expect(title.value).toBe("Seasonal dishes");
  });
});
