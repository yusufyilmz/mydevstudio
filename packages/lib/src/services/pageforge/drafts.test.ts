import { beforeEach, describe, expect, it, vi } from "vitest";

import { createHistory, recordChange, redo, undo } from "@internal/pageforge/sections";
import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import type { PageForgeBuilderRecord } from "@internal/types/page";
import { AuthAccessError } from "@mystudio/services/auth";

import { getPageForgeDrafts } from "./drafts";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  getUser: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("../../db/clients/server", () => ({
  createClient: async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.from,
    rpc: mocks.rpc,
  }),
}));

const template = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "product-launch@1",
  title: "Synthetic site",
});
const page = template.pages[0]!;
const scope = { pageId: page.id, siteId: "site" };
const edit = {
  expectedRevision: 2,
  operations: [{ layout: "flow", relocateAside: true, type: "layout" } as const],
  requestId: "10000000-0000-4000-8000-000000000003",
};

function query<T>(data: T) {
  return {
    eq: vi.fn().mockReturnThis(),
    is: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
    select: vi.fn().mockReturnThis(),
  };
}

function pageQuery() {
  return query({
    document: page.document,
    revision: 2,
    site_sections: page.sections,
    slug: page.slug,
  });
}

function groupedDesign(
  body = "Moved",
  slot: "left" | "right" = "right",
): Extract<PageForgeBuilderRecord, { kind: "page" }> {
  const id = (n: number) => `20000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
  const placement = {
    id: id(1),
    presentation: {
      surface: "plain",
      theme: { brand: "copper" },
      variant: "composition",
      width: "contained",
    },
    sectionId: id(2),
    visible: false,
  } as const;
  const slots = [
    { id: id(3), placements: slot === "left" ? [placement] : [] },
    { id: id(4), placements: slot === "right" ? [placement] : [] },
  ];
  return {
    kind: "page",
    page: {
      document: { groups: [{ id: id(5), slots }], schemaVersion: 2, title: "Work" },
      sections: [
        {
          document: {
            content: [{ body, id: id(6), kind: "text" }],
            kind: "composition",
            schemaVersion: 2,
          },
          id: placement.sectionId,
        },
      ],
    },
    schemaVersion: 1,
  };
}

const designWrite = {
  basePageRevision: 2,
  expectedRevision: 4,
  record: groupedDesign(),
  recordId: page.id,
  siteId: "10000000-0000-4000-8000-000000000022",
};
const savedDesign = { basePageRevision: 2, record: groupedDesign(), revision: 5 };

describe("PageForge draft service", () => {
  it("checks custom template scope and sends exactly one revision-guarded write", async () => {
    const drafts = await getPageForgeDrafts();
    const key = {
      expectedRevision: 2,
      kind: "page-template" as const,
      pageId: page.id,
      recordId: edit.requestId,
      siteId: designWrite.siteId,
    };
    const template = {
      kind: key.kind,
      name: "Article",
      page: groupedDesign().page,
      schemaVersion: 1 as const,
    };
    mocks.rpc.mockResolvedValueOnce({ data: 3, error: null });
    expect(await drafts.manageDefinition(key, template)).toBe(3);
    expect(mocks.rpc).toHaveBeenCalledWith("pageforge_manage_definition", {
      expected_revision: 2,
      payload: template,
      record_kind: key.kind,
      target_id: key.recordId,
      target_page: key.pageId,
      target_site: key.siteId,
    });
    await expect(
      drafts.manageDefinition({ ...key, kind: "section-template" }, template),
    ).rejects.toMatchObject({ code: "22023" });
    expect(mocks.rpc).toHaveBeenCalledOnce();
  });

  it("sends a starter design to the function that records it as a sample", async () => {
    const drafts = await getPageForgeDrafts();
    const write = { ...designWrite, expectedRevision: 0 };
    mocks.rpc.mockResolvedValueOnce({ data: 1, error: null });
    await expect(drafts.saveStarterDesign(write)).resolves.toBe(1);
    expect(mocks.rpc).toHaveBeenCalledExactlyOnceWith("pageforge_save_starter_design", {
      base_page_revision: 2,
      payload: write.record,
      target_page: page.id,
      target_site: write.siteId,
    });
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "PGRST202" } });
    await expect(drafts.saveStarterDesign(write)).rejects.toMatchObject({ code: "PGRST202" });
    // The write schema stops a page without its source revision before any call.
    await expect(drafts.saveStarterDesign({ ...write, basePageRevision: null })).rejects.toThrow();
    expect(mocks.rpc).toHaveBeenCalledTimes(2);
  });

  it("guards a theme update with both the owner and the complete previously read settings", async () => {
    const drafts = await getPageForgeDrafts();
    const settings = {
      homePageId: null,
      navigation: [],
      schemaVersion: 1 as const,
      theme: "system" as const,
      title: "Luna",
    };
    const update = { ...query(null), update: vi.fn().mockReturnThis() };
    mocks.from.mockReturnValueOnce(update);
    await expect(
      drafts.updateSiteSettings(
        "fixture-site",
        { ...settings, appearance: { theme: "canopy" } },
        settings,
      ),
    ).rejects.toMatchObject({ code: "40001" });
    expect(update.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(update.eq).toHaveBeenCalledWith("id", "fixture-site");
    expect(update.eq).toHaveBeenCalledWith("settings", JSON.stringify(settings));
    expect(update.is).toHaveBeenCalledWith("archived_at", null);
  });

  it("requires the exact-path operation for a custom slug even without a starting design", async () => {
    const drafts = await getPageForgeDrafts();
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "22023" } });
    await expect(
      drafts.createTitledPage(
        designWrite.siteId,
        "Book",
        "my-book",
        edit.requestId,
        undefined,
        true,
      ),
    ).rejects.toMatchObject({ code: "22023" });
    expect(mocks.rpc).toHaveBeenCalledOnce();
    expect(mocks.rpc).toHaveBeenCalledWith(
      "pageforge_allocate",
      expect.objectContaining({ operation: "titled-path" }),
    );
  });

  it("binds the tab recovery namespace to the confirmed account and sign-in", async () => {
    const owner = (await getPageForgeDrafts()).recoveryOwner;
    expect(owner).toMatch(/^[a-f0-9]{64}$/);
    expect((await getPageForgeDrafts()).recoveryOwner).toBe(owner);
    for (const change of [{ id: "another" }, { last_sign_in_at: "2026-01-03T00:00:00Z" }]) {
      mocks.getUser.mockResolvedValueOnce({
        data: { user: { email_confirmed_at: "2026-01-01T00:00:00Z", id: "owner", ...change } },
        error: null,
      });
      expect((await getPageForgeDrafts()).recoveryOwner).not.toBe(owner);
    }
  });

  it("keeps the setup namespace across sign-ins but apart between accounts", async () => {
    const owner = (await getPageForgeDrafts()).setupOwner;
    expect(owner).toMatch(/^[a-f0-9]{64}$/);
    const confirmed = { email_confirmed_at: "2026-01-01T00:00:00Z", id: "owner" };
    mocks.getUser.mockResolvedValueOnce({
      data: { user: { ...confirmed, last_sign_in_at: "2026-01-03T00:00:00Z" } },
      error: null,
    });
    expect((await getPageForgeDrafts()).setupOwner).toBe(owner);
    mocks.getUser.mockResolvedValueOnce({
      data: { user: { ...confirmed, id: "another" } },
      error: null,
    });
    expect((await getPageForgeDrafts()).setupOwner).not.toBe(owner);
  });

  it("validates private builder records on both sides of the owner RPC", async () => {
    const service = await getPageForgeDrafts();
    const key = { recordId: page.id, siteId: "10000000-0000-4000-8000-000000000022" };
    const record: PageForgeBuilderRecord = {
      kind: "page",
      page: { document: { groups: [], schemaVersion: 2, title: "Sample" }, sections: [] },
      schemaVersion: 1,
    };
    const input = { ...key, basePageRevision: 1, expectedRevision: 0, record };
    await expect(service.saveBuilderRecord({ ...input, basePageRevision: null })).rejects.toThrow();
    expect(mocks.rpc).not.toHaveBeenCalled();
    mocks.rpc.mockResolvedValueOnce({ data: 1, error: null });
    expect(await service.saveBuilderRecord(input)).toBe(1);
    expect(mocks.rpc).toHaveBeenCalledWith("pageforge_save_builder_record", {
      base_page_revision: 1,
      expected_revision: 0,
      payload: record,
      target_id: page.id,
      target_site: key.siteId,
    });
    mocks.rpc.mockResolvedValueOnce({
      data: { basePageRevision: 1, record: { ...record, schemaVersion: 9 }, revision: 1 },
      error: null,
    });
    await expect(service.readBuilderRecord({ ...key, kind: "page" })).rejects.toThrow();
  });
  it("refuses to overwrite a newer stored design even with its revision", async () => {
    const service = await getPageForgeDrafts();
    const key = { recordId: page.id, siteId: "10000000-0000-4000-8000-000000000022" };
    const record: PageForgeBuilderRecord = {
      kind: "page",
      page: { document: { groups: [], schemaVersion: 2, title: "Sample" }, sections: [] },
      schemaVersion: 1,
    };
    mocks.rpc.mockResolvedValueOnce({
      data: { basePageRevision: 1, record: { ...record, schemaVersion: 3 }, revision: 4 },
      error: null,
    });
    await expect(
      service.saveBuilderRecord({ ...key, basePageRevision: 1, expectedRevision: 4, record }),
    ).rejects.toThrow();
    expect(mocks.rpc.mock.calls.map(([name]) => name)).toEqual(["pageforge_read_builder_record"]);
  });

  it("recovers a lost grouped save response without writing a second revision", async () => {
    const service = await getPageForgeDrafts();
    const source = pageQuery();
    mocks.from.mockReturnValueOnce(source);
    mocks.rpc.mockResolvedValueOnce({ data: savedDesign, error: null });
    const record = groupedDesign();
    // Reset settings are omitted from the JSON stored by the RPC.
    record.page.document.theme = undefined;
    await expect(service.saveBuilderRecord({ ...designWrite, record })).resolves.toBe(5);
    expect(mocks.rpc).toHaveBeenCalledExactlyOnceWith("pageforge_read_builder_record", {
      record_kind: "page",
      target_id: page.id,
      target_site: designWrite.siteId,
    });
    expect(source.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(source.eq).toHaveBeenCalledWith("site_id", designWrite.siteId);
    expect(source.eq).toHaveBeenCalledWith("id", page.id);
    expect(source.is).toHaveBeenCalledWith("archived_at", null);
    expect(source.is).toHaveBeenCalledWith("sites.archived_at", null);
  });

  it("rejects a stale undo and saves the whole move and section change together on undo and redo", async () => {
    const service = await getPageForgeDrafts();
    const previous = groupedDesign("Before", "left");
    const history = recordChange(createHistory(previous.page), designWrite.record.page);
    const back = undo(history);
    const restore = { ...designWrite, record: { ...designWrite.record, page: back.present } };
    mocks.rpc
      .mockResolvedValueOnce({ data: savedDesign, error: null })
      .mockResolvedValueOnce({ data: savedDesign, error: null })
      .mockResolvedValueOnce({ data: 6, error: null })
      .mockResolvedValueOnce({
        data: { ...savedDesign, record: previous, revision: 6 },
        error: null,
      })
      .mockResolvedValueOnce({ data: 7, error: null });
    await expect(service.saveBuilderRecord(restore)).rejects.toMatchObject({ code: "40001" });
    const revision = await service.saveBuilderRecord({ ...restore, expectedRevision: 5 });
    await expect(
      service.saveBuilderRecord({
        ...designWrite,
        expectedRevision: revision,
        record: { ...designWrite.record, page: redo(back).present },
      }),
    ).resolves.toBe(7);
    const writes = mocks.rpc.mock.calls.filter(
      ([name]) => name === "pageforge_save_builder_record",
    );
    expect(
      writes.map(([, { expected_revision, payload }]) => [expected_revision, payload]),
    ).toEqual([
      [5, previous],
      [6, designWrite.record],
    ]);
  });

  it.each([0, 4])(
    "recognizes an identical save racing the write at revision %i",
    async (expectedRevision) => {
      const service = await getPageForgeDrafts();
      if (expectedRevision > 0) {
        mocks.rpc.mockResolvedValueOnce({
          data: { ...savedDesign, record: groupedDesign("Before"), revision: expectedRevision },
          error: null,
        });
      }
      const revision = expectedRevision + 1;
      mocks.rpc
        .mockResolvedValueOnce({ data: null, error: { code: "40001" } })
        .mockResolvedValueOnce({ data: { ...savedDesign, revision }, error: null });
      mocks.from.mockReturnValueOnce(pageQuery());
      await expect(service.saveBuilderRecord({ ...designWrite, expectedRevision })).resolves.toBe(
        revision,
      );
      expect(
        mocks.rpc.mock.calls.filter(([name]) => name === "pageforge_save_builder_record"),
      ).toHaveLength(1);
    },
  );

  it.each([
    ["changed section", { ...savedDesign, record: groupedDesign("Changed in another tab") }],
    ["later identical draft", { ...savedDesign, revision: 6 }],
    ["different base", { ...savedDesign, basePageRevision: 3 }],
    ["missing record", null],
  ] as const)("keeps a %s in conflict after a grouped save", async (_, data) => {
    const service = await getPageForgeDrafts();
    mocks.rpc.mockResolvedValueOnce({ data, error: null });
    await expect(service.saveBuilderRecord(designWrite)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it.each([null, { revision: 3 }])(
    "rejects a replay if the source page disappeared or advanced (%j)",
    async (source) => {
      const service = await getPageForgeDrafts();
      mocks.rpc.mockResolvedValueOnce({ data: savedDesign, error: null });
      mocks.from.mockReturnValueOnce(query(source));
      await expect(service.saveBuilderRecord(designWrite)).rejects.toMatchObject({ code: "40001" });
      expect(mocks.rpc).toHaveBeenCalledTimes(1);
    },
  );

  it("preserves write errors other than revision conflicts without inferring success", async () => {
    const service = await getPageForgeDrafts();
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "P0002" } });
    await expect(
      service.saveBuilderRecord({ ...designWrite, expectedRevision: 0 }),
    ).rejects.toMatchObject({ code: "P0002" });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "2026-01-01T00:00:00Z", id: "owner" } },
      error: null,
    });
  });

  it("requires a design-aware allocation for page copies, retaining the retry receipt", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: "copy", error: null });
    const service = await getPageForgeDrafts();
    await expect(
      service.managePage("site", "duplicate", {
        pageId: "source",
        requestId: edit.requestId,
        slug: "project-copy",
        title: "Copy",
      }),
    ).resolves.toBe("copy");
    expect(mocks.rpc).toHaveBeenCalledWith(
      "pageforge_allocate",
      expect.objectContaining({
        input: { page: "source", site: "site", slug: "project-copy", title: "Copy" },
        operation: "duplicate-page",
        request_id: edit.requestId,
      }),
    );
  });

  it("sends a null handle for a private template while preserving the allocation receipt", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: "site", error: null });
    const service = await getPageForgeDrafts();
    await service.applyTemplate("product-launch@1", undefined, template, undefined, {
      id: edit.requestId,
      selection: { title: "Synthetic site" },
    });
    expect(mocks.rpc).toHaveBeenCalledWith(
      "pageforge_allocate",
      expect.objectContaining({
        input: expect.objectContaining({ handle: null }),
        operation: "template",
        request_id: edit.requestId,
      }),
    );
  });

  it("lists only the owner's active sites and distinguishes a claimed handle from a release", async () => {
    const row = { handle: "fixture", id: "site", settings: template.settings };
    const list = {
      ...query(null),
      order: vi.fn().mockResolvedValue({
        data: [
          { ...row, active_release_id: null },
          { ...row, active_release_id: "release", id: "another" },
        ],
        error: null,
      }),
    };
    mocks.from.mockReturnValueOnce(list);
    const service = await getPageForgeDrafts();
    const sites = await service.listSites();
    expect(list.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(list.is).toHaveBeenCalledWith("archived_at", null);
    expect(list.select).toHaveBeenCalledWith(expect.stringContaining("active_release_id"));
    expect(sites).toMatchObject([{ published: false }, { published: true }]);
  });

  it("rejects an unconfirmed session before reading or writing a draft", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: { id: "owner" } }, error: null });
    await expect(getPageForgeDrafts()).rejects.toBeInstanceOf(AuthAccessError);
    expect(mocks.from).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("reads grouped previews with owner and archive filters while keeping v1 edits closed", async () => {
    const document = { groups: [], schemaVersion: 2, title: "Grouped" };
    const row = { document, revision: 7, site_sections: [], slug: "about" };
    const current = query(row);
    mocks.from
      .mockReturnValueOnce(current)
      .mockReturnValueOnce(query(row))
      .mockReturnValueOnce(query(null));
    const drafts = await getPageForgeDrafts();
    await expect(drafts.readPreview(scope)).resolves.toEqual({
      content: { document, sections: [] },
      revision: 7,
      slug: "about",
    });
    expect(current.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(current.eq).toHaveBeenCalledWith("site_id", scope.siteId);
    expect(current.eq).toHaveBeenCalledWith("id", scope.pageId);
    expect(current.is).toHaveBeenCalledWith("archived_at", null);
    expect(current.is).toHaveBeenCalledWith("sites.archived_at", null);
    await expect(drafts.saveEdits(scope, edit)).rejects.toThrow();
    await expect(drafts.readPreview(scope)).resolves.toBeNull();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("lists legacy and grouped titles but rejects unknown page formats", async () => {
    const list = (version: number) => ({
      ...query(null),
      is: vi.fn().mockResolvedValue({
        data: [
          page,
          {
            document: { groups: [], schemaVersion: version, title: "Grouped" },
            id: "new",
            slug: "grouped",
          },
        ],
        error: null,
      }),
      order: vi.fn().mockReturnThis(),
    });
    mocks.from.mockReturnValueOnce(list(2)).mockReturnValueOnce(list(3));
    const drafts = await getPageForgeDrafts();
    await expect(drafts.listPages(scope.siteId)).resolves.toMatchObject([
      { title: page.document.title },
      { title: "Grouped" },
    ]);
    await expect(drafts.listPages(scope.siteId)).rejects.toThrow();
  });

  it("uses the verified owner for both draft reads and revision retries", async () => {
    const current = pageQuery();
    const saved = query({ request: { operations: edit.operations }, revision: 3 });
    mocks.from.mockReturnValueOnce(current).mockReturnValueOnce(saved);
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, edit)).resolves.toEqual({ revision: 3 });
    expect(current.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(saved.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("marks companion writes for the database guard and replays the same request safely", async () => {
    const request = { operations: edit.operations, source: "companion" };
    mocks.from
      .mockReturnValueOnce(pageQuery())
      .mockReturnValueOnce(query(null))
      .mockReturnValueOnce(pageQuery())
      .mockReturnValueOnce(query({ request, revision: 3 }));
    mocks.rpc.mockResolvedValueOnce({ data: { revision: 3 }, error: null });
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, edit, "companion")).resolves.toEqual({ revision: 3 });
    expect(mocks.rpc).toHaveBeenCalledWith(
      "save_site_page",
      expect.objectContaining({ edit_request: request, expected_revision: 2 }),
    );
    await expect(drafts.saveEdits(scope, edit, "companion")).resolves.toEqual({ revision: 3 });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });

  it("rejects a stale edit before the atomic database write", async () => {
    mocks.from.mockReturnValueOnce(pageQuery()).mockReturnValueOnce(query(null));
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, { ...edit, expectedRevision: 1 })).rejects.toMatchObject({
      code: "40001",
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
