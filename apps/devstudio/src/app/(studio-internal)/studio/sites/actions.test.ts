import { fileURLToPath } from "node:url";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { logger } from "@internal/utils/logger";

import {
  addSimplePage,
  addStarterPage,
  applyStarter,
  claimSiteHandle,
  createPageFromTitle,
  createSite,
  manageSitePage,
  saveSiteSettings,
} from "./actions";

const mocks = vi.hoisted(() => ({
  applyTemplate: vi.fn(),
  requireBuilder: vi.fn(),
  uploadAsset: vi.fn(),
}));

vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ uploadAsset: mocks.uploadAsset }),
}));

vi.mock("@/lib/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: mocks.requireBuilder,
}));

vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));

const appRoot = fileURLToPath(new URL("../../../../../", import.meta.url));
const requestId = "10000000-0000-4000-8000-000000000003";
const key = "agency@1";

function starterForm() {
  const form = new FormData();
  form.set("title", "Fictional studio");
  form.set("handle", "fixture-agency");
  form.set("requestId", requestId);
  form.append("page", "intro");
  form.append("page", "work");
  form.set("home", "work");
  return form;
}

describe("Site Builder duplication", () => {
  it.each(["40001", "22023"])(
    "returns a recovery message when a design cannot be copied (%s)",
    async (code) => {
      const siteId = "10000000-0000-4000-8000-000000000001";
      const pageId = "10000000-0000-4000-8000-000000000002";
      const managePage = vi.fn().mockRejectedValue(new PageForgePersistenceError(code));
      mocks.requireBuilder.mockResolvedValue({ managePage });
      const form = new FormData();
      form.set("requestId", "10000000-0000-4000-8000-000000000003");
      form.set("title", "Field notes");
      form.set("slug", "field-notes");
      await expect(manageSitePage(siteId, "duplicate", pageId, form)).rejects.toMatchObject({
        digest: expect.stringContaining(`/studio/sites/${siteId}?error=copyUnavailable;`),
      });
      expect(managePage).toHaveBeenCalledTimes(1);
    },
  );
});

