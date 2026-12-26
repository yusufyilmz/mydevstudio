import { notFound } from "next/navigation";

import { getPageForgeCollections } from "@internal/lib/services/pageforge-collections";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { CollectionsView } from "@/components/pageforge/site-builder/CollectionsView";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import {
  getPageForgeCustomOrigin,
  pageForgePublicUrl,
} from "@/lib/pageforge/publishing/domain-routing";
import { collectionsPath } from "@/lib/pageforge/routes";

import { saveCollection, saveCollectionEntry } from "./actions";

export default async function CollectionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ collection?: string; entry?: string; result?: string }>;
}) {
  const builder = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  if (!(await builder.readSite(id))) notFound();
  const [collections, pages, query] = await Promise.all([
    (await getPageForgeCollections()).list(id),
    builder.listPages(id),
    searchParams,
  ]);
  const collection = collections.find(({ slug }) => slug === query.collection);
  const entry = collection?.entries.find(({ slug }) => slug === query.entry);
  if ((query.collection && !collection) || (query.entry && !entry)) notFound();
  const [locale, review] = await Promise.all([
    getInterfaceLocale(collectionsPath(id, collection?.slug, entry?.slug)),
    collection ? (await getPageForgeReleases()).review(id) : null,
  ]);
  const live = review?.active
    ? review.liveCollections?.find((item) => item.slug === collection?.slug)
    : undefined;
  const publicUrl =
    live && review?.handle
      ? pageForgePublicUrl(review.handle, live.slug, await getPageForgeCustomOrigin(review.handle))
      : undefined;
  // Earlier review responses have no live entry metadata. Do not infer publication from a draft flag.
  const staged = review?.liveCollections
    ? review.collections.some((item) => item.slug === collection?.slug)
    : undefined;
  return (
    <CollectionsView
      collection={collection}
      collections={collections}
      entry={entry}
      live={live}
      locale={locale}
      pages={pages}
      publicUrl={publicUrl}
      result={query.result}
      save={saveCollection.bind(null, id, collection?.slug)}
      saveEntry={collection && saveCollectionEntry.bind(null, id, collection.slug, entry?.slug)}
      siteId={id}
      staged={staged}
    />
  );
}
