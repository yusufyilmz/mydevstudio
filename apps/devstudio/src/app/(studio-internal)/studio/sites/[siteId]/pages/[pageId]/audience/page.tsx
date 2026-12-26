import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { PageAudience } from "@/components/pageforge/publishing/PageAudience";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { draftPath } from "@/lib/pageforge/publishing/draft-path";
import { audiencePath, publicSitePath } from "@/lib/pageforge/routes";

import { savePageAudience } from "./actions";

export default async function PageAccess({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string; pageId: string }>;
  searchParams: Promise<{ result?: string }>;
}) {
  await requirePageForgeBuilder();
  const { siteId, pageId } = await params;
  if (!pageForgeIdSchema.safeParse(siteId).success || !pageForgeIdSchema.safeParse(pageId).success)
    notFound();
  const releases = await getPageForgeReleases();
  const [review, locale, { result }] = await Promise.all([
    releases.review(siteId),
    getInterfaceLocale(audiencePath(siteId, pageId)),
    searchParams,
  ]);
  const page = review?.pages.find((item) => item.id === pageId);
  if (!review || !page?.audience) notFound();
  const live = review.livePages?.find((item) => item.id === pageId);
  const translation = review.settings.translations?.find((item) => item.pageId === pageId);
  const source = translation && review.pages.find((item) => item.id === translation.sourcePageId);
  return (
    <PageAudience
      audience={page.audience}
      home={review.settings.homePageId === pageId}
      inMenu={review.settings.navigation.includes(pageId)}
      key={review.token}
      livePath={live && review.handle ? publicSitePath(review.handle, live.path) : undefined}
      liveTitle={live?.title}
      locale={locale}
      nextPath={review.handle ? publicSitePath(review.handle, draftPath(review, page)) : undefined}
      pageId={pageId}
      result={result}
      save={savePageAudience.bind(null, siteId, pageId)}
      siteId={siteId}
      sourceUnavailable={Boolean(translation && !source?.included)}
      title={page.title}
      token={review.token}
    />
  );
}
