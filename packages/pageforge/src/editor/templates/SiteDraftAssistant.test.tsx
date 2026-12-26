// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NewSiteFacts } from "../page-builder/NewSiteFacts";
import { CreateSiteScreen } from "./CreateSiteScreen";
import { type SiteDraftActions, SiteDraftAssistant } from "./SiteDraftAssistant";

const review = {
  missingFacts: ["Your email address"],
  pages: [{ sections: 3, title: "Home" }],
  summary: "A one page portfolio",
  ticket: "checked",
};

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function setup(actions: Partial<SiteDraftActions> = {}) {
  const all = {
    create: vi.fn(async () => ({ pageId: "page", path: "/editor" })),
    propose: vi.fn(async () => review),
    ...actions,
  };
  const open = vi.fn();
  const view = render(
    <SiteDraftAssistant actions={all} brief=" Mira Sato draws maps. " open={open} />,
  );
  return { ...all, open, view };
}

describe("new site from a description", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
  });

  it("reviews the draft before creating it, then carries the missing facts to the editor", async () => {
    const { propose, create, open } = setup();
    click("Draft it with AI");
    await screen.findByText("A one page portfolio");
    expect(propose).toHaveBeenCalledExactlyOnceWith({
      brief: "Mira Sato draws maps.",
      requestId: expect.any(String),
    });
    expect(screen.getByText("Your email address")).toBeTruthy();
    expect(create).not.toHaveBeenCalled();
    click("Create and open editor");
    await vi.waitFor(() => expect(open).toHaveBeenCalledExactlyOnceWith("/editor"));
    expect(create).toHaveBeenCalledExactlyOnceWith("checked");
    cleanup();

    render(<NewSiteFacts pageId="page" />);
    expect(screen.getByText("Your email address")).toBeTruthy();
    click("Dismiss");
    expect(screen.queryByText("Your email address")).toBeNull();
    cleanup();
    render(<NewSiteFacts pageId="page" />);
    expect(screen.queryByText("Your email address")).toBeNull();
  });

  it("explains a full plan and creates nothing", async () => {
    const { create } = setup({ propose: vi.fn(async () => ({ error: "capacity" as const })) });
    click("Draft it with AI");
    expect((await screen.findByRole("alert")).textContent).toContain("another site");
    expect(create).not.toHaveBeenCalled();
  });

  it("drops the review when the description changes", async () => {
    const { view, propose, create, open } = setup();
    click("Draft it with AI");
    await screen.findByText("A one page portfolio");
    view.rerender(<SiteDraftAssistant actions={{ create, propose }} brief="A café" open={open} />);
    expect(screen.queryByText("A one page portfolio")).toBeNull();
  });

  it("drafts from the description typed on the Create site screen", async () => {
    const propose = vi.fn(async () => review);
    render(
      <CreateSiteScreen
        action={async () => ({ title: "" })}
        draftAssistant={{ create: vi.fn(), propose }}
        owner="owner"
        requestId="request"
        sitesPath="/studio/sites"
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: /describe/i }), {
      target: { value: "A café in Izmir" },
    });
    click("Draft it with AI");
    await screen.findByText("A one page portfolio");
    expect(propose).toHaveBeenCalledWith({
      brief: "A café in Izmir",
      requestId: expect.any(String),
    });
  });
});
