import { format, getMessages, type Locale } from "@internal/config/i18n";
import type { PublishIssue } from "@internal/pageforge/pages";
import { ReleaseForm } from "@internal/pageforge/site-builder";
import type { PageForgeReview } from "@internal/types";
import { Badge } from "@mystudio/ui/badge";
import { Button } from "@mystudio/ui/button";
import { StudioPage } from "@mystudio/ui/studio";

import { draftPath } from "@/lib/pageforge/publishing/draft-path";
import {
  collectionsPath,
  pagePath,
  previewPath,
  publicSitePath,
  sitePath,
} from "@/lib/pageforge/routes";

type Change = (
  kind: "publish" | "withdraw" | "restore",
  restoreId: string | undefined,
  form: FormData,
) => Promise<void>;
type Labels = ReturnType<typeof getMessages>["studio"]["publication"];
type Page = PageForgeReview["pages"][number];
type Checks = Record<string, PublishIssue[]>;

const panel = "grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-lg";
const row = "grid min-w-0 gap-xs rounded-lg border border-border bg-background p-md";

function accessUnknown(review: PageForgeReview) {
  return review.pages.some((page) => page.audience === undefined || page.included === undefined);
}

function included(page: Page) {
  return page.audience !== "private" && page.included !== false;
}

function status(review: PageForgeReview, page: Page, path: string) {
  const live = review.active && review.livePages?.find(({ id }) => id === page.id);
  if (!included(page)) return live || page.liveAudience === "public" ? "removed" : "excluded";
  if (review.active && !review.livePages?.length) return "unknown";
  if (!live) return "added";
  return live.changed || live.path !== path ? "changed" : "unchanged";
}

