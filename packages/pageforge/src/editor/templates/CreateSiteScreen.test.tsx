// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CreateSiteScreen } from "./CreateSiteScreen";
import { startLabels } from "./start-messages";

const sitesPath = "/studio/sites";
const requestId = "10000000-0000-4000-8000-000000000009";

function blankAction() {
  return vi.fn<
    (
      previous: { title: string; error?: string },
      form: FormData,
    ) => Promise<{ title: string; error?: string }>
  >(async () => ({ title: "" }));
}

describe("CreateSiteScreen", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
  });

  it("suggests designs for a description without calling any model", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: "Describe your site" }), {
      target: { value: "a menu for our restaurant" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Suggest a start" }));
    const suggestions = screen.getByRole("region", { name: "Suggested for you" });
    const link = within(suggestions).getAllByRole("link")[0];
    expect(link?.textContent).toContain("Olive & Ember");
    expect(link?.getAttribute("href")).toBe(
      `${sitesPath}/templates?starter=restaurant-menu&editor=simple`,
    );
  });

  it.each(["en", "tr"] as const)("suggests a design for every example (%s)", (locale) => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        locale={locale}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    const { chips, suggested } = startLabels(locale);
    for (const chip of chips) {
      fireEvent.click(screen.getByRole("button", { name: chip }));
      expect(screen.getByRole("region", { name: suggested })).toBeTruthy();
    }
  });

  it("previews a design in the simple editor's version", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.getAllByRole("link", { name: "Preview" })[0]?.getAttribute("href")).toBe(
      `${sitesPath}/templates?starter=restaurant-menu&preview=1&editor=simple`,
    );
  });

  it("lists the pages each design comes with", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.getByText("Home · Menu")).toBeTruthy();
  });

  it("says so when nothing matches", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: "Describe your site" }), {
      target: { value: "zzzz qqqq" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Suggest a start" }));
    expect(screen.getByText(/No design matches yet/)).toBeTruthy();
  });

  it("starts a blank private draft with the request ID and the simple editor flag", async () => {
    const action = blankAction();
    render(
      <CreateSiteScreen
        action={action}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: "Start with a blank page" }), {
      target: { value: "Seasonal menu" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    const form = action.mock.calls[0]?.[1] as FormData;
    expect(form.get("title")).toBe("Seasonal menu");
    expect(form.get("requestId")).toBe(requestId);
    expect(form.get("editor")).toBe("simple");
  });

  it("offers the existing gallery for every template", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.getByRole("link", { name: "See all templates" }).getAttribute("href")).toBe(
      `${sitesPath}/templates`,
    );
  });

  it("offers only the finished designs, the restaurant first", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    const hrefs = screen
      .getAllByRole("link", { name: "Use this design" })
      .map((link) => link.getAttribute("href") ?? "");
    expect(hrefs).toEqual([
      `${sitesPath}/templates?starter=restaurant-menu&editor=simple`,
      `${sitesPath}/templates?starter=portfolio&editor=simple`,
      `${sitesPath}/templates?starter=local-service&editor=simple`,
    ]);
  });

  it("names each design briefly and gives its category as one short line", () => {
    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.getByRole("heading", { name: "Olive & Ember" })).toBeTruthy();
    expect(screen.getAllByText("Restaurant and QR Menu").length).toBeGreaterThan(0);
    expect(
      screen.queryByRole("heading", { name: "Ship your roadmap, not status updates" }),
    ).toBeNull();
  });

  it("offers to pick up an unfinished setup of the same account only", () => {
    window.sessionStorage.setItem(
      "pageforge.start.owner-1",
      JSON.stringify({
        handle: "",
        look: "warm",
        pages: ["intro", "menu"],
        starter: "restaurant-menu",
        title: "Fictional Table",
      }),
    );
    const view = render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-2"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.queryByText("Pick up where you left off")).toBeNull();
    view.unmount();

    render(
      <CreateSiteScreen
        action={blankAction()}
        owner="owner-1"
        requestId={requestId}
        sitesPath={sitesPath}
      />,
    );
    expect(screen.getByText(/“Fictional Table” · .* · 2 pages/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Resume" }).getAttribute("href")).toBe(
      `${sitesPath}/templates?starter=restaurant-menu&editor=simple`,
    );
    fireEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(screen.queryByText("Pick up where you left off")).toBeNull();
    expect(window.sessionStorage.getItem("pageforge.start.owner-1")).toBeNull();
  });
});
