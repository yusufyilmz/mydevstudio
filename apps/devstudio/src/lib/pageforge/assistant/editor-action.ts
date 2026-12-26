import { headers } from "next/headers";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { StudioAttemptLimit } from "@/lib/assistant/studio-operation";

export async function runEditorAction<T>(run: () => Promise<T>) {
  try {
    // Next checks mismatching hosts. Also reject an absent Origin before metering.
    const request = await headers();
    const host = request.get("x-forwarded-host") ?? request.get("host");
    const protocol = request.get("x-forwarded-proto") ?? "https";
    if (!host || request.get("origin") !== `${protocol}://${host}`)
      return { error: "unavailable" } as const;
    return await run();
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "40001")
      return { error: "changed" } as const;
    return { error: "unavailable" } as const;
  }
}

/** Tell the owner about a used allowance. Every other failure stays private. */
export async function reportAllowance<T>(run: () => Promise<T>) {
  try {
    return await run();
  } catch (error) {
    if (
      error instanceof StudioAttemptLimit ||
      (error instanceof Error &&
        error.message === "Premium access unavailable or allowance exhausted.")
    )
      return { error: "quota" } as const;
    throw error;
  }
}
