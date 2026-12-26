import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { id, services } from "../../__mocks__/fixtures";
import { draftStorage } from "../../document/drafts";
import { createSection } from "../../document/sections";
import { PageBuilder, type PageBuilderProps } from "./PageBuilder";

const pageId = "10000000-0000-4000-8000-000000000001";
const assets = [
  {
    bytes: 190,
    id: "10000000-0000-4000-8000-000000000002",
    label: "Illustrated journal",
    status: "approved",
  },
  {
    bytes: 220,
    id: "10000000-0000-4000-8000-000000000003",
    label: "Color palette",
    status: "approved",
  },
] satisfies PageBuilderProps["assets"];
const meta = {
  args: {
    assets,
    assetUrl: (key) =>
      key === assets[0]?.id ? "/masonry/field-notes.svg" : "/masonry/color-study.svg",
    initial: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Illustrations" },
      revision: 1,
      sections: [],
      slug: "illustrations",
    },
    links: { original: "#original", preview: "#preview", release: "#release", site: "#site" },
    navigationLabels: { [pageId]: "Illustrations" },
    pageId,
    save: fn<PageBuilderProps["save"]>(async (_base, revision) => ({ revision: revision + 1 })),
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "Print shop",
    },
    snapshot: null,
  },
  component: PageBuilder,
  id: "studio-pageforge-page-builder",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Original/Page Builder",
} satisfies Meta<typeof PageBuilder>;
export default meta;

function splitSnapshot(): NonNullable<PageBuilderProps["snapshot"]> {
  const section = services();
  const contact = createSection(id(50));
  contact.document.header = { title: "Contact" };
  const placement = {
    id: id(6),
    presentation: {
      padding: "tight",
      surface: "plain",
      variant: "composition",
      width: "contained",
    },
    sectionId: section.id,
    visible: true,
  } as const;
  return {
    base: 1,
    page: {
      document: {
        groups: [
          {
            id: id(5),
            slots: [
              { id: id(8), placements: [placement] },
              {
                id: id(9),
                placements: [{ ...placement, id: id(7), sectionId: contact.id, visible: false }],
              },
            ],
          },
        ],
        schemaVersion: 2,
        title: "Events",
      },
      sections: [section, contact],
    },
    revision: 1,
  };
}

export const InspectSplit: StoryObj<typeof meta> = {
  args: { snapshot: splitSnapshot() },
  play: async ({ args, canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    await userEvent.click(button("Phone"));
    await userEvent.click(button("75%"));
    await userEvent.click(button("Dark"));
    await expect(button("Undo")).toBeDisabled();
    await userEvent.click(button("Desktop"));
    await userEvent.click(button("Fit"));
    const divider = canvas.getByRole("separator", { name: "Resize page columns" });
    divider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(divider).toHaveAttribute("aria-valuenow", "55");
    await userEvent.click(button("Undo"));
    await userEvent.click(button("Outline"));
    await userEvent.click(canvas.getByText("Row options"));
    await userEvent.click(button("35 / 65"));
    await userEvent.click(button("Pin left"));
    await expect(button("Pin left")).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button("Unpin"));
    await userEvent.click(button("Undo"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null").document.groups[0]).toMatchObject({
      leftPercent: 35,
      pinSlotId: id(8),
    });
  },
};

export const ArrangeColumns: StoryObj<typeof meta> = {
  args: { snapshot: splitSnapshot() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("Outline");
    await userEvent.click(canvas.getByText("Row options"));
    await click("Combine columns");
    const preview = within(await body.findByRole("dialog", { name: "Combine columns" }));
    await waitFor(() => expect(preview.getByText("Hidden")).toBeVisible());
    await userEvent.click(preview.getByRole("button", { name: "Cancel" }));
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await click("Move section · Services");
    const destination = await body.findByRole("button", {
      name: "Row 1 · Right column · At the end",
    });
    destination.focus();
    await userEvent.keyboard("{Enter}");
    await click("Combine columns");
    await userEvent.click(await body.findByRole("button", { name: "Apply layout" }));
    await waitFor(() => expect(canvas.getByText("Full width")).toBeVisible());
    await click("Undo");
    await click("Outline");
    await waitFor(() => expect(canvas.getByText("Right column")).toBeVisible());
    await click("Redo");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null").document.groups[0].slots).toMatchObject([
      {
        id: id(8),
        placements: [
          { id: id(7), visible: false },
          { id: id(6), presentation: { padding: "tight" } },
        ],
      },
    ]);
  },
};

