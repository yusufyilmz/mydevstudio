"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { releasePath } from "@/lib/pageforge/routes";

export async function changeRelease(
  siteId: string,
  operation: "publish" | "withdraw" | "restore",
  restoreId: string | undefined,
  form: FormData,
) {
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  const id = pageForgeIdSchema.parse(siteId);
  const input = z
    .object({ request: pageForgeIdSchema, token: z.string().regex(/^[a-f0-9]{32}$/) })
    .safeParse({ request: form.get("request"), token: form.get("token") });
  if (!input.success) redirect(`${releasePath(id)}?result=stale`);
  try {
    await releases.change(id, operation, input.data.token, input.data.request, restoreId);
  } catch (error) {
    if (!(error instanceof PageForgePersistenceError)) throw error;
    if (error.code === "PFG02") redirect(`${releasePath(id)}?result=paused`);
    if (error.code === "P0002") notFound();
    const reason =
      error.code === "40001" ? "stale" : error.code === "23505" ? "reserved" : "blocked";
    redirect(`${releasePath(id)}?result=${reason}`);
  }
  redirect(`${releasePath(id)}?result=${operation}`);
}