describe("Site Builder rename", () => {
  it("returns to the current editor on a conflict without retrying an unguarded rename", async () => {
    const siteId = "10000000-0000-4000-8000-000000000001";
    const pageId = "10000000-0000-4000-8000-000000000002";
    const managePage = vi.fn().mockRejectedValue(new PageForgePersistenceError("40001"));
    mocks.requireBuilder.mockResolvedValue({
      managePage,
      readBuilderRecord: async () => ({ basePageRevision: 7, revision: 3 }),
      readPreview: async () => ({ revision: 7 }),
    });
    const form = new FormData();
    form.set("title", "Field notes");
    form.set("slug", "field-notes");
    await expect(manageSitePage(siteId, "rename", pageId, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId};`),
    });
    expect(managePage).toHaveBeenCalledTimes(1);
  });

  it.each([null, { basePageRevision: 7, revision: 3 }])(
    "guards the page and any saved design against a concurrent edit (%j)",
    async (design) => {
      const siteId = "10000000-0000-4000-8000-000000000001";
      const pageId = "10000000-0000-4000-8000-000000000002";
      const managePage = vi.fn().mockResolvedValue(pageId);
      const readBuilderRecord = vi.fn().mockResolvedValue(design);
      const readPreview = vi.fn().mockResolvedValue({ revision: 7 });
      mocks.requireBuilder.mockResolvedValue({ managePage, readBuilderRecord, readPreview });
      const form = new FormData();
      form.set("title", "Field notes");
      form.set("slug", "field-notes");
      await expect(manageSitePage(siteId, "rename", pageId, form)).rejects.toMatchObject({
        digest: expect.stringContaining(`/studio/sites/${siteId};`),
      });
      expect(readPreview).toHaveBeenCalledWith({ pageId, siteId });
      expect(readBuilderRecord).toHaveBeenCalledWith({ kind: "page", recordId: pageId, siteId });
      expect(managePage).toHaveBeenCalledExactlyOnceWith(siteId, "rename", {
        expectedBuilderRevision: design?.revision,
        expectedRevision: 7,
        pageId,
        slug: "field-notes",
        title: "Field notes",
      });
    },
  );
});

describe("Private destinations", () => {
  const siteId = "10000000-0000-4000-8000-000000000001";
  const pageId = "10000000-0000-4000-8000-000000000002";
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("creates a homepage without claiming a public handle", async () => {
    const createFirstPage = vi.fn().mockResolvedValue({ pageId, siteId });
    mocks.requireBuilder.mockResolvedValue({ createFirstPage });
    const form = starterForm();
    form.set("handle", "  ");
    await expect(createSite(form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId};`),
    });
    expect(createFirstPage).toHaveBeenCalledWith(
      "Fictional studio",
      "home",
      expect.any(String),
      requestId,
    );
  });

  it("accepts a template without a handle but rejects a non-empty reserved handle", async () => {
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate });
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = starterForm();
    form.set("handle", "studio");
    await expect(applyStarter(key, null, form)).resolves.toBe("handle");
    expect(mocks.applyTemplate).not.toHaveBeenCalled();
    form.delete("handle");
    await expect(applyStarter(key, null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId};`),
    });
    expect(mocks.applyTemplate).toHaveBeenCalledWith(
      key,
      undefined,
      expect.any(Object),
      undefined,
      expect.objectContaining({ id: requestId }),
    );
  });

  it("opens the page saved by the original template request on retry", async () => {
    mocks.applyTemplate.mockResolvedValue(siteId);
    const listPages = vi.fn().mockResolvedValue([
      { id: pageId, slug: "our-team" },
      { id: requestId, slug: "renamed" },
    ]);
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate, listPages });
    const form = starterForm();
    form.set("page", "agency@1/intro");
    form.set("slug", "our-team");
    await expect(addStarterPage(siteId, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${requestId};`),
    });
    expect(listPages).toHaveBeenCalledWith(siteId);
    expect(mocks.applyTemplate.mock.calls[0]?.[2].pages[0].id).toBe(requestId);
  });

  it.each([
    ["STUDIO", "reserved"],
    ["x", "invalidHandle"],
  ])("explains an unusable address %s without writing", async (handle, code) => {
    const claimHandle = vi.fn();
    mocks.requireBuilder.mockResolvedValue({ claimHandle });
    const form = starterForm();
    form.set("handle", handle);
    await expect(claimSiteHandle(siteId, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}?error=${code}#public-handle`),
    });
    expect(claimHandle).not.toHaveBeenCalled();
  });
});

