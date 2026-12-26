import type { PageForgePageDraft, PageForgeSectionNode } from "@internal/types/page";

import type { SectionCommand } from "./command-schema";
import { isComposedSection } from "./copy-fields";

type Asset = { id: string; label: string };

export type SectionImageField = {
  /** "cover" or the ID of the block that shows the image. */
  scope: string;
  assetId: string;
  alt: string;
  /** With the same asset ID, only the description changes. */
  command: (asset: Asset) => SectionCommand;
};

// The description belongs to the photo, while caption and crop belong to its place on the page.
const swap = <T>(image: T, asset: Asset) => ({ ...image, alt: asset.label, assetId: asset.id });

function blockImages(node: PageForgeSectionNode): SectionImageField[] {
  if (node.kind === "group") return node.children.flatMap(blockImages);
  const { id: scope } = node;
  switch (node.kind) {
    case "media":
    case "card":
    case "service": {
      const { kind, media } = node;
      if (!media) return [];
      return [
        {
          alt: media.alt,
          assetId: media.assetId,
          command: (asset) => ({
            changes: { kind, media: swap(media, asset) },
            id: scope,
            type: "update",
          }),
          scope,
        },
      ];
    }
    case "gallery":
      return node.images.map((image) => ({
        alt: image.alt,
        assetId: image.assetId,
        command: (asset) => ({ id: image.id, item: swap(image, asset), type: "replace-item" }),
        scope,
      }));
    case "faq":
      return node.items.flatMap((item) => {
        const { media } = item;
        if (!media) return [];
        return [
          {
            alt: media.alt,
            assetId: media.assetId,
            command: (asset: Asset) => ({
              id: item.id,
              item: { ...item, media: swap(media, asset) },
              type: "replace-item" as const,
            }),
            scope,
          },
        ];
      });
    default:
      return [];
  }
}

/** Every photo of a section that the page shows and a command can replace. */
export function sectionImageFields(
  section: PageForgePageDraft["sections"][number],
): SectionImageField[] {
  if (!isComposedSection(section)) return [];
  const { cover, content } = section.document;
  const own: SectionImageField[] = cover?.enabled
    ? [
        {
          alt: cover.alt,
          assetId: cover.assetId,
          command: (asset) => ({ fields: { cover: swap(cover, asset) }, type: "set" }),
          scope: "cover",
        },
      ]
    : [];
  return [...own, ...content.flatMap(blockImages)];
}
