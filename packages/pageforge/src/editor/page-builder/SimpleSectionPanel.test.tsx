// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { SimpleSectionPanel } from "./SimpleSectionPanel";

const section = pageForgeSectionDraftSchema.parse({
  document: {
    content: [],
    header: { title: "Come in" },
    kind: "composition",
    schemaVersion: 2,
  },
  id: "20000000-0000-4000-8000-000000000001",
});

describe("Simple section panel layouts", () => {
  afterEach(cleanup);

  it("applies a chosen layout as one change and keeps the words", () => {
    const preview = vi.fn();
    render(
      <SimpleSectionPanel
        more={() => {}}
        preview={preview}
        revision={1}
        section={section}
        setVisible={() => {}}
        visible
      />,
    );
    const left = screen.getByRole("button", { name: "Left" });
    expect(left.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(left);
    expect(preview).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Centred" }));
    expect(preview).toHaveBeenCalledExactlyOnceWith({
      ...section,
      document: { ...section.document, alignment: "center" },
    });
  });
});
