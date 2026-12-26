import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@internal/types";

import { SiteAppsView } from "@/components/pageforge/site-builder/SiteAppsView";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { sitePath } from "@/lib/pageforge/routes";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const drafts = await requirePageForgeBuilder();
  const site = await drafts.readSite(id.data);
  if (!site) notFound();

  return <SiteAppsView back={sitePath(site.id)} siteTitle={site.settings.title} />;
}