describe("applyStarter", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate });
  });

  it("opens the persisted page for a single-page starter even on a retry", async () => {
    const siteId = "10000000-0000-4000-8000-000000000001";
    const pageId = "10000000-0000-4000-8000-000000000002";
    const listPages = vi.fn().mockResolvedValue([{ id: pageId }]);
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate, listPages });
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = starterForm();
    form.set("page", "intro");
    form.set("home", "intro");
    await expect(applyStarter("saas-minimal@1", "save", form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}`),
    });
    expect(listPages).toHaveBeenCalledWith(siteId);
    listPages.mockRejectedValueOnce(new Error("offline"));
    await expect(applyStarter("saas-minimal@1", null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId};`),
    });
  });

  it.each([
    ["23505", "duplicate"],
    ["PFG01", "capacity"],
    ["PFG02", "paused"],
    ["58000", "save"],
  ])("returns specific feedback for persistence code %s", async (code, feedback) => {
    mocks.applyTemplate.mockRejectedValueOnce(new PageForgePersistenceError(code));
    await expect(applyStarter(key, null, starterForm())).resolves.toBe(feedback);
  });

  it.each([
    ["title", " ", "title"],
    ["handle", "studio", "handle"],
    ["home", "contact", "pages"],
  ])("reports an invalid %s before attempting persistence", async (field, value, feedback) => {
    const form = starterForm();
    form.set(field, value);
    await expect(applyStarter(key, null, form)).resolves.toBe(feedback);
    expect(mocks.applyTemplate).not.toHaveBeenCalled();
  });

  it("uses the bound version and retries the same selection and request", async () => {
    const id = "10000000-0000-4000-8000-000000000001";
    mocks.applyTemplate.mockRejectedValueOnce(new PageForgePersistenceError("58000"));
    mocks.applyTemplate.mockResolvedValueOnce(id);
    const form = starterForm();
    form.set("template", "agency@999");

    await expect(applyStarter(key, null, form)).resolves.toBe("save");
    await expect(applyStarter(key, "save", form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${id}`),
    });
    const selection = {
      choices: ["intro", "work"],
      handle: "fixture-agency",
      home: "work",
      key,
      title: "Fictional studio",
    };
    for (const [version, handle, draft, siteId, request] of mocks.applyTemplate.mock.calls) {
      expect(version).toBe(key);
      expect(handle).toBe(selection.handle);
      expect(draft.settings.title).toBe(selection.title);
      expect(draft.pages).toHaveLength(2);
      expect(draft.settings.homePageId).toBe(draft.pages[1].id);
      expect(siteId).toBeUndefined();
      expect(request).toEqual({ id: requestId, selection });
    }
  });
});

describe("Site appearance", () => {
  it("saves only validated choices and preserves legacy submissions", async () => {
    const updateSiteSettings = vi.fn();
    const settings = { appearance: { font: "mono" }, theme: "light" };
    mocks.requireBuilder.mockResolvedValue({
      readSite: async () => ({ settings }),
      updateSiteSettings,
    });
    const form = new FormData();
    for (const [key, value] of Object.entries({
      footer: "",
      homePageId: "",
      language: "en",
      navigation: "",
      theme: "dark",
      title: "Studio",
    }))
      form.set(key, value);
    const submit = () =>
      expect(saveSiteSettings(requestId, form)).rejects.toMatchObject({
        digest: expect.stringContaining("/studio/sites/"),
      });
    await expect(saveSiteSettings(requestId, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${requestId}?settings=saved#settings`),
    });
    expect(updateSiteSettings).toHaveBeenLastCalledWith(
      requestId,
      expect.objectContaining({ appearance: settings.appearance }),
    );
    form.set("appearance", JSON.stringify({ brand: "copper", font: "serif", theme: "paper" }));
    await submit();
    expect(updateSiteSettings).toHaveBeenLastCalledWith(
      requestId,
      expect.objectContaining({
        appearance: { brand: "copper", font: "serif", theme: "paper" },
        theme: "dark",
      }),
    );
    for (const value of ['{"mode":"dark"}', '{"font":"url()"}', "invalid"]) {
      form.set("appearance", value);
      await submit();
    }
    expect(updateSiteSettings).toHaveBeenCalledTimes(2);
    form.set("appearance", "{}");
    await submit();
    expect(updateSiteSettings.mock.lastCall?.[1].appearance).toBeUndefined();
  });
});

