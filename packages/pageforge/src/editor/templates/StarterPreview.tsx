"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

import type { PageForgeSettings } from "@internal/types/page";

import { trimStarterDesign } from "../../catalog/templates/instantiate-design";
import { type PageForgeLookId, pageForgeLookAppearance } from "../../catalog/templates/looks";
import { starterArtworkIds, starterArtworkUrl } from "../../catalog/templates/starter-artwork";
import { type PageForgeStarter, starterPageContent } from "../../catalog/templates/templates";
import { PageDocument } from "../../renderer/PageDocument";

/** The made-up business of a starter, or its first heading. It names the design on its card. */
export function starterHeadline(starter: PageForgeStarter) {
  if (starter.siteName) return starter.siteName;
  const doc = starter.pages[0]?.sections[0]?.document;
  return (doc && "heading" in doc && doc.heading) || starter.label;
}

const identity = (ids: readonly string[]) => new Map(ids.map((id) => [id, id]));
const samplePictures = identity(starterArtworkIds);

const designWidth = { desktop: 1200, phone: 390 } as const;

function useFitScale(ref: RefObject<HTMLDivElement | null>, width: number) {
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const update = () => {
      if (element.clientWidth) setScale(element.clientWidth / width);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, width]);
  return scale;
}

/**
 * The first page of a starter, drawn by the PageForge renderer in the starter's own colours
 * (or the chosen look). The page is inert and hidden from assistive technology; the card or
 * screen around it provides the link and the name.
 */
export function StarterPreview({
  device = "desktop",
  look,
  pageKey,
  pages,
  site,
  size = "card",
  starter,
  title,
}: {
  starter: PageForgeStarter;
  device?: keyof typeof designWidth;
  look?: PageForgeLookId;
  size?: "card" | "large";
  /** Keys of the pages in the preview's menu. Without them the menu is left out. */
  pages?: readonly string[];
  /** The site name in the preview's header. Defaults to the made-up business or the starter. */
  title?: string;
  /** The page to draw. Defaults to the first one. */
  pageKey?: string;
  /** Draws the page as part of an existing site: its name, look, menu and footer. */
  site?: { settings: PageForgeSettings; labels: Readonly<Record<string, string>> };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const width = designWidth[device];
  const scale = useFitScale(ref, width);
  const home = pageKey ? starter.pages.find(({ key }) => key === pageKey) : starter.pages[0];
  if (!home) return null;
  const chosen = look ?? starter.look;
  const appearance = chosen ? pageForgeLookAppearance(chosen) : undefined;
  const included = pages ? starter.pages.filter(({ key }) => pages.includes(key)) : starter.pages;
  const linked = included.map(({ id }) => id);
  const content = home.design
    ? trimStarterDesign(home.design, { assets: samplePictures, pageIds: identity(linked) })
    : starterPageContent(home);
  return (
    <div
      aria-hidden="true"
      className="relative w-full min-w-0 overflow-hidden rounded-lg border border-border bg-background"
      data-device={device}
      data-starter-preview={size}
      ref={ref}
      style={{
        height: size === "large" ? (device === "phone" ? 640 : 480) : 200,
        // A phone view is as narrow as a phone, instead of a phone layout scaled up.
        marginInline: "auto",
        maxWidth: device === "phone" ? designWidth.phone : undefined,
      }}
    >
      <div inert style={{ transform: `scale(${scale})`, transformOrigin: "top left", width }}>
        <PageDocument
          assets={starterArtworkIds}
          assetUrl={starterArtworkUrl}
          content={content}
          embedded
          // The preview is inert, so a page link only has to exist for the menu to list it.
          hrefForPage={(id) => (site || linked.includes(id) ? `#preview-${id}` : undefined)}
          mediaPlaceholders
          navigationLabels={
            site?.labels ??
            Object.fromEntries(included.map((item) => [item.id, item.document.title]))
          }
          pageId={home.id}
          settings={
            site
              ? { ...site.settings, theme: "light" }
              : {
                  appearance,
                  footer: starter.footer,
                  homePageId: home.id,
                  navigation: pages ? linked : [],
                  schemaVersion: 1,
                  theme: "light",
                  title: title ?? starter.siteName ?? starter.label,
                }
          }
        />
      </div>
    </div>
  );
}
