import type { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { type PublishIssue, publishIssues } from "@internal/pageforge/pages";
import type { PageForgeReview } from "@internal/types";

type Drafts = Pick<
  Awaited<ReturnType<typeof getPageForgeDrafts>>,
  "readBuilderRecord" | "readPage"
>;
type Asset = { id: string; bytes: number };

async function pageIssues(drafts: Drafts, siteId: string, pageId: string, assets: Asset[]) {
  try {
    const saved = await drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId });
    const content =
      saved?.record.kind === "page" ? saved.record.page : await drafts.readPage({ pageId, siteId });
    return content ? publishIssues(content, assets) : [];
  } catch {
    // Advice only. The review and its server checks must still open.
    return [];
  }
}

/** Owner-filtered reads of the drafts that publication would include. */
export async function readPublishChecks(
  drafts: Drafts,
  siteId: string,
  pages: readonly Pick<PageForgeReview["pages"][number], "audience" | "id" | "included">[],
  assets: Asset[],
): Promise<Record<string, PublishIssue[]>> {
  const found = await Promise.all(
    pages
      .filter((page) => page.audience !== "private" && page.included !== false)
      .map(async ({ id }) => [id, await pageIssues(drafts, siteId, id, assets)] as const),
  );
  return Object.fromEntries(found.filter(([, issues]) => issues.length));
}
