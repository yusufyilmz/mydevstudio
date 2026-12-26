import { z } from "zod";

import { placementSurfaces } from "@internal/types";
import {
  type PageForgePageDraft as Page,
  pageForgeIdSchema,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import { applyGroupEdits, type GroupEdit } from "./group-edits";
import { createStartingLayout, startingLayouts, startingSections } from "./starting-layout";

const copy = {
  missingFacts: z.array(z.string().max(240)).max(12),
  summary: z.string().trim().min(1).max(500),
};
const spacing = z.enum(["none", "tight", "normal", "roomy"]);
const rowOperations = [
  z.strictObject({ rowId: z.uuid(), slotId: z.uuid().nullable(), type: z.literal("pin") }),
  z.strictObject({ rowId: z.uuid(), type: z.literal("gap"), value: spacing }),
  z.strictObject({
    rowId: z.uuid(),
    type: z.literal("width"),
    value: z.enum(["bleed", "reading", "contained"]),
  }),
  z.strictObject({ placementId: z.uuid(), type: z.literal("padding"), value: spacing }),
  z.strictObject({
    leftPercent: z.int().min(25).max(75),
    rowId: z.uuid(),
    type: z.literal("columns"),
  }),
  z.strictObject({
    placementId: z.uuid(),
    type: z.literal("background"),
    value: z.enum(placementSurfaces),
  }),
  z.strictObject({
    device: z.enum(["desktop", "tablet", "phone"]),
    placementId: z.uuid(),
    type: z.literal("visibility"),
    visible: z.boolean(),
  }),
] as const;
// A null position is the end of the page.
const beforeRowId = z.uuid().nullable();
const operation = z.union([
  ...rowOperations,
  z.strictObject({ beforeRowId, rowId: z.uuid(), type: z.literal("move-row") }),
  z.strictObject({
    beforeRowId,
    section: z.enum(startingSections),
    type: z.literal("add-section"),
  }),
]);

export const pageCreateWire = z.strictObject({
  ...copy,
  kind: z.literal("page-create"),
  layout: z.enum(startingLayouts),
  sections: z.array(z.enum(startingSections)).min(1).max(startingSections.length),
});
export const pageEditWire = z.strictObject({
  ...copy,
  kind: z.literal("page-edit"),
  operations: z.array(operation).min(1).max(12),
});
/** What one selected row allows. It can neither move nor gain neighbours. */
export const rowEditWire = pageEditWire.extend({
  operations: z.array(z.union(rowOperations)).min(1).max(12),
});

export const pageLayoutInput = z.strictObject({
  prompt: z.string().trim().min(1).max(4000),
  requestId: pageForgeIdSchema,
  revision: z.int().nonnegative(),
  rowId: pageForgeIdSchema.optional(),
});
type Failure = { error: "unavailable" | "changed" | "quota" };
export type PageLayoutProposal = {
  before: Page;
  after: Page;
  summary: string;
  missingFacts: string[];
  ticket: string;
  requestId: string;
  rowId?: string;
};
export type PageLayoutAssistant = {
  propose(input: z.output<typeof pageLayoutInput>): Promise<PageLayoutProposal | Failure>;
  accept(ticket: string): Promise<{ page: Page } | Failure>;
};

function selectedRows(page: Page, rowId?: string) {
  const rows = page.document.groups;
  if (!rowId) return rows;
  const row = rows.find((item) => item.id === rowId);
  if (!row) throw new RangeError("The selected row no longer exists");
  return [row];
}

/** No authored prose, links, media URLs or unselected rows go to the layout provider. */
export function pageLayoutOutline(page: Page, rowId?: string) {
  const kinds = new Map(
    page.sections.map(({ id, document }) => [
      id,
      document.kind === "composition"
        ? (startingSections.find(
            (name) =>
              name === document.name ||
              name.toLowerCase().replaceAll(" ", "-") === document.preset?.key,
          ) ?? document.kind)
        : document.kind,
    ]),
  );
  return selectedRows(page, rowId).map(({ id, slots, pinSlotId, width, gap, leftPercent }) => ({
    gap,
    id,
    leftPercent,
    pinSlotId,
    slots: slots.map(({ id, placements }) => ({
      id,
      placements: placements.map(({ id, sectionId, presentation, visibility }) => ({
        id,
        kind: kinds.get(sectionId),
        padding: presentation.padding,
        surface: presentation.surface,
        visibility,
      })),
    })),
    width,
  }));
}

type RowOperation = z.output<(typeof rowOperations)[number]>;
type Row = Page["document"]["groups"][number];

function twoColumns(row: Row) {
  if (row.slots.length !== 2) throw new RangeError("Choose a two-column row");
}

function rowEdit(rows: Row[], op: Extract<RowOperation, { rowId: string }>): GroupEdit {
  const row = rows.find((item) => item.id === op.rowId);
  if (!row) throw new RangeError("Row outside the selected scope");
  const layout = (changes: Extract<GroupEdit, { type: "layout" }>["changes"]): GroupEdit => ({
    changes,
    rowId: row.id,
    type: "layout",
  });
  if (op.type === "gap") return layout({ gap: op.value });
  if (op.type === "width") return layout({ width: op.value });
  twoColumns(row);
  if (op.type === "columns") return layout({ leftPercent: op.leftPercent });
  if (op.slotId !== null && !row.slots.some((slot) => slot.id === op.slotId))
    throw new RangeError("Select a column in this row");
  return layout({ pinSlotId: op.slotId ?? undefined });
}

function placementEdit(rows: Row[], op: Extract<RowOperation, { placementId: string }>): GroupEdit {
  const placement = rows
    .flatMap((row) => row.slots)
    .flatMap((slot) => slot.placements)
    .find((item) => item.id === op.placementId);
  if (!placement) throw new RangeError("Placement outside the selected scope");
  if (op.type === "visibility")
    return {
      placementId: placement.id,
      type: "visibility",
      visibility: { ...placement.visibility, [op.device]: op.visible },
    };
  const changes = op.type === "background" ? { surface: op.value } : { padding: op.value };
  return { changes, placementId: placement.id, type: "presentation" };
}

function toManualEdit(
  page: Page,
  rowId: string | undefined,
  op: Exclude<z.output<typeof operation>, { type: "add-section" }>,
): GroupEdit {
  if (op.type === "move-row") {
    if (rowId) throw new RangeError("Choose the entire page to move rows");
    return { beforeId: op.beforeRowId ?? undefined, rowId: op.rowId, type: "moveRow" };
  }
  const rows = selectedRows(page, rowId);
  return "rowId" in op ? rowEdit(rows, op) : placementEdit(rows, op);
}

type Addition = { group: Page["document"]["groups"][number]; sections: Page["sections"] };

function newRow(title: string, section: (typeof startingSections)[number]): Addition {
  const { design } = createStartingLayout(title, { layout: "single", sections: [section] });
  const [group] = design.document.groups;
  if (!group) throw new RangeError("Unavailable starting section");
  return { group, sections: design.sections };
}

function additionAt(start: Page, index: number): Addition {
  const group = start.document.groups[index];
  if (!group) throw new RangeError("Missing reviewed section");
  const ids = new Set(group.slots.flatMap((slot) => slot.placements.map((p) => p.sectionId)));
  return { group, sections: start.sections.filter((section) => ids.has(section.id)) };
}

function createPage(before: Page, raw: unknown, reviewedStart?: Page) {
  const plan = pageCreateWire.parse(raw);
  const { layout, sections } = plan;
  const start =
    reviewedStart ?? createStartingLayout(before.document.title, { layout, sections }).design;
  const after = applyGroupEdits(
    before,
    start.document.groups.map((_, index) => ({
      ...additionAt(start, index),
      type: "insertGroup" as const,
    })),
  );
  return { after, plan, start: after };
}

function editPage(before: Page, rowId: string | undefined, raw: unknown, reviewedStart?: Page) {
  const plan = pageEditWire.parse(raw);
  const added: Addition[] = [];
  let after = before;
  for (const op of plan.operations) {
    if (op.type !== "add-section") {
      after = applyGroupEdits(after, [toManualEdit(after, rowId, op)]);
      continue;
    }
    if (rowId) throw new RangeError("Choose the entire page to add a section");
    // A reviewed section keeps its IDs, so the accepted page is the one the owner saw.
    const addition = reviewedStart
      ? additionAt(reviewedStart, added.length)
      : newRow(before.document.title, op.section);
    added.push(addition);
    after = applyGroupEdits(after, [
      { ...addition, beforeId: op.beforeRowId ?? undefined, type: "insertGroup" },
    ]);
  }
  const start: Page | undefined = added.length
    ? {
        document: { ...before.document, groups: added.map(({ group }) => group) },
        sections: added.flatMap(({ sections }) => sections),
      }
    : undefined;
  return { after, plan, start };
}

/** Apply only the manual editor's closed command set to a private copy. */
export function reviewPageLayout(
  source: Page,
  rowId: string | undefined,
  raw: unknown,
  reviewedStart?: Page,
) {
  const before = pageForgePageDraftSchema.parse(source);
  const creating = !before.document.groups.length && !rowId;
  const result = creating
    ? createPage(before, raw, reviewedStart)
    : editPage(before, rowId, raw, reviewedStart);
  if (JSON.stringify(before) === JSON.stringify(result.after))
    throw new RangeError("No changes to review");
  return { before, ...result };
}
