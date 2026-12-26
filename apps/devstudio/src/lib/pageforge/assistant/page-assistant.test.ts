import { beforeEach, describe, expect, it, vi } from "vitest";

import { createStartingLayout, pageEditor } from "@internal/pageforge/pages";
import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { acceptPageLayout, proposePageLayout } from "./page-assistant";

const mocks = vi.hoisted(() => ({
  assets: vi.fn(),
  bill: vi.fn(),
  layout: vi.fn(),
  page: vi.fn(),
  read: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/env", () => ({ env: { SUPABASE_SERVICE_ROLE_KEY: "local-layout-test" } }));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({
    listPages: async () => [],
    readBuilderRecord: mocks.read,
    readPage: mocks.page,
  }),
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ listAssets: mocks.assets }),
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowStudioAssistant: async () => true }));
vi.mock("@/lib/billing/server", () => ({
  createPremiumUsage: () => ({
    cancel: vi.fn(),
    finish: vi.fn(async () => undefined),
    reserve: mocks.bill,
  }),
  premiumAiConfigured: () => true,
}));
vi.mock("@internal/assistant/pageforge-proposal", () => ({
  PageForgeProposalModel: class {
    pageLayout = mocks.layout;
  },
}));

const id = () => crypto.randomUUID();
const owner = id();
const scope = { base: 2, pageId: id(), siteId: id() };
const base = {
  document: { layout: "flow", placements: [], schemaVersion: 1, title: "Studio" },
  revision: 2,
  sections: [],
  slug: "studio",
};
const { design } = createStartingLayout("Studio", {
  layout: "split",
  sections: ["Profile", "Work"],
});
pageEditor.insertPageSection(
  design,
  pageForgeSectionDraftSchema.parse(
    createStartingLayout("More", { layout: "single", sections: ["Contact"] }).design.sections[0],
  ),
);
const row = design.document.groups[0]!;
const profile = row.slots[0]!;
const work = row.slots[1]!.placements[0]!;
const contact = design.document.groups[1]!.slots[0]!.placements[0]!;
const input = {
  prompt: "Pin profile and tighten work",
  requestId: id(),
  revision: 3,
  rowId: row.id,
};
const snapshot = {
  basePageRevision: scope.base,
  record: { kind: "page", page: design },
  revision: 3,
};
const edit = {
  kind: "page-edit",
  missingFacts: [],
  operations: [
    { rowId: row.id, slotId: profile.id, type: "pin" },
    { placementId: work.id, type: "padding", value: "tight" },
    { device: "phone", placementId: work.id, type: "visibility", visible: false },
  ],
  summary: "Update the split",
};