describe("createPageFromTitle", () => {
  const siteId = "10000000-0000-4000-8000-000000000001";
  const pageId = "10000000-0000-4000-8000-000000000002";

  it("passes one validated design and the request ID to the owner allocation", async () => {
    const createTitledPage = vi.fn().mockResolvedValue(pageId);
    mocks.requireBuilder.mockResolvedValue({ createTitledPage });
    const form = starterForm();
    form.set("layout", "split");
    form.append("section", "Hero");
    await expect(createPageFromTitle(siteId, { title: "" }, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId};`),
    });
    expect(mocks.requireBuilder).toHaveBeenCalledWith(`/studio/sites/${siteId}/pages/new`);
    expect(createTitledPage).toHaveBeenCalledExactlyOnceWith(
      siteId,
      "Fictional studio",
      "fictional-studio",
      requestId,
      expect.objectContaining({
        selection: { layout: "split", sections: ["Hero"] },
      }),
      false,
    );
  });

  it("returns a path-specific error when an explicitly chosen slug is already in use", async () => {
    const createTitledPage = vi.fn().mockRejectedValue(new PageForgePersistenceError("PFG03"));
    mocks.requireBuilder.mockResolvedValue({ createTitledPage });
    const form = starterForm();
    form.set("slug", "/about");
    expect(await createPageFromTitle(siteId, { title: "" }, form)).toEqual({
      error: "pathTaken",
      title: "Fictional studio",
    });
    expect(createTitledPage).toHaveBeenCalledExactlyOnceWith(
      siteId,
      "Fictional studio",
      "about",
      requestId,
      undefined,
      true,
    );
  });

  it("rejects a reserved path instead of quietly allocating a different address", async () => {
    const createTitledPage = vi.fn();
    mocks.requireBuilder.mockResolvedValue({ createTitledPage });
    const form = starterForm();
    form.set("slug", "/en");
    expect(await createPageFromTitle(siteId, { title: "" }, form)).toEqual({
      error: "invalidPath",
      title: "Fictional studio",
    });
    expect(createTitledPage).not.toHaveBeenCalled();
  });

  it("rejects a tampered starting section before allocation and keeps the entered title", async () => {
    const createTitledPage = vi.fn();
    mocks.requireBuilder.mockResolvedValue({ createTitledPage });
    const form = starterForm();
    form.append("section", "unregistered");
    expect(await createPageFromTitle(siteId, { title: "" }, form)).toEqual({
      error: "layout",
      title: "Fictional studio",
    });
    expect(createTitledPage).not.toHaveBeenCalled();
  });
});

describe("applyStarter looks and the simple editor", () => {
  const siteId = "10000000-0000-4000-8000-000000000001";
  const pageId = "10000000-0000-4000-8000-000000000002";

  beforeEach(() => {
    vi.resetAllMocks();
    mocks.requireBuilder.mockResolvedValue({
      applyTemplate: mocks.applyTemplate,
      listPages: vi.fn().mockResolvedValue([]),
    });
  });

  it("stores the look in the template settings and in the retry selection", async () => {
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = starterForm();
    form.set("look", "calm");
    await expect(applyStarter(key, null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId};`),
    });
    const [, , draft, , request] = mocks.applyTemplate.mock.calls[0] ?? [];
    expect(draft.settings.appearance).toEqual({ brand: "aqua" });
    expect(request.selection).toMatchObject({ look: "calm" });
  });

  it("rejects a look outside the closed list before persistence", async () => {
    const form = starterForm();
    form.set("look", "neon");
    await expect(applyStarter(key, null, form)).resolves.toBe("look");
    expect(mocks.applyTemplate).not.toHaveBeenCalled();
  });

  it("opens the home page with the simple editor flag kept", async () => {
    mocks.requireBuilder.mockResolvedValue({
      applyTemplate: mocks.applyTemplate,
      listPages: vi.fn().mockResolvedValue([]),
      readSite: vi.fn().mockResolvedValue({ id: siteId, settings: { homePageId: pageId } }),
    });
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = starterForm();
    form.set("editor", "simple");
    await expect(applyStarter(key, null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}?editor=simple`),
    });
  });

  it("still accepts a retired version of a changed starter for retries", async () => {
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = new FormData();
    form.set("title", "Fictional studio");
    form.set("requestId", requestId);
    form.append("page", "intro");
    form.set("home", "intro");
    await expect(applyStarter("restaurant-menu@1", null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}`),
    });
    expect(mocks.applyTemplate.mock.calls[0]?.[0]).toBe("restaurant-menu@1");
  });
});

