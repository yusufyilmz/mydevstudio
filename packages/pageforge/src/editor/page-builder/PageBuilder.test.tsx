// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type PageForgePageDraft, pageForgePageDraftSchema } from "@internal/types/page";

import { id, services } from "../../__mocks__/fixtures";
import { draftStorage } from "../../document/drafts";
import { insertPageSection, pageEditor, placementFor } from "../../document/pages/editor";
import { createStartingLayout } from "../../document/pages/starting-layout";
import {
  acceptSectionProposal,
  createSection,
  reviewSectionProposal,
  type SectionHost,
  sectionCapabilities,
} from "../../document/sections";
import { PageBuilder, type PageBuilderProps } from "./PageBuilder";

// Every edit redraws the builder. A short history reaches the undo limit without 100 redraws.
const historyLimit = vi.hoisted(() => 3);
vi.mock("../../document/sections/history", async (importOriginal) => {
  const history = await importOriginal<typeof import("../../document/sections/history")>();
  return {
    ...history,
    createHistory: <T,>(present: T) => history.createHistory(present, historyLimit),
  };
});

const pageId = id(10);
const title = "Book your table";

function setup(create = false) {
  const page: PageForgePageDraft = {
    document: { groups: [], schemaVersion: 2, title: "Home" },
    sections: [],
  };
  const original = services();
  insertPageSection(page, original);
  const section = create ? createSection(id(11)) : original;
  const host: SectionHost = {
    assets: [],
    collections: [],
    commands: ["set"],
    pages: [],
    target: {
      ownerId: id(12),
      pageId,
      placementId: create ? id(13) : placementFor(page, original.id)!.id,
      revision: 3,
      sectionId: section.id,
      selection: create ? "section" : "header.title",
      siteId: id(14),
    },
  };
  const proposal = reviewSectionProposal(host, section, {
    commands: [{ fields: { header: { title } }, type: "set" }],
    registryVersion: sectionCapabilities.version,
    requestId: id(15),
    schemaVersion: sectionCapabilities.schemaVersion,
    target: host.target,
  });
  const assistant = {
    accept: vi.fn(async () => ({ section: acceptSectionProposal(host, section, proposal) })),
    propose: vi.fn(async () => ({
      body: "",
      heading: title,
      missingFacts: [],
      services: [],
      summary: "Invite guests to book",
      ticket: "review",
    })),
  };
  const save = vi.fn<PageBuilderProps["save"]>(async (_base, revision) => ({
    revision: revision + 1,
  }));
  const props: PageBuilderProps = {
    assets: [],
    assetUrl: () => "",
    initial: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
      revision: 1,
      sections: [],
      slug: "home",
    },
    links: { original: "#original", preview: "#preview", release: "#release", site: "#site" },
    navigationLabels: { [pageId]: "Home" },
    pageId,
    save,
    sectionAssistant: assistant,
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "Dining",
    },
    snapshot: { base: 1, page, revision: host.target.revision },
  };
  return { assistant, page, props, save };
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function splitPage() {
  const setupResult = setup();
  const { page } = setupResult;
  const row = page.document.groups[0]!;
  const contact = createSection(id(50));
  contact.document.header = { title: "Contact" };
  page.sections.push(contact);
  const services = row.slots[0]!.placements[0]!;
  services.presentation.padding = "tight";
  row.slots.push({
    id: id(51),
    placements: [{ ...services, id: id(52), sectionId: contact.id, visible: false }],
  });
  row.leftPercent = 40;
  row.pinSlotId = id(51);
  return { ...setupResult, row, services };
}

function fill(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } });
}

async function review(create = false) {
  click(create ? "Draft a section with AI" : "Suggest a heading with AI");
  fill(create ? "Describe the section" : "Describe the heading", "Invite guests");
  click("Generate suggestion");
  await screen.findByText("Review suggestion");
}

describe("blank sections", () => {
  afterEach(cleanup);

  it("adds registered blocks in the current session and returns focus to the saved section", async () => {
    const { props, save, page } = setup();
    render(<PageBuilder {...props} />);
    click("Add");
    click("Add blank section");
    click("Add text block");
    fill("Body", "Our opening times");
    click("Duplicate block");
    fill("Body", "Temporary copy");
    click("Move block up");
    expect(screen.getByRole("button", { name: "Move block up" })).toHaveProperty("disabled", true);
    fireEvent.click(screen.getByText("Delete block"));
    click("Done");
    const triggers = screen.getAllByRole("button", { name: "Edit section" });
    expect(triggers).toHaveLength(2);
    expect(document.activeElement).toBe(triggers[1]);
    expect(save).not.toHaveBeenCalled();
    fireEvent.click(triggers[1]!);
    click("1 · Text");
    expect(screen.getByDisplayValue("Our opening times")).toBeTruthy();
    click("Done");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    expect(saved.sections[0]).toEqual(page.sections[0]);
    expect(saved.sections[1]?.document).toEqual({
      content: [{ body: "Our opening times", id: expect.any(String), kind: "text" }],
      kind: "composition",
      schemaVersion: 2,
    });
  });

  it("blocks revoked images and invalid videos and cancels without a leftover section", () => {
    const { props, save } = setup();
    const assets = [{ bytes: 10, id: id(82), label: "Removed", status: "revoked" as const }];
    render(<PageBuilder {...props} assets={assets} />);
    click("Add");
    expect(screen.getByRole("button", { name: "Add gallery" })).toHaveProperty("disabled", true);
    click("Add blank section");
    expect(screen.getByRole("button", { name: "Add media block" })).toHaveProperty(
      "disabled",
      true,
    );
    fireEvent.click(screen.getByText("Add video", { selector: "summary" }));
    fill("Video title", "Opening");
    fill("YouTube video ID", "https://example.com");
    expect(screen.getByRole("button", { name: "Add video" })).toHaveProperty("disabled", true);
    click("Cancel");
    expect(screen.getAllByRole("button", { name: "Edit section" })).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    expect(save).not.toHaveBeenCalled();
  });
});

