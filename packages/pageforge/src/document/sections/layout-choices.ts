import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";

type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
type Alignment = NonNullable<PageForgeSectionDraft["document"]["alignment"]>;
type Arrangement = { id: LayoutChoiceId; alignment: Alignment; layout?: Group["layout"] };

export type LayoutChoiceId = "centred" | "grid" | "left" | "right" | "side" | "stacked";
export type LayoutChoice = {
  id: LayoutChoiceId;
  current: boolean;
  /** The section with this arrangement. The current choice returns the section itself. */
  section: PageForgeSectionDraft;
};

const blockArrangements: readonly Arrangement[] = [
  { alignment: "left", id: "side", layout: "row" },
  { alignment: "center", id: "grid", layout: "grid" },
  { alignment: "left", id: "stacked", layout: "stack" },
];
const headingArrangements: readonly Arrangement[] = [
  { alignment: "left", id: "left" },
  { alignment: "center", id: "centred" },
  { alignment: "right", id: "right" },
];

// No validation here: the owner may have an unfinished value, and the editor checks every change.
function arrange(section: PageForgeSectionDraft, group: Group | undefined, to: Arrangement) {
  const next = structuredClone(section);
  next.document.alignment = to.alignment;
  const own = next.document.content.find((node) => node.id === group?.id);
  if (own?.kind === "group" && to.layout) {
    own.layout = to.layout;
    // A column width belongs to the arrangement being left behind.
    own.leftPercent = undefined;
  }
  return next;
}

/**
 * Three arrangements of one section. Each moves the same words and pictures, never edits them.
 * A section with nothing to arrange gets none.
 */
export function layoutChoices(section: PageForgeSectionDraft): LayoutChoice[] {
  const { content, header, alignment = "left" } = section.document;
  const first = content.find((node) => node.kind === "group");
  // A collection has its own layouts, so only the heading around it moves.
  const group = first && !first.collection && first.children.length > 1 ? first : undefined;
  if (!group && !header?.title && !header?.description) return [];
  return (group ? blockArrangements : headingArrangements).map((to) => {
    const current = alignment === to.alignment && (!group || group.layout === to.layout);
    return { current, id: to.id, section: current ? section : arrange(section, group, to) };
  });
}