describe("createPageFromTitle with the simple editor", () => {
  it("keeps the simple editor flag when the blank page opens", async () => {
    const siteId = "10000000-0000-4000-8000-000000000001";
    const pageId = "10000000-0000-4000-8000-000000000002";
    const createFirstPage = vi.fn().mockResolvedValue({ pageId, siteId });
    mocks.requireBuilder.mockResolvedValue({ createFirstPage });
    const form = new FormData();
    form.set("title", "Seasonal menu");
    form.set("requestId", requestId);
    form.set("editor", "simple");
    await expect(createPageFromTitle(null, { title: "" }, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}?editor=simple`),
    });
  });
});

describe("new drafts for the simple editor", () => {
  const siteId = "10000000-0000-4000-8000-000000000001";
  const pageId = "10000000-0000-4000-8000-000000000002";
  const otherId = "10000000-0000-4000-8000-000000000004";
  const draft = {
    document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
    revision: 3,
    sections: [],
  };
  const designFor = (recordId: string) => ({
    basePageRevision: 3,
    expectedRevision: 0,
    record: {
      kind: "page",
      page: expect.objectContaining({
        document: expect.objectContaining({ schemaVersion: 2, title: "Home" }),
      }),
      schemaVersion: 1,
    },
    recordId,
    siteId,
  });
  const drafts = {
    applyTemplate: vi.fn(),
    createFirstPage: vi.fn(),
    listPages: vi.fn(),
    readPage: vi.fn(),
    readSite: vi.fn(),
    saveBuilderRecord: vi.fn(),
    saveStarterDesign: vi.fn(),
  };

  beforeEach(() => {
    vi.resetAllMocks();
    mocks.requireBuilder.mockResolvedValue(drafts);
    drafts.applyTemplate.mockResolvedValue(siteId);
    drafts.createFirstPage.mockResolvedValue({ pageId, siteId });
    drafts.listPages.mockResolvedValue([{ id: pageId }, { id: otherId }]);
    drafts.readPage.mockResolvedValue(draft);
    drafts.readSite.mockResolvedValue({ settings: { homePageId: pageId } });
    drafts.saveBuilderRecord.mockResolvedValue(1);
    drafts.saveStarterDesign.mockResolvedValue(1);
  });

  function simpleStarterForm() {
    const form = starterForm();
    form.set("editor", "simple");
    return form;
  }
  const opensHome = {
    digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}?editor=simple;`),
  };

  it("saves a first design for every page of a starter, so it opens as saved", async () => {
    await expect(applyStarter(key, null, simpleStarterForm())).rejects.toMatchObject(opensHome);
    expect(drafts.saveBuilderRecord.mock.calls.map(([input]) => input)).toEqual([
      designFor(pageId),
      designFor(otherId),
    ]);
  });

  describe("from a finished starter", () => {
    const home = { id: pageId, slug: "home" };
    const menu = { id: otherId, slug: "menu" };
    const designs = () =>
      drafts.saveStarterDesign.mock.calls.map(([{ record, recordId }]) => ({
        recordId,
        text: JSON.stringify(record.page),
      }));

    function restaurantForm(...pages: string[]) {
      const form = simpleStarterForm();
      form.delete("page");
      for (const page of pages) form.append("page", page);
      form.set("home", "intro");
      return form;
    }

    beforeEach(() => {
      // The server runs in the app folder. Vitest runs at the repository root.
      vi.spyOn(process, "cwd").mockReturnValue(appRoot);
      drafts.listPages.mockResolvedValue([home, menu]);
      mocks.uploadAsset.mockImplementation(async () => crypto.randomUUID());
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("saves the finished design with the site's own pictures and page links", async () => {
      await expect(
        applyStarter("restaurant-menu@3", null, restaurantForm("intro", "menu")),
      ).rejects.toMatchObject(opensHome);
      // Three pictures. The hearth is on both pages and is uploaded once.
      expect(mocks.uploadAsset).toHaveBeenCalledTimes(3);
      const uploaded = await Promise.all(mocks.uploadAsset.mock.results.map(({ value }) => value));
      const [first, second] = designs();
      expect(first?.recordId).toBe(pageId);
      expect(first?.text).toContain("Fire, olive oil and whatever came in this morning.");
      expect(first?.text).toContain(`"pageId":"${otherId}"`);
      for (const id of uploaded) expect(first?.text).toContain(id);
      expect(second?.recordId).toBe(otherId);
    });

    it("uploads under the same request IDs when a request is retried", async () => {
      const requests = () => mocks.uploadAsset.mock.calls.map((call) => call[3]).sort();
      const create = () => applyStarter("restaurant-menu@3", null, restaurantForm("intro", "menu"));
      await expect(create()).rejects.toMatchObject(opensHome);
      const first = requests();
      mocks.uploadAsset.mockClear();
      await expect(create()).rejects.toMatchObject(opensHome);
      expect(requests()).toEqual(first);
      expect(new Set(first).size).toBe(3);
    });

    it("still saves the design when pictures cannot be uploaded", async () => {
      mocks.uploadAsset.mockRejectedValue(new PageForgePersistenceError("PFG01"));
      await expect(
        applyStarter("restaurant-menu@3", null, restaurantForm("intro", "menu")),
      ).rejects.toMatchObject(opensHome);
      const [first] = designs();
      expect(first?.text).toContain("Everything starts at the hearth.");
      expect(first?.text).not.toContain("assetId");
    });

    it("leaves out the button to a page that was not chosen", async () => {
      drafts.listPages.mockResolvedValue([home]);
      await expect(
        applyStarter("restaurant-menu@3", null, restaurantForm("intro")),
      ).rejects.toMatchObject(opensHome);
      expect(designs()).toHaveLength(1);
      expect(designs()[0]?.text).not.toContain("See the menu");
    });

    it("adds one layout under the typed title and saves its design", async () => {
      const form = new FormData();
      form.set("requestId", pageId);
      form.set("title", "Seasonal dishes");
      await expect(addSimplePage(siteId, "restaurant-menu.menu", null, form)).rejects.toMatchObject(
        {
          digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}?editor=simple;`),
        },
      );
      const [key, handle, template, target, allocation] = drafts.applyTemplate.mock.calls[0] ?? [];
      expect([key, handle, target]).toEqual(["restaurant-menu@3", undefined, siteId]);
      expect(template.pages).toHaveLength(1);
      expect(template.pages[0].document.title).toBe("Seasonal dishes");
      expect(allocation).toEqual({
        id: pageId,
        selection: { slug: "seasonal-dishes", source: "menu", title: "Seasonal dishes" },
      });
      expect(designs()[0]?.recordId).toBe(pageId);
      expect(designs()[0]?.text).toContain('"title":"Seasonal dishes"');
    });

    it.each([
      ["PFG01", "capacity"],
      ["23505", "pathTaken"],
      ["PFG02", "paused"],
      ["XX000", "save"],
    ])("keeps the add page screen when creating fails (%s)", async (code, issue) => {
      drafts.applyTemplate.mockRejectedValue(new PageForgePersistenceError(code));
      const form = new FormData();
      form.set("requestId", pageId);
      form.set("title", "Seasonal dishes");
      await expect(addSimplePage(siteId, "restaurant-menu.menu", null, form)).resolves.toBe(issue);
      expect(drafts.saveStarterDesign).not.toHaveBeenCalled();
    });

    it("refuses a layout that is not offered, and an empty title", async () => {
      const form = new FormData();
      form.set("requestId", pageId);
      form.set("title", "Home again");
      await expect(addSimplePage(siteId, "restaurant-menu.intro", null, form)).resolves.toBe(
        "save",
      );
      form.set("title", "  ");
      await expect(addSimplePage(siteId, "restaurant-menu.menu", null, form)).resolves.toBe(
        "title",
      );
      expect(drafts.applyTemplate).not.toHaveBeenCalled();
    });

    it("returns to the simple setup screen after signing in again", async () => {
      await expect(
        applyStarter("restaurant-menu@3", null, restaurantForm("intro", "menu")),
      ).rejects.toThrow("NEXT_REDIRECT");
      expect(mocks.requireBuilder).toHaveBeenCalledWith(
        "/studio/sites/templates?starter=restaurant-menu&editor=simple",
      );
    });

    it("uploads nothing for the detailed editor", async () => {
      const form = restaurantForm("intro", "menu");
      form.delete("editor");
      await expect(applyStarter("restaurant-menu@3", null, form)).rejects.toThrow("NEXT_REDIRECT");
      expect(mocks.uploadAsset).not.toHaveBeenCalled();
      expect(drafts.saveBuilderRecord).not.toHaveBeenCalled();
      expect(drafts.saveStarterDesign).not.toHaveBeenCalled();
    });

    const create = (form = restaurantForm("intro", "menu")) =>
      applyStarter("restaurant-menu@3", null, form);
    const storedSettings = () => drafts.applyTemplate.mock.lastCall?.[2].settings;

    it("stores the sample footer only for the simple flow", async () => {
      await expect(create()).rejects.toMatchObject(opensHome);
      expect(storedSettings().footer).toBe(
        "12 Example Street, Old Town · Tuesday to Sunday, 12:00 – 22:00",
      );
      const detailed = restaurantForm("intro", "menu");
      detailed.delete("editor");
      await expect(create(detailed)).rejects.toThrow("NEXT_REDIRECT");
      expect(storedSettings()).not.toHaveProperty("footer");
    });

    it("sends no footer when a starter page is added to a site", async () => {
      const form = restaurantForm("intro");
      form.set("page", "restaurant-menu@3/intro");
      form.set("slug", "our-kitchen");
      await expect(addStarterPage(siteId, form)).rejects.toThrow("NEXT_REDIRECT");
      expect(storedSettings()).not.toHaveProperty("footer");
    });

    it("stores each finished design as a tracked sample", async () => {
      await expect(create()).rejects.toMatchObject(opensHome);
      expect(drafts.saveStarterDesign.mock.calls.map(([{ recordId }]) => recordId)).toEqual([
        pageId,
        otherId,
      ]);
      expect(drafts.saveBuilderRecord).not.toHaveBeenCalled();
    });

    it("keeps the design when the database cannot track samples yet", async () => {
      const warn = vi.spyOn(logger, "warn").mockImplementation(() => {});
      drafts.saveStarterDesign.mockRejectedValue(new PageForgePersistenceError("PGRST202"));
      await expect(create()).rejects.toMatchObject(opensHome);
      expect(drafts.saveBuilderRecord.mock.calls).toEqual(drafts.saveStarterDesign.mock.calls);
      expect(warn).toHaveBeenCalledWith("PageForge saved a sample design without tracking it");
    });

    it("stores no untracked design when tracking fails", async () => {
      const warn = vi.spyOn(logger, "warn").mockImplementation(() => {});
      drafts.saveStarterDesign.mockRejectedValue(new PageForgePersistenceError("XX000"));
      await expect(create()).rejects.toMatchObject(opensHome);
      // The page keeps the template's own sections, which the publish review already tracks.
      expect(drafts.saveBuilderRecord).not.toHaveBeenCalled();
      expect(warn.mock.calls).toEqual([
        ["PageForge could not save a first design"],
        ["PageForge could not save a first design"],
      ]);
    });

    it("leaves the first design and its sample alone on a retry", async () => {
      const warn = vi.spyOn(logger, "warn").mockImplementation(() => {});
      drafts.saveStarterDesign.mockRejectedValue(new PageForgePersistenceError("40001"));
      await expect(create()).rejects.toMatchObject(opensHome);
      expect(drafts.saveBuilderRecord).not.toHaveBeenCalled();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  it("saves a first design for a blank page", async () => {
    const form = new FormData();
    form.set("title", "Seasonal menu");
    form.set("requestId", requestId);
    form.set("editor", "simple");
    await expect(createPageFromTitle(null, { title: "" }, form)).rejects.toMatchObject(opensHome);
    expect(drafts.saveBuilderRecord).toHaveBeenCalledExactlyOnceWith(designFor(pageId));
  });

  it("still opens the new site when the first design cannot be saved", async () => {
    drafts.saveBuilderRecord.mockRejectedValue(new PageForgePersistenceError("40001"));
    await expect(applyStarter(key, null, simpleStarterForm())).rejects.toMatchObject(opensHome);
  });

  it("leaves drafts for the other editor unchanged", async () => {
    await expect(applyStarter(key, null, starterForm())).rejects.toThrow("NEXT_REDIRECT");
    expect(drafts.saveBuilderRecord).not.toHaveBeenCalled();
  });
});
