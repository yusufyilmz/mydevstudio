"use server";

import { loadPageDraft, savePageDraft } from "@/lib/pageforge/page-builder/page-draft";
import { saveDesign } from "@/lib/pageforge/page-builder/save-design";

export async function loadPageDraftAction(siteId: string, pageId: string) {
  return loadPageDraft({ pageId, siteId });
}

export async function savePageDraftAction(siteId: string, pageId: string, body: string) {
  return savePageDraft({ pageId, siteId }, body);
}

export async function saveDesignAction(
  siteId: string,
  pageId: string,
  base: number,
  revision: number,
  body: string,
) {
  return saveDesign(siteId, pageId, base, revision, body);
}
