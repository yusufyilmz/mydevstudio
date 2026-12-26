"use client";

import { PageBuilder, type PageBuilderProps } from "@internal/pageforge/page-builder";

import {
  audiencePath,
  draftAssetPath,
  pagePath,
  previewPath,
  releasePath,
  sitePath,
} from "@/lib/pageforge/routes";

type Props = Pick<
  PageBuilderProps,
  | "initial"
  | "simpleEditor"
  | "recoveryOwner"
  | "presets"
  | "snapshot"
  | "settings"
  | "save"
  | "assets"
  | "collections"
  | "describePhoto"
  | "pageAssistant"
  | "sectionAssistant"
> & {
  siteId: string;
  pageId: string;
  pages: { id: string; title: string }[];
};

export function DesignBuilder({ siteId, pageId, pages, ...props }: Props) {
  const labels = Object.fromEntries(pages.map((p) => [p.id, p.title]));
  return (
    <PageBuilder
      {...props}
      assetUrl={(id) => draftAssetPath(siteId, id)}
      links={{
        audience: audiencePath(siteId, pageId),
        original: `${pagePath(siteId, pageId)}?builder=original`,
        preview: previewPath(siteId, pageId),
        release: releasePath(siteId),
        site: sitePath(siteId),
      }}
      navigationLabels={labels}
      pageId={pageId}
    />
  );
}
