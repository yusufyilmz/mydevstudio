import type { Metadata } from "next";
import { headers } from "next/headers";

import { PageDocument } from "@internal/pageforge/renderer";

import { DraftUnavailable } from "@/components/pageforge/page-builder/DraftUnavailable";
import { SavedPreviewBar } from "@/components/pageforge/page-builder/SavedPreviewBar";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { readPageForgePreview } from "@/lib/pageforge/page-builder/read-builder-page";
import { draftAssetPath, previewPath } from "@/lib/pageforge/routes";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Private site preview",
};
export const dynamic = "force-dynamic";

export default async function OwnerPreview({
  params,
  searchParams,
}: {
  searchParams: Promise<{ from?: string; builder?: string }>;
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const result = await readPageForgePreview(params);
  if ("unreadable" in result) {
    const retry = previewPath(result.siteId, result.pageId);
    return <DraftUnavailable locale={await getInterfaceLocale(retry)} retry={retry} />;
  }
  const { assets, collections, design, site, page, pages, siteId, pageId } = result;
  const labels = Object.fromEntries(pages.map(({ id, title }) => [id, title]));
  const { from, builder } = await searchParams;
  const editorId = typeof from === "string" && Object.hasOwn(labels, from) ? from : pageId;
  const original = builder === "original";
  const query = new URLSearchParams({ from: editorId });
  if (original) query.set("builder", "original");
  // Site Builder loads the same authorized draft as a non-interactive thumbnail.
  const thumbnail = (await headers()).get("sec-fetch-dest") === "iframe";
  return (
    <>
      {!thumbnail && (
        <SavedPreviewBar
          designRevision={design?.revision}
          editorId={editorId}
          locale={await getInterfaceLocale(previewPath(siteId, pageId))}
          original={original}
          revision={page.revision}
          siteId={siteId}
          siteTitle={site.settings.title}
          stale={design?.base != null && design.base !== page.revision}
          title={page.content.document.title}
        />
      )}
      <PageDocument
        assets={assets}
        assetUrl={(id) => draftAssetPath(siteId, id)}
        collections={collections}
        content={page.content}
        hrefForPage={(id) =>
          Object.hasOwn(labels, id) ? `${previewPath(siteId, id)}?${query}` : undefined
        }
        navigationLabels={labels}
        ownerPreview
        pageId={pageId}
        settings={site.settings}
      />
    </>
  );
}
