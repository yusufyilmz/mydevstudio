"use server";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { reportAllowance, runEditorAction } from "@/lib/pageforge/assistant/editor-action";
import { createTranslation, proposeTranslation } from "@/lib/pageforge/assistant/translation";

async function reportLimits<T>(run: () => Promise<T>) {
  try {
    return await run();
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "23505")
      return { error: "taken" } as const;
    if (error instanceof RangeError) return { error: "tooLong" } as const;
    throw error;
  }
}

export async function proposeTranslationAction(siteId: string, input: unknown) {
  return runEditorAction(() =>
    reportLimits(() => reportAllowance(() => proposeTranslation(siteId, input))),
  );
}

export async function createTranslationAction(siteId: string, ticket: string) {
  return runEditorAction(() => reportLimits(() => createTranslation(siteId, ticket)));
}
