import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { ReleaseReviewView } from "@/components/pageforge/publishing/ReleaseReviewView";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { readPublishChecks } from "@/lib/pageforge/publishing/publish-checks";
import { releasePath } from "@/lib/pageforge/routes";

import { changeRelease } from "./actions";

export default async function ReleaseReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ result?: string }>;
}) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const releases = await getPageForgeReleases();
  const [review, { result }] = await Promise.all([releases.review(id.data), searchParams]);
  if (!review) notFound();
  const assets = await releases.listAssets(id.data);
  return (
    <ReleaseReviewView
      change={changeRelease.bind(null, id.data)}
      checks={await readPublishChecks(drafts, id.data, review.pages, assets)}
      locale={await getInterfaceLocale(releasePath(id.data))}
      result={result}
      review={review}
      siteId={id.data}
    />
  );
}
