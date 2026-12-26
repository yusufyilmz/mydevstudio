import {
  type PageForgeSectionDraft as Composition,
  type PageForgeSectionNode as Node,
  type PageForgePageDraft as Page,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import { applySectionCommands } from "../sections/commands";
import { blockFields, headingFields, regionFields } from "../sections/copy-fields";

function nodes(siblings: readonly Node[]): Node[] {
  return siblings.flatMap((node) =>
    node.kind === "group" ? [node, ...nodes(node.children)] : [node],
  );
}

type Section = Page["sections"][number];

// The words of the older section kinds. Identifiers, links and settings use other names.
const wordKeys = new Set("alt body caption dietary heading label meta name title".split(" "));

function composed(section: Section): section is Composition {
  return section.document.kind === "composition";
}

// Every editable text in a fixed order, so a position always means the same field.
function fields({ document }: Composition) {
  return [
    ...Object.values(headingFields(document)),
    ...regionFields(document, "cover"),
    ...regionFields(document, "footer"),
    ...nodes(document.content).flatMap(blockFields),
  ];
}

type Text = { label: string; max: number; value: string };

function olderTexts(value: unknown, write: (text: Text) => string): unknown {
  if (Array.isArray(value)) return value.map((item) => olderTexts(item, write));
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [
      key,
      typeof child === "string" && wordKeys.has(key) && child.trim()
        ? write({ label: key, max: 12_000, value: child })
        : olderTexts(child, write),
    ]),
  );
}

/** Visit each text and keep what `write` returns. */
function eachText(source: Section, write: (text: Text) => string): Section {
  if (!composed(source))
    return { ...source, document: olderTexts(source.document, write) as typeof source.document };
  let section: Composition = source;
  const count = fields(section).length;
  for (let index = 0; index < count; index++) {
    // Some commands replace a whole item, so read the fields again after each write.
    const field = fields(section)[index];
    if (!field?.value.trim()) continue;
    const value = write(field);
    if (value !== field.value) section = applySectionCommands(section, [field.command(value)]);
  }
  return section;
}

export function pageTexts(page: Page) {
  const texts: Text[] = [];
  for (const section of page.sections)
    eachText(section, ({ label, max, value }) => {
      texts.push({ label, max, value });
      return value;
    });
  return texts;
}

/** Replace the texts listed by `pageTexts`, in that order. Layout and media stay. */
export function withPageTexts(page: Page, texts: readonly string[]): Page {
  if (texts.length !== pageTexts(page).length) throw new RangeError("Text count does not match");
  let next = 0;
  const sections = page.sections.map((section) =>
    eachText(section, ({ max }) => {
      const value = texts[next++]?.trim().slice(0, max);
      if (!value) throw new RangeError("Missing text");
      return value;
    }),
  );
  return pageForgePageDraftSchema.parse({ ...page, sections });
}
