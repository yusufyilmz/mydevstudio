"use server";

import { reportAllowance, runEditorAction } from "@/lib/pageforge/assistant/editor-action";
import { applySiteBrand, proposeSiteLook } from "@/lib/pageforge/assistant/look-assistant";

export async function proposeSiteLookAction(siteId: string, input: unknown) {
  return runEditorAction(() => reportAllowance(() => proposeSiteLook(siteId, input)));
}

export async function applySiteLookAction(siteId: string, expected: unknown, next: unknown) {
  const result = await runEditorAction(() => applySiteBrand(siteId, expected, next));
  if (typeof result === "string") return result;
  return result.error === "changed" ? ("stale" as const) : ("failed" as const);
}
