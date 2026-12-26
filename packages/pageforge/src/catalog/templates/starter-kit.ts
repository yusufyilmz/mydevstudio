import type {
  PageForgeListItem,
  PageForgePage,
  PageForgePlacement,
  PageForgeSection,
  pageForgeSectionRegistry,
} from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";

import type { PageForgeLookId } from "./looks";

/** Shared building blocks for code-defined PageForge starters. */
export const starterIds = {
  about: "10000000-0000-4000-8000-000000000002",
  home: "10000000-0000-4000-8000-000000000001",
} as const;

export const pageForgeSectionPresets = {
  cta: {
    id: "cta",
    presentation: { surface: "plain", variant: "button", width: "contained" },
    section: {
      destination: { pageId: starterIds.home, type: "page" },
      kind: "cta",
      label: "Learn more",
      schemaVersion: 1,
    },
    version: 1,
  },
  gallery: {
    id: "gallery",
    presentation: { surface: "plain", variant: "grid", width: "contained" },
    section: { heading: "Gallery", images: [], kind: "gallery", schemaVersion: 1 },
    version: 1,
  },
  hero: {
    id: "hero",
    presentation: { surface: "plain", variant: "stacked", width: "contained" },
    section: { heading: "Hero", kind: "hero", schemaVersion: 1 },
    version: 1,
  },
  list: {
    id: "list",
    presentation: { surface: "plain", variant: "features", width: "contained" },
    section: {
      heading: "Highlights",
      items: [
        { body: "Describe what makes this useful.", icon: "sparkles", title: "First highlight" },
        { body: "Add a second reason to choose you.", icon: "check", title: "Second highlight" },
        { body: "Close with a concrete benefit.", icon: "star", title: "Third highlight" },
      ],
      kind: "list",
      schemaVersion: 1,
    },
    version: 1,
  },
  text: {
    id: "text",
    presentation: { surface: "plain", variant: "prose", width: "contained" },
    section: { body: "", heading: "Text", kind: "text", schemaVersion: 1 },
    version: 1,
  },
} as const satisfies Record<
  string,
  {
    id: string;
    version: number;
    section: PageForgeSection;
    presentation: PageForgePlacement["presentation"];
  }
>;

export type Presentation = PageForgePlacement["presentation"];

export function sample(
  id: string,
  document: PageForgeSection,
  region: PageForgePlacement["region"],
  presentation: Partial<Presentation> = {},
) {
  return {
    placement: {
      id,
      presentation: { ...pageForgeSectionPresets[document.kind].presentation, ...presentation },
      region,
      sectionId: id,
      visible: true,
    },
    section: { document, id },
  };
}

export type StarterPage = {
  key: string;
  id: string;
  slug: string;
  optional?: boolean;
  document: PageForgePage;
  sections: { id: string; document: PageForgeSection }[];
  /** The page as designed. The sections above stay the fallback for sites without a design. */
  design?: PageForgePageDraft;
};

export const pageForgeStarterCategories = [
  "Landing pages",
  "Link in bio",
  "Business",
  "Personal and creative",
] as const;
export type StarterCategory = (typeof pageForgeStarterCategories)[number];

export type Starter = {
  id: string;
  version: number;
  label: string;
  category?: StarterCategory;
  /** The colours this starter was designed in, used until the owner picks a look. */
  look?: PageForgeLookId;
  /** The made-up business in the sample copy. It names the preview, not the template. */
  siteName?: string;
  /** The site footer of a new site. It stays true when the owner renames the site. */
  footer?: string;
  pages: readonly StarterPage[];
};

/** A section with a non-default presentation, e.g. a pricing list on a muted band. */
export type StyledBlock = { section: PageForgeSection; presentation: Partial<Presentation> };
export type Block = PageForgeSection | StyledBlock;

export function fixtureId(value: number) {
  return `30000000-0000-4000-8000-${String(value).padStart(12, "0")}`;
}

export function starterPage(
  id: number,
  key: string,
  title: string,
  layout: PageForgePage["layout"],
  blocks: Block[],
): StarterPage {
  const samples = blocks.map((block, index) => {
    const { section, presentation } = "section" in block ? block : { section: block };
    return sample(
      fixtureId(id * 100 + index),
      section,
      index === 0 && section.kind === "hero"
        ? "hero"
        : layout === "split-scroll" && index === blocks.length - 1
          ? "aside"
          : "main",
      presentation,
    );
  });
  return {
    document: {
      layout,
      placements: samples.map(({ placement }) => placement),
      schemaVersion: 1,
      title,
    },
    id: fixtureId(id),
    key,
    sections: samples.map(({ section }) => section),
    slug: key === "intro" ? "home" : key,
  };
}

export const intro = (heading: string, body: string): PageForgeSection => ({
  body,
  heading,
  kind: "hero",
  schemaVersion: 1,
});
export const copy = (heading: string, body: string): PageForgeSection => ({
  body,
  heading,
  kind: "text",
  schemaVersion: 1,
});
export const link = (
  label: string,
  destination: Extract<PageForgeSection, { kind: "cta" }>["destination"],
): PageForgeSection => ({ destination, kind: "cta", label, schemaVersion: 1 });

export type ListVariant = (typeof pageForgeSectionRegistry.list)[number];
export type ListItem = PageForgeListItem;

export function list(
  variant: ListVariant,
  heading: string | undefined,
  items: ListItem[],
  options: { body?: string; surface?: Presentation["surface"]; width?: Presentation["width"] } = {},
): StyledBlock {
  const { body, surface, width } = options;
  return {
    presentation: { surface: surface ?? "plain", variant, width: width ?? "contained" },
    section: { body, heading, items, kind: "list", schemaVersion: 1 },
  };
}
type GalleryVariant = (typeof pageForgeSectionRegistry.gallery)[number];

/** An empty gallery; owners add approved site images in the page editor. */
export function gallery(
  variant: GalleryVariant,
  heading: string | undefined,
  options: { body?: string; surface?: Presentation["surface"]; width?: Presentation["width"] } = {},
): StyledBlock {
  const { body, surface, width } = options;
  return {
    presentation: { surface: surface ?? "plain", variant, width: width ?? "contained" },
    section: { body, heading, images: [], kind: "gallery", schemaVersion: 1 },
  };
}

export const centered = (heading: string, body: string): StyledBlock => ({
  presentation: { variant: "centered" },
  section: intro(heading, body),
});
