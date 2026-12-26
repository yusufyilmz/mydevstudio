import type { PageForgeAsset, PageForgePageDraft } from "@internal/types/page";
import { pageForgeGalleryLimits } from "@internal/types/page";

import { alexRiveraContact, alexRiveraHome } from "../templates/alex-rivera";
import { brightlineHome } from "../templates/brightline";
import { designKit } from "../templates/design-kit";
import { instantiateStarterDesign } from "../templates/instantiate-design";
import { oliveEmberHome, oliveEmberMenu } from "../templates/olive-ember";
import { starterArtworkIds } from "../templates/starter-artwork";
import { fixtureId } from "../templates/starter-kit";

type Page = PageForgePageDraft;
type Section = Page["sections"][number];
type Destination = { anchor: string; type: "anchor" } | { pageId: string; type: "page" };

const formAnchor = "contact";

function questions(): Page {
  const kit = designKit(300);
  kit.row(
    {},
    {
      content: [
        {
          id: fixtureId(300),
          items: [
            {
              answer: "Send a short message with what you need. You get a reply within two days.",
              id: fixtureId(301),
              question: "How do we start?",
            },
            {
              answer: "Yes. Every price is agreed in writing before any work begins.",
              id: fixtureId(302),
              question: "Do I know the price first?",
            },
            {
              answer: "Yes, up to the day before. Nothing is charged.",
              id: fixtureId(303),
              question: "Can I change the date?",
            },
          ],
          kind: "faq",
          layout: "accordion",
        },
      ],
      header: { title: "Good to know", variant: "display-sm" },
    },
  );
  return kit.page("Questions");
}

/** Rows of the finished starters, so a section added later looks as good as the first ones. */
const library = [
  { design: alexRiveraHome, key: "welcome", row: 0 },
  { design: brightlineHome, key: "services", row: 1 },
  { design: oliveEmberHome, key: "photo", photos: true, row: 3 },
  { design: alexRiveraHome, key: "projects", photos: true, row: 1 },
  { design: oliveEmberMenu, key: "menu", row: 1, spaced: true },
  { design: brightlineHome, key: "steps", row: 2 },
  { design: alexRiveraHome, key: "timeline", row: 2 },
  { design: oliveEmberHome, key: "visit", row: 4 },
  { design: questions, key: "faq", row: 0 },
  { design: alexRiveraContact, key: "contact", row: 1 },
  { design: alexRiveraHome, key: "closing", row: 3 },
] as const;

export type ReadySection = { design: Page; key: (typeof library)[number]["key"] };

const isForm = ({ document }: Section) =>
  document.kind === "composition" &&
  document.content.some((node) => node.kind === "text" && !!node.inquiry);
const anchorOf = ({ document }: Section) =>
  document.kind === "composition" ? document.anchor : undefined;

function oneRow(page: Page, index: number): Page {
  const group = page.document.groups[index];
  if (!group) throw new RangeError("Missing row");
  const ids = group.slots.flatMap(({ placements }) => placements.map((item) => item.sectionId));
  return {
    document: { groups: [group], schemaVersion: 2, title: page.document.title },
    sections: page.sections.filter(({ id }) => ids.includes(id)),
  };
}

/** A row without a title relies on the title above it for space. */
function withSpace(page: Page): Page {
  const groups = page.document.groups.map((group) => ({
    ...group,
    slots: group.slots.map((slot) => ({
      ...slot,
      placements: slot.placements.map((item) => ({
        ...item,
        presentation: { ...item.presentation, padding: "normal" as const },
      })),
    })),
  }));
  return { ...page, document: { ...page.document, groups } };
}

/** Sections come from other pages, so their buttons need a place that exists on this site. */
function relink(design: Page, destination: Destination, anchor?: string): Page {
  const sections = design.sections.map((section): Section => {
    const { document, id } = section;
    if (document.kind !== "composition") return section;
    const { anchor: _, header, ...rest } = document;
    const actions = header?.actions?.map((action) =>
      "destination" in action ? { ...action, destination } : action,
    );
    return {
      document: {
        ...rest,
        ...(header && { header: { ...header, ...(actions && { actions }) } }),
        ...(anchor && isForm(section) && { anchor }),
      },
      id,
    };
  });
  return { ...design, sections };
}

/** The sample descriptions belong to the sample photos. */
function describePhotos(design: Page, photos: readonly PageForgeAsset[]): Page {
  const labels = new Map(
    photos.map(({ id, label }) => [id, label.slice(0, pageForgeGalleryLimits.alt)]),
  );
  return JSON.parse(
    JSON.stringify(design, (_key, value) =>
      value && typeof value === "object" && "assetId" in value
        ? { ...value, alt: labels.get(value.assetId) ?? value.alt }
        : value,
    ),
  );
}

/** Each entry is ready to insert: the site's photos, working links and ids of its own. */
export function readySections({
  assets,
  homePageId,
  page,
}: {
  assets: readonly PageForgeAsset[];
  homePageId: string;
  page: Page;
}): ReadySection[] {
  const photos = assets.filter((asset) => asset.status !== "revoked");
  const pictures = new Map(
    starterArtworkIds.flatMap((id, index) => {
      const photo = photos[index % photos.length];
      return photo ? [[id, photo.id] as const] : [];
    }),
  );
  const anchors = page.sections.map(anchorOf);
  const form = page.sections.filter(isForm).map(anchorOf).find(Boolean);
  const destination: Destination = form
    ? { anchor: form, type: "anchor" }
    : { pageId: homePageId, type: "page" };
  const anchor = anchors.includes(formAnchor) ? undefined : formAnchor;
  return library.flatMap(({ design, key, row, ...entry }) => {
    if ("photos" in entry && !photos.length) return [];
    const single = oneRow(design(), row);
    const linked = relink("spaced" in entry ? withSpace(single) : single, destination, anchor);
    const copy = instantiateStarterDesign(linked, {
      assets: pictures,
      pageIds: new Map([[homePageId, homePageId]]),
    });
    return [{ design: describePhotos(copy, photos), key }];
  });
}

/** Adds the row below the row that holds the chosen section, or at the end. */
export function insertReadySection(page: Page, design: Page, afterSectionId?: string): Page {
  const { groups } = page.document;
  const index = groups.findIndex(({ slots }) =>
    slots.some(({ placements }) => placements.some((item) => item.sectionId === afterSectionId)),
  );
  const at = index < 0 ? groups.length : index + 1;
  return {
    document: { ...page.document, groups: groups.toSpliced(at, 0, ...design.document.groups) },
    sections: [...page.sections, ...design.sections],
  };
}
