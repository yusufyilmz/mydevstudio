import { format, getMessages, type Locale, localeNames } from "@internal/config/i18n";
import type { PageForgeReview, PageForgeSettings } from "@internal/types";
import { Badge } from "@mystudio/ui/badge";
import { Button } from "@mystudio/ui/button";
import { Label } from "@mystudio/ui/label";
import { Progress } from "@mystudio/ui/progress";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { StudioPage } from "@mystudio/ui/studio";

import { pagePath, publicSitePath, releasePath, sitePath } from "@/lib/pageforge/routes";

import { TranslatePage, type TranslationActions } from "./TranslatePage";

type Source = Pick<
  PageForgeReview["pages"][number],
  "id" | "title" | "slug" | "audience" | "included"
>;
type Publication = Pick<PageForgeReview, "active" | "handle" | "livePages" | "liveTranslations">;
type Pair = NonNullable<PageForgeSettings["translations"]>[number];
type Labels = ReturnType<typeof getMessages>["studio"]["languages"];
const panel = "grid min-w-0 content-start gap-sm rounded-xl border border-border bg-card p-md";

function linked(links: Pair[] | undefined, target: Pair) {
  return links?.some(
    (item) =>
      item.pageId === target.pageId &&
      item.locale === target.locale &&
      item.sourcePageId === target.sourcePageId,
  );
}

function languageStatus(page: Source | undefined, publication?: Publication, pair?: Pair) {
  if (!page) return "missing";
  if (page.audience === "private" || page.included === false) return "private";
  if (!publication?.active) return "only";
  if (!publication.livePages?.length) return "unknown";
  const live = publication.livePages.find((item) => item.id === page.id);
  if (!live || (pair && !linked(publication.liveTranslations, pair))) return "only";
  if (!pair && publication.liveTranslations?.some((item) => item.pageId === page.id)) return "only";
  return live.changed ? "changes" : "published";
}

function LiveLinks({
  publication,
  draft,
  labels,
}: {
  publication?: Publication;
  draft: Pair[];
  labels: Labels;
}) {
  if (!publication?.active || !publication.handle) return null;
  const { handle, livePages, liveTranslations } = publication;
  const removed = liveTranslations?.filter((item) => !linked(draft, item));
  return removed?.map((item) => {
    const target = livePages?.find((page) => page.id === item.pageId);
    if (!target) return null;
    const url = publicSitePath(handle, target.path);
    return (
      <p className="flex flex-wrap items-center gap-xs" key={item.pageId}>
        {labels.pendingRemoval} · {target.title}
        <Button href={url} variant="link">
          {url}
        </Button>
      </p>
    );
  });
}

