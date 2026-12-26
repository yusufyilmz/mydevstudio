"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSectionTheme as Theme } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { TextField } from "@mystudio/ui/text-field";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import type { PageForgeLookId } from "../../catalog/templates/looks";

export type SiteLookBrand = NonNullable<Theme["brand"]>;
type ProposalFailure = "changed" | "quota" | "unavailable";
export type SiteLookSuggestion = {
  brand: SiteLookBrand;
  expected: SiteLookBrand | null;
  look: PageForgeLookId;
  summary: string;
};
export type SiteLookActions = {
  propose: (input: {
    prompt: string;
    requestId: string;
  }) => Promise<SiteLookSuggestion | { error: ProposalFailure }>;
  apply: (
    expected: SiteLookBrand | null,
    next: SiteLookBrand | null,
  ) => Promise<"failed" | "saved" | "stale">;
};
type Props = {
  actions: SiteLookActions;
  /** The saved site theme. A suggestion changes only its colour. */
  theme: Theme;
  onSaved: (brand: SiteLookBrand | null) => void;
};

function Swatch({ label, theme }: { label: string; theme: Theme }) {
  return (
    <figure className="grid gap-xs">
      <ThemeScopeProvider
        aria-hidden
        brand={theme.brand}
        className="flex items-center justify-between rounded-lg border border-border p-sm"
        isolated
        mode={theme.mode === "dark" ? "dark" : "light"}
        theme={theme.theme}
      >
        <span className="text-lg">Aa</span>
        <span className="size-6 rounded-full bg-primary" />
      </ThemeScopeProvider>
      <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function SiteLookAssistant({ actions, theme, onSaved }: Props) {
  const text = useMessages().studio.siteLooks;
  const [prompt, setPrompt] = useState("");
  const [suggestion, setSuggestion] = useState<SiteLookSuggestion>();
  const [applied, setApplied] = useState<{ from: SiteLookBrand | null; to: SiteLookBrand }>();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<keyof typeof text.errors>();

  async function run(task: () => Promise<void>, fallback: keyof typeof text.errors) {
    if (busy) return;
    setBusy(true);
    setFailure(undefined);
    try {
      await task();
    } catch {
      setFailure(fallback);
    } finally {
      setBusy(false);
    }
  }

  function suggest() {
    return run(async () => {
      setSuggestion(undefined);
      setApplied(undefined);
      const result = await actions.propose({
        prompt: prompt.trim(),
        requestId: crypto.randomUUID(),
      });
      if ("error" in result) return setFailure(result.error);
      setSuggestion(result);
    }, "unavailable");
  }

  async function save(expected: SiteLookBrand | null, next: SiteLookBrand | null) {
    const result = await actions.apply(expected, next);
    if (result === "saved") {
      onSaved(next);
      return true;
    }
    setFailure(result === "stale" ? "changed" : "failed");
    return false;
  }

  function use({ brand, expected }: SiteLookSuggestion) {
    return run(async () => {
      if (!(await save(expected, brand))) return;
      setSuggestion(undefined);
      setApplied({ from: expected, to: brand });
    }, "failed");
  }

  function undo({ from, to }: NonNullable<typeof applied>) {
    return run(async () => {
      if (await save(to, from)) setApplied(undefined);
    }, "failed");
  }

  return (
    <section aria-label={text.title} className="grid gap-sm">
      <h3 className="font-semibold">{text.title}</h3>
      <p className="text-sm text-muted-foreground">{text.help}</p>
      <TextField
        disabled={busy}
        label={text.prompt}
        maxLength={500}
        onChange={(event) => setPrompt(event.target.value)}
        rows={2}
        textarea
        value={prompt}
      />
      <Button disabled={busy || !prompt.trim()} onClick={suggest} type="button" variant="outline">
        {busy ? text.wait : text.suggest}
      </Button>
      {suggestion && (
        <div aria-live="polite" className="grid gap-sm">
          <div className="grid grid-cols-2 gap-sm">
            <Swatch label={text.now} theme={theme} />
            <Swatch
              label={text.names[suggestion.look]}
              theme={{ ...theme, brand: suggestion.brand }}
            />
          </div>
          <p className="wrap-anywhere">{suggestion.summary}</p>
          <div className="flex flex-wrap gap-xs">
            <Button disabled={busy} onClick={() => use(suggestion)} type="button">
              {text.use}
            </Button>
            <Button onClick={() => setSuggestion(undefined)} type="button" variant="link">
              {text.dismiss}
            </Button>
          </div>
        </div>
      )}
      {applied && (
        <div className="flex flex-wrap items-center gap-sm">
          <p role="status">{text.saved}</p>
          <Button disabled={busy} onClick={() => undo(applied)} type="button" variant="outline">
            {text.undo}
          </Button>
        </div>
      )}
      {failure && <p role="alert">{text.errors[failure]}</p>}
    </section>
  );
}
