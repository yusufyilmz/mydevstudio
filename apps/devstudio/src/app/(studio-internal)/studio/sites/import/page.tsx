import { SiteImportView } from "@/components/pageforge/site-builder/SiteImportView";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

import { applySiteImport, reviewSiteImport } from "./actions";

export default async function SiteImportPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requirePageForgeBuilder();
  const { error } = await searchParams;
  return (
    <SiteImportView
      apply={applySiteImport}
      error={error}
      locale={await getInterfaceLocale("/studio/sites/import")}
      review={reviewSiteImport}
    />
  );
}
