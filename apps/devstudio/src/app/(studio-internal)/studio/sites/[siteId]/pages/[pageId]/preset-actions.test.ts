import { beforeEach, describe, expect, it, vi } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { archivePreset, listPresets, loadPreset, savePreset } from "./preset-actions";

const mocks = vi.hoisted(() => ({
  listAssets: vi.fn(),
  listPages: vi.fn(),
  listPresets: vi.fn(),
  manageDefinition: vi.fn(),
  readBuilderRecord: vi.fn(),
  saveBuilderRecord: vi.fn(),
}));
vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => mocks,
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => mocks,
}));

const id = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const siteId = id(1);
const pageId = id(2);
const scope = { pageId, siteId };
const section = pageForgeSectionDraftSchema.parse({
  document: {
    content: [
      {
        children: [
          { id: id(5), kind: "media", media: { alt: "Poster", assetId: id(6) } },
          {
            id: id(7),
            items: [{ destination: { nodeId: id(5), type: "node" }, id: id(8), label: "Back" }],
            kind: "links",
          },
        ],
        id: id(4),
        kind: "group",
        layout: "stack",
      },
    ],
    kind: "composition",
    schemaVersion: 2,
    theme: { mode: "light" },
  },
  id: id(3),
});
const choice = { id: id(9), kind: "group-template" as const, name: "Gallery", revision: 1 };
const record = { kind: choice.kind, name: choice.name, schemaVersion: 1, section } as const;

describe("private site presets", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.listAssets.mockResolvedValue([{ id: id(6), status: "approved" }]);
    mocks.listPages.mockResolvedValue([{ id: pageId }]);
    mocks.listPresets.mockResolvedValue([choice]);
    mocks.readBuilderRecord.mockResolvedValue({ record, revision: 1 });
    mocks.saveBuilderRecord.mockResolvedValue(1);
  });

  it("saves only a named valid group and returns fresh nested IDs with repaired references", async () => {
    expect(await savePreset(scope, choice.id, record)).toEqual(choice);
    expect(mocks.saveBuilderRecord).toHaveBeenCalledWith({
      basePageRevision: null,
      expectedRevision: 0,
      record,
      recordId: choice.id,
      siteId,
    });
    expect(await listPresets(siteId)).toEqual([choice]);
    expect(mocks.listPresets).toHaveBeenCalledWith(siteId);
    const copy = await loadPreset(scope, choice);
    expect(mocks.readBuilderRecord).toHaveBeenCalledWith({
      kind: choice.kind,
      recordId: choice.id,
      siteId,
    });
    if (!copy || !("id" in copy)) throw new Error("Missing section");
    expect(copy?.id).not.toBe(section.id);
    expect(copy?.document.preset).toEqual({ key: choice.id, version: 1 });
    const group = copy?.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing group");
    expect(group.id).not.toBe(id(4));
    expect(group.children[0]?.id).not.toBe(id(5));
    expect(group.children[1]).toMatchObject({
      items: [{ destination: { nodeId: group.children[0]?.id } }],
    });
    expect(copy?.document.theme).toEqual({ mode: "light" });
  });
  it("pins a custom section type separately from its template and each use", async () => {
    const entry = { ...choice, definitionId: id(10), kind: "section-template", revision: 2 };
    const updated = { ...record, kind: entry.kind };
    mocks.listPresets.mockResolvedValue([entry]);
    mocks.manageDefinition.mockResolvedValue(2);
    mocks.readBuilderRecord.mockResolvedValue({ record: updated, revision: 2 });
    expect(await savePreset(scope, entry.id, updated, 1)).toEqual(entry);
    expect(mocks.manageDefinition).toHaveBeenLastCalledWith(
      { ...scope, expectedRevision: 1, kind: entry.kind, recordId: entry.id },
      updated,
    );
    const copy = await loadPreset(scope, { ...entry, definitionId: id(99) });
    if (!copy || !("id" in copy)) throw new Error("Missing section");
    expect(copy.document.sectionType).toEqual({ key: id(10), source: "custom", version: 2 });
    expect(copy.document.preset).toEqual({ key: entry.id, version: 2 });
    expect(copy.id).not.toBe(entry.id);
    mocks.manageDefinition.mockResolvedValue(3);
    expect(await archivePreset(scope, entry)).toBe(true);
    mocks.listPresets.mockResolvedValue([]);
    expect(await loadPreset(scope, entry)).toBeNull();
    expect(copy.document.sectionType?.version).toBe(2);
  });
  it("creates independent split page copies and remaps links to the current page", async () => {
    const entry = { ...choice, definitionId: id(10), kind: "page-template", sourcePageId: id(11) };
    const row = {
      id: id(12),
      pinSlotId: id(13),
      slots: [
        {
          id: id(13),
          placements: [
            {
              id: id(15),
              presentation: { surface: "plain", variant: "composition", width: "contained" },
              sectionId: section.id,
              visible: true,
            },
          ],
        },
        { id: id(14), placements: [] },
      ],
    };
    const content = structuredClone(section);
    content.document.header = {
      actions: [
        {
          destination: { pageId: id(11), type: "page" },
          id: id(16),
          kind: "button",
          label: "Home",
        },
      ],
    };
    const template = {
      kind: entry.kind,
      name: entry.name,
      page: { document: { groups: [row], schemaVersion: 2, title: "Home" }, sections: [content] },
      schemaVersion: 1,
    };
    mocks.listPresets.mockResolvedValue([entry]);
    mocks.listPages.mockResolvedValue([{ id: pageId }, { id: id(11) }]);
    mocks.readBuilderRecord.mockResolvedValue({ record: template, revision: 1 });
    const copy = await loadPreset(scope, entry);
    if (!copy || !("sections" in copy)) throw new Error("Missing page");
    expect(copy.document.pageType).toEqual({ key: id(10), source: "custom", version: 1 });
    expect(copy.document.groups[0]?.slots).toHaveLength(2);
    expect(copy.document.groups[0]?.pinSlotId).toBe(copy.document.groups[0]?.slots[0]?.id);
    expect(copy.document.groups[0]?.id).not.toBe(row.id);
    expect(copy.sections[0]?.id).not.toBe(section.id);
    expect(copy.sections[0]?.document).toMatchObject({
      header: { actions: [{ destination: { pageId } }] },
    });
    expect(content.document.header.actions?.[0]).toMatchObject({
      destination: { pageId: id(11), type: "page" },
    });
  });
  it("does not accept an unknown block or a nested section as a single-block definition", async () => {
    for (const node of [{ id: id(17), kind: "script" }, section]) {
      const bad = {
        ...record,
        kind: "section-template",
        section: { ...section, document: { ...section.document, content: [node] } },
      };
      expect(await savePreset(scope, choice.id, bad, 0)).toBeNull();
    }
    expect(mocks.manageDefinition).not.toHaveBeenCalled();
  });
  it("rejects foreign, revoked and stale selections and malformed writes", async () => {
    expect(await loadPreset(scope, { ...choice, revision: 2 })).toBeNull();
    mocks.listAssets.mockResolvedValue([{ id: id(6), status: "revoked" }]);
    expect(await loadPreset(scope, choice)).toBeNull();
    expect(await savePreset(scope, choice.id, record)).toBeNull();
    mocks.listPages.mockResolvedValue([]);
    expect(await loadPreset(scope, choice)).toBeNull();
    expect(await savePreset(scope, choice.id, { ...record, name: "" })).toBeNull();
    expect(mocks.saveBuilderRecord).not.toHaveBeenCalled();
  });
});
