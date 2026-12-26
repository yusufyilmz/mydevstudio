import { CreatePageForm } from "@internal/pageforge/site-builder";
import { CreateSiteScreen } from "@internal/pageforge/templates/ui";

import { premiumAiConfigured } from "@/lib/billing/server";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { newSitePath, sitesPath } from "@/lib/pageforge/routes";

import { createPageFromTitle } from "../actions";
import { createSiteDraftAction, proposeSiteDraftAction } from "./recipe-action";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ editor?: string }>;
}) {
  const drafts = await requirePageForgeBuilder(newSitePath);
  const { editor } = await searchParams;
  const locale = await getInterfaceLocale(newSitePath);
  // Trial switch for the simple editor. Without it the title-only form stays as it is.
  if (editor === "simple") {
    return (
      <CreateSiteScreen
        action={createPageFromTitle.bind(null, null)}
        draftAssistant={
          premiumAiConfigured()
            ? { create: createSiteDraftAction, propose: proposeSiteDraftAction }
            : undefined
        }
        locale={locale}
        owner={drafts.setupOwner}
        requestId={crypto.randomUUID()}
        sitesPath={sitesPath}
      />
    );
  }
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, null)}
      back="/studio"
      locale={locale}
      requestId={crypto.randomUUID()}
    />
  );
}
