import { SitesView } from "@/components/pageforge/site-builder/SitesView";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

import { createSite } from "./actions";

export default async function SitesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const drafts = await requirePageForgeBuilder();
  const [sites, usage, { error }] = await Promise.all([
    drafts.listSites(),
    drafts.usage(),
    searchParams,
  ]);
  return (
    <SitesView
      createSite={createSite}
      error={error}
      locale={await getInterfaceLocale("/studio/sites")}
      sites={sites}
      usage={usage}
    />
  );
}
