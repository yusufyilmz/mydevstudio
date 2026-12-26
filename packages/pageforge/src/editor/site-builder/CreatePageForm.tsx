"use client";

import { useActionState, useRef, useState } from "react";

import { format, getMessages, type Locale, type Messages } from "@internal/config/i18n";
import type { PageForgeSettings } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { ArrowDown, ArrowUp, Columns2, FileText, PanelTop, X } from "@mystudio/ui/icons";
import { SectionHeading } from "@mystudio/ui/section-heading";
import { StudioPage } from "@mystudio/ui/studio";
import { TextField } from "@mystudio/ui/text-field";

import {
  createStartingLayout,
  draftPageSlug,
  type StartingLayout,
  type StartingSection,
  startingLayouts,
  startingSections,
} from "../../document/pages/starting-layout";
import { PageDocument } from "../../renderer/PageDocument";

type State = { title: string; error?: string };
type Labels = Messages["studio"]["create"];
type Selection = { layout: StartingLayout; sections: StartingSection[] };

const layoutIcons = { cover: PanelTop, single: FileText, split: Columns2 };
const blank: Selection = { layout: "single", sections: [] };

function OrderedSections({
  labels,
  selection: { layout, sections },
  change,
}: {
  labels: Labels;
  selection: Selection;
  change: (sections: StartingSection[]) => void;
}) {
  function move(index: number, step: number) {
    const next = sections.slice();
    const [item] = next.splice(index, 1);
    if (!item) return;
    next.splice(index + step, 0, item);
    change(next);
  }
  return (
    <ol aria-label={labels.selected} aria-live="polite" className="grid gap-xs">
      {sections.map((key, index) => {
        const section = labels.sectionNames[key];
        const slot =
          layout === "split"
            ? index
              ? labels.right
              : labels.left
            : layout === "cover"
              ? index
                ? labels.below
                : labels.cover
              : null;
        return (
          <li className="flex items-center gap-xs rounded-lg border border-border p-xs" key={key}>
            <span className="grid min-w-0 flex-1 pl-xs text-sm">
              <strong>
                {index + 1}. {section}
              </strong>
              {slot && <small className="text-muted-foreground">{slot}</small>}
            </span>
            <Button
              aria-label={format(labels.up, { section })}
              disabled={index === 0}
              onClick={() => move(index, -1)}
              presentation="icon"
              size="sm"
              type="button"
              variant="ghost"
            >
              <ArrowUp />
            </Button>
            <Button
              aria-label={format(labels.down, { section })}
              disabled={index === sections.length - 1}
              onClick={() => move(index, 1)}
              presentation="icon"
              size="sm"
              type="button"
              variant="ghost"
            >
              <ArrowDown />
            </Button>
            <Button
              aria-label={format(labels.remove, { section })}
              onClick={() => change(sections.filter((item) => item !== key))}
              presentation="icon"
              size="sm"
              type="button"
              variant="ghost"
            >
              <X />
            </Button>
          </li>
        );
      })}
    </ol>
  );
}

function StartingPoint({
  labels,
  selection,
  change,
}: {
  labels: Labels;
  selection: Selection;
  change: (selection: Selection) => void;
}) {
  const { layout, sections } = selection;
  return (
    <>
      <fieldset className="grid grid-cols-2 gap-sm">
        <legend className="mb-sm text-sm font-medium">{labels.startingPoint}</legend>
        <Button
          aria-pressed={!sections.length}
          onClick={() => change({ layout, sections: [] })}
          type="button"
          variant={!sections.length ? "secondary" : "outline"}
        >
          {labels.blank}
        </Button>
        <Button
          aria-pressed={sections.length === 1 && sections[0] === "Hero"}
          onClick={() => change({ layout, sections: ["Hero"] })}
          type="button"
          variant={sections.length === 1 && sections[0] === "Hero" ? "secondary" : "outline"}
        >
          {labels.simple}
        </Button>
      </fieldset>
      <fieldset className="flex flex-wrap gap-xs">
        <legend className="mb-sm text-sm font-medium">{labels.layoutLabel}</legend>
        {startingLayouts.map((value) => {
          const Icon = layoutIcons[value];
          return (
            <Button
              aria-pressed={layout === value}
              key={value}
              onClick={() => change({ layout: value, sections })}
              size="sm"
              type="button"
              variant={layout === value ? "secondary" : "outline"}
            >
              <Icon /> {labels[value]}
            </Button>
          );
        })}
      </fieldset>
    </>
  );
}

function errorMessage(error: string | undefined, labels: Labels) {
  switch (error) {
    case "capacity":
    case "duplicate":
    case "invalid":
    case "invalidPath":
    case "layout":
    case "pathTaken":
    case "paused":
    case "save":
      return labels[error];
    default:
      return undefined;
  }
}