function PageChanges({
  checks,
  review,
  siteId,
  copy,
}: {
  checks: Checks;
  review: PageForgeReview;
  siteId: string;
  copy: Labels;
}) {
  const removed = review.active
    ? review.livePages?.filter((live) => !review.pages.some((page) => page.id === live.id))
    : [];
  return (
    <ul className="grid gap-sm">
      {review.pages.map((page) => {
        const path = draftPath(review, page);
        const editor = pagePath(siteId, page.id);
        const change = status(review, page, path);
        return (
          <li className={row} key={page.id}>
            <div className="flex flex-wrap items-center justify-between gap-xs">
              <Button
                className="max-w-full whitespace-normal wrap-anywhere"
                href={previewPath(siteId, page.id)}
                variant="link"
              >
                {page.title}
              </Button>
              <Badge variant={change === "unchanged" ? "outline" : "secondary"}>
                {copy[change]}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-sm text-sm text-muted-foreground">
              <span className="wrap-anywhere">
                {path ? `/${path}` : copy.home} ·{" "}
                {format(copy.revision, { revision: page.revision })}
                {page.builderRevision != null &&
                  ` · ${format(copy.design, { revision: page.builderRevision })}`}
              </span>
              {page.audience && (
                <Button
                  aria-label={format(copy.editAccess, {
                    access: copy[page.audience],
                    title: page.title,
                  })}
                  href={`${editor}/audience`}
                  size="sm"
                  variant="outline"
                >
                  {copy[page.audience]}
                </Button>
              )}
            </div>
            {page.audience === "public" && page.included === false && <p>{copy.noSource}</p>}
            {included(page) && (page.stale || page.unavailableLinks) && (
              <Button className="w-fit whitespace-normal text-left" href={editor} variant="link">
                {page.stale ? copy.reopen : copy.linkBlocker}
              </Button>
            )}
            {checks[page.id] && (
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                {checks[page.id]?.map((issue) => (
                  <li key={issue}>{copy.checks[issue]}</li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
      {removed?.map((page) => (
        <li className={row} key={page.id}>
          <div className="flex flex-wrap items-center justify-between gap-xs">
            <span className="wrap-anywhere">{page.title}</span>
            <Badge variant="secondary">{copy.removed}</Badge>
          </div>
          <span className="text-sm text-muted-foreground">/{page.path}</span>
        </li>
      ))}
    </ul>
  );
}

function ReviewActions({
  review,
  siteId,
  copy,
  change,
}: {
  review: PageForgeReview;
  siteId: string;
  copy: Labels;
  change: Change;
}) {
  const home = review.pages.find(({ id }) => id === review.settings.homePageId);
  const blocked = review.pages.some(
    (page) => included(page) && (page.stale || page.unavailableLinks),
  );
  const canPublish =
    !accessUnknown(review) &&
    !blocked &&
    review.handle &&
    home?.visible &&
    included(home) &&
    review.unapprovedImages === 0;
  return (
    <section className={panel}>
      <h2 className="text-xl font-semibold">{copy.address}</h2>
      <Button
        className="w-fit max-w-full whitespace-normal wrap-anywhere text-left"
        href={`${sitePath(siteId)}#public-handle`}
        variant="link"
      >
        {review.handle ? publicSitePath(review.handle) : copy.choose}
      </Button>
      <p className="text-sm text-muted-foreground">{copy.snapshot}</p>
      {accessUnknown(review) ? (
        <p role="alert">{copy.accessUnknown}</p>
      ) : home && !included(home) ? (
        <p>{copy.privateHome}</p>
      ) : (
        !home?.visible && <p>{copy.missingHome}</p>
      )}
      {review.unapprovedImages > 0 && (
        <Button
          className="whitespace-normal text-left"
          href={`${sitePath(siteId)}#images`}
          variant="link"
        >
          {format(copy.approve, { count: review.unapprovedImages })}
        </Button>
      )}
      <ReleaseForm action={change.bind(null, "publish", undefined)} token={review.token}>
        <Button className="w-full" disabled={!canPublish} type="submit">
          {copy.publish}
        </Button>
      </ReleaseForm>
      {review.active && (
        <>
          {review.handle && (
            <Button href={publicSitePath(review.handle)} variant="outline">
              {copy.visit}
            </Button>
          )}
          <ReleaseForm action={change.bind(null, "withdraw", undefined)} token={review.token}>
            <Button className="w-full" type="submit" variant="destructive">
              {copy.withdraw}
            </Button>
          </ReleaseForm>
        </>
      )}
    </section>
  );
}

export function ReleaseReviewView({
  review,
  siteId,
  result,
  change,
  locale = "en",
  checks = {},
}: {
  checks?: Checks;
  review: PageForgeReview;
  siteId: string;
  result?: string;
  change: Change;
  locale?: Locale;
}) {
  const copy = getMessages(locale).studio.publication;
  const success = result === "publish" || result === "restore" || result === "withdraw";
  const current = review.active ? copy.live : review.history.length ? copy.withdrawn : copy.first;
  return (
    <StudioPage
      back={{ href: sitePath(siteId), label: copy.site }}
      description={current}
      title={format(copy.heading, { site: review.settings.title })}
      width="xl"
    >
      {result && Object.hasOwn(copy.result, result) && (
        <p role={success ? "status" : "alert"}>{copy.result[result as keyof typeof copy.result]}</p>
      )}
      <div className="grid items-start gap-lg lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className={panel}>
          <h2 className="text-xl font-semibold">{copy.pages}</h2>
          {review.samples.length > 0 && (
            <p className="wrap-anywhere">
              {format(copy.samples, { titles: Array.from(new Set(review.samples)).join(", ") })}
            </p>
          )}
          {review.sampleFooter && <p>{copy.sampleFooter}</p>}
          <p className="text-sm text-muted-foreground">
            {format(copy.settings, {
              language: review.settings.language ?? "en",
              theme: review.settings.theme,
            })}
          </p>
          <PageChanges checks={checks} copy={copy} review={review} siteId={siteId} />
          {review.collections.length > 0 && (
            <div>
              <h3 className="font-semibold">{copy.collections}</h3>
              <ul>
                {review.collections.map(({ slug, title, published }) => (
                  <li className="flex flex-wrap items-center gap-xs" key={slug}>
                    <Button href={collectionsPath(siteId, slug)} variant="link">
                      {title}
                    </Button>
                    <span>{format(copy.entries, { count: published })}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
        <ReviewActions change={change} copy={copy} review={review} siteId={siteId} />
      </div>
      {review.history.length > 0 && (
        <section className={panel}>
          <h2 className="text-xl font-semibold">{copy.history}</h2>
          {review.history.some((item) => item.id !== review.active) && (
            <p className="text-sm text-muted-foreground">{copy.restoreNote}</p>
          )}
          <ul className="grid gap-sm">
            {review.history.map((item) => (
              <li className="flex flex-wrap items-center justify-between gap-sm" key={item.id}>
                <span>
                  {format(copy.release, { number: item.number })} · {item.createdAt.slice(0, 10)}
                </span>
                {item.id === review.active ? (
                  <Badge>{copy.active}</Badge>
                ) : (
                  <ReleaseForm action={change.bind(null, "restore", item.id)} token={review.token}>
                    <Button disabled={accessUnknown(review)} type="submit" variant="outline">
                      {format(copy.restore, { number: item.number })}
                    </Button>
                  </ReleaseForm>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </StudioPage>
  );
}
