import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@internal/types";

import { AssistantView } from "@/components/pageforge/assistant/AssistantView";
import { premiumAiConfigured } from "@/lib/billing/server";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

import { applyPageForgeProposalAction } from "./actions";

export const maxDuration = 60;

export default async function PageForgeAssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ siteId?: string; pageId?: string; placementId?: string }>;
}) {
  const drafts = await requirePageForgeBuilder();
  const { siteId, pageId, placementId } = await searchParams;
  const enabled = premiumAiConfigured();
  if (!siteId && !pageId && !placementId) {
    return <AssistantView applyAction={applyPageForgeProposalAction} enabled={enabled} />;
  }
  const scope = [siteId, pageId, placementId].map((id) => pageForgeIdSchema.safeParse(id));
  const [site, page, placement] = scope;
  if (!site?.success || !page?.success || !placement?.success) notFound();
  const draft = await drafts.readPage({ pageId: page.data, siteId: site.data });
  if (!draft?.document.placements.some(({ id }) => id === placement.data)) notFound();

  return (
    <AssistantView
      applyAction={applyPageForgeProposalAction}
      enabled={enabled}
      target={{
        expectedRevision: draft.revision,
        pageId: page.data,
        placementId: placement.data,
        siteId: site.data,
      }}
    />
  );
}
