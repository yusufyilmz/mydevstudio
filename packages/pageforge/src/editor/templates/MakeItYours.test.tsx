// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeStarters } from "../../catalog/templates/templates";
import { MakeItYours } from "./MakeItYours";
import type { StarterApplyIssue } from "./StarterApplyForm";

function issueAction(issue: StarterApplyIssue) {
  return vi.fn<(previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>>(
    async () => issue,
  );
}

const starter = pageForgeStarters.find(({ id }) => id === "editorial-portfolio");
const requestId = "10000000-0000-4000-8000-000000000008";
const backHref = "/studio/sites/new?editor=simple";

function renderScreen(
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>,
) {
  if (!starter) throw new Error("starter missing");
  return render(
    <MakeItYours
      action={action}
      backHref={backHref}
      owner="owner-1"
      planHref="/studio/billing"
      requestId={requestId}
      sitesHref="/studio/sites"
      starter={starter}
    />,
  );
}

describe("MakeItYours", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
  });

  it("keeps the homepage on and sends the look, pages and the simple editor flag", async () => {
    const action = issueAction("save");
    renderScreen(action);
    const home = screen.getByRole("switch", { name: "Home" });
    expect((home as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Calm" }));
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    const form = action.mock.calls[0]?.[1] as FormData;
    expect(form.get("requestId")).toBe(requestId);
    expect(form.get("editor")).toBe("simple");
    expect(form.get("look")).toBe("calm");
    expect(form.get("home")).toBe(starter?.pages[0]?.key);
    expect(form.getAll("page")).toContain("writing");
  });

  it("explains a failed draft without losing the chosen look", async () => {
    const action = issueAction("duplicate");
    renderScreen(action);
    fireEvent.click(screen.getByRole("radio", { name: "Violet" }));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByText(/handle is already taken/)).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Violet" }).getAttribute("aria-checked")).toBe("true");
  });

  it("opens the phone preview on a phone-width screen", () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      addEventListener: vi.fn(),
      matches: query === "(max-width: 639px)",
      media: query,
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;
    try {
      renderScreen(issueAction("save"));
      expect(screen.getByRole("button", { name: "Phone" }).getAttribute("aria-pressed")).toBe(
        "true",
      );
    } finally {
      window.matchMedia = original;
    }
  });

  it("links back to the first step of the simple editor", () => {
    renderScreen(issueAction("save"));
    expect(screen.getByRole("link", { name: "Back" }).getAttribute("href")).toBe(backHref);
  });

  it("gives each look a swatch in its own colour", () => {
    renderScreen(issueAction("save"));
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(5);
    const brands = radios.map((radio) =>
      radio.querySelector("[data-brand]")?.getAttribute("data-brand"),
    );
    expect(new Set(brands).size).toBe(5);
    expect(brands.every(Boolean)).toBe(true);
  });

  it("keeps a look chosen when it is chosen again", () => {
    renderScreen(issueAction("save"));
    const calm = screen.getByRole("radio", { name: "Calm" });
    fireEvent.click(calm);
    fireEvent.click(calm);
    expect(calm.getAttribute("aria-checked")).toBe("true");
  });

  it("summarises the name and page count that will be created", () => {
    renderScreen(issueAction("save"));
    const summary = () => screen.getByTestId("draft-summary").textContent;
    const total = screen
      .getAllByRole("switch")
      .filter((toggle) => toggle.getAttribute("aria-checked") === "true").length;
    fireEvent.change(screen.getByRole("textbox", { name: "Site name" }), {
      target: { value: "Fictional Field Notes" },
    });
    expect(summary()).toContain(`Fictional Field Notes · ${total} pages`);
    for (const toggle of screen.getAllByRole("switch").slice(1)) {
      if (toggle.getAttribute("aria-checked") === "true") fireEvent.click(toggle);
    }
    expect(summary()).toContain("Fictional Field Notes · 1 page");
    expect(summary()).not.toContain("pages");
  });

  it("sends the chosen look to the live preview", () => {
    renderScreen(issueAction("save"));
    const preview = screen.getByRole("region", { name: "Draft preview" });
    expect(preview.querySelector("[data-brand='copper']")).not.toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Calm" }));
    expect(preview.querySelector("[data-brand='aqua']")).not.toBeNull();
    expect(preview.querySelector("[data-brand='copper']")).toBeNull();
  });

  it("adds and removes a page from the preview menu as it is switched", () => {
    renderScreen(issueAction("save"));
    const menu = () =>
      screen.getByRole("region", { name: "Draft preview" }).querySelector('nav[aria-label="Site"]')
        ?.textContent;
    const before = menu();
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    expect(menu()).not.toBe(before);
    expect(menu()?.includes("Writing")).toBe(!before?.includes("Writing"));
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    expect(menu()).toBe(before);
  });

  it("shows the entered site name in the preview header", () => {
    renderScreen(issueAction("save"));
    fireEvent.change(screen.getByRole("textbox", { name: "Site name" }), {
      target: { value: "Fictional Field Notes" },
    });
    const preview = screen.getByRole("region", { name: "Draft preview" });
    expect(preview.querySelector("[data-starter-preview] header")?.textContent).toContain(
      "Fictional Field Notes",
    );
  });

  it("narrows the preview frame to a phone width for the phone view", () => {
    renderScreen(issueAction("save"));
    const frame = () =>
      screen
        .getByRole("region", { name: "Draft preview" })
        .querySelector<HTMLElement>("[data-starter-preview]");
    expect(frame()?.style.maxWidth).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Phone" }));
    expect(frame()?.style.maxWidth).toBe("390px");
  });

  it("restores unfinished choices and can start over", () => {
    renderScreen(issueAction("save"));
    fireEvent.change(screen.getByRole("textbox", { name: "Site name" }), {
      target: { value: "Fictional Field Notes" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Site handle" }), {
      target: { value: "field-notes" },
    });
    cleanup();

    renderScreen(issueAction("save"));
    const name = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Site name" }).value;
    expect(name()).toBe("Fictional Field Notes");
    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Site handle" }).value).toBe(
      "field-notes",
    );
    expect(screen.getByText("Welcome back")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(name()).not.toBe("Fictional Field Notes");
    expect(screen.queryByText("Welcome back")).toBeNull();
  });

  it("repeats the same request after an interrupted create, and a new one after a change", async () => {
    const action = issueAction("save");
    renderScreen(action);
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    cleanup();

    const later = "10000000-0000-4000-8000-000000000099";
    if (!starter) throw new Error("starter missing");
    const retry = issueAction("save");
    const view = render(
      <MakeItYours
        action={retry}
        backHref={backHref}
        owner="owner-1"
        planHref="/studio/billing"
        requestId={later}
        sitesHref="/studio/sites"
        starter={starter}
      />,
    );
    const sent = () => view.container.querySelector<HTMLInputElement>('input[name="requestId"]');
    expect(sent()?.value).toBe(requestId);
    fireEvent.click(screen.getByRole("radio", { name: "Calm" }));
    expect(sent()?.value).toBe(later);
  });

  it("offers a retry after a failed save and can return to the choices", async () => {
    renderScreen(issueAction("save"));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    expect(await screen.findByText("The draft was not saved")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Create private draft" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Back to choices" }));
    expect(screen.queryByText("The draft was not saved")).toBeNull();
    expect(screen.getByRole("button", { name: "Create private draft" })).toBeTruthy();
  });

  it("links to the plan when a limit is reached", async () => {
    renderScreen(issueAction("capacity"));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    expect(await screen.findByText("You have reached your plan limit")).toBeTruthy();
    expect(screen.getByRole("link", { name: "See plan" }).getAttribute("href")).toBe(
      "/studio/billing",
    );
  });
});
