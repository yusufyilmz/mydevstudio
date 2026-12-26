import { describe, expect, it } from "vitest";

import { publishIssues } from "./publish-check";

const image = "40000000-0000-4000-8000-000000000001";
function page(sections: Record<string, unknown>[]) {
  return {
    document: {
      placements: sections.map((_, index) => ({ sectionId: `s${index}`, visible: true })),
    },
    sections: sections.map((document, index) => ({ document, id: `s${index}` })),
  };
}

describe("publish check", () => {
  it("finds nothing on a finished page", () => {
    const finished = page([
      { header: { title: "Illustrated maps" }, image: { alt: "A harbour map", assetId: image } },
    ]);
    expect(publishIssues(finished, [{ bytes: 200_000, id: image }])).toEqual([]);
  });

  it("names each thing to fix once", () => {
    const rough = page([
      { header: { title: "Welcome" }, image: { alt: " ", assetId: image } },
      { body: "Write to hello@example.com", heading: "Welcome" },
      { images: [{ alt: "", assetId: image }] },
    ]);
    expect(publishIssues(rough, [{ bytes: 2_000_000, id: image }])).toEqual([
      "imageDescription",
      "placeholder",
      "heading",
      "heavyImage",
    ]);
  });

  it("skips hidden sections and switched-off pictures", () => {
    const hidden = page([
      { cover: { alt: "", assetId: image, enabled: false }, header: { title: "Maps of Izmir" } },
      { heading: "Welcome" },
    ]);
    const second = hidden.document.placements[1];
    if (second) second.visible = false;
    expect(publishIssues(hidden, [])).toEqual([]);
  });

  it("reads placements inside grouped rows", () => {
    const grouped = {
      document: {
        groups: [{ slots: [{ placements: [{ sectionId: "s0" }] }] }],
      },
      sections: [{ document: { header: { title: "Untitled" } }, id: "s0" }],
    };
    expect(publishIssues(grouped, [])).toEqual(["heading"]);
  });
});
