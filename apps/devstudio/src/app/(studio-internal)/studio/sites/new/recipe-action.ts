"use server";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { reportAllowance, runEditorAction } from "@/lib/pageforge/assistant/editor-action";
import { createRecipeSite, proposeRecipeSite } from "@/lib/pageforge/assistant/site-recipe";

/** A full plan is the owner's to fix, so name it. */
async function reportCapacity<T>(run: () => Promise<T>) {
  try {
    return await run();
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "PFG01")
      return { error: "capacity" } as const;
    throw error;
  }
}

export async function proposeSiteDraftAction(input: unknown) {
  const result = await runEditorAction(() =>
    reportCapacity(() => reportAllowance(() => proposeRecipeSite(input))),
  );
  // A draft has nothing to go stale against.
  if ("error" in result && result.error === "changed") return { error: "unavailable" } as const;
  return result as Exclude<typeof result, { error: "changed" }> | { error: "unavailable" };
}

export async function createSiteDraftAction(ticket: string) {
  return runEditorAction(() => reportCapacity(() => createRecipeSite(ticket)));
}
