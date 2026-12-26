"use server";

import { redirect } from "next/navigation";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { clonePageForgeDraft } from "@internal/pageforge/transfer";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { sitePath, sitesPath } from "@/lib/pageforge/routes";
import { optionalSiteHandle } from "@/lib/pageforge/site-builder/optional-site-handle";
import {
  PageForgeSourceUnavailable,
  reviewPageForgeSource,
  type TransferReview,
} from "@/lib/pageforge/site-builder/transfer-source";

const importPath = `${sitesPath}/import`;

export async function reviewSiteImport(
  _previous: TransferReview | null,
  form: FormData,
): Promise<TransferReview> {
  await requirePageForgeBuilder();
  try {
    return { ...(await reviewPageForgeSource(form)), requestId: crypto.randomUUID() };
  } catch (error) {
    return {
      error:
        error instanceof PageForgeSourceUnavailable
          ? "There is no available portfolio for this source."
          : "Choose a valid site file up to 3.9 MB (500 KB for legacy sections) or select portfolio fields.",
    };
  }
}

export async function applySiteImport(form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const handle = optionalSiteHandle.safeParse(form.get("handle"));
  const requestId = pageForgeIdSchema.safeParse(form.get("requestId"));
  if (!handle.success || !requestId.success || form.get("confirmed") !== "yes")
    redirect(`${importPath}?error=invalid`);

  const source = await reviewPageForgeSource(form).catch(() => null);
  if (!source || source.digest !== form.get("digest")) redirect(`${importPath}?error=changed`);
  const draft = clonePageForgeDraft(source.draft);
  const usage = await drafts.usage();
  if (usage && draft.pages.length > usage.pages.limit) redirect(`${importPath}?error=capacity`);
  let site: string;
  try {
    const key = draft.resources
      ? "site-import@3"
      : draft.builderTheme || draft.pages.some((page) => page.design)
        ? "site-import@2"
        : "site-import@1";
    site = await drafts.applyTemplate(key, handle.data, draft, undefined, {
      id: requestId.data,
      selection: { digest: source.digest },
    });
  } catch (error) {
    if (!(error instanceof PageForgePersistenceError)) throw error;
    const reason = (
      {
        "22023": "invalid",
        "23505": "duplicate",
        PFG01: "capacity",
        PFG02: "paused",
      } as Record<string, string>
    )[error.code];
    if (!reason) throw error;
    redirect(`${importPath}?error=${reason}`);
  }
  redirect(sitePath(site));
}
