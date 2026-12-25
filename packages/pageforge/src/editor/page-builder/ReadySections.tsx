"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgePageDraft as Page,
  PageForgeAsset,
  PageForgeSettings,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Dialog, DialogContent } from "@mystudio/ui/dialog";
import { Plus } from "@mystudio/ui/icons";

import { readySections } from "../../catalog/sections/ready-sections";
import { PageDocument } from "../../renderer/PageDocument";

export type ReadySectionsProps = {
  page: Page;
  assets: PageForgeAsset[];
  assetUrl: (id: string) => string;
  settings: PageForgeSettings;
  navigationLabels: Record<string, string>;
  pageId: string;
  /** Receives the row exactly as it was shown. */
  add: (design: Page) => void;
  /** Opens the full catalog. */
  more: () => void;
  close: () => void;
};

/** Finished sections at reading size, drawn by the page renderer in the site's own theme. */
export function ReadySections({
  page,
  assets,
  assetUrl,
  settings,
  navigationLabels,
  pageId,
  add,
  more,
  close,
}: ReadySectionsProps) {
  const { addSection, ready: t } = useMessages().studio.sectionTools.simpleEditor;
  // Fixed while the dialog is open, so the section that is added is the one that was shown.
  const [sections] = useState(() => {
    const { homePageId } = settings;
    const home = homePageId && homePageId in navigationLabels ? homePageId : pageId;
    return readySections({ assets, homePageId: home, page });
  });
  const hasPhotos = sections.some(({ key }) => key === "photo");
  return (
    <Dialog onOpenChange={(open) => !open && close()} open>
      <DialogContent
        actions={
          <Button onClick={more} variant="outline">
            {t.more}
          </Button>
        }
        bodyClassName="min-h-0 overflow-y-auto"
        className="max-h-[92dvh] max-w-6xl grid-rows-[auto_minmax(0,1fr)_auto]"
        description={t.description}
        size="lg"
        title={addSection}
      >
        <ul className="grid min-w-0 gap-lg">
          {sections.map(({ design, key }) => (
            <li className="grid min-w-0 gap-sm" data-ready-section={key} key={key}>
              <div className="flex items-center justify-between gap-sm">
                <h3 className="min-w-0 font-medium text-base">{t.names[key]}</h3>
                <Button aria-label={`${t.add} ${t.names[key]}`} onClick={() => add(design)}>
                  <Plus />
                  {t.add}
                </Button>
              </div>
              <div
                aria-hidden="true"
                className="min-w-0 overflow-hidden rounded-lg border border-border"
                inert
              >
                <PageDocument
                  assets={assets.map(({ id }) => id)}
                  assetUrl={assetUrl}
                  content={{
                    ...design,
                    document: { ...design.document, theme: page.document.theme },
                  }}
                  embedded
                  hrefForPage={(id) => (id in navigationLabels || id === pageId ? "#" : undefined)}
                  navigationLabels={{ ...navigationLabels, [pageId]: page.document.title }}
                  ownerPreview
                  pageId={pageId}
                  rowsOnly
                  settings={settings}
                />
              </div>
            </li>
          ))}
        </ul>
        {!hasPhotos && <p className="mt-lg text-muted-foreground">{t.photos}</p>}
      </DialogContent>
    </Dialog>
  );
}
