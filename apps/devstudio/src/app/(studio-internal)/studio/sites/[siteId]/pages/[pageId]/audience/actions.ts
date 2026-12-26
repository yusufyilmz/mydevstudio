"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { audiencePath } from "@/lib/pageforge/routes";

export async function savePageAudience(siteId: string, pageId: string, form: FormData) {
  await requirePageForgeBuilder();
  const ids = z
    .object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema })
    .safeParse({ pageId, siteId });
  if (!ids.success) notFound();
  const path = audiencePath(ids.data.siteId, ids.data.pageId);
  const input = z
    .object({ audience: z.enum(["private", "public"]), token: z.string().regex(/^[a-f0-9]{32}$/) })
    .safeParse({ audience: form.get("audience"), token: form.get("token") });
  if (!input.success) redirect(`${path}?result=invalid`);
  const releases = await getPageForgeReleases();
  try {
    await releases.setAudience(
      ids.data.siteId,
      ids.data.pageId,
      input.data.audience,
      input.data.token,
    );
  } catch (error) {
    if (!(error instanceof PageForgePersistenceError)) throw error;
    if (error.code === "P0002") notFound();
    const result = error.code === "40001" ? "stale" : error.code === "PFG02" ? "paused" : "invalid";
    redirect(`${path}?result=${result}`);
  }
  redirect(`${path}?result=saved`);
}
