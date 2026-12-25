import { describe, expect, it } from "vitest";

import { pageForgePageDraftSchema, visitPageForgeSectionIds } from "@internal/types/page";

import { sectionName } from "../../document/pages/editor";
import { starterArtwork, starterArtworkUrl } from "./starter-artwork";
import { pageForgeStarters } from "./templates";

const designed = pageForgeStarters.flatMap((starter) =>
  starter.pages.flatMap((page) =>
    page.design ? [{ design: page.design, name: `${starter.id}/${page.key}`, starter }] : [],
  ),
);

function references(design: (typeof designed)[number]["design"]) {
  const found = { assetId: [] as string[], pageId: [] as string[] };
  for (const section of design.sections)
    if (section.document.kind === "composition")
      visitPageForgeSectionIds({ document: section.document, id: section.id }, (key, value) => {
        if (key === "assetId" || key === "pageId") found[key].push(value);
      });
  for (const { backgroundAssetId } of design.document.groups)
    if (backgroundAssetId) found.assetId.push(backgroundAssetId);
  return found;
}

describe("starter designs", () => {
  it.each(["restaurant-menu", "portfolio", "local-service"])("designs every page of %s", (id) => {
    const starter = pageForgeStarters.find((entry) => entry.id === id);
    expect(starter?.look).toBeDefined();
    expect(starter?.pages.every((page) => page.design)).toBe(true);
  });

  it.each(designed)("$name is a valid page draft", ({ design }) => {
    expect(pageForgePageDraftSchema.parse(design)).toEqual(design);
  });

  it.each(designed)(
    "$name uses known artwork and links inside its starter",
    ({ design, starter }) => {
      const { assetId, pageId } = references(design);
      const known = Object.values(starterArtwork).map((art) => art.id as string);
      expect(assetId.filter((value) => !known.includes(value))).toEqual([]);
      const pages = starter.pages.map((page) => page.id);
      expect(pageId.filter((value) => !pages.includes(value))).toEqual([]);
    },
  );

  it.each(designed)("$name names every section for the section list", ({ design }) => {
    expect(design.sections.map(sectionName)).not.toContain("Section");
  });

  it("keeps ids unique across the pages of a starter", () => {
    const ids = designed.flatMap(({ design }) => design.sections.map(({ id }) => id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves artwork to a public file", () => {
    expect(starterArtworkUrl(starterArtwork.oliveTable.id)).toBe(
      "/artwork/starters/olive-table.webp",
    );
    expect(starterArtworkUrl("unknown")).toBe("");
  });
});
