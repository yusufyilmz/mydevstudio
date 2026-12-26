import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageEditor } from "@internal/pageforge/pages";
import type { PageForgeBuilderWrite, PageForgePageDraft } from "@internal/types/page";
import { logger } from "@internal/utils/logger";

import type { requirePageForgeBuilder } from "../access/builder-access";

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;

/**
 * Saves a finished starter design as sample content, which the publish review warns about.
 * The database stores the design and its sample together or neither. Without a design, the
 * page keeps the template's own sections, which the review already tracks.
 */
async function saveSampleDesign(drafts: Drafts, write: PageForgeBuilderWrite) {
  try {
    await drafts.saveStarterDesign(write);
  } catch (error) {
    // Only a missing function permits fallback: the app can be deployed before its migration.
    if (!(error instanceof PageForgePersistenceError) || error.code !== "PGRST202") throw error;
    logger.warn("PageForge saved a sample design without tracking it");
    await drafts.saveBuilderRecord(write);
  }
}

/**
 * Stores a new page's design, so the design editor opens it as saved. The page stays usable
 * without it: the editor then asks for a first save.
 */
export async function saveFirstDesign(
  drafts: Drafts,
  siteId: string,
  pageId: string,
  /** A finished design with sample content. Without one, the page keeps its own sections. */
  design?: PageForgePageDraft,
) {
  try {
    const page = await drafts.readPage({ pageId, siteId });
    if (!page) return;
    const write: PageForgeBuilderWrite = {
      basePageRevision: page.revision,
      expectedRevision: 0,
      record: { kind: "page", page: design ?? pageEditor.groupOriginal(page), schemaVersion: 1 },
      recordId: pageId,
      siteId,
    };
    if (design) await saveSampleDesign(drafts, write);
    else await drafts.saveBuilderRecord(write);
  } catch (error) {
    // A retried request finds the design already there and must not replace it.
    if (error instanceof PageForgePersistenceError && error.code === "40001") return;
    logger.warn("PageForge could not save a first design");
  }
}
