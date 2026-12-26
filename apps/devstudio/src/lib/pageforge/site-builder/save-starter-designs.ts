import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import {
  designArtwork,
  instantiateStarterDesign,
  type PageForgeStarter,
} from "@internal/pageforge/templates";
import { logger } from "@internal/utils/logger";

import type { requirePageForgeBuilder } from "../access/builder-access";
import { makePageForgeRendition } from "../media/image-rendition";
import { saveFirstDesign } from "./save-first-design";

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;
type Artwork = ReturnType<typeof designArtwork>[number];

// next.config.mjs adds this folder to the server output.
const artworkFolder = "../../public-packages/ui/src/assets/artwork/starters";

/** The same site and picture always give the same ID, so a retry cannot store a second copy. */
function uploadRequestId(siteId: string, artworkId: string) {
  const hex = createHash("sha256").update(`${siteId}/${artworkId}`).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/** Gives the site its own copy of each sample picture. A picture that fails is left out. */
async function uploadArtwork(siteId: string, artwork: readonly Artwork[]) {
  const assets = new Map<string, string>();
  if (!artwork.length) return assets;
  const releases = await getPageForgeReleases();
  // The database checks the storage limit on each upload, so send them one at a time.
  for (const { file, id, label } of artwork) {
    try {
      const path = join(/* turbopackIgnore: true */ process.cwd(), artworkFolder, file);
      const image = await makePageForgeRendition(new File([await readFile(path)], file));
      const asset = await releases.uploadAsset(siteId, label, image, uploadRequestId(siteId, id));
      if (asset) assets.set(id, asset);
    } catch {
      logger.warn("PageForge could not add a sample picture");
    }
  }
  return assets;
}

/** Stores a layout's design for one page added to an existing site. */
export async function saveStarterPageDesign(
  drafts: Drafts,
  siteId: string,
  pageId: string,
  source: PageForgeStarter["pages"][number],
  title: string,
) {
  if (!source.design) return;
  const artwork = new Map(designArtwork(source.design).map((art) => [art.id, art]));
  const assets = await uploadArtwork(siteId, [...artwork.values()]).catch(
    () => new Map<string, string>(),
  );
  const design = instantiateStarterDesign(source.design, {
    assets,
    pageIds: new Map([[source.id, pageId]]),
  });
  await saveFirstDesign(drafts, siteId, pageId, {
    ...design,
    document: { ...design.document, title },
  });
}

/** Stores the first design of every page of a new site: the starter's own, when it has one. */
export async function saveStarterDesigns(
  drafts: Drafts,
  siteId: string,
  starter: PageForgeStarter | undefined,
) {
  const created = await drafts.listPages(siteId).catch(() => []);
  const pages = created.map(({ id, slug }) => ({
    id,
    source: starter?.pages.find((page) => page.slug === slug),
  }));
  const designs = pages.flatMap(({ source }) => source?.design ?? []);
  const artwork = new Map(designs.flatMap(designArtwork).map((art) => [art.id, art]));
  const assets = await uploadArtwork(siteId, [...artwork.values()]).catch(
    () => new Map<string, string>(),
  );
  const pageIds = new Map(pages.flatMap(({ id, source }) => (source ? [[source.id, id]] : [])));
  for (const { id, source } of pages)
    await saveFirstDesign(
      drafts,
      siteId,
      id,
      source?.design && instantiateStarterDesign(source.design, { assets, pageIds }),
    );
}
