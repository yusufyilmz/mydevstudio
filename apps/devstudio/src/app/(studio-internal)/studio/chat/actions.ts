"use server";

import { answerFreeChat } from "@/lib/assistant/companion-chat";
import { companionEdit } from "@/lib/assistant/companion-edit";
import { prepareInterview } from "@/lib/assistant/interview-prep";
import { assistantStatus, proposeStudioEdit } from "@/lib/assistant/studio-assistant";
import { requireWorkspace } from "@/lib/auth/get-auth";
import { readAccountBillingSummary } from "@/lib/billing/server";
import { saveProfile } from "@/lib/pageforge/portfolios/profile-save";

export async function chatAssistantStatusAction() {
  return assistantStatus(true);
}

export async function chatQuestionAction(input: Parameters<typeof answerFreeChat>[0]) {
  return answerFreeChat(input);
}

export async function chatEditAction(input: Parameters<typeof companionEdit>[0]) {
  return companionEdit(input);
}

export async function chatAssistantProposeAction(input: unknown) {
  return proposeStudioEdit(input);
}

export async function chatInterviewPrepAction(input: unknown) {
  return prepareInterview(input);
}

export async function saveChatProfileAction(managedId: string | undefined, input: unknown) {
  const denied = {
    error: "Studio Pro is required on your own portfolio.",
    ok: false as const,
    status: 403,
  };
  if (managedId) return denied;
  try {
    const { user, readProfile } = await requireWorkspace();
    const [snapshot, billing] = await Promise.all([
      readProfile(),
      readAccountBillingSummary(user.id),
    ]);
    if (!snapshot?.id || billing.plan !== "pro" || billing.assignedProfileId !== snapshot.id)
      return denied;
    return saveProfile(undefined, input);
  } catch {
    return denied;
  }
}
