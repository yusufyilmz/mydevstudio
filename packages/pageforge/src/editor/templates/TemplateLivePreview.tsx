"use client";

import { useEffect, useState } from "react";

import type { PageForgePageContent } from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";

import { type PageForgeLookId, pageForgeLookAppearance } from "../../catalog/templates/looks";
import { starterArtworkIds, starterArtworkUrl } from "../../catalog/templates/starter-artwork";
import { PageDocument } from "../../renderer/PageDocument";
import { usePreviewControls } from "../shared/usePreviewControls";

type PreviewPage = { content: PageForgePageContent | PageForgePageDraft; id: string; key: string };

function pageHash(key: string) {
  return `#starter-${key}`;
}

export function TemplateLivePreview({
  backHref,
  label,
  look,
  pages,
  siteName = label,
  footer,
}: {
  backHref: string;
  label: string;
  /** The colours the design was drawn in. */
  look?: PageForgeLookId;
  pages: readonly PreviewPage[];
  /** The made-up business in the page header. Defaults to the starter's name. */
  siteName?: string;
  footer?: string;
}) {
  const { toolbar, theme } = usePreviewControls();
  const [selectedKey, setSelectedKey] = useState(pages[0]?.key);
  useEffect(() => {
    function selectFromHash() {
      const { hash } = window.location;
      const linkedPage = pages.find(({ key }) => pageHash(key) === hash);
      // Page content also contains its own anchors, including the skip link.
      if (linkedPage || !hash) setSelectedKey(linkedPage?.key ?? pages[0]?.key);
    }

    window.addEventListener("hashchange", selectFromHash);
    selectFromHash();
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [pages]);

  const page = pages.find(({ key }) => key === selectedKey) ?? pages[0];
  const navigationLabels = Object.fromEntries(
    pages.map(({ content, id }) => [id, content.document.title]),
  );

  if (!page) return null;

  return (
    <div className="w-full" id="admin-content" tabIndex={-1}>
      <header className="flex flex-col items-center justify-between gap-xs border-border border-b bg-card px-sm py-xs lg:flex-row lg:flex-wrap lg:gap-md lg:px-lg">
        <div className="flex flex-wrap items-center justify-center gap-xs">
          <Button href={backHref} size="sm" variant="ghost">
            Back
          </Button>
          <h1 className="font-medium text-sm">{label}</h1>
        </div>
        <nav aria-label="Preview pages" className="flex flex-wrap justify-center gap-xs">
          {pages.map(({ id, key }) => (
            <Button
              aria-current={page.id === id ? "page" : undefined}
              href={pageHash(key)}
              key={id}
              size="sm"
              variant={page.id === id ? "outline" : "ghost"}
            >
              {navigationLabels[id]}
            </Button>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-xs">
          <PreviewToolbar
            {...toolbar}
            className="gap-xs border-0 p-0 [&_fieldset:first-child]:hidden sm:[&_fieldset:first-child]:flex"
          />
          <Button href={`${backHref}#apply-template`} size="sm">
            Use template
          </Button>
        </div>
      </header>
      <section
        aria-label="Template preview"
        className={
          toolbar.device === "phone"
            ? "mt-md overflow-clip rounded-xl border border-border"
            : "overflow-clip"
        }
        style={{
          boxSizing: "border-box",
          marginInline: "auto",
          maxWidth: toolbar.device === "phone" ? 375 : "80rem",
          width: "100%",
        }}
      >
        <PageDocument
          assets={starterArtworkIds}
          assetUrl={starterArtworkUrl}
          content={page.content}
          embedded
          hrefForPage={(target) => {
            const destination = pages.find(({ id }) => id === target);
            return destination ? pageHash(destination.key) : undefined;
          }}
          mediaPlaceholders
          navigationLabels={navigationLabels}
          pageId={page.id}
          settings={{
            appearance: look && pageForgeLookAppearance(look),
            footer,
            homePageId: pages[0]?.id ?? null,
            navigation: pages.map(({ id }) => id),
            schemaVersion: 1,
            theme,
            title: siteName,
          }}
        />
      </section>
    </div>
  );
}
