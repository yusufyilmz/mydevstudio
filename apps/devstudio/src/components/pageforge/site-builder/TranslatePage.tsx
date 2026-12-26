"use client";

import { useState } from "react";

import { format, type getMessages } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";

import { pagePath } from "@/lib/pageforge/routes";

type Failure = "changed" | "quota" | "taken" | "tooLong" | "unavailable";
export type TranslationReview = { rows: { from: string; to: string }[]; ticket: string };
export type TranslationActions = {
  propose: (input: {
    locale: "en" | "tr";
    requestId: string;
    sourcePageId: string;
  }) => Promise<TranslationReview | { error: Failure }>;
  create: (ticket: string) => Promise<{ pageId: string } | { error: Failure }>;
};
export type TranslationLabels = ReturnType<typeof getMessages>["studio"]["languages"]["ai"];
type Props = {
  actions: TranslationActions;
  labels: TranslationLabels;
  language: "en" | "tr";
  siteId: string;
  source: { id: string; title: string };
  open?: (path: string) => void;
};

export function TranslatePage({
  actions,
  labels,
  language,
  siteId,
  source,
  open = (path) => window.location.assign(path),
}: Props) {
  const [review, setReview] = useState<TranslationReview>();
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<Failure>();

  async function run(task: () => Promise<void>) {
    if (pending) return;
    setPending(true);
    setFailure(undefined);
    try {
      await task();
    } catch {
      setFailure("unavailable");
      setPending(false);
    }
  }

  function translate() {
    return run(async () => {
      const result = await actions.propose({
        locale: language,
        requestId: crypto.randomUUID(),
        sourcePageId: source.id,
      });
      setPending(false);
      if ("error" in result) return setFailure(result.error);
      setReview(result);
    });
  }

  function create(ticket: string) {
    return run(async () => {
      const result = await actions.create(ticket);
      if ("error" in result) {
        setPending(false);
        return setFailure(result.error);
      }
      // Stays busy while the editor loads, so a second click cannot start again.
      open(`${pagePath(siteId, result.pageId)}?editor=simple`);
    });
  }

  return (
    <div className="grid w-full gap-sm">
      {!review && (
        <Button
          className="w-fit whitespace-normal"
          disabled={pending}
          onClick={translate}
          type="button"
          variant="outline"
        >
          {pending ? labels.wait : format(labels.translate, { title: source.title })}
        </Button>
      )}
      {review && (
        <div className="grid gap-sm">
          <p className="text-sm text-muted-foreground">{labels.check}</p>
          <ul className="grid max-h-80 gap-sm overflow-y-auto">
            {review.rows.map(({ from, to }, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: texts may repeat and never reorder
              <li className="grid gap-xs border-b border-border pb-xs text-sm" key={index}>
                <span className="wrap-anywhere text-muted-foreground">{from}</span>
                <span className="wrap-anywhere" lang={language}>
                  {to}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-xs">
            <Button disabled={pending} onClick={() => create(review.ticket)} type="button">
              {pending ? labels.creating : labels.create}
            </Button>
            <Button
              disabled={pending}
              onClick={() => setReview(undefined)}
              type="button"
              variant="link"
            >
              {labels.discard}
            </Button>
          </div>
        </div>
      )}
      {failure && <p role="alert">{labels.errors[failure]}</p>}
    </div>
  );
}
