"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { type PageForgePageDraft as Page, pageForgePageDraftSchema } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@mystudio/ui/dialog";
import { Sparkles } from "@mystudio/ui/icons";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { TextField } from "@mystudio/ui/text-field";

import type {
  PageLayoutAssistant,
  PageLayoutProposal,
} from "../../document/pages/assistant-contract";
import { PageDocument } from "../../renderer/PageDocument";
import { PreviewViewport } from "../shared/PreviewViewport";
import { usePreviewControls } from "../shared/usePreviewControls";
import type { PageBuilderProps } from "./PageBuilder";

type Props = Pick<
  PageBuilderProps,
  "settings" | "assetUrl" | "assets" | "collections" | "navigationLabels" | "pageId"
> & {
  assistant: PageLayoutAssistant;
  page: Page;
  disabled: boolean;
  dirty: boolean;
  revision: number;
  apply: (page: Page) => boolean;
};
type Failure = "changed" | "quota" | "unavailable";

function samePage(a: Page, b: Page) {
  return (
    JSON.stringify(pageForgePageDraftSchema.parse(a)) ===
    JSON.stringify(pageForgePageDraftSchema.parse(b))
  );
}

function Review({ context, close }: { context: Props; close: () => void }) {
  const {
    assistant,
    page,
    revision,
    apply,
    settings,
    assetUrl,
    assets,
    collections,
    navigationLabels,
    pageId,
  } = context;
  const labels = useMessages().studio.pageLayout;
  const errors = useMessages().studio.pageProposalErrors;
  const { toolbar, theme } = usePreviewControls(settings.theme);
  const [prompt, setPrompt] = useState("");
  const [scope, setScope] = useState("page");
  const [review, setReview] = useState<PageLayoutProposal>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<Failure>();
  const [original, setOriginal] = useState(false);
  const active = useRef(0);
  useLayoutEffect(
    () => () => {
      active.current++;
    },
    [],
  );
  const rowId = scope === "page" ? undefined : scope;

  async function generate(token: number) {
    const requestId = crypto.randomUUID();
    const result = await assistant.propose({ prompt: prompt.trim(), requestId, revision, rowId });
    if (token !== active.current) return;
    if ("error" in result) return setError(result.error);
    if (result.requestId !== requestId || result.rowId !== rowId || !samePage(page, result.before))
      return setError("changed");
    setOriginal(false);
    setReview(result);
  }

  async function accept(token: number, proposal: PageLayoutProposal) {
    const result = await assistant.accept(proposal.ticket);
    if (token !== active.current) return;
    if ("error" in result) return setError(result.error);
    if (
      !samePage(page, proposal.before) ||
      !samePage(result.page, proposal.after) ||
      !apply(result.page)
    )
      return setError("changed");
    close();
  }

  async function submit() {
    if (pending || !prompt.trim()) return;
    const token = ++active.current;
    setPending(true);
    setError(undefined);
    try {
      if (review) await accept(token, review);
      else await generate(token);
    } catch {
      if (active.current === token) setError("unavailable");
    } finally {
      if (active.current === token) setPending(false);
    }
  }

  return (
    <DialogContent
      actions={
        <>
          <Button onClick={close} variant="link">
            {labels.discard}
          </Button>
          {review && (
            <Button
              disabled={pending}
              onClick={() => {
                setReview(undefined);
                setError(undefined);
              }}
              variant="outline"
            >
              {labels.revise}
            </Button>
          )}
          <Button
            disabled={context.dirty || pending || !prompt.trim() || error === "changed"}
            onClick={submit}
          >
            {pending ? labels.wait : review ? labels.apply : labels.generate}
          </Button>
        </>
      }
      bodyClassName="grid gap-md md:grid-cols-[minmax(14rem,1fr)_minmax(0,3fr)]"
      className="max-w-6xl"
      description={context.dirty ? labels.saveFirst : labels.description}
      size="lg"
      title={labels.title}
    >
      <div className="grid content-start gap-md">
        <strong className="wrap-anywhere">{page.document.title}</strong>
        {page.document.groups.length > 0 && (
          <SelectField
            disabled={pending || !!review || context.dirty}
            label={labels.scope}
            onValueChange={setScope}
            value={scope}
          >
            <SelectItem value="page">{labels.page}</SelectItem>
            {page.document.groups.map(({ id }, index) => (
              <SelectItem key={id} value={id}>
                {labels.row} {index + 1}
              </SelectItem>
            ))}
          </SelectField>
        )}
        {review ? (
          <div aria-live="polite" className="grid gap-sm">
            <p>{review.summary}</p>
            {review.after.sections.length > review.before.sections.length && <p>{labels.sample}</p>}
            {review.missingFacts.length > 0 && (
              <ul className="list-inside list-disc">
                {review.missingFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            )}
            <Button onClick={() => setOriginal(!original)} variant="outline">
              {original ? labels.showProposal : labels.showCurrent}
            </Button>
          </div>
        ) : (
          <TextField
            disabled={pending || context.dirty}
            label={labels.prompt}
            maxLength={4000}
            onChange={(event) => setPrompt(event.target.value)}
            rows={5}
            textarea
            value={prompt}
          />
        )}
        {error && <p role="alert">{errors[error]}</p>}
      </div>
      <div className="grid min-w-0 content-start gap-sm">
        <div className="flex flex-wrap items-center justify-between gap-xs">
          <strong>{review && !original ? labels.proposed : labels.current}</strong>
          <PreviewToolbar {...toolbar} />
        </div>
        <div className="grid h-[45dvh] min-w-0 rounded-xl bg-muted p-xs md:h-[54dvh]">
          <PreviewViewport device={toolbar.device} zoom={toolbar.zoom}>
            <PageDocument
              assets={assets.map((asset) => asset.id)}
              assetUrl={assetUrl}
              collections={collections}
              content={review && !original ? review.after : page}
              device={toolbar.device}
              embedded
              hrefForPage={() => undefined}
              navigationLabels={navigationLabels}
              ownerPreview
              pageId={pageId}
              settings={{ ...settings, theme }}
            />
          </PreviewViewport>
        </div>
      </div>
    </DialogContent>
  );
}

type TriggerProps = Props & { editing: boolean; stale: boolean; blocked: boolean; saved: boolean };

export function PageLayoutReview({ editing, stale, blocked, saved, ...props }: TriggerProps) {
  const labels = useMessages().studio.pageLayout;
  const [source, setSource] = useState<{ page: Page; revision: number }>();
  const unavailable = props.disabled || blocked || stale;
  const open = !unavailable && source?.page === props.page && source.revision === props.revision;
  useLayoutEffect(() => {
    if (!open) setSource(undefined);
  }, [open]);
  if (editing) return null;
  const dirty = props.dirty || (!saved && props.page.document.groups.length > 0);
  return (
    <Dialog
      onOpenChange={(shown) =>
        setSource(shown ? { page: props.page, revision: props.revision } : undefined)
      }
      open={open}
    >
      <DialogTrigger asChild>
        <Button disabled={unavailable} variant="outline">
          <Sparkles />
          {labels.title}
        </Button>
      </DialogTrigger>
      {open && <Review close={() => setSource(undefined)} context={{ ...props, dirty }} />}
    </Dialog>
  );
}
