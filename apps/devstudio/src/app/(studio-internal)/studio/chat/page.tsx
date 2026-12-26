import { redirect } from "next/navigation";

import { StudioChat } from "@internal/assistant/studio/ui";
import { Background } from "@mystudio/ui/background";

import { ProfileMenu } from "@/components/account-menu";
import { requireWorkspace } from "@/lib/auth/get-auth";

import {
  chatAssistantProposeAction,
  chatAssistantStatusAction,
  chatEditAction,
  chatInterviewPrepAction,
  chatQuestionAction,
  saveChatProfileAction,
} from "./actions";

export const metadata = {
  robots: { follow: false, index: false },
  title: "Studio assistant",
};

export default async function ChatPage({
  searchParams,
}: {
  searchParams?: Promise<{ from?: string }>;
} = {}) {
  const from = (await searchParams)?.from;
  const returnTo =
    typeof from === "string" && /^\/(?:tr|studio(?:\/[a-zA-Z0-9_-]+)*)?$/.test(from)
      ? from
      : undefined;
  let workspace: Awaited<ReturnType<typeof requireWorkspace>>;
  try {
    workspace = await requireWorkspace();
  } catch {
    redirect("/login");
  }
  const snapshot = await workspace.readProfile();
  if (!snapshot) redirect("/studio");
  return (
    <Background className="min-h-dvh" effect="aurora">
      <StudioChat
        accountMenu={<ProfileMenu protectDraft />}
        assistantActions={{
          edit: chatEditAction,
          interviewPrep: chatInterviewPrepAction,
          propose: chatAssistantProposeAction,
          question: chatQuestionAction,
          status: chatAssistantStatusAction,
        }}
        initial={snapshot}
        returnTo={returnTo}
        saveProfile={saveChatProfileAction}
      />
    </Background>
  );
}