function conflictingSave() {
  return fn<PageBuilderProps["save"]>(async (_base, revision) =>
    revision === 0
      ? {
          conflict: {
            page: {
              document: {
                groups: [],
                schemaVersion: 2,
                seo: { description: "Sketches and prints" },
                title: "Published works",
              },
              sections: [],
            },
            revision: 3,
          },
        }
      : { revision: revision + 1 },
  );
}

export const CompareBeforeRetry: StoryObj<typeof meta> = {
  args: { save: conflictingSave() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const save = args.save as typeof meta.args.save;
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    const dialog = within(await body.findByRole("dialog", { name: "Review save conflict" }));
    await waitFor(() => expect(dialog.getByText("Illustrations")).toBeVisible());
    await expect(dialog.getByText("Published works")).toBeVisible();
    await expect(dialog.getByText("Sketches and prints")).toBeVisible();
    await userEvent.click(dialog.getByRole("button", { name: "Keep my changes for review" }));
    await expect(save).toHaveBeenCalledTimes(1);
    await userEvent.click(await canvas.findByRole("button", { name: "Save design" }));
    await canvas.findByText("All changes saved");
    await expect(save).toHaveBeenNthCalledWith(2, 1, 3, save.mock.calls[0]?.[2]);
  },
};

export const UseSavedVersion: StoryObj<typeof meta> = {
  args: { save: conflictingSave() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await body.findByRole("dialog", { name: "Review save conflict" });
    await userEvent.keyboard("{Escape}");
    await userEvent.click(await canvas.findByRole("button", { name: "Save design" }));
    await expect(args.save).toHaveBeenNthCalledWith(2, 1, 0, expect.any(String));
    await userEvent.click(await body.findByRole("button", { name: "Use saved version" }));
    await expect(
      await canvas.findByRole("heading", { name: "Page design · Published works" }),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Open saved preview" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(
      canvas.getByRole("heading", { name: "Page design · Illustrations" }),
    ).toBeVisible();
    await expect(args.save).toHaveBeenCalledTimes(2);
  },
};

