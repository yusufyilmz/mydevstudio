"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSectionDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { TextField } from "@mystudio/ui/text-field";

import { applySectionCommands } from "../../document/sections/commands";
import { type SectionImageField, sectionImageFields } from "../../document/sections/image-fields";

export type DescribePhoto = (
  assetId: string,
  requestId: string,
) => Promise<{ description?: string; error?: "changed" | "quota" | "unavailable" }>;

type FieldProps = {
  field: SectionImageField;
  label: string;
  src: string;
  describe?: DescribePhoto;
  change: (alt: string) => void;
};

function PhotoField({ field, label, src, describe, change }: FieldProps) {
  const t = useMessages().studio.sectionTools.simpleEditor.photoText;
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Awaited<ReturnType<DescribePhoto>>>();
  async function ask(send: DescribePhoto) {
    setPending(true);
    setResult(undefined);
    try {
      setResult(await send(field.assetId, crypto.randomUUID()));
    } catch {
      setResult({ error: "unavailable" });
    }
    setPending(false);
  }
  return (
    <div className="grid gap-xs">
      <div className="flex items-end gap-sm">
        {/* biome-ignore lint/performance/noImgElement: a thumbnail of a private draft, which the host serves. */}
        <img alt="" className="size-12 rounded-md object-cover" src={src} />
        <TextField
          className="min-w-0 flex-1"
          label={label}
          maxLength={240}
          onChange={(event) => change(event.currentTarget.value)}
          value={field.alt}
        />
      </div>
      {describe && (
        <>
          <Button disabled={pending} onClick={() => ask(describe)} size="sm" variant="outline">
            {pending ? t.working : t.ask}
          </Button>
          <p className="text-muted-foreground text-xs">{t.consent}</p>
        </>
      )}
      {result?.error && <p role="alert">{t.errors[result.error]}</p>}
      {result?.description && (
        <div aria-live="polite" className="grid gap-xs">
          <p className="wrap-anywhere">{result.description}</p>
          <div className="flex gap-xs">
            <Button
              onClick={() => {
                change(result.description ?? "");
                setResult(undefined);
              }}
              size="sm"
            >
              {t.use}
            </Button>
            <Button onClick={() => setResult(undefined)} size="sm" variant="ghost">
              {t.discard}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/** The words that stand in for each photo of the section, typed or suggested. */
export function SimplePhotoText({
  section,
  assetUrl,
  describe,
  onApply,
}: {
  section: PageForgeSectionDraft;
  assetUrl: (id: string) => string;
  describe?: DescribePhoto;
  onApply: (next: PageForgeSectionDraft) => void;
}) {
  const t = useMessages().studio.sectionTools.simpleEditor.photoText;
  const fields = sectionImageFields(section);
  return fields.map((field, index) => (
    <PhotoField
      change={(alt) =>
        onApply(applySectionCommands(section, [field.command({ id: field.assetId, label: alt })]))
      }
      describe={describe}
      field={field}
      // A replaced photo starts again, so an older suggestion cannot describe it.
      // biome-ignore lint/suspicious/noArrayIndexKey: one gallery can show the same asset twice.
      key={`${section.id}-${index}-${field.assetId}`}
      label={fields.length > 1 ? t.numbered.replace("{number}", String(index + 1)) : t.label}
      src={assetUrl(field.assetId)}
    />
  ));
}
