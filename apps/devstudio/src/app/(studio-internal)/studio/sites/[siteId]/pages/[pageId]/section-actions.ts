"use server";

import { reportAllowance, runEditorAction } from "@/lib/pageforge/assistant/editor-action";
import { acceptPageLayout, proposePageLayout } from "@/lib/pageforge/assistant/page-assistant";
import { describePhoto } from "@/lib/pageforge/assistant/photo-description";
import { acceptSectionCopy, proposeSectionCopy } from "@/lib/pageforge/assistant/section-assistant";

type Scope = Parameters<typeof proposeSectionCopy>[0];

export async function proposeSectionAction(scope: Scope, input: unknown) {
  return runEditorAction(() => proposeSectionCopy(scope, input));
}

export async function acceptSectionAction(scope: Scope, ticket: string) {
  return runEditorAction(async () => ({ section: await acceptSectionCopy(scope, ticket) }));
}

export async function proposePageAction(scope: Scope, input: unknown) {
  return runEditorAction(() => reportAllowance(() => proposePageLayout(scope, input)));
}

export async function acceptPageAction(scope: Scope, ticket: string) {
  return runEditorAction(async () => ({ page: await acceptPageLayout(scope, ticket) }));
}

export async function describePhotoAction(
  siteId: string,
  pageId: string,
  assetId: string,
  requestId: string,
) {
  return runEditorAction(() =>
    reportAllowance(() => describePhoto(siteId, { assetId, pageId, requestId })),
  );
}