export const BlankSection: StoryObj<typeof meta> = {
  args: { assets: [] },
  play: async ({ args, canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    await userEvent.click(button("Add"));
    await userEvent.click(button("Add blank section"));
    await expect(button("Add media block")).toBeDisabled();
    await userEvent.click(button("Add text block"));
    await userEvent.type(canvas.getByRole("textbox", { name: "Body" }), "Open daily");
    await userEvent.click(button("Duplicate block"));
    await userEvent.click(button("Move block up"));
    await userEvent.click(canvas.getByText("Delete block"));
    await userEvent.click(button("Done"));
    await expect(button("Edit section")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(button("1 · Text"));
    await expect(canvas.getByRole("textbox", { name: "Body" })).toHaveValue("Open daily");
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const EditServiceBlocks: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent, args }) => {
    const button = (name: string | RegExp) => canvas.getByRole("button", { name });
    await userEvent.click(button("Add"));
    await userEvent.click(button("Add services"));
    await userEvent.click(button(/3 · Private dining/i));
    await userEvent.click(button("Duplicate block"));
    await expect(button("Undo")).toBeEnabled();
    await userEvent.click(button("Undo"));
    await userEvent.click(button("Redo"));
    await userEvent.click(button("Move block up"));
    const title = canvas.getByRole("textbox", { name: "Title" });
    await userEvent.clear(title);
    await userEvent.type(title, "Studio lunch");
    await userEvent.click(button("Done"));
    await userEvent.click(button("Undo"));
    await expect(canvas.queryByText("Studio lunch")).not.toBeInTheDocument();
    await userEvent.click(button("Redo"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const items = JSON.parse(saved ?? "null").sections[0].document.content[1].children;
    await expect(items).toMatchObject([
      { item: { title: "Studio lunch" } },
      { item: { title: "Private dining" } },
      { item: { title: "Catering" } },
    ]);
    await expect(items[0].id).not.toEqual(items[1].id);
  },
};

export const CancelSection: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    const canLeave = () =>
      canvasElement.ownerDocument.defaultView?.dispatchEvent(
        new Event("beforeunload", { cancelable: true }),
      );
    await expect(canLeave()).toBe(true);
    await click("Add");
    await click("Add FAQ");
    await click("1 · faq");
    await click("Add question");
    await expect(canvas.getAllByRole("textbox", { name: "Question" })).toHaveLength(3);
    await expect(canLeave()).toBe(false);
    await click("Cancel");
    await expect(canLeave()).toBe(true);
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
  },
};

export const SectionUndoLimit: StoryObj<typeof meta> = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const canLeave = () =>
      canvasElement.ownerDocument.defaultView?.dispatchEvent(
        new Event("beforeunload", { cancelable: true }),
      );
    await userEvent.click(button("Add"));
    await userEvent.click(button("Add FAQ"));
    await userEvent.click(button("Done"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    await userEvent.click(button("Edit section"));
    await expect(canLeave()).toBe(true);
    await userEvent.click(canvas.getByText("Structure"));
    const header = canvas.getByRole("switch", { name: "Show header" });
    const undo = button("Undo");
    // The first edit survives when the 50 most recent edits are undone.
    for (let i = 0; i < 51; i++) await userEvent.click(header);
    for (let i = 0; i < 50; i++) await userEvent.click(undo);
    await expect(undo).toBeDisabled();
    await expect(canLeave()).toBe(false);
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
    await userEvent.click(button("Done"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    await expect(canLeave()).toBe(true);
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null").sections[0].document.header).toMatchObject({
      enabled: false,
      title: "Before your visit",
    });
  },
};

export const UndoAllSectionEdits: StoryObj<typeof meta> = {
  play: async ({ args, canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add");
    await click("Add FAQ");
    await click("Done");
    await click("Edit section");
    await click("1 · faq");
    await click("Add question");
    await click("Undo");
    await click("Done");
    // With no section edits left, page undo still reverses the insertion.
    await click("Undo");
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const GalleryLayouts: StoryObj<typeof meta> = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Add" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add gallery" }));
    await userEvent.click(canvas.getByRole("button", { name: /1 · gallery/i }));
    const [caption] = canvas.getAllByRole("textbox", { name: "Caption" });
    if (!caption) throw new Error("Missing gallery caption field");
    await userEvent.type(caption, "Field notes");
    for (const name of ["Masonry", "Cards"]) {
      await userEvent.click(await canvas.findByRole("combobox", { name: "Gallery layout" }));
      await userEvent.click(await menu.findByRole("option", { name }));
      await expect(canvas.getByText("Field notes").closest("[data-renderer]")).toHaveAttribute(
        "data-renderer",
        name.toLowerCase(),
      );
    }
    await userEvent.click(await canvas.findByRole("button", { name: "Done" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await canvas.findByText("All changes saved");
    const save = args.save as typeof meta.args.save;
    const saved = save.mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null")).toMatchObject({
      sections: [
        {
          document: {
            content: [
              {
                images: [
                  { alt: "Illustrated journal", assetId: assets[0]?.id, caption: "Field notes" },
                  { alt: "Color palette", assetId: assets[1]?.id },
                ],
                kind: "gallery",
                layout: "cards",
              },
            ],
          },
        },
      ],
    });
  },
};

export const CopySection: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent, args }) => {
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("Add");
    await click("Add FAQ");
    await userEvent.click(canvas.getByText("Structure"));
    await userEvent.type(canvas.getByRole("textbox", { name: "Section anchor" }), "questions");
    await click("Done");
    await click("Outline");
    await click("Duplicate section");
    await click("1 · faq");
    const first = canvas.getAllByRole("textbox", { name: "Question" })[0];
    if (!first) throw new Error("Missing first question");
    await userEvent.clear(first);
    await userEvent.type(first, "Do you deliver?");
    await click("Done");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const [original, copy] = JSON.parse(saved ?? "null").sections;
    await expect(copy.id).not.toEqual(original.id);
    await expect(copy.document.content[0].id).not.toEqual(original.document.content[0].id);
    await expect(original.document.anchor).toBe("questions");
    await expect(copy.document.anchor).not.toBe("questions");
    await expect(copy.document.content[0].items[0].id).not.toEqual(
      original.document.content[0].items[0].id,
    );
    await expect(copy.document.content[0].items[0].question).toBe("Do you deliver?");
    await expect(original.document.content[0].items[0].question).toBe(
      "Can we book a private room?",
    );
  },
};

export const MoveAndRestore: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    const choose = async (name: string, option: string | RegExp) => {
      await userEvent.click(await canvas.findByRole("combobox", { name }));
      await userEvent.click(await menu.findByRole("option", { name: option }));
    };
    await click("Add");
    await click("Add services");
    await userEvent.click(canvas.getByText("Structure"));
    await choose("Cover image", "Illustrated journal");
    await userEvent.click(await canvas.findByRole("switch", { name: "Show cover" }));
    await userEvent.click(canvas.getByRole("switch", { name: "Show cover" }));
    await click("1 · Make it an occasion");
    await choose("Move to", /Group 1/);
    await click("Undo");
    await click("Redo");
    await click("Done");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const section = JSON.parse(saved ?? "null").sections[0].document;
    await expect(section.cover).toMatchObject({ assetId: assets[0]?.id, enabled: true });
    await expect(section.content).toHaveLength(1);
    await expect(section.content[0].children[2]).toMatchObject({
      heading: "Make it an occasion",
      kind: "text",
    });
  },
};

