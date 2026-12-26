"use client";

import styles from "./design-builder.module.css";

import { useLayoutEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import {
  type PageForgeAsset,
  type PageForgeCollectionProjection,
  type PageForgeDraft,
  type PageForgePageDraft,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  type PageForgeSectionTheme,
  type PageForgeSettings,
  pageForgePageDraftSchema,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Eye, Lock, PanelRightClose, PanelsTopLeft } from "@mystudio/ui/icons";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";

import { insertReadySection } from "../../catalog/sections/ready-sections";
import type { PageLayoutAssistant } from "../../document/pages/assistant-contract";
import { pageEditor as model } from "../../document/pages/editor";
import {
  type GroupEdit,
  sectionLocation,
  type InsertTarget as Target,
} from "../../document/pages/group-edits";
import type { DraftHistory } from "../../document/sections/history";
import type { CanvasTools } from "../../renderer/canvas-layout";
import { PageDocument } from "../../renderer/PageDocument";
import { type BlockTarget, SectionBuilder, type SectionPanel } from "../section-builder";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { ThemeParents } from "../shared/DesignFields";
import { PreviewViewport } from "../shared/PreviewViewport";
import { usePreviewControls } from "../shared/usePreviewControls";
import { BuilderHeader } from "./BuilderHeader";
import { BuilderNotices } from "./BuilderNotices";
import { blockCanvasTools, pageCanvasTools } from "./canvas-tools";
import { clickedSection } from "./clicked-section";
import { NewSiteFacts } from "./NewSiteFacts";
import { type Edit, editorMode } from "./opened-section";
import { PageLayoutReview } from "./PageLayoutReview";
import { PagePanels, type Panel, type Update } from "./PagePanels";
import type { Presets } from "./PrivatePresets";
import { ReadySections } from "./ReadySections";
import { RecoveryReview, SaveConflict, type SavedDesign } from "./SaveConflict";
import { SimpleEditor, type SimpleTab } from "./SimpleEditor";
import type { DescribePhoto } from "./SimplePhotoText";
import { useAutosave } from "./useAutosave";
import { useDraftGuard } from "./useDraftGuard";
import { useInlineEditing } from "./useInlineEditing";
import { usePageRecovery } from "./usePageRecovery";

type Page = PageForgePageDraft;
type Section = Page["sections"][number];
export type PageBuilderProps = {
  /** Supplied only by an authorized editor host. */
  recoveryOwner?: string;
  presets?: Presets;
  pageAssistant?: PageLayoutAssistant;
  describePhoto?: DescribePhoto;
  sectionAssistant?: SectionAssistant;
  /** The new one-screen editor. Off unless the host turns it on. */
  simpleEditor?: boolean;
  initial: PageForgeDraft;
  snapshot: { page: Page; base: number | null; revision: number } | null;
  links: { audience?: string; site: string; original: string; preview: string; release: string };
  navigationLabels: Record<string, string>;
  assetUrl: (id: string) => string;
  pageId: string;
  settings: PageForgeSettings;
  assets: PageForgeAsset[];
  /** Read-only summaries authorized by the host for the current page. */
  collections?: readonly PageForgeCollectionProjection[];

  save: (
    base: number,
    revision: number,
    body: string,
  ) => Promise<{ error: string } | { revision: number } | { conflict: SavedDesign }>;
};
function hasPageChanges(page: Page, initial: Page, saved: Page | undefined, revision: number) {
  return saved ? saved !== page : revision > 0 || page !== initial;
}

function designStatus({
  editing,
  message,
  saved,
  saving,
}: {
  editing: boolean;
  message: string;
  saved: boolean;
  saving: boolean;
}) {
  if (saving) return "Saving…";
  if (message) return message;
  if (editing) return "Finish this section to save the page.";
  return saved ? "Saved draft" : "Unsaved changes";
}

function isStale(snapshot: PageBuilderProps["snapshot"], revision: number, confirmed: boolean) {
  return snapshot !== null && snapshot.base !== revision && !confirmed;
}

export function PageBuilder(props: PageBuilderProps) {
  return (
    <PageSession
      key={JSON.stringify([props.recoveryOwner, props.links.site, props.pageId])}
      {...props}
    />
  );
}

function PageSession({
  presets,
  recoveryOwner,
  sectionAssistant,
  pageAssistant,
  describePhoto,
  simpleEditor = false,
  initial,
  snapshot,
  links,
  settings,
  assets,
  collections,
  pageId,
  assetUrl,
  navigationLabels,
  save,
}: PageBuilderProps) {
  const t = useMessages().studio.sectionTools;
  const { createHistory, groupOriginal, placementFor, updateSection, recordChange, undo, redo } =
    model;
  const [history, setHistory] = useState(() =>
    createHistory(snapshot?.page ?? groupOriginal(initial)),
  );
  const [saved, setSaved] = useState<Page | undefined>(snapshot?.page);
  const [conflict, setConflict] = useState<SavedDesign>();
  const [revision, setRevision] = useState(snapshot?.revision ?? 0);
  const [session, setSession] = useState<DraftHistory<Edit>>();
  const [originalEdit, setOriginalEdit] = useState<Edit>();
  // The simple editor's way to every other tool, shown in place of its list and short panel.
  const [advanced, setAdvanced] = useState(false);
  const [tab, setTab] = useState<SimpleTab>("preview");
  const classic = !simpleEditor || advanced;
  const [choosing, setChoosing] = useState(false);
  // Simple editor only: the panel holds a value the page cannot accept yet.
  const [unfinished, setUnfinished] = useState(false);
  const textGesture = useRef<string | undefined>(undefined);
  const canvas = useRef<HTMLElement>(null);
  const [selectedItem, setSelectedItem] = useState<string>();
  const [selectedBlock, setSelectedBlock] = useState<string>();
  const [blockTarget, setBlockTarget] = useState<BlockTarget>();
  function openBlock(id?: string) {
    setBlockTarget(undefined);
    setSelectedBlock(id);
    setSectionPanel("content");
  }
  const [sectionPanel, setSectionPanel] = useState<SectionPanel>("content");
  const [panel, setPanel] = useState<Panel>(null);
  const [full, setFull] = useState(false);
  const { toolbar, theme } = usePreviewControls(settings.theme, simpleEditor);

  const [live, setLive] = useState<Page>();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<Target>();
  const page = history.present;
  const { selection, sectionChanged, separate, steps } = editorMode({
    history,
    original: originalEdit,
    page,
    session,
    simple: simpleEditor,
    unfinished,
  });
  const editing = selection?.section;
  const [confirmed, setConfirmed] = useState(false);
  const [beforeAdd, setBeforeAdd] = useState<typeof history>();
  const returnTo = useRef<string | undefined>(undefined);
  useLayoutEffect(() => {
    if (editing || !returnTo.current) return;
    const trigger = canvas.current?.querySelector<HTMLButtonElement>(
      `[data-design-item="${returnTo.current}"] > button[aria-label="Edit section"]`,
    );
    returnTo.current = undefined;
    (trigger ?? canvas.current)?.focus({ preventScroll: true });
    trigger?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [editing]);
  const scrollTo = useRef<string | undefined>(undefined);
  useLayoutEffect(() => {
    if (!scrollTo.current) return;
    const added = canvas.current?.querySelector(`[data-design-item="${scrollTo.current}"]`);
    if (!added) return;
    scrollTo.current = undefined;
    added.scrollIntoView?.({ block: "center" });
  });
  const stale = isStale(snapshot, initial.revision, confirmed);

  const [initialPage] = useState(page);
  // An untouched first design has no saved snapshot. A conflict can also clear it.
  const pageChanged = hasPageChanges(page, initialPage, saved, revision);
  const dirty = sectionChanged || pageChanged;
  const ready = useDraftGuard(dirty);
  const recovery = usePageRecovery({
    base: initial.revision,
    beforeAdd: beforeAdd?.present,
    blockId: selectedBlock,
    dirty,
    owner: recoveryOwner,
    page,
    pageId,
    pending: live,
    revision,
    sectionChanged,
    sectionId: editing?.id,
    site: links.site,
  });
  // The simple editor saves in the background, so only the detailed one waits for a save.
  const busy = !ready || (saving && !simpleEditor) || !!recovery.candidate;
  // An unfinished value, or a section edited apart from the page, locks page tools.
  const pageLocked = busy || sectionChanged || separate;

  function selectPanel(next: Panel, position?: Target) {
    // Browsing the catalog preserves the insertion point chosen on the canvas.
    if (next !== "catalog") setTarget(position);
    setPanel(next);
  }

  function selectSection(key: string) {
    if (editing?.id === key) {
      setSectionPanel("content");
      return;
    }
    if (editing && !finishSection(true)) return;
    openSection(page.sections.find((section) => section.id === key));
  }
  function openSection(section: Section | undefined, source = page) {
    setUnfinished(false);
    selectPanel(null);
    openBlock();
    setMessage("");
    const original = section && {
      section,
      theme: placementFor(source, section.id)?.presentation.theme,
    };
    setSelectedItem(section?.id);
    setOriginalEdit(original);
    setSession(original && createHistory(original));
  }
  function change(update: Update, origin = history, source = page) {
    let draft: Page;
    try {
      if (typeof update === "function") {
        draft = structuredClone(source);
        update(draft);
        const parsed = pageForgePageDraftSchema.safeParse(draft);
        if (!parsed.success) {
          setMessage(parsed.error.issues[0]?.message ?? "Check section fields");
          return false;
        }
        draft = parsed.data;
      } else {
        draft = model.applyGroupEdits(source, [update]);
      }
    } catch {
      setMessage(t.moveFailed);
      return false;
    }
    const next = recordChange(origin, draft);
    setHistory(next);
    setUnfinished(false);
    setTarget(undefined);
    setMessage("");
    return next;
  }
  function finishSection(apply: boolean, returnFocus = false) {
    if (!editing) return false;
    if (!apply && beforeAdd) setHistory(beforeAdd);
    const next =
      apply && sectionChanged
        ? change((d) => updateSection(d, editing, selection?.theme), beforeAdd ?? history)
        : history;
    if (!next) {
      setSectionPanel("content");
      return false;
    }
    setUnfinished(false);
    setLive(undefined);
    setOriginalEdit(undefined);
    setSession(undefined);
    setBeforeAdd(undefined);
    setMessage("");
    if (returnFocus) returnTo.current = editing.id;
    return next;
  }
  function insertBelow(section: PageForgeSectionDraft) {
    if (!editing) return;
    const row = sectionLocation(page, editing.id)?.group;
    if (!row) return;
    const origin = finishSection(true);
    if (origin) insertSection(section, { rowId: row.id, side: "below" }, origin);
  }
  function add(kind: Parameters<typeof model.createStarterSection>[1]) {
    if (insertSection(model.createStarterSection(assets, kind)) && kind === "blank") {
      setSectionPanel("add");
      // An empty section is filled with the full block tools.
      setAdvanced(true);
    }
  }
  function openTool(next: "catalog" | "page") {
    if (editing && !finishSection(true)) return;
    setAdvanced(true);
    selectPanel(next);
  }
  function insertSection(section: PageForgeSectionDraft, position = target, origin = history) {
    return addAndEdit({ section, target: position, type: "insertSection" }, origin);
  }
  function addAndEdit(
    op: Extract<GroupEdit, { type: "duplicate" | "insertSection" }>,
    origin = history,
  ) {
    const added = change(op, origin, origin.present);
    if (added) {
      setAdvanced(false);
      if (!simpleEditor) setBeforeAdd(origin);
      openSection(added.present.sections.at(-1), added.present);
    }
    return !!added;
  }
  // A ready section keeps the design of its row, so it goes in as shown.
  function addReady(design: Page) {
    setChoosing(false);
    const added = change((draft) => {
      Object.assign(draft, insertReadySection(draft, design, editing?.id));
    });
    if (!added) return;
    const [first] = design.document.groups[0]?.slots[0]?.placements ?? [];
    setTab("preview");
    openSection(
      added.present.sections.find(({ id }) => id === first?.sectionId),
      added.present,
    );
    scrollTo.current = first?.sectionId;
  }
  function checkEdit({ section, theme }: Edit) {
    const draft = structuredClone(page);
    updateSection(draft, section, theme);
    const check = pageForgePageDraftSchema.safeParse(draft);
    setMessage(check.success ? "" : (check.error.issues[0]?.message ?? "Check section fields"));
    return check.data;
  }
  function showEdit(edit: Edit) {
    const draft = checkEdit(edit);
    if (draft) setLive(draft);
  }
  // The simple editor writes each valid change straight into the page and its history.
  function applyNow(next: Edit) {
    setSession(createHistory(next));
    const valid = !!checkEdit(next);
    setUnfinished(!valid);
    if (!valid) return;
    // The page keeps the text as typed. Validation trims it, which would eat spaces mid-word.
    const draft = structuredClone(page);
    updateSection(draft, next.section, next.theme);
    const gesture = textGesture.current;
    setHistory(
      recordChange(
        history,
        draft,
        gesture
          ? { field: "content", gesture, kind: "text", target: selectedBlock ?? next.section.id }
          : undefined,
      ),
    );
  }
  function preview(section: Section, theme?: PageForgeSectionTheme, blockId = selectedBlock) {
    if (!session) return;
    const next = { blockId, section, theme };
    if (simpleEditor) return applyNow(next);
    const gesture = textGesture.current;
    setSession(
      recordChange(
        { ...session, present: { ...session.present, blockId: selectedBlock } },
        next,
        gesture
          ? { field: "content", gesture, kind: "text", target: selectedBlock ?? section.id }
          : undefined,
      ),
    );
    showEdit(next);
  }
  function stepHistory(direction: "undo" | "redo") {
    // The first undo of an unfinished value only returns the panel to the page.
    if (unfinished) {
      setUnfinished(false);
      setMessage("");
      return;
    }
    if (session && !simpleEditor) {
      const next = direction === "undo" ? undo(session) : redo(session);
      setSession(next);
      openBlock(next.present.blockId);
      showEdit(next.present);
    } else {
      setHistory(direction === "undo" ? undo(history) : redo(history));
      setTarget(undefined);
      setMessage("");
    }
  }
  function changeBlock(
    id: string,
    update: (node: PageForgeSectionNode, content: PageForgeSectionNode[]) => void,
  ) {
    if (!editing) return;
    const draft = structuredClone(editing);
    if (draft.document.kind !== "composition") return;
    const content = draft.document.content;
    const match = model.blocks.locate(content, id);
    if (!match) return;
    update(match.node, content);
    preview(draft, selection?.theme);
  }
  const inline = useInlineEditing({
    assets,
    assetUrl,
    busy,
    change,
    editing,
    enabled: simpleEditor,
    fail: () => setMessage("Check section fields"),
    full,
    live,
    page,
    preview: (section) => preview(section, selection?.theme),
    root: canvas,
  });
  function canvasTools(): CanvasTools | undefined {
    if (busy || full) return;
    if (!editing)
      return pageCanvasTools({
        change,
        insert: (position) => selectPanel("add", position),
        page,
        select: setSelectedItem,
        selected: selectedItem,
      });
    const doc = editing.document;
    if (doc.kind !== "composition") return;
    return blockCanvasTools({
      changeBlock,
      content: doc.content,
      insert: (id, side) => {
        setSelectedBlock(id);
        setBlockTarget({ id, side });
        setSectionPanel("add");
        // Adding a block beside another needs the block list.
        setAdvanced(true);
      },
      selected: selectedBlock,
    });
  }
  async function persist() {
    setSaving(true);
    setMessage("");
    try {
      const result = await save(initial.revision, revision, JSON.stringify(page));
      if ("error" in result) setMessage(result.error);
      else if ("conflict" in result) {
        setSaved(undefined);
        setConflict(result.conflict);
      } else {
        setSaved(page);
        setRevision(result.revision);
        // Newer changes may be waiting, so the simple editor reads its status from the page.
        setMessage(simpleEditor ? "" : "All changes saved");
      }
    } catch {
      setMessage("Could not save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }
  // A page's first save, and anything restored or in conflict, is the owner's to confirm.
  const leaveUnsaved = useAutosave({
    blocked: [busy, saving, stale, conflict, unfinished],
    enabled: simpleEditor,
    page,
    revision,
    save: persist,
    saved,
  });
  function resolveRecovery(choice: "load" | "keep" | "dismiss") {
    const copy = recovery.candidate;
    if (!copy) return;
    if (choice === "dismiss") {
      recovery.setReview(false);
      return;
    }
    recovery.resolve();
    if (choice === "load") return;

    // Preserve the saved reference when only the open section changed. Cancel
    // returns to that page (or the page before a provisional insertion).
    const clean = saved ?? initialPage;
    const restore = (draft: Page) =>
      JSON.stringify(draft) === JSON.stringify(clean) ? clean : draft;
    const restored = restore(copy.page);
    leaveUnsaved(restored);
    setHistory(createHistory(restored));
    if (copy.beforeAdd) setBeforeAdd(createHistory(restore(copy.beforeAdd)));
    const section = restored.sections.find((item) => item.id === copy.sectionId);
    if (!section) return;
    openSection(section, restored);
    openBlock(copy.blockId);
    const pending = copy.pending;
    const unfinished = pending?.sections.find((item) => item.id === copy.sectionId);
    if (pending && unfinished) {
      setLive(pending);
      setSession(
        createHistory({
          blockId: copy.blockId,
          section: unfinished,
          theme: placementFor(pending, unfinished.id)?.presentation.theme,
        }),
      );
    }
  }

  function keepOverChangedSource() {
    setConfirmed(true);
    setSaved(undefined);
    setMessage("Confirm the reviewed design by saving again.");
  }
  function resolveConflict(choice: "load" | "keep" | "dismiss") {
    setConflict(undefined);
    if (!conflict || choice === "dismiss") return;
    leaveUnsaved(page);
    setSaved(conflict.page);
    setRevision(conflict.revision);
    if (choice === "load") {
      setHistory(recordChange(history, conflict.page));
      selectPanel(null);
    }
  }
  return (
    <div
      className={styles.studio}
      id="admin-content"
      onBlurCapture={() => {
        textGesture.current = undefined;
      }}
      onFocusCapture={({ target }) => {
        textGesture.current = target.matches("input:not([type=checkbox]), textarea")
          ? crypto.randomUUID()
          : undefined;
      }}
    >
      {inline.editor}
      <SaveConflict mine={page} resolve={resolveConflict} saved={conflict} />
      <RecoveryReview recovery={recovery} resolve={resolveRecovery} saved={{ page, revision }} />
      <BuilderHeader
        advanced={advanced}
        busy={busy}
        editing={!!editing}
        finish={(apply) => finishSection(apply, true)}
        pageTitle={page.document.title}
        simple={simpleEditor}
        simpleView={() => {
          setAdvanced(false);
          selectPanel(null);
        }}
        siteHref={links.site}
        step={stepHistory}
        steps={steps}
        unfinished={unfinished}
      >
        {pageAssistant && (
          <PageLayoutReview
            apply={(next) =>
              !!change((draft) => {
                draft.document = next.document;
                draft.sections = next.sections;
              })
            }
            assets={assets}
            assetUrl={assetUrl}
            assistant={pageAssistant}
            blocked={!!conflict}
            collections={collections}
            dirty={dirty}
            disabled={pageLocked}
            editing={separate}
            navigationLabels={navigationLabels}
            page={page}
            pageId={pageId}
            revision={revision}
            saved={!!saved}
            settings={settings}
            stale={!!stale}
          />
        )}
        <DesignActions
          disabled={pageLocked || !!stale}
          editing={separate}
          full={full}
          links={links}
          persist={persist}
          saved={saved === page}
          saving={saving}
          toggle={() => setFull(!full)}
        />
      </BuilderHeader>
      {simpleEditor && <NewSiteFacts pageId={pageId} />}
      <BuilderNotices
        firstSave={!revision}
        keep={stale ? keepOverChangedSource : undefined}
        originalHref={links.original}
        status={designStatus({ editing: separate, message, saved: saved === page, saving })}
      />
      <div
        className={styles.workspace}
        data-full={full}
        data-simple={classic ? undefined : tab}
        inert={!!recovery.candidate}
      >
        {classic ? (
          <ThemeParents.Provider
            value={{
              blockId: selectedBlock,
              page,
              section: editing,
              site: {
                ...settings.appearance,
                mode: settings.theme,
              },
            }}
          >
            {editing ? (
              <SectionBuilder
                assets={assets}
                assetUrl={assetUrl}
                collections={collections}
                insertBelow={insertBelow}
                key={editing.id}
                openBlock={openBlock}
                panel={sectionPanel}
                placementTheme={selection?.theme}
                preview={preview}
                revision={revision}
                section={editing}
                sectionAssistant={sectionAssistant}
                selected={selectedBlock}
                setPanel={(next) => {
                  setBlockTarget(undefined);
                  if (next === "content") setSelectedBlock(undefined);
                  setSectionPanel(next);
                }}
                target={blockTarget}
              />
            ) : (
              <PagePanels
                add={add}
                assets={assets}
                assetUrl={assetUrl}
                busy={busy}
                change={change}
                duplicate={(placementId) => addAndEdit({ placementId, type: "duplicate" })}
                insertSection={insertSection}
                openSection={openSection}
                page={page}
                panel={panel}
                presets={presets}
                revision={revision}
                sectionAssistant={sectionAssistant}
                selected={selectedItem}
                selectItem={setSelectedItem}
                selectPanel={selectPanel}
                target={target}
              />
            )}
          </ThemeParents.Provider>
        ) : (
          <SimpleEditor
            add={() => setChoosing(true)}
            assetUrl={assetUrl}
            assistant={sectionAssistant}
            busy={busy}
            change={change}
            describePhoto={describePhoto}
            more={() => setAdvanced(true)}
            open={selectSection}
            page={page}
            pageOptions={() => openTool("page")}
            preview={(section) => preview(section, selection?.theme)}
            revision={revision}
            section={editing}
            setTab={setTab}
            tab={tab}
            theme={selection?.theme}
          />
        )}
        {choosing && (
          <ReadySections
            add={addReady}
            assets={assets}
            assetUrl={assetUrl}
            close={() => setChoosing(false)}
            more={() => {
              setChoosing(false);
              openTool("catalog");
            }}
            navigationLabels={navigationLabels}
            page={page}
            pageId={pageId}
            settings={{ ...settings, theme }}
          />
        )}
        <section
          aria-label="Page canvas"
          className={styles.canvas}
          onKeyDownCapture={inline.onKeyDown}
          ref={canvas}
          tabIndex={-1}
        >
          <div data-frame="">
            <div data-panel-title="">
              <PanelsTopLeft size={16} /> {page.document.title} <small>Private draft</small>
            </div>
            <PreviewToolbar {...toolbar} />
          </div>
          <PreviewViewport
            device={toolbar.device}
            onClickCapture={(event) => {
              if (inline.onClick(event) || busy || full) return;
              const clicked = clickedSection(event.target);
              if (!clicked) return;
              event.preventDefault();
              if (editing?.id === clicked.key) openBlock(clicked.block);
              else selectSection(clicked.key);
            }}
            zoom={toolbar.zoom}
          >
            <PageDocument
              assets={assets.map((a) => a.id)}
              assetUrl={assetUrl}
              collections={collections}
              content={live ?? page}
              device={toolbar.device}
              editingId={editing?.id}
              editSection={!busy && !full ? selectSection : undefined}
              embedded
              hrefForPage={() => undefined}
              navigationLabels={navigationLabels}
              ownerPreview
              pageId={pageId}
              settings={{ ...settings, theme }}
              tools={canvasTools()}
            />
          </PreviewViewport>
        </section>
      </div>
    </div>
  );
}

function DesignActions({
  editing,
  saved,
  saving,
  disabled,
  full,
  toggle,
  persist,
  links,
}: {
  editing: boolean;
  saved: boolean;
  saving: boolean;
  disabled: boolean;
  full: boolean;
  toggle: () => void;
  persist: () => void;
  links: PageBuilderProps["links"];
}) {
  const accessLabel = useMessages().pages.audience.access;
  if (editing) return null;
  return (
    <>
      <Button
        aria-label="Toggle tools"
        aria-pressed={!full}
        onClick={toggle}
        presentation="icon"
        title={full ? "Show tools" : "Hide tools"}
        variant="outline"
      >
        <PanelRightClose />
      </Button>
      {saved && !disabled ? (
        <>
          <Button
            aria-label="Open saved preview"
            href={links.preview}
            target="_blank"
            variant="outline"
          >
            <Eye />
            <span>Preview</span>
          </Button>
          {links.audience && (
            <Button
              aria-label={accessLabel}
              href={links.audience}
              title={accessLabel}
              variant="outline"
            >
              <Lock />
              <span>{accessLabel}</span>
            </Button>
          )}
          <Button href={links.release}>Review &amp; publish</Button>
        </>
      ) : (
        <Button disabled={disabled || saved || saving} onClick={persist}>
          {saving ? "Saving…" : "Save design"}
        </Button>
      )}
    </>
  );
}
