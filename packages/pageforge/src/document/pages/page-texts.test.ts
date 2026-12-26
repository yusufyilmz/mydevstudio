import { describe, expect, it } from "vitest";

import { pageTexts, withPageTexts } from "./page-texts";
import { createStartingLayout } from "./starting-layout";

const { design } = createStartingLayout("Studio", {
  layout: "split",
  sections: ["Profile", "Work"],
});
const shape = (page: typeof design) =>
  JSON.stringify(page, (key, value) =>
    typeof value === "string" && key !== "id" ? "text" : value,
  );

describe("page texts", () => {
  it("writes each text back where it came from and changes nothing else", () => {
    const texts = pageTexts(design);
    expect(texts.length).toBeGreaterThan(2);
    const translated = withPageTexts(
      design,
      texts.map((_, index) => `T${index}`),
    );
    expect(pageTexts(translated).map(({ value }) => value)).toEqual(
      texts.map((_, index) => `T${index}`),
    );
    expect(translated.document).toEqual(design.document);
    expect(shape(translated)).toBe(shape(design));
  });

  it("keeps a translation within its field and refuses a wrong count", () => {
    const texts = pageTexts(design);
    const long = withPageTexts(
      design,
      texts.map(() => "x".repeat(20_000)),
    );
    for (const { value, max } of pageTexts(long)) expect(value.length).toBeLessThanOrEqual(max);
    expect(() => withPageTexts(design, ["only one"])).toThrow(RangeError);
  });

  it("translates the older section kinds too", () => {
    const legacy = structuredClone(design);
    const [first] = legacy.sections;
    const placement = legacy.document.groups
      .flatMap(({ slots }) => slots.flatMap((slot) => slot.placements))
      .find((item) => item.sectionId === first?.id);
    if (!first || !placement) throw new Error("Missing section");
    placement.presentation.variant = "features";
    legacy.sections[0] = {
      document: {
        heading: "Services",
        items: [{ body: "Made by hand", title: "Maps" }],
        kind: "list",
        schemaVersion: 1,
      },
      id: first.id,
    };
    const before = pageTexts(legacy).map(({ value }) => value);
    expect(before).toEqual(expect.arrayContaining(["Services", "Made by hand", "Maps"]));
    const after = withPageTexts(
      legacy,
      before.map((value) => `TR ${value}`),
    );
    expect(after.sections[0]?.document).toEqual({
      heading: "TR Services",
      items: [{ body: "TR Made by hand", title: "TR Maps" }],
      kind: "list",
      schemaVersion: 1,
    });
  });
});