function setupInterruption(revision: number) {
  const snapshot = splitSnapshot();
  if (!snapshot) throw new Error("Missing story design");
  const owner = "storybook-interrupted";
  const key = draftStorage.key(owner, JSON.stringify(["page", meta.args.links.site, pageId, 2]));
  const page = structuredClone(snapshot.page);
  page.document.title = "Private events";
  return {
    args: { recoveryOwner: owner, snapshot: { ...snapshot, revision } },
    beforeEach() {
      draftStorage.write(
        key,
        JSON.stringify({
          at: Date.now(),
          base: 1,
          key,
          page,
          revision: 1,
          version: 1,
        }),
      );
      return () => {
        draftStorage.remove(key);
      };
    },
  };
}

export const ResumeDraft: StoryObj<typeof meta> = {
  ...setupInterruption(1),
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", { name: "Review recovered work" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Resume editing" }));
    await expect(
      await canvas.findByRole("heading", { name: /Page design · Private events/ }),
    ).toBeVisible();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const NewerSavedDraft: StoryObj<typeof meta> = {
  ...setupInterruption(2),
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", { name: "Review newer revision" });
    // The dialog fades in.
    await waitFor(() => expect(within(dialog).getByText("Private events")).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Discard recovery" }));
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const LinkedTemplateSections: StoryObj<typeof meta> = {
  args: { snapshot: splitSnapshot() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole("button", { name: "Catalog" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Sections from a template" }));
    const dialog = within(await body.findByRole("dialog", { name: "Sections from a template" }));
    const apply = dialog.getByRole("button", { name: "Add selected sections" });
    await expect(apply).toBeDisabled();
    await userEvent.click(dialog.getByRole("checkbox", { name: "Contact Alex" }));
    await expect(dialog.getByRole("alert")).toHaveTextContent("Contact Alex");
    await expect(apply).toBeDisabled();
    await userEvent.click(dialog.getByRole("checkbox", { name: "Say hello" }));
    await userEvent.click(dialog.getByRole("checkbox", { name: "Selected work" }));
    await userEvent.click(apply);
    await expect(await canvas.findByRole("link", { name: "Contact Alex" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^#section-/),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(canvas.queryByRole("link", { name: "Contact Alex" })).toBeNull();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const PrivateSectionPresets: StoryObj<typeof meta> = {
  args: {
    presets: {
      list: fn(async () => []),
      load: fn(async () => createSection(id(96), "Dinner")),
      save: fn(async () => ({
        id: id(95),
        kind: "section-template" as const,
        name: "Dinner",
        revision: 1,
      })),
    },
    snapshot: splitSnapshot(),
  },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole("button", { name: "Catalog" }));
    await userEvent.click(await canvas.findByRole("button", { name: "My presets" }));
    const dialog = within(await body.findByRole("dialog", { name: "Reusable presets" }));
    await dialog.findByText("No presets saved for this site.");
    await userEvent.type(dialog.getByRole("textbox", { name: "Preset name" }), "Dinner");
    await userEvent.click(dialog.getByRole("button", { name: "Save preset" }));
    await userEvent.click(await dialog.findByRole("button", { name: "Insert Dinner" }));
    await canvas.findByRole("button", { name: "Done" });
    await expect(args.presets?.save).toHaveBeenCalledOnce();
    await expect(args.presets?.load).toHaveBeenCalledOnce();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

const savedLayout = splitSnapshot();
const suggestedLayout = structuredClone(savedLayout.page);
const openingPlacement = suggestedLayout.document.groups[0]?.slots[0]?.placements[0];
if (!openingPlacement) throw new Error("The layout story needs an opening section");
openingPlacement.visible = false;

export const LayoutProposal: StoryObj<typeof meta> = {
  args: {
    pageAssistant: {
      accept: async () => ({ page: suggestedLayout }),
      propose: async ({ requestId, rowId }) => ({
        after: suggestedLayout,
        before: savedLayout.page,
        missingFacts: [],
        requestId,
        rowId,
        summary: "Hide the opening section",
        ticket: "story",
      }),
    },
    snapshot: savedLayout,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this page" }));
    const modal = within(
      await within(canvasElement.ownerDocument.body).findByRole("dialog", {
        name: "Ask AI about this page",
      }),
    );
    await userEvent.type(
      modal.getByRole("textbox", { name: "Describe the change" }),
      "Hide the first section",
    );
    await userEvent.click(modal.getByRole("button", { name: "Generate proposal" }));
    await userEvent.click(await modal.findByRole("button", { name: "Apply to draft" }));
    await expect(await canvas.findByText("Unsaved changes")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(await canvas.findByText("Saved draft")).toBeVisible();
  },
};

export const CustomDefinitionArchive: StoryObj<typeof meta> = {
  args: {
    presets: {
      archive: fn(async () => true),
      list: fn(async () => [
        {
          definitionId: id(97),
          id: id(95),
          kind: "section-template" as const,
          name: "Dinner",
          revision: 2,
        },
      ]),
      load: fn(async () => null),
      save: fn(async () => null),
    },
    snapshot: splitSnapshot(),
  },
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole("button", { name: "Catalog" }));
    await userEvent.click(await canvas.findByRole("button", { name: "My presets" }));
    const dialog = within(await body.findByRole("dialog", { name: "Reusable presets" }));
    const archive = await dialog.findByRole("button", { name: "Archive Dinner" });
    archive.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.presets?.archive).not.toHaveBeenCalled();
    await userEvent.click(dialog.getByRole("button", { name: "Archive" }));
    await dialog.findByText("No presets saved for this site.");
    await expect(args.presets?.archive).toHaveBeenCalledOnce();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const TypeOnThePage: StoryObj<typeof meta> = {
  args: { simpleEditor: true, snapshot: splitSnapshot() },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvas.getByRole("region", { name: "Page canvas" }));
    const text = await page.findByText("Private dining");
    await userEvent.click(text);
    const body = within(canvasElement.ownerDocument.body);
    const input = await body.findByRole("textbox", { name: "Title" });
    // The highlight sits on the clicked text, also inside the scaled canvas.
    const highlight = body.getByRole("button", { name: "Title" }).getBoundingClientRect();
    const clicked = text.getBoundingClientRect();
    await expect(Math.abs(highlight.left - clicked.left)).toBeLessThan(2);
    await expect(Math.abs(highlight.top - clicked.top)).toBeLessThan(2);
    await userEvent.clear(input);
    await userEvent.type(input, "Chef's table{Enter}");
    await expect(await page.findByText("Chef's table")).toBeVisible();
  },
};

function photoSnapshot() {
  const snapshot = splitSnapshot();
  const cover = {
    alt: "Illustrated journal",
    assetId: "10000000-0000-4000-8000-000000000002",
    enabled: true,
  };
  for (const { document } of snapshot.page.sections.slice(0, 1)) Object.assign(document, { cover });
  return snapshot;
}

export const ReplaceAPhoto: StoryObj<typeof meta> = {
  args: { simpleEditor: true, snapshot: photoSnapshot() },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvas.getByRole("region", { name: "Page canvas" }));
    const photo = await page.findByRole("img", { name: "Illustrated journal" });
    await userEvent.click(photo);
    const body = within(canvasElement.ownerDocument.body);
    const highlight = body.getByRole("button", { name: "Replace image" }).getBoundingClientRect();
    await expect(Math.abs(highlight.top - photo.getBoundingClientRect().top)).toBeLessThan(2);
    await userEvent.click(body.getByRole("button", { name: "Color palette" }));
    await expect(await page.findByRole("img", { name: "Color palette" })).toBeVisible();
  },
};

export const SimpleEditorView: StoryObj<typeof meta> = {
  args: { simpleEditor: true, snapshot: photoSnapshot() },
  play: async ({ canvas, userEvent }) => {
    const list = within(await canvas.findByRole("region", { name: "Sections" }));
    await userEvent.click(list.getByRole("button", { name: "Edit Services" }));
    const panel = within(canvas.getByRole("region", { name: "Section options" }));
    const heading = panel.getByRole("textbox", { name: "Heading" });
    await userEvent.clear(heading);
    await userEvent.type(heading, "What we serve");
    const page = within(canvas.getByRole("region", { name: "Page canvas" }));
    // A narrow window shows the page under its own tab, so only its content is checked here.
    await expect(await page.findByText("What we serve")).toBeInTheDocument();
    await expect(canvas.queryByRole("button", { name: "Done" })).toBeNull();
  },
};