describe("interrupted Page Builder sessions", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it("resumes unfinished section changes separately from accepted edits and clears on save", async () => {
    const { props, save, assistant } = setup();
    const editor = <PageBuilder {...props} recoveryOwner="owner-session" />;
    const first = render(editor);
    click("Edit section");
    fill("Heading", "Accepted edit");
    click("Done");
    click("Edit section");
    fill("Heading", "Unfinished edit");
    first.unmount();
    const second = render(editor);
    click("Resume editing");
    expect(screen.getByDisplayValue("Unfinished edit")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    expect(assistant.propose).not.toHaveBeenCalled();
    expect(save).not.toHaveBeenCalled();
    click("Cancel");
    expect(screen.getByRole("heading", { name: "Accepted edit" })).toBeTruthy();
    click("Save design");
    await screen.findByText("All changes saved");
    second.unmount();
    render(editor);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("isolates each owner, site and page, and can discard without saving", () => {
    const { props, save } = setup();
    const original = { ...props, recoveryOwner: "owner-session" };
    const view = render(<PageBuilder {...original} />);
    click("Edit section");
    fill("Heading", title);
    for (const change of [
      { recoveryOwner: "other-session" },
      { pageId: id(80) },
      { links: { ...props.links, site: "#other" } },
    ]) {
      view.rerender(<PageBuilder {...original} {...change} />);
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(screen.queryByDisplayValue(title)).toBeNull();
    }
    view.rerender(<PageBuilder {...original} />);
    click("Discard recovery");
    view.unmount();
    render(<PageBuilder {...original} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(save).not.toHaveBeenCalled();
  });

  it("requires comparing a newer save before resuming, including on an ambiguous response", async () => {
    const { props, save, page } = setup();
    props.recoveryOwner = "owner-session";
    save.mockRejectedValueOnce(new Error("network"));
    const first = render(<PageBuilder {...props} />);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    click("Save design");
    await screen.findByText(/Could not save/);
    first.unmount();
    const latest = structuredClone(page);
    latest.document.title = "A newer draft";
    render(<PageBuilder {...props} snapshot={{ base: 1, page: latest, revision: 4 }} />);
    expect(screen.getByRole("dialog", { name: "Review newer revision" }).textContent).toContain(
      title,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    click("Review recovered work");
    click("Resume editing");
    expect(save).toHaveBeenCalledTimes(1);
    click("Save design");
    await screen.findByText("All changes saved");
    expect(save).toHaveBeenLastCalledWith(1, 4, expect.any(String));
  });

  it("retires a copy already committed by a save whose response was lost", async () => {
    const { props, save } = setup();
    props.recoveryOwner = "owner-session";
    save.mockRejectedValueOnce(new Error("network"));
    const first = render(<PageBuilder {...props} />);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    click("Save design");
    await screen.findByText(/Could not save/);
    first.unmount();
    const page = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    render(<PageBuilder {...props} snapshot={{ base: 1, page, revision: 4 }} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByText("Saved draft")).toBeTruthy();
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("rejects expired or corrupted recovery and clears it on sign-out", () => {
    const { props } = setup();
    const editor = <PageBuilder {...props} recoveryOwner="owner-session" />;
    for (const reason of ["expired", "corrupted", "sign-out"]) {
      const first = render(editor);
      click("Edit section");
      fill("Heading", title);
      first.unmount();
      const key = sessionStorage.key(0)!;
      const item = JSON.parse(sessionStorage.getItem(key)!);
      if (reason === "sign-out") draftStorage.clear();
      else if (reason === "corrupted") sessionStorage.setItem(key, "invalid");
      else sessionStorage.setItem(key, JSON.stringify({ ...item, at: 0 }));
      const second = render(editor);
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(sessionStorage.getItem(key)).toBeNull();
      second.unmount();
    }
  });

  it("keeps saving and the exit warning usable when tab storage is unavailable", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { props } = setup();
    render(<PageBuilder {...props} recoveryOwner="owner-session" />);
    expect(screen.getByText(/Recovery is unavailable/)).toBeTruthy();
    click("Edit section");
    fill("Heading", title);
    click("Done");
    expect(window.dispatchEvent(new Event("beforeunload", { cancelable: true }))).toBe(false);
    click("Save design");
    await screen.findByText("All changes saved");
  });
});

describe("Page Builder section handoff", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("changes the simulated frame without adding a revision or losing the selected section", () => {
    const { props, save } = setup();
    const before = JSON.stringify(props.snapshot);
    const { container } = render(<PageBuilder {...props} />);
    click("Edit section");
    click("Phone");
    click("75%");
    click("Dark");
    expect(container.querySelector('[data-device="phone"]')?.getAttribute("style")).toContain(
      "375px",
    );
    expect(container.querySelector('[data-device="phone"]')?.getAttribute("style")).toContain(
      "0.75",
    );
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    click("100%");
    click("Desktop");
    click("Fit");
    click("Done");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit section" }));
    expect(screen.getByRole("link", { name: "Open saved preview" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    expect(JSON.stringify(props.snapshot)).toEqual(before);
    expect(save).not.toHaveBeenCalled();
  });

  it("preserves the cover and profile when adding Work to a column and Contact below", async () => {
    const { props, save, page } = setup();
    const { design } = createStartingLayout("About", {
      layout: "cover",
      sections: ["Hero", "Profile"],
    });
    Object.assign(page, design);
    render(<PageBuilder {...props} />);
    click("Outline");
    click("Row 2");
    const profileRow = screen.getByText("Row 2").closest("details")!;
    fireEvent.click(within(profileRow).getByRole("button", { name: "Add column" }));
    click("Browse catalog");
    click("Work");
    click("Add Work section");
    click("Done");
    click("Page");
    expect(screen.getByText("Row 2").closest("details")?.open).toBe(true);
    click("Pin left");
    click("Close page settings");
    const handle = screen.getByRole("separator", { name: "Resize page columns" });
    fireEvent.keyDown(handle, { key: "ArrowLeft" });
    expect(handle.getAttribute("aria-valuenow")).toBe("45");
    click("Catalog");
    click("Contact");
    click("Add Contact section");
    click("Done");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    const [hero, middle, closing] = saved.document.groups;
    expect(hero).toEqual(design.document.groups[0]);
    expect(middle?.slots[0]).toEqual(design.document.groups[1]?.slots[0]);
    expect(middle?.pinSlotId).toBe(middle?.slots[0]?.id);
    expect(middle?.leftPercent).toBe(45);
    expect(middle?.slots[1]?.placements[0]?.sectionId).toBe(saved.sections[2]?.id);
    expect(closing?.slots[0]?.placements[0]?.sectionId).toBe(saved.sections[3]?.id);
  });

  it("keeps a scoped column change through save and reveals its site source on reset", async () => {
    const { props, save, row } = splitPage();
    const first = render(<PageBuilder {...props} />);
    async function openColumn() {
      click("Page");
      fireEvent.click(screen.getByText("Row 1"));
      fireEvent.click(screen.getAllByText("Column theme")[0]!);
      return screen.findByRole("button", { name: "Reset Color mode to inherited value" });
    }
    const original = await openColumn();
    expect(original).toHaveProperty("disabled", true);
    click("Mode: dark");
    expect(screen.getByText("Dark · Column")).toBeTruthy();
    click("Save design");
    await screen.findByText("All changes saved");
    const page = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    const columns = page.document.groups[0]!.slots;
    expect(columns[0]?.theme).toEqual({ mode: "dark" });
    expect(columns[1]).toEqual(row.slots[1]);
    first.unmount();
    render(<PageBuilder {...props} snapshot={{ base: 1, page, revision: 4 }} />);
    const reset = await openColumn();
    expect(reset).toHaveProperty("disabled", false);
    fireEvent.click(reset);
    expect(screen.getByText("Light · Site")).toBeTruthy();
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("saves a pinned column by slot ID and undoes a ratio or pin change independently", async () => {
    const { props, save, row } = splitPage();
    render(<PageBuilder {...props} />);
    click("Page");
    fireEvent.click(screen.getByText("Row 1"));
    click("Pin left");
    click("35 / 65");
    click("Unpin");
    click("Undo");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    expect(saved.document.groups[0]).toEqual({
      ...row,
      leftPercent: 35,
      pinSlotId: row.slots[0]!.id,
    });
  });

  it("saves a named preset without editing the page, then inserts only on demand", async () => {
    const { props, save } = setup();
    const entry = { id: id(95), kind: "section-template" as const, name: "Dinner", revision: 1 };
    const presets = {
      list: vi.fn(async () => []),
      load: vi.fn(async () => createSection(id(96), "Dinner")),
      save: vi.fn(async () => entry),
    };
    render(<PageBuilder {...props} presets={presets} />);
    click("Catalog");
    click("My presets");
    await screen.findByText("No presets saved for this site.");
    fill("Preset name", "Dinner");
    click("Save preset");
    await screen.findByRole("button", { name: "Insert Dinner" });
    expect(presets.save).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ kind: "section-template", name: "Dinner" }),
    );
    expect(save).not.toHaveBeenCalled();
    click("Insert Dinner");
    await screen.findByRole("button", { name: "Done" });
    click("Done");
    click("Save design");
    await screen.findByText("All changes saved");
    expect(JSON.parse(save.mock.calls[0]![2]).sections).toHaveLength(2);
  });

  it("creates a named section type and requires confirmation before archiving it", async () => {
    const { props, save } = setup();
    const entry = {
      definitionId: id(96),
      id: id(95),
      kind: "section-template" as const,
      name: "Dinner",
      revision: 1,
    };
    const presets = {
      archive: vi.fn(async () => true),
      list: vi.fn(async () => []),
      load: vi.fn(),
      save: vi.fn(async () => entry),
    };
    render(<PageBuilder {...props} presets={presets} />);
    click("Catalog");
    click("My presets");
    await screen.findByText("No presets saved for this site.");
    fireEvent.click(screen.getByRole("switch", { name: "Save as a custom section type" }));
    fill("Preset name", "Dinner");
    click("Create custom type");
    await screen.findByRole("button", { name: "Archive Dinner" });
    expect(presets.save).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ kind: "section-template", name: "Dinner" }),
      0,
    );
    click("Archive Dinner");
    expect(presets.archive).not.toHaveBeenCalled();
    click("Archive");
    await screen.findByText("No presets saved for this site.");
    expect(presets.archive).toHaveBeenCalledWith(entry);
    expect(save).not.toHaveBeenCalled();
  });

  it("confirms a page definition before replacing content and undoes it once", async () => {
    const { props, save } = setup();
    const entry = {
      definitionId: id(97),
      id: id(95),
      kind: "page-template" as const,
      name: "Dinner",
      revision: 1,
    };
    const presets = {
      list: vi.fn(async () => [entry]),
      load: vi.fn(async () => ({
        document: { groups: [], schemaVersion: 2 as const, title: "Other page" },
        sections: [],
      })),
      save: vi.fn(async () => entry),
    };
    render(<PageBuilder {...props} presets={presets} />);
    click("Catalog");
    click("My presets");
    await screen.findByRole("button", { name: "Use page Dinner" });
    click("Use page Dinner");
    expect(presets.load).not.toHaveBeenCalled();
    click("Replace page content");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(save).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Edit section" })).toBeNull();
    click("Undo");
    expect(screen.getByRole("button", { name: "Edit section" })).toBeTruthy();
  });

  it("reviews linked template sections without writes and undoes the batch together", async () => {
    const { props, save } = setup();
    render(<PageBuilder {...props} />);
    click("Catalog");
    click("Sections from a template");
    const toggle = (name: string) => fireEvent.click(screen.getByRole("checkbox", { name }));
    toggle("Selected work");
    click("Cancel");
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    click("Sections from a template");
    toggle("Contact Alex");
    expect(screen.getByRole("alert").textContent).toContain("Contact Alex");
    expect(screen.getByRole("button", { name: "Add selected sections" })).toHaveProperty(
      "disabled",
      true,
    );
    toggle("Say hello");
    toggle("Selected work");
    click("Add selected sections");
    const action = await screen.findByRole("link", { name: "Contact Alex" });
    const target = document.querySelector(action.getAttribute("href")!);
    expect(target?.textContent).toContain("Tell me what you are making");
    // The open catalog previews a section with the same title, so look only at the page.
    const canvas = within(screen.getByRole("region", { name: "Page canvas" }));
    expect(canvas.getByText("Selected work")).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
    click("Undo");
    expect(screen.queryByRole("link", { name: "Contact Alex" })).toBeNull();
    expect(canvas.queryByText("Selected work")).toBeNull();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
  });

  it("keeps the outline, canvas and row inspector on the selected item without a draft edit", () => {
    const { props, services } = splitPage();
    const { container } = render(<PageBuilder {...props} />);
    click("Outline");
    click("Left column");
    expect(container.querySelector("[data-selected-slot]")).toBeTruthy();
    expect(screen.getByText("Row 1").closest("details")?.open).toBe(true);
    click("Outline");
    expect(screen.getByRole("button", { name: "Left column", pressed: true })).toBeTruthy();
    click("Edit Services");
    click("Cancel");
    expect(
      container.querySelector("[data-selected-section]")?.getAttribute("data-design-item"),
    ).toEqual(services.sectionId);
    click("Outline");
    expect(screen.getByRole("button", { name: "Edit Services", pressed: true })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
  });

  it("hides a placement on phone, keeps it after a move and restores it from Outline", async () => {
    const { props, save } = splitPage();
    const { container } = render(<PageBuilder {...props} />);
    click("Page");
    fireEvent.click(screen.getByText("Row 1"));
    const phone = screen.getByRole("switch", { name: "Services · Phone" });
    fireEvent.click(phone);
    expect(screen.getByRole("heading", { name: "Services" })).toBeTruthy();
    click("Phone");
    expect(screen.queryByRole("heading", { name: "Services" })).toBeNull();
    expect(container.querySelector("[data-page-width]")).toBeNull();
    click("Outline");
    click("Move section · Services");
    click("Row 1 · Right column · At the end");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    const moved = saved.document.groups[0]!.slots[1]!.placements.at(-1)!;
    expect(moved.visibility).toEqual({ phone: false });
    expect(moved.presentation.padding).toBe("tight");
    click("Show on all devices · Services");
    expect(screen.getByRole("heading", { name: "Services" })).toBeTruthy();
    click("Undo");
    expect(screen.queryByRole("heading", { name: "Services" })).toBeNull();
    click("Redo");
    click("Save design");
    await screen.findByText("All changes saved");
    const reset = JSON.parse(save.mock.calls[1]![2]).document.groups[0].slots[1].placements.at(-1);
    expect(reset.visibility).toBeUndefined();
    expect(reset.id).toBe(moved.id);
    expect(reset.presentation).toEqual(moved.presentation);
  });

  it("uses the same placement command for dragging and drops an invalid move without history", () => {
    const { props, services } = splitPage();
    const commit = vi.spyOn(pageEditor, "applyGroupEdits").mockImplementationOnce(() => {
      throw new RangeError("Stale target");
    });
    render(<PageBuilder {...props} />);
    click("Outline");
    const move = screen.getByRole("button", { name: "Move section · Services" });
    const target = screen.getByRole("button", { name: "Edit Contact" });
    const dataTransfer = { setData: vi.fn() };
    fireEvent.dragStart(move, { dataTransfer });
    fireEvent.dragOver(target, { dataTransfer });
    fireEvent.drop(target, { dataTransfer });
    expect(commit).toHaveBeenCalledWith(expect.anything(), [
      expect.objectContaining({
        beforeId: id(52),
        placementId: services.id,
        slotId: id(51),
        type: "move",
      }),
    ]);
    expect(screen.getByText(/This layout change could not be applied/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    fireEvent.dragStart(move, { dataTransfer });
    fireEvent.drop(target, { dataTransfer });
    click("Undo");
    expect(screen.getByText("Saved draft")).toBeTruthy();
  });

  it("moves by placement ID across columns and within a column without losing overrides", async () => {
    const { props, save, row, services } = splitPage();
    render(<PageBuilder {...props} />);
    click("Outline");
    click("Move section · Services");
    click("Row 1 · Right column · Before Contact");
    click("Undo");
    expect(screen.getByText("Saved draft")).toBeTruthy();
    click("Redo");
    click("Move section · Services");
    click("Row 1 · Right column · At the end");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    expect(saved.document.groups[0]).toEqual({
      ...row,
      slots: [
        { id: row.slots[0]!.id, placements: [] },
        { id: id(51), placements: [...row.slots[1]!.placements, services] },
      ],
    });
  });

  it("previews all placements including hidden sections and collapses once after confirmation", async () => {
    const { props, save, row } = splitPage();
    render(<PageBuilder {...props} />);
    click("Outline");
    fireEvent.click(screen.getByText("Row options"));
    click("Combine columns");
    const preview = screen.getByRole("dialog", { name: "Combine columns" });
    expect(preview.textContent).toMatch(/Services.*Contact.*Hidden/);
    click("Cancel");
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
    click("Combine columns");
    click("Apply layout");
    click("Undo");
    expect(screen.getByText("Saved draft")).toBeTruthy();
    click("Redo");
    click("Save design");
    await screen.findByText("All changes saved");
    const saved = pageForgePageDraftSchema.parse(JSON.parse(save.mock.calls[0]![2]));
    expect(saved.document.groups).toEqual([
      {
        id: row.id,
        slots: [{ id: row.slots[0]!.id, placements: row.slots.flatMap((s) => s.placements) }],
      },
    ]);
  });

  it("keeps local edits across path changes but never reuses a session for another page", () => {
    const { props } = setup();
    const { rerender } = render(<PageBuilder {...props} />);
    click("Edit section");
    fill("Heading", "Only on this page");
    rerender(<PageBuilder {...props} initial={{ ...props.initial, slug: "new-path" }} />);
    expect(screen.getByDisplayValue("Only on this page")).toBeTruthy();
    rerender(<PageBuilder {...props} pageId={id(30)} snapshot={null} />);
    expect(screen.queryByDisplayValue("Only on this page")).toBeNull();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveProperty("disabled", true);
  });

  it("still warns when the first unsaved edit has fallen out of undo history", () => {
    const { props } = setup();
    render(<PageBuilder {...props} />);
    click("Edit section");
    const heading = screen.getByRole("textbox", { name: "Heading" });
    const undo = screen.getByRole("button", { name: "Undo" });
    for (let i = 1; i <= historyLimit + 1; i++) fill("Heading", `Edit ${i}`);
    for (let i = 0; i < historyLimit; i++) fireEvent.click(undo);
    expect(heading).toHaveProperty("value", "Edit 1");
    expect(undo).toHaveProperty("disabled", true);
    expect(window.dispatchEvent(new Event("beforeunload", { cancelable: true }))).toBe(false);
    click("Cancel");
    expect(window.dispatchEvent(new Event("beforeunload", { cancelable: true }))).toBe(true);
  });

  it("warns before leaving unfinished and unsaved edits, but not after cancel or save", async () => {
    const { props } = setup();
    const canLeave = () => window.dispatchEvent(new Event("beforeunload", { cancelable: true }));
    render(<PageBuilder {...props} />);
    click("Edit section");
    expect(canLeave()).toBe(true);
    fill("Heading", title);
    expect(canLeave()).toBe(false);
    click("Cancel");
    expect(canLeave()).toBe(true);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    expect(canLeave()).toBe(false);
    click("Save design");
    await screen.findByText("All changes saved");
    // React can paint the save message before the effect removes the unload warning.
    await waitFor(() => expect(canLeave()).toBe(true));
  });

  it("saves the same page after manual and reviewed edits and records a single page undo", async () => {
    const { props, save, assistant, page } = setup();
    const manual = render(<PageBuilder {...props} />);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    click("Save design");
    await screen.findByText("All changes saved");
    const payload = save.mock.calls[0]![2];
    expect(pageForgePageDraftSchema.parse(JSON.parse(payload)).sections[0]).toMatchObject({
      document: { header: { title } },
    });
    manual.unmount();
    save.mockClear();

    render(<PageBuilder {...props} />);
    click("Edit section");
    await review();
    click("Discard");
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Undo" }).hasAttribute("disabled")).toBe(true);
    await review();
    click("Apply changes");
    await screen.findByDisplayValue(title);
    click("Done");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit section" }));
    click("Undo");
    expect(screen.getByRole("button", { name: "Undo" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("heading", { name: "Services" })).toBeTruthy();
    click("Redo");
    expect(save).not.toHaveBeenCalled();
    click("Save design");
    await screen.findByText("All changes saved");
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("review");
    expect(save).toHaveBeenCalledExactlyOnceWith(1, 3, payload);
    expect(page.sections[0]).toEqual(services());
  });

  it("requires another explicit save against the latest revision after a reviewed edit conflicts", async () => {
    const { props, page, save, assistant } = setup();
    const latest = structuredClone(page);
    latest.document.title = "Renamed in another tab";
    save.mockResolvedValueOnce({ conflict: { page: latest, revision: 4 } });
    render(<PageBuilder {...props} />);
    click("Edit section");
    await review();
    click("Apply changes");
    await screen.findByDisplayValue(title);
    click("Done");
    click("Save design");
    await screen.findByRole("dialog", { name: "Review save conflict" });
    expect(screen.getByText(latest.document.title)).toBeTruthy();
    click("Keep my changes for review");
    expect(save).toHaveBeenCalledTimes(1);
    const payload = save.mock.calls[0]![2];
    expect(save).toHaveBeenCalledWith(1, 3, payload);
    expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    click("Save design");
    await screen.findByText("All changes saved");
    expect(save).toHaveBeenNthCalledWith(2, 1, 4, payload);
    expect(assistant.accept).toHaveBeenCalledTimes(1);
  });

  it("discards new proposals without changing the saved draft and can undo the accepted insertion", async () => {
    const { props, save, assistant } = setup(true);
    render(<PageBuilder {...props} />);
    click("Add");
    await review(true);
    click("Discard");
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(screen.getByText("Saved draft")).toBeTruthy();
    await review(true);
    click("Add section");
    await screen.findByDisplayValue(title);
    click("Done");
    expect(screen.getAllByRole("button", { name: "Edit section" })).toHaveLength(2);
    click("Undo");
    expect(screen.getAllByRole("button", { name: "Edit section" })).toHaveLength(1);
    expect(screen.getByText("Saved draft")).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("review");
  });
});

describe("Page layout proposals", () => {
  afterEach(cleanup);

  function layout() {
    const { props, page, save } = setup();
    const after = structuredClone(page);
    after.document.groups[0]!.slots[0]!.placements[0]!.visible = false;
    const assistant = {
      accept: vi.fn(async () => ({ page: after })),
      propose: vi.fn(async ({ requestId }: { requestId: string }) => ({
        after,
        before: page,
        missingFacts: [] as string[],
        requestId,
        summary: "Hide services",
        ticket: "checked",
      })),
    };
    return { after, assistant, page, props, save };
  }

  async function review() {
    click("Ask AI about this page");
    fireEvent.change(screen.getByRole("textbox", { name: "Describe the change" }), {
      target: { value: "Hide services" },
    });
    click("Generate proposal");
    await screen.findByText("Hide services", { selector: "p" });
  }

  it("previews a layout proposal on phone without writing and accepts as one undoable edit", async () => {
    const { props, assistant, save } = layout();
    render(<PageBuilder {...props} pageAssistant={assistant} />);
    await review();
    const modal = screen.getByRole("dialog");
    const phone = Array.from(modal.querySelectorAll("button")).find((el) =>
      /phone/i.test(el.getAttribute("aria-label") ?? el.textContent),
    );
    if (!phone) throw new Error("Missing phone preview");
    fireEvent.click(phone);
    expect(modal.querySelector('[data-device="phone"]')).toBeTruthy();
    expect(assistant.accept).not.toHaveBeenCalled();
    click("Apply to draft");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("checked");
    expect(save).not.toHaveBeenCalled();
    expect(screen.getByText("Unsaved changes")).toBeTruthy();
    click("Undo");
    expect(screen.getByText("Saved draft")).toBeTruthy();
  });

  it("warns about sample copy only when a proposal adds a section", async () => {
    const { after, props, assistant } = layout();
    const sample = /New sections use sample content/;
    render(<PageBuilder {...props} pageAssistant={assistant} />);
    await review();
    expect(screen.queryByText(sample)).toBeNull();
    click("Edit prompt");
    const added = createStartingLayout("Alex", { layout: "single", sections: ["Contact"] }).design;
    after.document.groups.push(...added.document.groups);
    after.sections.push(...added.sections);
    click("Generate proposal");
    expect(await screen.findByText(sample)).toBeTruthy();
  });

  it("leaves history untouched when a layout proposal is dismissed", async () => {
    const { props, assistant } = layout();
    render(<PageBuilder {...props} pageAssistant={assistant} />);
    await review();
    click("Discard proposal");
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Undo" }).disabled).toBe(true);
  });

  it("rejects a layout proposal if the returned page differs from the preview", async () => {
    const { props, assistant, page } = layout();
    assistant.accept.mockResolvedValueOnce({ page });
    render(<PageBuilder {...props} pageAssistant={assistant} />);
    await review();
    click("Apply to draft");
    expect(await screen.findByRole("alert")).toBeTruthy();
    click("Discard proposal");
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Undo" }).disabled).toBe(true);
  });
});

describe("editing on the page", () => {
  afterEach(cleanup);

  const canvas = () => within(screen.getByRole("region", { name: "Page canvas" }));
  const editor = () => screen.queryByRole("textbox", { name: "Title" });

  function open(text: string) {
    fireEvent.click(canvas().getByText(text));
  }

  it("changes clicked text, saves it and undoes it in one step", async () => {
    const { props, save } = setup();
    render(<PageBuilder {...props} simpleEditor />);

    open("Private dining");
    fill("Title", "Chef's table");
    click("Apply");

    expect(canvas().getByText("Chef's table")).toBeTruthy();
    expect(editor()).toBeNull();
    click("Save design");
    await waitFor(() => expect(save).toHaveBeenCalled());
    expect(save.mock.calls[0]?.[2]).toContain("Chef's table");
    click("Undo");
    expect(canvas().getByText("Private dining")).toBeTruthy();
  });

  it("opens from the keyboard and applies with Enter", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    fireEvent.keyDown(canvas().getByText("Services"), { key: "Enter" });
    const input = screen.getByRole("textbox", { name: "Heading" });
    fireEvent.change(input, { target: { value: "What we serve" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(canvas().getByText("What we serve")).toBeTruthy();
  });

  it("keeps the old text on Escape", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    open("Private dining");
    fill("Title", "Chef's table");
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Title" }), { key: "Escape" });

    expect(editor()).toBeNull();
    expect(canvas().getByText("Private dining")).toBeTruthy();
  });

  it("returns focus to the text after Escape", async () => {
    render(<PageBuilder {...setup().props} simpleEditor />);
    const text = canvas().getByText("Private dining");

    open("Private dining");
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Title" }), { key: "Escape" });

    await waitFor(() => expect(document.activeElement).toBe(text));
  });

  it("refuses empty required text", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    open("Private dining");
    fill("Title", " ");

    expect(screen.getByRole("alert").textContent).toBe("Enter some text.");
    expect(screen.getByRole("button", { name: "Apply" }).hasAttribute("disabled")).toBe(true);
  });

  it("is off unless the host turns it on", () => {
    render(<PageBuilder {...setup().props} />);

    open("Private dining");

    expect(editor()).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Section design");
  });

  it("replaces a clicked photo and undoes it in one step", () => {
    const { page, props } = setup();
    const assets = [
      { bytes: 1, id: id(60), label: "Dining room", status: "approved" as const },
      { bytes: 1, id: id(61), label: "Garden table", status: "approved" as const },
      { bytes: 1, id: id(62), label: "Withdrawn", status: "revoked" as const },
    ];
    Object.assign(page.sections[0]!.document, {
      cover: { alt: "Dining room", assetId: id(60), enabled: true },
    });
    render(
      <PageBuilder {...props} assets={assets} assetUrl={(key) => `/img/${key}`} simpleEditor />,
    );
    const photo = () => canvas().getByRole("img", { name: /Dining room|Garden table/ });

    fireEvent.click(photo());
    expect(screen.queryByRole("button", { name: "Withdrawn" })).toBeNull();
    click("Garden table");

    expect(photo().getAttribute("src")).toContain(`/img/${id(61)}`);
    expect(screen.queryByRole("button", { name: "Garden table" })).toBeNull();
    click("Undo");
    expect(photo().getAttribute("src")).toContain(`/img/${id(60)}`);
  });
});

describe("editing a section in place", () => {
  afterEach(cleanup);

  const canvas = () => within(screen.getByRole("region", { name: "Page canvas" }));
  const heading = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Heading" });

  function openSection() {
    fireEvent.click(canvas().getByRole("button", { name: "Edit section" }));
  }

  it("applies panel changes to the page at once, without Cancel and Done", async () => {
    const { props, save } = setup();
    render(<PageBuilder {...props} simpleEditor />);

    openSection();
    fireEvent.change(heading(), { target: { value: "What we serve" } });

    expect(screen.queryByRole("button", { name: "Done" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();
    click("Save design");
    await waitFor(() => expect(save).toHaveBeenCalled());
    expect(save.mock.calls[0]?.[2]).toContain("What we serve");
    click("Undo");
    expect(heading().value).toBe("Services");
  });

  it("keeps the spaces while a heading is being typed", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    openSection();
    fireEvent.change(heading(), { target: { value: "What " } });

    expect(heading().value).toBe("What ");
  });

  it("keeps an unfinished value in the panel and off the page until it is valid", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    openSection();
    fireEvent.change(heading(), { target: { value: "x".repeat(400) } });

    expect(heading().value).toHaveLength(400);
    expect(canvas().queryByText("x".repeat(400))).toBeNull();
    click("Undo");
    expect(heading().value).toBe("Services");
  });
});

describe("the simple editor", () => {
  afterEach(cleanup);

  const tools = () => screen.queryByRole("group", { name: "Page tools" });
  const list = () => within(screen.getByRole("region", { name: "Sections" }));

  async function saved(save: ReturnType<typeof setup>["save"]) {
    click("Save design");
    await waitFor(() => expect(save).toHaveBeenCalled());
    return JSON.parse(save.mock.calls.at(-1)![2]) as PageForgePageDraft;
  }

  it("lists the sections in place of the tool dock, which More options brings back", () => {
    render(<PageBuilder {...splitPage().props} simpleEditor />);

    expect(list().getByRole("button", { name: "Edit Services" })).toBeTruthy();
    expect(list().getByRole("button", { name: "Edit Contact" })).toBeTruthy();
    expect(tools()).toBeNull();
    click("Page options");
    expect(tools()).toBeTruthy();
    click("Simple view");
    expect(tools()).toBeNull();
  });

  it("opens a section from the list and hides it", async () => {
    const { props, save } = setup();
    render(<PageBuilder {...props} simpleEditor />);

    click("Edit Services");
    fireEvent.click(screen.getByRole("switch", { name: "Show section" }));

    const page = await saved(save);
    expect(page.document.groups[0]?.slots[0]?.placements[0]?.visible).toBe(false);
  });

  it("reorders sections from the list", async () => {
    const { props, save, services, row } = splitPage();
    render(<PageBuilder {...props} simpleEditor />);

    click("Edit Contact");
    click("Move Contact up");

    const page = await saved(save);
    const ids = page.document.groups.flatMap((group) =>
      group.slots.flatMap((slot) => slot.placements.map((item) => item.sectionId)),
    );
    expect(ids).toEqual([row.slots[1]!.placements[0]!.sectionId, services.sectionId]);
  });

  it("adds a ready section below the selected one and opens it", async () => {
    const { props, save } = splitPage();
    render(<PageBuilder {...props} simpleEditor />);

    click("Edit Services");
    click("Add section");
    const dialog = within(screen.getByRole("dialog", { name: "Add section" }));
    fireEvent.click(dialog.getByRole("button", { name: "Add Questions and answers" }));

    expect(screen.queryByRole("dialog")).toBeNull();
    const panel = within(screen.getByRole("region", { name: "Section options" }));
    expect(panel.getByRole("heading", { name: "Good to know" })).toBeTruthy();
    const page = await saved(save);
    expect(page.document.groups).toHaveLength(2);
    click("Undo");
    expect(list().queryByRole("button", { name: "Edit Good to know" })).toBeNull();
  });

  it("previews ready sections in the site's theme, without its header", () => {
    const { props } = setup();
    const settings = {
      ...props.settings,
      appearance: { font: "serif" as const },
      theme: "dark" as const,
    };
    render(<PageBuilder {...props} settings={settings} simpleEditor />);

    click("Add section");

    const dialog = screen.getByRole("dialog", { name: "Add section" });
    const preview = dialog.querySelector("[data-ready-section=services]");
    expect(preview?.querySelector("[data-theme=dark], .dark, [data-mode=dark]")).toBeTruthy();
    expect(preview?.textContent).toContain("What we fix");
    expect(preview?.textContent).not.toContain("Dining");
    const closing = dialog.querySelector("[data-ready-section=closing]");
    expect(closing?.textContent).toContain("Start a conversation");
    // Only a site with photos can fill these.
    expect(dialog.querySelector("[data-ready-section=projects]")).toBeNull();
    expect(dialog.textContent).toContain("Add a photo to your site");
  });

  it("keeps the full catalog one step away", () => {
    render(<PageBuilder {...setup().props} simpleEditor />);

    click("Add section");
    click("All sections and templates");

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("heading", { name: "Section catalog" })).toBeTruthy();
  });
});

describe("saving automatically in the simple editor", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  function start(props: PageBuilderProps) {
    vi.useFakeTimers();
    render(<PageBuilder {...props} />);
    click("Edit Services");
  }
  const type = (value: string) => fill("Heading", value);
  const wait = (time = 2000) => act(() => vi.advanceTimersByTimeAsync(time));

  it("saves once after the owner stops typing", async () => {
    const { props, save } = setup();
    start({ ...props, simpleEditor: true });

    type("What");
    await wait(1000);
    type("What we serve");
    await wait(1000);
    expect(save).not.toHaveBeenCalled();
    await wait();
    await wait();

    expect(save).toHaveBeenCalledOnce();
    expect(save.mock.calls[0]?.[2]).toContain("What we serve");
    expect(screen.getByRole("status").textContent).toBe("Saved draft");
  });

  it("leaves the first save of a page to the owner", async () => {
    const { props, save } = setup();
    start({ ...props, simpleEditor: true, snapshot: { ...props.snapshot!, revision: 0 } });

    type("What we serve");
    await wait(10_000);

    expect(save).not.toHaveBeenCalled();
  });

  it("does not repeat a failed save until something changes", async () => {
    const { props, save } = setup();
    save.mockResolvedValue({ error: "Could not save" });
    start({ ...props, simpleEditor: true });

    type("First");
    await wait();
    await wait(10_000);
    expect(save).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toBe("Could not save");
    type("Second");
    await wait();

    expect(save).toHaveBeenCalledTimes(2);
  });

  it("keeps editing open while a save is on its way", async () => {
    const { props, save } = setup();
    save.mockReturnValue(new Promise(() => {}));
    start({ ...props, simpleEditor: true });

    type("First");
    await wait();
    expect(screen.getByRole("status").textContent).toBe("Saving…");
    // A second save beside the first would report a false conflict.
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Saving…" }).disabled).toBe(true);
    type("Second");
    await wait(10_000);

    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Heading" }).value).toBe("Second");
    expect(save).toHaveBeenCalledOnce();
  });

  it("stays off in the detailed editor", async () => {
    const { props, save } = setup();
    vi.useFakeTimers();
    render(<PageBuilder {...props} />);
    fireEvent.click(
      within(screen.getByRole("region", { name: "Page canvas" })).getByRole("button", {
        name: "Edit section",
      }),
    );
    type("What we serve");
    click("Done");
    await wait(10_000);

    expect(save).not.toHaveBeenCalled();
  });
});