describe("Page layout assistant", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile" }),
      user: { id: owner },
    });
    mocks.page.mockResolvedValue(base);
    mocks.read.mockResolvedValue(snapshot);
    mocks.assets.mockResolvedValue([]);
    mocks.bill.mockResolvedValue(true);
    mocks.layout.mockResolvedValue(edit);
  });

  it("only sends the selected row outline and replays manual edits without touching Contact", async () => {
    const review = await proposePageLayout(scope, input);
    const sent = JSON.stringify(mocks.layout.mock.calls[0]?.[1]);
    expect(sent).toContain(work.id);
    expect(sent).not.toContain(contact.id);
    expect(sent).not.toContain("Mira Sato");
    expect(review.before).toEqual(design);
    const manual = pageEditor.applyGroupEdits(design, [
      { changes: { pinSlotId: profile.id }, rowId: row.id, type: "layout" },
      { changes: { padding: "tight" }, placementId: work.id, type: "presentation" },
      { placementId: work.id, type: "visibility", visibility: { phone: false } },
    ]);
    expect(review.after).toEqual(manual);
    expect(review.after.sections).toEqual(design.sections);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(manual);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(manual);
    expect(mocks.bill).toHaveBeenCalledOnce();
    expect(mocks.layout).toHaveBeenCalledOnce();
  });

  it("withholds private section labels and custom preset keys from the provider", async () => {
    const privateDraft = structuredClone(snapshot);
    const section = privateDraft.record.page.sections[0]!;
    if (section.document.kind !== "composition") throw new Error("Expected a catalog section");
    section.document.name = "Private draft label";
    section.document.preset = { key: "private-organization", version: 1 };
    mocks.read.mockResolvedValue(privateDraft);
    await proposePageLayout(scope, input);
    expect(JSON.stringify(mocks.layout.mock.calls)).not.toContain("Private draft label");
    expect(JSON.stringify(mocks.layout.mock.calls)).not.toContain("private-organization");
  });

  it("requires a fresh review if the selected split disappeared even without a new revision", async () => {
    const review = await proposePageLayout(scope, input);
    const replacement = structuredClone(snapshot);
    replacement.record.page.document.groups[0]!.id = id();
    mocks.read.mockResolvedValue(replacement);
    await expect(acceptPageLayout(scope, review.ticket)).rejects.toMatchObject({ code: "40001" });
  });

  it("rejects a mismatched saved adapter before reserving quota", async () => {
    mocks.read.mockResolvedValue({ ...snapshot, record: { kind: "section" } });
    await expect(proposePageLayout(scope, { ...input, rowId: undefined })).rejects.toMatchObject({
      code: "40001",
    });
    expect(mocks.bill).not.toHaveBeenCalled();
  });

  it("requires another review when a referenced image is revoked", async () => {
    const source = structuredClone(snapshot);
    const assetId = id();
    source.record.page.document.groups[0]!.backgroundAssetId = assetId;
    mocks.assets.mockResolvedValue([{ id: assetId, status: "approved" }]);
    mocks.read.mockResolvedValue(source);
    const review = await proposePageLayout(scope, input);
    mocks.assets.mockResolvedValue([{ id: assetId, status: "revoked" }]);
    await expect(acceptPageLayout(scope, review.ticket)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.bill).toHaveBeenCalledOnce();
  });

  it("does not reserve quota on forged schema, registry or authority fields", async () => {
    for (const extra of [
      { schemaVersion: 3 },
      { registryVersion: 9 },
      { ownerId: id() },
      { commands: [] },
    ]) {
      await expect(proposePageLayout(scope, { ...input, ...extra })).rejects.toThrow();
    }
    expect(mocks.bill).not.toHaveBeenCalled();
  });

  it("creates an editable layout on a blank page and retains the exact reviewed IDs on retries", async () => {
    mocks.read.mockResolvedValue(null);
    mocks.layout.mockResolvedValue({
      kind: "page-create",
      layout: "cover",
      missingFacts: ["Real service descriptions"],
      sections: ["Hero", "Services"],
      summary: "Start with a cover",
    });
    const review = await proposePageLayout(scope, {
      prompt: "Cover",
      requestId: id(),
      revision: 0,
    });
    expect(review.after.document.groups[0]).toMatchObject({ minHeight: "full", width: "bleed" });
    expect(review.after.sections).toHaveLength(2);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(review.after);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(review.after);
    expect(mocks.bill).toHaveBeenCalledOnce();
  });

  const wholePage = {
    prompt: "Put contact first and add questions",
    requestId: id(),
    revision: 3,
  };
  const [top, bottom] = design.document.groups;
  const reorder = {
    kind: "page-edit",
    missingFacts: ["Answers to common questions"],
    operations: [
      { beforeRowId: top!.id, rowId: bottom!.id, type: "move-row" },
      { beforeRowId: null, section: "FAQ", type: "add-section" },
    ],
    summary: "Lead with contact and answer questions",
  };

  it("reorders rows and adds a missing section as one reviewed change", async () => {
    mocks.layout.mockResolvedValue(reorder);
    const review = await proposePageLayout(scope, wholePage);
    const rows = review.after.document.groups;
    expect(rows.map((item) => item.id)).toEqual([bottom!.id, top!.id, expect.any(String)]);
    expect(review.after.sections).toHaveLength(design.sections.length + 1);
    // The sections the page already had are untouched.
    expect(review.after.sections.slice(0, design.sections.length)).toEqual(design.sections);
    expect(review.missingFacts).toEqual(["Answers to common questions"]);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(review.after);
    expect(await acceptPageLayout(scope, review.ticket)).toEqual(review.after);
    expect(mocks.bill).toHaveBeenCalledOnce();
  });

  it("balances columns and changes a background within the selected row only", async () => {
    mocks.layout.mockResolvedValue({
      ...edit,
      operations: [
        { leftPercent: 60, rowId: row.id, type: "columns" },
        { placementId: work.id, type: "background", value: "muted" },
      ],
    });
    const review = await proposePageLayout(scope, input);
    const [changedRow, ...others] = review.after.document.groups;
    expect(changedRow?.leftPercent).toBe(60);
    expect(changedRow?.slots[1]?.placements[0]?.presentation.surface).toBe("muted");
    expect(others).toEqual(design.document.groups.slice(1));
    expect(review.after.sections).toEqual(design.sections);
    expect(JSON.stringify(mocks.layout.mock.calls[0]?.[1])).toContain('"surface":"plain"');
  });

  it("does not balance a row that has one column", async () => {
    const single = design.document.groups[1]!;
    mocks.layout.mockResolvedValue({
      ...edit,
      operations: [{ leftPercent: 60, rowId: single.id, type: "columns" }],
    });
    await expect(proposePageLayout(scope, { ...input, rowId: single.id })).rejects.toThrow(
      RangeError,
    );
  });

  it("refuses to move or add rows when only one row was selected", async () => {
    mocks.layout.mockResolvedValue(reorder);
    await expect(proposePageLayout(scope, { ...wholePage, rowId: top!.id })).rejects.toThrow(
      RangeError,
    );
  });

  it("rejects foreign, expired, tampered, moved and stale reviews", async () => {
    const { ticket } = await proposePageLayout(scope, input);
    mocks.workspace.mockResolvedValueOnce({ user: { id: id() } });
    await expect(acceptPageLayout(scope, ticket)).rejects.toMatchObject({ code: "40001" });
    await expect(acceptPageLayout({ ...scope, pageId: id() }, ticket)).rejects.toMatchObject({
      code: "40001",
    });
    await expect(acceptPageLayout(scope, `${ticket}x`)).rejects.toMatchObject({ code: "40001" });
    mocks.read.mockResolvedValueOnce({ ...snapshot, revision: 4 });
    await expect(acceptPageLayout(scope, ticket)).rejects.toMatchObject({ code: "40001" });
    mocks.read.mockResolvedValueOnce({
      ...snapshot,
      record: {
        kind: "page",
        page: { ...design, document: { ...design.document, title: "Changed" } },
      },
    });
    await expect(acceptPageLayout(scope, ticket)).rejects.toMatchObject({ code: "40001" });
    const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 60 * 60 * 1000);
    try {
      await expect(acceptPageLayout(scope, ticket)).rejects.toMatchObject({ code: "40001" });
    } finally {
      clock.mockRestore();
    }
  });

  it("checks source and resource eligibility before metering and after the provider returns", async () => {
    const foreign = structuredClone(snapshot);
    foreign.record.page.document.groups[0]!.backgroundAssetId = id();
    mocks.read.mockResolvedValueOnce(foreign);
    await expect(proposePageLayout(scope, input)).rejects.toThrow();
    await expect(proposePageLayout(scope, { ...input, rowId: id() })).rejects.toThrow();
    expect(mocks.bill).not.toHaveBeenCalled();
    mocks.read.mockResolvedValueOnce(snapshot).mockResolvedValueOnce({ ...snapshot, revision: 4 });
    await expect(proposePageLayout(scope, input)).rejects.toMatchObject({ code: "40001" });
  });

  it.each([
    { placementId: contact.id, type: "padding", value: "none" },
    { rowId: row.id, slotId: id(), type: "pin" },
    { type: "html", value: "invalid" },
    { assetId: id(), rowId: row.id, type: "width", value: "bleed" },
  ])("rejects the entire batch for an unsupported or out-of-scope edit %j", async (bad) => {
    mocks.layout.mockResolvedValue({ ...edit, operations: [...edit.operations, bad] });
    await expect(proposePageLayout(scope, input)).rejects.toThrow();
    expect(row.pinSlotId).toBeUndefined();
  });
});
