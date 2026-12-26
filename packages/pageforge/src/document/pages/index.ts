import {
  type PageForgeBinding,
  type PageForgeCollectionProjection,
  type PageForgeDevice,
  type PageForgePageContent,
  type PageForgePageDraft,
  type PageForgeSectionDraft,
  type PageForgeSectionTheme,
  pageForgePageReaderSchema,
  pageLimits,
} from "@internal/types/page";

import { checkSectionReferences, type SectionResources } from "../sections/identity";

type Group = PageForgePageDraft["document"]["groups"][number];
type Slot = Group["slots"][number];
type Placement = Slot["placements"][number];
type Legacy = PageForgePageContent["sections"][number];

/** Pass scopes from site to block. Clearing a value reveals the nearest parent value. */
export function resolveBuilderTheme(
  ...scopes: (PageForgeSectionTheme | undefined)[]
): PageForgeSectionTheme {
  const resolved: PageForgeSectionTheme = {};
  for (const scope of scopes) {
    if (scope)
      Object.assign(
        resolved,
        Object.fromEntries(Object.entries(scope).filter(([, v]) => v !== undefined)),
      );
  }
  return resolved;
}

/** The host supplies only collection projections authorized for this site and page. */
export function resolveBoundText(
  binding: PageForgeBinding | undefined,
  fallback: string,
  projections: readonly PageForgeCollectionProjection[],
) {
  if (!binding) return fallback;
  const collection = projections.find(
    (c) => c.kind === binding.kind && c.slug === binding.collection,
  );
  const entry = collection?.entries.find((e) => e.slug === binding.entry);
  const value = entry?.[binding.field];
  return value?.trim() ? value : fallback;
}

export type PageRenderers<T> = {
  original: (content: PageForgePageContent) => T;
  page: (document: PageForgePageDraft["document"], groups: T[]) => T;
  group: (group: Group, slots: T[]) => T;
  slot: (slot: Slot, placements: T[]) => T;
  legacy: (section: Legacy, placement: Placement) => T;
  section: (section: PageForgeSectionDraft, placement: Placement) => T;
};

export function readPage(json: string) {
  if (json.length > pageLimits.bytes || new TextEncoder().encode(json).length > pageLimits.bytes)
    throw new RangeError("Page exceeds byte limit");
  return pageForgePageReaderSchema.parse(JSON.parse(json));
}
export function serializePage(page: PageForgePageDraft | PageForgePageContent) {
  return JSON.stringify(pageForgePageReaderSchema.parse(page));
}

function original(page: PageForgePageContent | PageForgePageDraft): page is PageForgePageContent {
  return page.document.schemaVersion === 1;
}
function composed(record: Legacy | PageForgeSectionDraft): record is PageForgeSectionDraft {
  return record.document.kind === "composition";
}

export function checkPageResources(page: PageForgePageDraft, resources: Partial<SectionResources>) {
  function checkImage(assetId: string) {
    if (!resources.assets?.includes(assetId)) throw new RangeError("Ineligible page image");
  }
  if (page.document.backgroundAssetId) checkImage(page.document.backgroundAssetId);
  for (const group of page.document.groups) {
    if (group.backgroundAssetId) checkImage(group.backgroundAssetId);
  }
  for (const section of page.sections) {
    if (composed(section)) {
      checkSectionReferences(section, resources);
      continue;
    }
    const doc = section.document;
    if (doc.kind === "hero" && doc.image) checkImage(doc.image.assetId);
    if (doc.kind === "gallery") for (const image of doc.images) checkImage(image.assetId);
    if (
      doc.kind === "cta" &&
      doc.destination.type === "page" &&
      !resources.pages?.includes(doc.destination.pageId)
    )
      throw new RangeError("Ineligible page target");
  }
}

/** Validate the whole page before calling any host adapter. The host owns access and media approval. */
export function renderPage<T>(
  input: unknown,
  render: PageRenderers<T>,
  options: {
    device?: PageForgeDevice;
    includeHidden?: boolean;
    resources?: Partial<SectionResources>;
  } = {},
): T {
  const page = pageForgePageReaderSchema.parse(input);
  if (original(page)) return render.original(page);
  checkPageResources(page, options.resources ?? {});
  const records = new Map(page.sections.map((s) => [s.id, s]));
  function renderSlot(slot: Slot) {
    const items: T[] = [];
    for (const p of slot.placements) {
      const visible = p.visible && (!options.device || p.visibility?.[options.device] !== false);
      if (!visible && !options.includeHidden) continue;
      const record = records.get(p.sectionId);
      if (!record) throw new RangeError("Missing page section");
      items.push(composed(record) ? render.section(record, p) : render.legacy(record, p));
    }
    return render.slot(slot, items);
  }
  return render.page(
    page.document,
    page.document.groups.map((g) => render.group(g, g.slots.map(renderSlot))),
  );
}

export { pageEditor } from "./editor";
export { pageTexts, withPageTexts } from "./page-texts";
export { type PublishIssue, publishIssues } from "./publish-check";
export { createStartingLayout, draftPageSlug } from "./starting-layout";
export { type ThemeContext, themeInheritance } from "./theme-inheritance";
