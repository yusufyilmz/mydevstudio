import { describe, expect, it } from "vitest";

import { type PageForgeSectionDraft, pageForgeSectionDraftSchema } from "@internal/types/page";

import { layoutChoices } from "./layout-choices";

const id = (n: number) => `20000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const card = (n: number) => ({ id: id(n), kind: "card", title: `Dish ${n}` });

function section(document: Record<string, unknown>): PageForgeSectionDraft {
  return pageForgeSectionDraftSchema.parse({
    document: { content: [], kind: "composition", schemaVersion: 2, ...document },
    id: id(1),
  });
}

const grouped = section({
  content: [
    {
      children: [card(3), card(4), card(5)],
      id: id(2),
      kind: "group",
      layout: "row",
      leftPercent: 40,
    },
  ],
  header: { description: "Cooked over fire.", title: "This week" },
});

function arrangement({ document }: PageForgeSectionDraft) {
  const group = document.content.find((node) => node.kind === "group");
  return { alignment: document.alignment, layout: group?.layout };
}

function words({ document }: PageForgeSectionDraft) {
  return {
    header: document.header,
    text: document.content.flatMap((node) => (node.kind === "group" ? node.children : [node])),
  };
}

describe("layout choices", () => {
  it("offers three arrangements of a section with several blocks and keeps its content", () => {
    const choices = layoutChoices(grouped);
    expect(choices.map(({ id: choice }) => choice)).toEqual(["side", "grid", "stacked"]);
    expect(choices.map((choice) => arrangement(choice.section))).toEqual([
      { alignment: undefined, layout: "row" },
      { alignment: "center", layout: "grid" },
      { alignment: "left", layout: "stack" },
    ]);
    expect(choices.map(({ current }) => current)).toEqual([true, false, false]);
    // The current arrangement is the section itself, so choosing it adds no undo step.
    expect(choices[0]?.section).toBe(grouped);
    for (const choice of choices) expect(words(choice.section)).toEqual(words(grouped));
    expect(JSON.stringify(choices[1]?.section)).not.toContain("leftPercent");
    expect(arrangement(grouped)).toEqual({ alignment: undefined, layout: "row" });
  });

  it("offers three alignments of a section that is only a heading", () => {
    const heading = section({ alignment: "center", header: { title: "Come in" } });
    const choices = layoutChoices(heading);
    expect(choices.map((choice) => [choice.id, choice.current])).toEqual([
      ["left", false],
      ["centred", true],
      ["right", false],
    ]);
    expect(choices.map((choice) => choice.section.document.alignment)).toEqual([
      "left",
      "center",
      "right",
    ]);
    for (const choice of choices)
      expect(choice.section.document.header).toEqual(heading.document.header);
  });

  it("aligns the heading of a section whose items have their own collection layout", () => {
    const timeline = section({
      content: [
        {
          children: [card(3), card(4)],
          collection: "timeline",
          id: id(2),
          kind: "group",
          layout: "stack",
        },
      ],
      header: { title: "Work" },
    });
    expect(layoutChoices(timeline).map(({ id: choice }) => choice)).toEqual([
      "left",
      "centred",
      "right",
    ]);
  });

  it("still offers them while a value is unfinished", () => {
    const unfinished = structuredClone(grouped);
    unfinished.document.header = { title: "x".repeat(500) };
    expect(layoutChoices(unfinished)).toHaveLength(3);
  });

  it("offers nothing when there is nothing to arrange", () => {
    expect(layoutChoices(section({}))).toEqual([]);
    expect(layoutChoices(section({ content: [{ body: "Hi", id: id(2), kind: "text" }] }))).toEqual(
      [],
    );
  });
});
