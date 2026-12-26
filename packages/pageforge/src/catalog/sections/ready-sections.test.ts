import { describe, expect, it } from "vitest";

import { type PageForgePageDraft, pageForgePageDraftSchema } from "@internal/types/page";

import { oliveEmberHome } from "../templates/olive-ember";
import { starterArtworkIds } from "../templates/starter-artwork";
import { insertReadySection, readySections } from "./ready-sections";

const homePageId = "10000000-0000-4000-8000-000000000001";
const photo = {
  bytes: 1,
  id: "20000000-0000-4000-8000-000000000001",
  label: "Our shop",
  status: "approved" as const,
};
const empty: PageForgePageDraft = {
  document: { groups: [], schemaVersion: 2, title: "Home" },
  sections: [],
};
const keys = (page: PageForgePageDraft, assets = [photo]) =>
  readySections({ assets, homePageId, page }).map(({ key }) => key);
const pick = (key: string, page = empty, assets = [photo]) => {
  const found = readySections({ assets, homePageId, page }).find((item) => item.key === key);
  if (!found) throw new Error(`No section ${key}`);
  return found.design;
};

describe("ready sections", () => {
  it("offers one valid row each, with ids of its own", () => {
    const [first, second] = [0, 1].map(() =>
      readySections({ assets: [photo], homePageId, page: empty }),
    );

    for (const { design } of first!) {
      expect(pageForgePageDraftSchema.safeParse(design).success).toBe(true);
      expect(design.document.groups).toHaveLength(1);
    }
    expect(first!.map(({ design }) => design.sections[0]!.id)).not.toEqual(
      second!.map(({ design }) => design.sections[0]!.id),
    );
  });

  it("shows the site's own photos and names them", () => {
    const text = JSON.stringify(pick("projects"));

    expect(text).toContain(photo.id);
    expect(text).toContain('"alt":"Our shop"');
    for (const sample of starterArtworkIds) expect(text).not.toContain(sample);
  });

  it("leaves out photo sections when the site has no usable photo", () => {
    expect(keys(empty)).toContain("photo");
    expect(keys(empty, [])).not.toContain("photo");
    expect(keys(empty, [{ ...photo, status: "revoked" as never }])).not.toContain("projects");
  });

  it("points buttons at the page's form, or at the home page without one", () => {
    expect(JSON.stringify(pick("closing"))).toContain(`"pageId":"${homePageId}"`);

    const page = insertReadySection(empty, pick("contact"));
    expect(JSON.stringify(pick("closing", page))).toContain(
      '"destination":{"anchor":"contact","type":"anchor"}',
    );
  });

  it("gives a menu space above and below, as it no longer follows a title", () => {
    const [placement] = pick("menu").document.groups[0]!.slots[0]!.placements;

    expect(placement!.presentation.padding).toBe("normal");
  });

  it("does not repeat the form's link target when the form is added twice", () => {
    const once = insertReadySection(empty, pick("contact"));
    const twice = insertReadySection(once, pick("contact", once));

    expect(JSON.stringify(twice).match(/"anchor":"contact"/g)).toHaveLength(1);
    expect(pageForgePageDraftSchema.safeParse(twice).success).toBe(true);
  });

  it("goes below the chosen section, or last", () => {
    const page = oliveEmberHome();
    const design = pick("faq");
    const row = design.document.groups[0]!.id;
    const second = page.document.groups[1]!.slots[0]!.placements[0]!.sectionId;

    const below = insertReadySection(page, design, second);
    expect(below.document.groups[2]!.id).toBe(row);
    expect(insertReadySection(page, design).document.groups.at(-1)!.id).toBe(row);
    expect(page.document.groups).toHaveLength(5);
  });
});
