"use client";

import { useEffect, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Button } from "@mystudio/ui/button";

import { forgetNewSiteFacts, readNewSiteFacts } from "../shared/new-site-facts";

/** What an AI draft of a new site still needs from its owner. */
export function NewSiteFacts({ pageId }: { pageId: string }) {
  const text = useMessages().studio.siteDraft;
  const [facts, setFacts] = useState<string[]>([]);
  // Read after mount so the server and first client render match.
  useEffect(() => setFacts(readNewSiteFacts(pageId)), [pageId]);
  if (!facts.length) return null;
  return (
    <section
      aria-label={text.facts}
      className="grid gap-xs rounded-lg border border-border bg-card p-md"
    >
      <h2 className="font-semibold">{text.facts}</h2>
      <ul className="list-inside list-disc text-sm">
        {facts.map((fact) => (
          <li className="wrap-anywhere" key={fact}>
            {fact}
          </li>
        ))}
      </ul>
      <Button
        className="justify-self-start"
        onClick={() => {
          forgetNewSiteFacts(pageId);
          setFacts([]);
        }}
        type="button"
        variant="link"
      >
        {text.dismiss}
      </Button>
    </section>
  );
}
