// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getMessages } from "@internal/config/i18n";

import { TranslatePage, type TranslationActions } from "./TranslatePage";

const review = { rows: [{ from: "About us", to: "Hakkımızda" }], ticket: "checked" };

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function setup(actions: Partial<TranslationActions> = {}) {
  const all = {
    create: vi.fn(async () => ({ pageId: "copy" })),
    propose: vi.fn(async () => review),
    ...actions,
  };
  const open = vi.fn();
  render(
    <TranslatePage
      actions={all}
      labels={getMessages("en").studio.languages.ai}
      language="tr"
      open={open}
      siteId="site"
      source={{ id: "about", title: "About" }}
    />,
  );
  return { ...all, open };
}

describe("translating a page", () => {
  afterEach(cleanup);

  it("shows each line before creating the page", async () => {
    const { propose, create, open } = setup();
    click("Translate About with AI");
    await screen.findByText("Hakkımızda");
    expect(screen.getByText("About us")).toBeTruthy();
    expect(propose).toHaveBeenCalledExactlyOnceWith({
      locale: "tr",
      requestId: expect.any(String),
      sourcePageId: "about",
    });
    expect(create).not.toHaveBeenCalled();
    click("Create translated page");
    await vi.waitFor(() =>
      expect(open).toHaveBeenCalledExactlyOnceWith("/studio/sites/site/pages/copy?editor=simple"),
    );
    expect(create).toHaveBeenCalledExactlyOnceWith("checked");
  });

  it("says why a page cannot be translated and creates nothing", async () => {
    const { create } = setup({ propose: vi.fn(async () => ({ error: "changed" as const })) });
    click("Translate About with AI");
    expect((await screen.findByRole("alert")).textContent).toContain("Page design");
    expect(create).not.toHaveBeenCalled();
  });

  it("drops the review when discarded", async () => {
    setup();
    click("Translate About with AI");
    await screen.findByText("Hakkımızda");
    click("Discard translation");
    expect(screen.queryByText("Hakkımızda")).toBeNull();
  });
});
