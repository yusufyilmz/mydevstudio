import { notFound } from "next/navigation";

import { getPageForgeDomains } from "@internal/lib/services/pageforge-domains";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { DomainView } from "@/components/pageforge/publishing/DomainView";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import {
  customDomainsEnabled,
  getPageForgeCustomOrigin,
  pageForgePublicUrl,
} from "@/lib/pageforge/publishing/domain-routing";
import { sitePath } from "@/lib/pageforge/routes";

import { changeDomain } from "./actions";

export default async function SiteDomainPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ result?: string }>;
}) {
  if (!customDomainsEnabled()) notFound();
  const builder = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  const [site, { result }, usage] = await Promise.all([
    builder.readSite(id),
    searchParams,
    builder.usage(id),
  ]);
  if (!site?.handle) notFound();
  const [claim, review, locale] = await Promise.all([
    (await getPageForgeDomains()).read(id),
    (await getPageForgeReleases()).review(id),
    getInterfaceLocale(`${sitePath(id)}/domains`),
  ]);
  if (!review?.handle) notFound();
  const hosted = pageForgePublicUrl(review.handle, "");
  const origin =
    review.active && claim?.active && usage?.plan === "pro"
      ? await getPageForgeCustomOrigin(review.handle)
      : undefined;
  const primary =
    origin && origin === `https://${claim?.hostname}`
      ? pageForgePublicUrl(review.handle, "", origin)
      : hosted;

  return (
    <DomainView
      aliases={(review.earlierHandles ?? []).map((handle) => pageForgePublicUrl(handle, ""))}
      attach={changeDomain.bind(null, id, "claim")}
      canClaim={usage?.plan === "pro"}
      claim={claim}
      detach={changeDomain.bind(null, id, "detach")}
      hosted={hosted}
      locale={locale}
      primary={review.active ? primary : undefined}
      result={result}
      siteId={id}
      verify={changeDomain.bind(null, id, "verify")}
    />
  );
}
