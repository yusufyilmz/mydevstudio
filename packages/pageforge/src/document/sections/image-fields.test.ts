import { describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import { applySectionCommands, sectionImageFields } from "./index";

const old = { alt: "Old", assetId: id(90) };
const next = { id: id(91), label: "New photo" };

describe("sectionImageFields", () => {
  it("replaces the cover, card and gallery photos and keeps their other settings", () => {
    const section = services();
    if (section.document.kind !== "composition") throw new Error("Expected a composition");
    section.document.cover = { ...old, caption: "Kept", enabled: true };
    section.document.content.push(
      { id: id(20), images: [{ ...old, id: id(21) }], kind: "gallery", layout: "grid" },
      { id: id(22), kind: "media", media: { ...old, crop: "fit" } },
      { id: id(23), kind: "card", media: old, title: "Card" },
    );

    const fields = sectionImageFields(section);
    const changed = applySectionCommands(
      section,
      fields.map((item) => item.command(next)),
    );

    expect(fields.map((item) => item.scope)).toEqual(["cover", id(20), id(22), id(23)]);
    expect(sectionImageFields(changed).map((item) => item.assetId)).toEqual(
      new Array(4).fill(next.id),
    );
    expect(changed.document.cover).toMatchObject({ alt: "New photo", caption: "Kept" });
  });

  it("reports each description and changes only it for the same photo", () => {
    const section = services();
    section.document.cover = { ...old, caption: "Kept", enabled: true };
    const [field] = sectionImageFields(section);

    const changed = applySectionCommands(section, [
      field!.command({ id: field!.assetId, label: "A map on a table" }),
    ]);

    expect(field!.alt).toBe("Old");
    expect(changed.document.cover).toEqual({
      ...old,
      alt: "A map on a table",
      caption: "Kept",
      enabled: true,
    });
  });

  it("leaves out a hidden cover", () => {
    const section = services();
    section.document.cover = { ...old, enabled: false };

    expect(sectionImageFields(section)).toEqual([]);
  });
});
