"use server";

import { z } from "zod";

import { getPageForgeCollections } from "@internal/lib/services/pageforge-collections";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { checkPageResources, pageEditor } from "@internal/pageforge/pages";
import { checkSectionReferences, copySection } from "@internal/pageforge/sections";
import {
  type PageForgeBinding,
  type PageForgePageDraft,
  type PageForgePageScope,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeBuilderRecordSchema,
  pageForgeIdSchema,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;
const choice = z.object({
  id: pageForgeIdSchema,
  kind: z.enum(["section-template", "group-template", "page-template"]),
  revision: z.number().int().positive(),
});

function collectBindings(node: PageForgeSectionNode): PageForgeBinding[] {
  if (node.kind === "group") return node.children.flatMap(collectBindings);
  const title = node.kind === "card" && node.titleSource?.binding;
  return [...("binding" in node && node.binding ? [node.binding] : []), ...(title ? [title] : [])];
}

// Check again on insertion. An image or linked page can disappear after a preset is saved.
async function checkResources(
  drafts: Drafts,
  scope: PageForgePageScope,
  draft: PageForgeSectionDraft | PageForgePageDraft,
) {
  const siteId = pageForgeIdSchema.parse(scope.siteId);
  const pageId = pageForgeIdSchema.parse(scope.pageId);
  const pages = (await drafts.listPages(siteId)).map((p) => p.id);
  if (!pages.includes(pageId)) throw new RangeError("Page unavailable");
  const media = await (await getPageForgeReleases()).listAssets(siteId);
  const resources = {
    assets: media.filter((a) => a.status === "approved").map((a) => a.id),
    pages,
  };
  if ("sections" in draft) checkPageResources(draft, resources);
  else checkSectionReferences(draft, resources);
  const sections = "sections" in draft ? draft.sections : [draft];
  const bindings = sections.flatMap(({ document }) =>
    document.kind === "composition" ? document.content.flatMap(collectBindings) : [],
  );
  if (!bindings.length) return pages;
  const collections = await (await getPageForgeCollections()).list(siteId);
  for (const binding of bindings) {
    if (
      !collections.some(
        (c) =>
          c.pageIds.includes(pageId) &&
          c.kind === binding.kind &&
          c.slug === binding.collection &&
          c.entries.some((entry) => entry.slug === binding.entry),
      )
    )
      throw new RangeError("Entry unavailable");
  }
  return pages;
}

export async function listPresets(siteId: string) {
  const drafts = await requirePageForgeBuilder();
  return drafts.listPresets(pageForgeIdSchema.parse(siteId));
}

export async function archivePreset(scope: PageForgePageScope, input: unknown) {
  const drafts = await requirePageForgeBuilder();
  try {
    const { id, kind, revision } = choice.parse(input);
    return (
      (await drafts.manageDefinition(
        {
          expectedRevision: revision,
          kind,
          pageId: scope.pageId,
          recordId: id,
          siteId: scope.siteId,
        },
        null,
      )) ===
      revision + 1
    );
  } catch {
    return false;
  }
}

export async function savePreset(
  scope: PageForgePageScope,
  key: string,
  input: unknown,
  definitionRevision?: number,
) {
  const drafts = await requirePageForgeBuilder();
  try {
    const id = pageForgeIdSchema.parse(key);
    const record = pageForgeBuilderRecordSchema.parse(input);
    if (!("name" in record)) return null;
    await checkResources(drafts, scope, "page" in record ? record.page : record.section);
    if (definitionRevision !== undefined) {
      if (record.kind === "group-template") return null;
      const revision = await drafts.manageDefinition(
        {
          expectedRevision: definitionRevision,
          kind: record.kind,
          pageId: scope.pageId,
          recordId: id,
          siteId: scope.siteId,
        },
        record,
      );
      const entries = await drafts.listPresets(scope.siteId);
      return (
        entries.find((e) => e.id === id && e.kind === record.kind && e.revision === revision) ??
        null
      );
    }
    if (record.kind === "page-template") return null;
    const revision = await drafts.saveBuilderRecord({
      basePageRevision: null,
      expectedRevision: 0,
      record,
      recordId: id,
      siteId: scope.siteId,
    });
    return { id, kind: record.kind, name: record.name, revision };
  } catch {
    return null;
  }
}

export async function loadPreset(scope: PageForgePageScope, input: unknown) {
  const drafts = await requirePageForgeBuilder();
  try {
    const { id, kind, revision } = choice.parse(input);
    const entries = await drafts.listPresets(pageForgeIdSchema.parse(scope.siteId));
    const entry = entries.find((e) => e.id === id && e.kind === kind && e.revision === revision);
    if (!entry) return null;
    const tag = entry.definitionId
      ? { key: entry.definitionId, source: "custom" as const, version: revision }
      : undefined;
    const saved = await drafts.readBuilderRecord({ kind, recordId: id, siteId: scope.siteId });
    if (saved?.record.kind !== kind || saved.revision !== revision) return null;
    if (saved.record.kind === "page-template") {
      const pages = await checkResources(drafts, scope, saved.record.page);
      const links = new Map(
        pages.map((page) => [page, page === entry.sourcePageId ? scope.pageId : page]),
      );
      const copy = pageEditor.copyTemplatePage(saved.record.page, links);
      if (tag) copy.document.pageType = tag;
      return copy;
    }
    const source = saved.record.section;
    await checkResources(drafts, scope, source);
    const copy = copySection(source, () => crypto.randomUUID());
    const anchor = copy.document.anchor;
    if (tag) copy.document.sectionType = tag;
    copy.document.preset = { key: id, version: revision };
    // Only the section’s own anchor moves with it. Never silently attach to a
    // different section on the destination page with the same anchor.
    return pageForgeSectionDraftSchema.parse(
      JSON.parse(
        JSON.stringify(copy, (key, value) => {
          if (key !== "anchor") return value;
          if (value !== anchor) throw new RangeError("Anchor outside the selected preset");
          return `section-${copy.id}`;
        }),
      ),
    );
  } catch {
    return null;
  }
}
