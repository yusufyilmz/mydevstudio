import { beforeEach, describe, expect, it, vi } from "vitest";

import { createStartingLayout, pageTexts, withPageTexts } from "@internal/pageforge/pages";

import { createTranslation, proposeTranslation } from "./translation";

const mocks = vi.hoisted(() => ({
  bill: vi.fn(),
  duplicate: vi.fn(),
  page: vi.fn(),
  read: vi.fn(),
  save: vi.fn(),
  site: vi.fn(),
  translate: vi.fn(),
  update: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/env", () => ({ env: { SUPABASE_SERVICE_ROLE_KEY: "local-translation-test" } }));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({
    managePage: mocks.duplicate,
    readBuilderRecord: mocks.read,
    readPage: mocks.page,
    readSite: mocks.site,
    saveBuilderRecord: mocks.save,
    updateSiteSettings: mocks.update,
  }),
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
    translate = mocks.translate;
  },
}));

const siteId = crypto.randomUUID();
const sourceId = crypto.randomUUID();
const copyId = crypto.randomUUID();
const { design } = createStartingLayout("About", { layout: "single", sections: ["Profile"] });
const copy = { ...structuredClone(design), document: { ...design.document, title: "Hakkında" } };
const settings = {
  homePageId: null,
  navigation: [],
  schemaVersion: 1,
  theme: "system",
  title: "M",
};
const input = { locale: "tr", requestId: crypto.randomUUID(), sourcePageId: sourceId };
const snapshot = (page: unknown, revision = 3) => ({
  basePageRevision: 2,
  record: { kind: "page", page, schemaVersion: 1 },
  revision,
});

describe("Page translation", () => {
  let copied = copy;
  beforeEach(() => {
    vi.resetAllMocks();
    copied = copy;
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile" }),
      user: { id: crypto.randomUUID() },
    });
    mocks.bill.mockResolvedValue(true);
    mocks.site.mockResolvedValue({ settings });
    mocks.page.mockResolvedValue({ revision: 2, slug: "about" });
    mocks.read.mockImplementation(async ({ recordId }) =>
      snapshot(recordId === sourceId ? design : copied),
    );
    mocks.translate.mockImplementation(async (texts: unknown[]) =>
      texts.map((_, index) => `TR ${index}`),
    );
    mocks.duplicate.mockResolvedValue(copyId);
  });

  it("shows every change and writes nothing until it is accepted", async () => {
    const review = await proposeTranslation(siteId, input);
    expect(review.rows.map((row) => row.from)).toEqual([
      ...pageTexts(design).map((text) => text.value),
      "About",
    ]);
    expect(review.rows.at(-1)?.to).toBe(`TR ${review.rows.length - 1}`);
    expect(mocks.duplicate).not.toHaveBeenCalled();
    expect(mocks.save).not.toHaveBeenCalled();
    expect(mocks.bill).toHaveBeenCalledOnce();
  });

  it("copies the page, writes the translated text and links it", async () => {
    const review = await proposeTranslation(siteId, input);
    await expect(createTranslation(siteId, review.ticket)).resolves.toEqual({ pageId: copyId });
    expect(mocks.duplicate).toHaveBeenCalledWith(siteId, "duplicate", {
      pageId: sourceId,
      requestId: input.requestId,
      slug: "about-tr",
      title: review.rows.at(-1)?.to,
    });
    const write = mocks.save.mock.calls[0]?.[0];
    expect(write).toMatchObject({ basePageRevision: 2, expectedRevision: 3, recordId: copyId });
    expect(pageTexts(write.record.page).map((text) => text.value)).toEqual(
      review.rows.slice(0, -1).map((row) => row.to),
    );
    expect(mocks.update.mock.calls[0]?.[1].translations).toEqual([
      { locale: "tr", pageId: copyId, sourcePageId: sourceId },
    ]);
  });

  it("does not write the text twice when the accept is repeated", async () => {
    const review = await proposeTranslation(siteId, input);
    copied = withPageTexts(
      copy,
      review.rows.slice(0, -1).map((row) => row.to),
    );
    await createTranslation(siteId, review.ticket);
    expect(mocks.save).not.toHaveBeenCalled();
    expect(mocks.update).toHaveBeenCalledOnce();
  });

  it("refuses when the source changed after the review", async () => {
    const review = await proposeTranslation(siteId, input);
    mocks.read.mockResolvedValue(
      snapshot(
        withPageTexts(
          design,
          pageTexts(design).map(() => "Edited"),
        ),
      ),
    );
    await expect(createTranslation(siteId, review.ticket)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.duplicate).not.toHaveBeenCalled();
  });

  it("needs a saved design and no existing translation before spending", async () => {
    mocks.read.mockResolvedValue(null);
    await expect(proposeTranslation(siteId, input)).rejects.toMatchObject({ code: "40001" });
    mocks.read.mockResolvedValue(snapshot(design));
    mocks.site.mockResolvedValue({
      settings: {
        ...settings,
        translations: [{ locale: "tr", pageId: copyId, sourcePageId: sourceId }],
      },
    });
    await expect(proposeTranslation(siteId, input)).rejects.toMatchObject({ code: "23505" });
    expect(mocks.bill).not.toHaveBeenCalled();
  });
});
