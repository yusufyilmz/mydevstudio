"use client";

import { type FormEvent, startTransition, useActionState, useState } from "react";

import type { Locale } from "@internal/config/i18n";
import type { PageForgeSettings } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { CatalogItemCard } from "@mystudio/ui/catalog-card";
import { StudioPage } from "@mystudio/ui/studio";
import { TextField } from "@mystudio/ui/text-field";

import { pageForgeLookAppearance, pageForgeLooks } from "../../catalog/templates/looks";
import { addablePageLayouts } from "../../catalog/templates/templates";
import { StarterPreview } from "./StarterPreview";
import { type StartLabels, startLabels } from "./start-messages";

export type AddPageIssue = keyof StartLabels["addIssue"];

function Heading({ labels, site }: { labels: StartLabels; site: PageForgeSettings }) {
  return (
    <div className="mx-auto grid max-w-2xl gap-sm text-center">
      <h1 className="text-4xl font-semibold wrap-anywhere">
        {labels.addTitle.replace("{site}", site.title)}
      </h1>
      <p className="text-muted-foreground">{labels.addIntro}</p>
    </div>
  );
}

/** Ready page layouts for an existing site, previewed with that site's name and look. */
export function AddPageLayouts({
  back,
  blankHref,
  layoutHref,
  locale = "en",
  site,
}: {
  back: string;
  blankHref: string;
  layoutHref: (layout: string) => string;
  locale?: Locale;
  site: PageForgeSettings;
}) {
  const labels = startLabels(locale);
  return (
    <StudioPage width="xl">
      <div className="mx-auto grid w-full max-w-4xl gap-lg">
        <Heading labels={labels} site={site} />
        <ul aria-label={labels.addLayouts} className="grid gap-md sm:grid-cols-2">
          {addablePageLayouts.map(({ id, page, starter }) => (
            <li className="min-w-0" key={id}>
              <CatalogItemCard
                className="h-full gap-md p-md text-left [&>div:last-child]:mt-auto"
                kind="template"
                kindLabel={starter.category ?? "Basics"}
                preview={
                  <StarterPreview
                    pageKey={page.key}
                    site={{ labels: {}, settings: { ...site, navigation: [] } }}
                    starter={starter}
                  />
                }
                primaryAction={{ href: layoutHref(id), label: labels.addUse }}
                summary={labels.pageSummaries[page.key]}
                title={page.document.title}
              />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-center gap-sm">
          <Button href={blankHref} variant="outline">
            {labels.addBlank}
          </Button>
          <Button href={back} variant="ghost">
            {labels.backToCreate}
          </Button>
        </div>
      </div>
    </StudioPage>
  );
}

export function AddPageScreen({
  action,
  back,
  layout,
  locale = "en",
  pages,
  requestId,
  site,
}: {
  action: (previous: AddPageIssue | null, form: FormData) => Promise<AddPageIssue>;
  back: string;
  /** The id of one of the addable page layouts. */
  layout: string;
  locale?: Locale;
  /** The site's pages, for the menu in the preview and the homepage's name. */
  pages: readonly { id: string; title: string }[];
  requestId: string;
  site: PageForgeSettings;
}) {
  const labels = startLabels(locale);
  const chosen = addablePageLayouts.find(({ id }) => id === layout);
  const [title, setTitle] = useState(chosen?.page.document.title ?? "");
  const [issue, submit, pending] = useActionState(action, null);
  if (!chosen) return null;

  function submitWithoutReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => submit(form));
  }

  const look = pageForgeLooks.find(
    ({ id }) => JSON.stringify(pageForgeLookAppearance(id)) === JSON.stringify(site.appearance),
  );
  const home = pages.find(({ id }) => id === site.homePageId);
  const kept = [
    look ? labels.keptLook.replace("{look}", labels.looks[look.id]) : labels.keptLookSite,
    home && labels.keptHomepage.replace("{page}", home.title),
    labels.keptNavigation,
  ].filter((line) => typeof line === "string");

  return (
    <StudioPage width="xl">
      <div className="mx-auto grid w-full max-w-6xl gap-lg">
        <Heading labels={labels} site={site} />
        <div className="grid gap-lg lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <form action={submit} className="grid content-start gap-md" onSubmit={submitWithoutReset}>
            <input name="requestId" type="hidden" value={requestId} />
            <div className="rounded-xl border border-border bg-card p-lg">
              <TextField
                error={issue ? labels.addIssue[issue] : undefined}
                label={labels.addPageTitle}
                maxLength={120}
                name="title"
                onChange={(event) => setTitle(event.target.value)}
                required
                value={title}
              />
            </div>
            <div className="grid gap-sm rounded-xl border border-border bg-card p-lg">
              <h2 className="font-medium">{labels.addKept}</h2>
              <ul className="grid gap-xs text-sm">
                {kept.map((line) => (
                  <li className="rounded-lg bg-muted px-sm py-xs" key={line}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <Button disabled={pending} type="submit">
              {pending ? labels.submitting : labels.addCreate}
            </Button>
            <Button href={back} variant="link">
              {labels.addBack}
            </Button>
          </form>
          <section
            aria-label={labels.addPreview}
            className="min-w-0 content-start rounded-xl border border-border bg-card p-md"
          >
            <StarterPreview
              pageKey={chosen.page.key}
              site={{
                labels: Object.fromEntries(pages.map((page) => [page.id, page.title])),
                settings: site,
              }}
              size="large"
              starter={chosen.starter}
            />
          </section>
        </div>
      </div>
    </StudioPage>
  );
}