export function SiteLanguages({
  action,
  error,
  locale = "en",
  pages,
  publication,
  saved,
  settings,
  siteId,
  translate,
}: {
  action: (form: FormData) => Promise<void>;
  error?: string;
  locale?: Locale;
  pages: Source[];
  publication?: Publication;
  saved?: string;
  settings: PageForgeSettings;
  siteId: string;
  translate?: TranslationActions;
}) {
  const labels = getMessages(locale).studio.languages;
  const primary = settings.language ?? "en";
  const alternate: Locale = primary.split("-")[0] === "tr" ? "en" : "tr";
  const language =
    primary.split("-")[0] === "tr"
      ? localeNames.tr
      : primary.split("-")[0] === "en"
        ? localeNames.en
        : primary;
  const translations = settings.translations ?? [];
  const byId = new Map(pages.map((page) => [page.id, page]));
  const targets = new Set(translations.map((item) => item.pageId));
  const sources = pages.filter((page) => !targets.has(page.id));
  const rows = sources.flatMap<{ source: Source; pair?: Pair }>((source) => {
    const links = translations.filter((item) => item.sourcePageId === source.id);
    return links.length ? links.map((pair) => ({ pair, source })) : [{ pair: undefined, source }];
  });
  const count = sources.filter((source) =>
    translations.some((pair) => pair.sourcePageId === source.id && byId.has(pair.pageId)),
  ).length;

  function pageLink(page: Source | undefined) {
    return page ? (
      <Button
        aria-label={format(labels.edit, { title: page.title })}
        className="max-w-full whitespace-normal wrap-anywhere"
        href={pagePath(siteId, page.id)}
        variant="link"
      >
        {page.title}
      </Button>
    ) : (
      <span>{labels.archived}</span>
    );
  }
  function unlink(pair: Pair) {
    return (
      <form action={action}>
        <input name="sourcePageId" type="hidden" value={pair.sourcePageId} />
        <input name="locale" type="hidden" value={pair.locale} />
        <input name="pageId" type="hidden" value="" />
        <Button type="submit" variant="ghost">
          {labels.unlink}
        </Button>
      </form>
    );
  }
  return (
    <StudioPage
      actions={
        <Button href={releasePath(siteId)} variant="outline">
          {labels.review}
        </Button>
      }
      back={{ href: sitePath(siteId), label: settings.title }}
      description={labels.manual}
      title={labels.title}
      width="xl"
    >
      {saved && <p role="status">{labels.saved}</p>}
      {error && <p role="alert">{labels.error}</p>}
      {sources.length > 0 && (
        <div className="grid gap-md sm:grid-cols-2">
          <div className={panel}>
            <strong>{format(labels.default, { language })}</strong>
            <Progress label={language} value={100} />
            <p className="text-sm text-muted-foreground">
              {format(labels.written, { count: sources.length })}
            </p>
          </div>
          <div className={panel}>
            <strong>{localeNames[alternate]}</strong>
            <Progress
              label={localeNames[alternate]}
              value={Math.round((100 * count) / sources.length)}
            />
            <p className="text-sm text-muted-foreground">
              {format(labels.summary, { count, total: sources.length })}
            </p>
          </div>
        </div>
      )}
      <div className="grid items-start gap-md lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className={panel}>
          <ul className="grid gap-xs">
            {rows.map(({ source, pair }) => {
              const target = pair && byId.get(pair.pageId);
              return (
                <li
                  className="flex flex-wrap items-center justify-between gap-sm rounded-lg border border-border bg-background p-sm"
                  key={pair?.pageId ?? source.id}
                >
                  <div className="grid min-w-0 justify-items-start gap-xs">
                    {pageLink(source)}
                    <Badge variant="outline">
                      {primary.toUpperCase()} · {labels[languageStatus(source, publication)]}
                    </Badge>
                  </div>
                  <div className="grid min-w-0 justify-items-start gap-xs">
                    {pair && pageLink(target)}
                    <Badge variant="outline">
                      {(pair?.locale ?? alternate).toUpperCase()} ·{" "}
                      {labels[languageStatus(target, publication, pair)]}
                    </Badge>
                  </div>
                  {pair && unlink(pair)}
                  {!pair && translate && (
                    <TranslatePage
                      actions={translate}
                      labels={labels.ai}
                      language={alternate}
                      siteId={siteId}
                      source={source}
                    />
                  )}
                </li>
              );
            })}
            {translations
              .filter((pair) => !byId.has(pair.sourcePageId))
              .map((pair) => (
                <li className="flex flex-wrap items-center gap-sm" key={pair.pageId}>
                  {labels.archived} · {pageLink(byId.get(pair.pageId))}
                  {unlink(pair)}
                </li>
              ))}
          </ul>
          <LiveLinks draft={translations} labels={labels} publication={publication} />
          <p className="text-sm text-muted-foreground">{labels.draft}</p>
        </section>
        {pages.length > 1 ? (
          <form action={action} className={panel}>
            <h2 className="text-xl font-semibold">{labels.link}</h2>
            <p className="text-sm text-muted-foreground">
              {format(labels.description, { alternate: localeNames[alternate], language })}
            </p>
            <input name="locale" type="hidden" value={alternate} />
            <Label className="grid gap-xs">
              {labels.source}
              <SelectField defaultValue="" name="sourcePageId" placeholder={labels.choose} required>
                {sources.map((page) => (
                  <SelectItem key={page.id} value={page.id}>
                    {page.title}
                  </SelectItem>
                ))}
              </SelectField>
            </Label>
            <Label className="grid gap-xs">
              {labels.translated}
              <SelectField defaultValue="" name="pageId" placeholder={labels.choose} required>
                {pages
                  .filter((page) => page.id !== settings.homePageId)
                  .map((page) => (
                    <SelectItem key={page.id} value={page.id}>
                      {page.title}
                    </SelectItem>
                  ))}
              </SelectField>
            </Label>
            <Button className="w-fit" type="submit">
              {labels.link}
            </Button>
          </form>
        ) : (
          <p>{labels.empty}</p>
        )}
      </div>
    </StudioPage>
  );
}
