"use client";

import { type FormEvent, startTransition, useActionState, useEffect, useState } from "react";

import type { Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { ArrowLeft, Lock } from "@mystudio/ui/icons";
import { StudioPage } from "@mystudio/ui/studio";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";
import { ToggleGroup, ToggleGroupItem } from "@mystudio/ui/toggle-group";

import {
  type PageForgeLookBrand,
  type PageForgeLookId,
  pageForgeLooks,
} from "../../catalog/templates/looks";
import type { PageForgeStarter } from "../../catalog/templates/templates";
import { SiteHandleField } from "../shared/SiteFields";
import { DraftStatus } from "./DraftStatus";
import { SetupSteps } from "./SetupSteps";
import type { StarterApplyIssue } from "./StarterApplyForm";
import { StarterPreview, starterHeadline } from "./StarterPreview";
import { startLabels } from "./start-messages";
import { clearStart, readStart, saveStart, type UnfinishedStart } from "./start-storage";

type Device = "desktop" | "phone";

const formId = "make-it-yours-form";
const panel = "grid rounded-xl border border-border bg-card p-lg";

export function MakeItYours({
  action,
  backHref,
  locale = "en",
  owner,
  planHref,
  requestId,
  sitesHref,
  starter,
}: {
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>;
  backHref: string;
  locale?: Locale;
  /** Keeps one account's unfinished choices apart from another's in the same tab. */
  owner: string;
  planHref: string;
  requestId: string;
  sitesHref: string;
  starter: PageForgeStarter;
}) {
  const labels = startLabels(locale);
  const [issue, submit, pending] = useActionState(action, null);
  const pages = starter.pages.map((page) => ({
    key: page.key,
    optional: page.optional ?? false,
    title: page.document.title,
  }));
  const home = pages[0]?.key ?? "";
  const defaults = (): UnfinishedStart => ({
    handle: "",
    look: starter.look ?? "warm",
    pages: pages.filter((page) => page.key === home || !page.optional).map((page) => page.key),
    starter: starter.id,
    title: starterHeadline(starter),
  });
  const [choices, setChoices] = useState(defaults);
  const [restored, setRestored] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { handle, look, pages: included, title } = choices;

  // Read after mount so the server and first client render match.
  useEffect(() => {
    const saved = readStart(owner);
    if (saved?.starter !== starter.id) return;
    const known = starter.pages.map((page) => page.key);
    setChoices({ ...saved, pages: saved.pages.filter((key) => known.includes(key)) });
    setRestored(true);
  }, [owner, starter]);

  /** A changed choice makes a new request: the earlier one no longer describes it. */
  function change(next: Partial<UnfinishedStart>) {
    const updated = { ...choices, ...next, requestId: undefined };
    setChoices(updated);
    saveStart(owner, updated);
  }

  function startOver() {
    clearStart(owner);
    setChoices(defaults());
    setRestored(false);
  }

  const [device, setDevice] = useState<Device>("desktop");
  // Phones start with the phone preview; a desktop design scaled to 390 px is hard to read.
  // Set after mount so the server and first client render match.
  useEffect(() => {
    if (window.matchMedia?.("(max-width: 639px)").matches) setDevice("phone");
  }, []);

  const pageCount =
    included.length === 1
      ? labels.pageCount.one
      : labels.pageCount.other.replace("{count}", String(included.length));

  function submitWithoutReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // A returned issue is a retry of the same form. Keep the chosen values in the browser.
    const form = new FormData(event.currentTarget);
    setDismissed(false);
    // Kept in case signing in again, or a lost answer, interrupts the request.
    saveStart(owner, { ...choices, requestId: choices.requestId ?? requestId });
    startTransition(() => submit(form));
  }

  function togglePage(key: string, checked: boolean) {
    change({ pages: checked ? [...included, key] : included.filter((item) => item !== key) });
  }

  const failed = !dismissed && !pending && (issue === "save" || issue === "paused");
  const limited = !dismissed && !pending && issue === "capacity";
  const retry = (
    <Button form={formId} type="submit">
      {labels.tryAgain}
    </Button>
  );

  return (
    <StudioPage width="xl">
      <div className="mx-auto grid w-full max-w-6xl gap-lg" id="apply-template">
        <div className="mx-auto grid max-w-2xl gap-sm text-center">
          <SetupSteps backHref={backHref} current={2} labels={labels} />
          <h1 className="text-4xl font-semibold">{labels.makeTitle}</h1>
          <p className="text-muted-foreground">{labels.makeIntro}</p>
        </div>

        <div className="grid gap-lg lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <form
            action={submit}
            className="grid content-start gap-md"
            id={formId}
            onSubmit={submitWithoutReset}
          >
            <input name="requestId" type="hidden" value={choices.requestId ?? requestId} />
            <input name="editor" type="hidden" value="simple" />
            {restored && !issue && !pending && (
              <DraftStatus
                actions={
                  <Button onClick={startOver} size="sm" type="button" variant="ghost">
                    {labels.startOver}
                  </Button>
                }
                description={labels.restoredHelp}
                title={labels.restoredTitle}
              />
            )}
            {issue && issue !== "save" && issue !== "paused" && issue !== "capacity" && (
              <p id="make-it-yours-issue" role="alert">
                {labels.issue[issue]}
              </p>
            )}
            <div className={`${panel} gap-md`}>
              <TextField
                label={labels.siteName}
                maxLength={120}
                name="title"
                onChange={(event) => change({ title: event.target.value })}
                required
                value={title}
              />
              <SiteHandleField
                aria-describedby="make-it-yours-handle-help"
                onChange={(event) => change({ handle: event.target.value })}
                placeholder="your-site"
                required={false}
                value={handle}
              />
              <p className="text-sm text-muted-foreground" id="make-it-yours-handle-help">
                {labels.handleHelp}
              </p>
            </div>
            <div className={`${panel} gap-sm`}>
              <p aria-hidden="true" className="text-sm font-medium">
                {labels.lookLabel}
              </p>
              <ToggleGroup
                aria-label={labels.lookLabel}
                className="flex w-full justify-between border-0 bg-transparent p-0"
                // Choosing the chosen look again would clear it, so an empty value is ignored.
                onValueChange={(value) => value && change({ look: value as PageForgeLookId })}
                type="single"
                value={look}
              >
                {pageForgeLooks.map(({ brand, id }) => (
                  <ToggleGroupItem
                    className="grid justify-items-center gap-xs px-xs"
                    key={id}
                    value={id}
                  >
                    <LookSwatch brand={brand} />
                    <span className="text-xs">{labels.looks[id]}</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <input name="look" type="hidden" value={look} />
            </div>
            <fieldset className={`${panel} m-0 gap-sm`}>
              <legend className="sr-only">{labels.pagesLabel}</legend>
              <p aria-hidden="true" className="text-sm font-medium">
                {labels.pagesLabel}
              </p>
              {pages.map((page, index) => (
                <div
                  className="flex min-h-14 items-center justify-between gap-sm rounded-lg border border-border px-sm py-xs"
                  key={page.key}
                >
                  <span className="grid text-sm">
                    <strong>{page.title}</strong>
                    <small className="text-muted-foreground">
                      {index === 0 ? labels.homeOnly : labels.pageSummaries[page.key]}
                    </small>
                  </span>
                  <Switch
                    aria-label={page.title}
                    checked={included.includes(page.key)}
                    disabled={index === 0}
                    onCheckedChange={(checked) => togglePage(page.key, checked)}
                  />
                </div>
              ))}
            </fieldset>
            {included.map((key) => (
              <input key={key} name="page" type="hidden" value={key} />
            ))}
            <input name="home" type="hidden" value={home} />
          </form>

          {/* The bar follows the form on a phone and spans both columns on a wide screen. */}
          <div className="grid content-start gap-sm lg:order-last lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-2xl">
            {pending && <DraftStatus busy title={labels.creating} />}
            {failed && (
              <DraftStatus
                actions={
                  <>
                    {retry}
                    <Button onClick={() => setDismissed(true)} type="button" variant="ghost">
                      {labels.choicesBack}
                    </Button>
                  </>
                }
                description={issue === "save" ? labels.saveFailedHelp : labels.issue.paused}
                destructive
                title={labels.saveFailedTitle}
              />
            )}
            {limited && (
              <DraftStatus
                actions={
                  <>
                    {retry}
                    <Button href={planHref} variant="outline">
                      {labels.seePlan}
                    </Button>
                    <Button href={sitesHref} variant="ghost">
                      {labels.mySites}
                    </Button>
                  </>
                }
                description={labels.capacityHelp}
                title={labels.capacityTitle}
              />
            )}
            <div className="flex flex-wrap items-center justify-between gap-sm rounded-xl border border-border bg-card p-md">
              <div className="flex items-start gap-xs">
                <Lock aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                <p className="grid text-sm">
                  <strong>{labels.privateUntilPublish}</strong>
                  <span className="text-muted-foreground wrap-anywhere" data-testid="draft-summary">
                    {title.trim() || starter.label} · {pageCount}
                  </span>
                </p>
              </div>
              <div className="ml-auto flex flex-wrap items-center gap-sm">
                <Button href={backHref} variant="ghost">
                  <ArrowLeft />
                  {labels.backToCreate}
                </Button>
                {!failed && !limited && (
                  <Button disabled={pending || !included.length} form={formId} type="submit">
                    {pending ? labels.submitting : labels.blankSubmit}
                  </Button>
                )}
              </div>
            </div>
          </div>

          <section aria-label={labels.draftPreview} className={`${panel} content-start gap-sm`}>
            <fieldset className="m-0 flex justify-center gap-xs border-0 p-0">
              <legend className="sr-only">{labels.draftPreview}</legend>
              {(["desktop", "phone"] as const).map((item) => (
                <Button
                  aria-pressed={device === item}
                  key={item}
                  onClick={() => setDevice(item)}
                  size="sm"
                  type="button"
                  variant={device === item ? "primary" : "ghost"}
                >
                  {item === "desktop" ? labels.desktop : labels.phone}
                </Button>
              ))}
            </fieldset>
            <StarterPreview
              device={device}
              look={look}
              pages={included}
              size="large"
              starter={starter}
              title={title.trim() || starter.label}
            />
          </section>
        </div>
      </div>
    </StudioPage>
  );
}

/** A dot in the look's own colour: its primary token is read inside a scope set to that brand. */
function LookSwatch({ brand }: { brand: PageForgeLookBrand }) {
  return (
    <ThemeScopeProvider brand={brand} className="inline-flex" mode="light">
      <span aria-hidden="true" className="block size-4 rounded-full bg-primary" />
    </ThemeScopeProvider>
  );
}