function StartingPreview({
  labels,
  layout,
  start,
  name,
  requestId,
  settings,
  locale,
  siteTitle,
}: {
  labels: Labels;
  layout: StartingLayout;
  start?: ReturnType<typeof createStartingLayout>;
  name: string;
  requestId: string;
  settings?: PageForgeSettings;
  locale: Locale;
  siteTitle?: string;
}) {
  return (
    <section
      aria-label={labels.preview}
      className="grid min-w-0 gap-sm rounded-xl border border-border bg-card p-md"
    >
      <h2 className="text-xs font-medium uppercase text-muted-foreground">{labels.preview}</h2>
      {start && start.selection.sections.length > 0 ? (
        <div className="max-h-[70dvh] overflow-auto rounded-lg">
          <div inert>
            <PageDocument
              assets={[]}
              assetUrl={() => ""}
              content={{ ...start.design, document: { ...start.design.document, title: name } }}
              hrefForPage={() => undefined}
              navigationLabels={{}}
              ownerPreview
              pageId={requestId}
              settings={
                settings ?? {
                  homePageId: null,
                  language: locale,
                  navigation: [],
                  schemaVersion: 1,
                  theme: "system",
                  title: siteTitle ?? name,
                }
              }
            />
          </div>
        </div>
      ) : (
        <div className="grid min-h-60 content-start gap-md rounded-lg bg-background p-lg">
          <h3 className="text-2xl font-semibold wrap-anywhere">{name}</h3>
          <div className={layout === "split" ? "grid grid-cols-2 gap-sm" : "grid gap-sm"}>
            <div className="grid min-h-32 place-items-center rounded-lg border border-dashed border-border p-sm text-sm text-muted-foreground">
              {layout === "split" ? labels.left : labels[layout]}
            </div>
            {layout !== "single" && (
              <div className="grid min-h-24 place-items-center rounded-lg border border-dashed border-border p-sm text-sm text-muted-foreground">
                {layout === "split" ? labels.right : labels.below}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function CreatePageForm({
  action,
  back,
  locale,
  requestId,
  siteTitle,
  settings,
  simpleEditor = false,
}: {
  /** Opens the new page in the simple editor. */
  simpleEditor?: boolean;
  action: (previous: State, form: FormData) => Promise<State>;
  back: string;
  locale: Locale;
  requestId: string;
  siteTitle?: string;
  settings?: PageForgeSettings;
}) {
  const [state, submit, pending] = useActionState(action, { title: "" });
  const [title, setTitle] = useState(state.title);
  const [slug, setSlug] = useState("");
  const [choosing, choose] = useState(false);
  const [start, setStart] = useState<ReturnType<typeof createStartingLayout>>();
  const step = useRef<HTMLButtonElement>(null);
  const labels = getMessages(locale).studio.create;
  const message = errorMessage(state.error, labels);
  const selection = start?.selection ?? blank;
  const { layout, sections } = selection;
  const name = title.trim() || labels.title;
  function change(next: Selection) {
    setStart(createStartingLayout(name, next));
  }
  function toggle(key: StartingSection) {
    change({
      layout,
      sections: sections.includes(key)
        ? sections.filter((item) => item !== key)
        : [...sections, key],
    });
  }
  return (
    <StudioPage width="2xl">
      <SectionHeading
        actions={
          <Button href={back} variant="link">
            {siteTitle ? labels.cancel : labels.back}
          </Button>
        }
        description={siteTitle ? format(labels.addTo, { site: siteTitle }) : labels.first}
        id="create-page"
        level={1}
        title={labels.create}
      />
      <div className="grid min-w-0 items-start gap-lg lg:grid-cols-[minmax(19rem,24rem)_minmax(0,1fr)]">
        <form action={submit} className="grid min-w-0 gap-md">
          <input name="requestId" type="hidden" value={requestId} />
          {simpleEditor && <input name="editor" type="hidden" value="simple" />}
          <input name="layout" type="hidden" value={layout} />
          {sections.map((key) => (
            <input key={key} name="section" type="hidden" value={key} />
          ))}
          <fieldset className="grid min-w-0 gap-md" disabled={pending}>
            <TextField
              label={labels.title}
              maxLength={120}
              name="title"
              onChange={(event) => setTitle(event.currentTarget.value)}
              required
              value={title}
            />
            {siteTitle && (
              <TextField
                label={labels.path}
                maxLength={65}
                name="slug"
                onChange={(event) => setSlug(event.currentTarget.value)}
                placeholder={title.trim() ? `/${draftPageSlug(title.trim(), requestId)}` : "/"}
                value={slug}
              />
            )}
            {!choosing && <StartingPoint change={change} labels={labels} selection={selection} />}
            {layout !== "single" && (
              <p className="text-sm text-muted-foreground">
                {layout === "split" ? labels.splitDetail : labels.coverDetail}
              </p>
            )}
            <Button onClick={() => choose(!choosing)} ref={step} type="button" variant="outline">
              {choosing ? labels.backToLayout : labels.sections}
            </Button>
            {choosing && (
              <div className="flex flex-wrap gap-xs">
                {startingSections.map((key) => (
                  <Button
                    aria-pressed={sections.includes(key)}
                    key={key}
                    onClick={() => toggle(key)}
                    size="sm"
                    type="button"
                    variant={sections.includes(key) ? "secondary" : "outline"}
                  >
                    {labels.sectionNames[key]}
                  </Button>
                ))}
              </div>
            )}
            {sections.length ? (
              <OrderedSections
                change={(items) => change({ layout, sections: items })}
                labels={labels}
                selection={selection}
              />
            ) : (
              <p className="text-sm text-muted-foreground">{labels.empty}</p>
            )}
            {choosing && (
              <Button
                onClick={() => {
                  change({ layout, sections: [] });
                  choose(false);
                  step.current?.focus();
                }}
                type="button"
                variant="link"
              >
                {labels.skip}
              </Button>
            )}
          </fieldset>
          {message && (
            <p className="text-sm text-destructive-text" role="alert">
              {message}
            </p>
          )}
          <Button disabled={pending} type="submit">
            {pending ? labels.creating : labels.create}
          </Button>
        </form>
        <StartingPreview
          labels={labels}
          layout={layout}
          locale={locale}
          name={name}
          requestId={requestId}
          settings={settings}
          siteTitle={siteTitle}
          start={start}
        />
      </div>
    </StudioPage>
  );
}
