"use client";

import { useState } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { Sparkles } from "@mystudio/ui/icons";

import { rememberNewSiteFacts } from "../shared/new-site-facts";

type ProposalFailure = "capacity" | "quota" | "unavailable";
export type SiteDraftReview = {
  missingFacts: string[];
  pages: { sections: number; title: string }[];
  summary: string;
  ticket: string;
};
export type SiteDraftActions = {
  propose: (input: {
    brief: string;
    requestId: string;
  }) => Promise<SiteDraftReview | { error: ProposalFailure }>;
  create: (
    ticket: string,
  ) => Promise<
    { pageId: string; path: string } | { error: "capacity" | "changed" | "unavailable" }
  >;
};
type Props = {
  actions: SiteDraftActions;
  brief: string;
  locale?: Locale;
  open?: (path: string) => void;
};
const briefLimit = 4000;

export function SiteDraftAssistant({
  actions,
  brief,
  locale = "en",
  open = (path) => window.location.assign(path),
}: Props) {
  const text = getMessages(locale).studio.siteDraft;
  const request = brief.trim();
  const [review, setReview] = useState<SiteDraftReview & { brief: string }>();
  const [pending, setPending] = useState<"draft" | "create">();
  const [failure, setFailure] = useState<keyof typeof text.errors>();
  // A review belongs to the words it was made from.
  const current = review?.brief === request ? review : undefined;

  async function run(step: "draft" | "create", task: () => Promise<void>) {
    if (pending) return;
    setPending(step);
    setFailure(undefined);
    try {
      await task();
    } catch {
      setFailure("unavailable");
      setPending(undefined);
    }
  }

  function draft() {
    return run("draft", async () => {
      setReview(undefined);
      const result = await actions.propose({ brief: request, requestId: crypto.randomUUID() });
      setPending(undefined);
      if ("error" in result) return setFailure(result.error);
      setReview({ ...result, brief: request });
    });
  }

  function create({ missingFacts, ticket }: SiteDraftReview) {
    return run("create", async () => {
      const result = await actions.create(ticket);
      if ("error" in result) {
        setPending(undefined);
        return setFailure(result.error);
      }
      rememberNewSiteFacts(result.pageId, missingFacts);
      // Stays busy while the editor loads, so a second click cannot start again.
      open(result.path);
    });
  }

  return (
    <div className="grid gap-sm">
      <div className="flex flex-wrap items-center gap-sm">
        <Button
          disabled={!!pending || !request || request.length > briefLimit}
          onClick={draft}
          type="button"
        >
          <Sparkles />
          {pending === "draft" ? text.wait : text.ask}
        </Button>
        <p className="text-sm text-muted-foreground">{text.note}</p>
      </div>
      {current && (
        <section
          aria-label={text.pages}
          className="grid gap-sm rounded-lg border border-border p-md"
        >
          <p className="wrap-anywhere">{current.summary}</p>
          <ul className="grid gap-xs text-sm">
            {current.pages.map(({ sections, title }, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: titles may repeat and never reorder
              <li className="flex flex-wrap justify-between gap-xs" key={index}>
                <strong className="wrap-anywhere">{title}</strong>
                <span className="text-muted-foreground">
                  {text.sections.replace("{count}", String(sections))}
                </span>
              </li>
            ))}
          </ul>
          {current.missingFacts.length > 0 && (
            <div className="grid gap-xs">
              <h3 className="text-sm font-medium">{text.facts}</h3>
              <ul className="list-inside list-disc text-sm">
                {current.missingFacts.map((fact) => (
                  <li className="wrap-anywhere" key={fact}>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-xs">
            <Button disabled={!!pending} onClick={() => create(current)} type="button">
              {pending === "create" ? text.creating : text.create}
            </Button>
            <Button
              disabled={!!pending}
              onClick={() => setReview(undefined)}
              type="button"
              variant="link"
            >
              {text.discard}
            </Button>
          </div>
        </section>
      )}
      {failure && <p role="alert">{text.errors[failure]}</p>}
    </div>
  );
}
