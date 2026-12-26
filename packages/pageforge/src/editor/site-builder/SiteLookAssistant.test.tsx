// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { SiteLookSuggestion } from "./SiteLookAssistant";
import { SiteTools } from "./SiteTools";

const initial = { brand: "copper", mode: "system" } as const;
const suggestion: SiteLookSuggestion = {
  brand: "aqua",
  expected: "copper",
  look: "calm",
  summary: "A quiet blue",
};

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function setup(apply = vi.fn(async () => "saved" as const)) {
  const propose = vi.fn(async () => suggestion);
  render(
    <SiteTools
      add={null}
      archived={null}
      initial={initial}
      lookAssistant={{ apply, propose }}
      more={null}
      pages={[]}
      settings={null}
    >
      <div />
    </SiteTools>,
  );
  click("Theme");
  return { apply, propose };
}

async function suggest() {
  fireEvent.change(screen.getByRole("textbox", { name: "Describe the feeling you want" }), {
    target: { value: " Calm, like the sea " },
  });
  click("Suggest a look");
  await screen.findByText("A quiet blue");
}

describe("site look assistant", () => {
  afterEach(cleanup);

  it("shows the suggestion and saves nothing until it is chosen", async () => {
    const { apply, propose } = setup();
    await suggest();
    expect(propose).toHaveBeenCalledExactlyOnceWith({
      prompt: "Calm, like the sea",
      requestId: expect.any(String),
    });
    expect(screen.getByText("Calm")).toBeTruthy();
    click("Dismiss");
    expect(screen.queryByText("A quiet blue")).toBeNull();
    expect(apply).not.toHaveBeenCalled();
  });

  it("applies the look and undoes it", async () => {
    const { apply } = setup();
    await suggest();
    click("Use this look");
    await screen.findByText("Look saved.");
    expect(apply).toHaveBeenLastCalledWith("copper", "aqua");
    click("Undo look");
    await vi.waitFor(() => expect(screen.queryByText("Look saved.")).toBeNull());
    expect(apply).toHaveBeenLastCalledWith("aqua", "copper");
  });

  it("says when the look changed somewhere else", async () => {
    setup(vi.fn(async () => "stale" as const) as never);
    await suggest();
    click("Use this look");
    expect((await screen.findByRole("alert")).textContent).toContain("changed");
    expect(screen.queryByText("Look saved.")).toBeNull();
  });
});
