import type { ResponseCreateParamsNonStreaming } from "openai/resources/responses/responses";
import { z } from "zod";

import { env } from "@internal/config/env";
import {
  pageCreateWire,
  pageEditWire,
  type pageLayoutOutline,
  rowEditWire,
} from "@internal/pageforge/pages/assistant";
import { pageForgeLookSchema, pageForgeLooks } from "@internal/pageforge/templates";
import {
  type PageForgeSection,
  pageForgeLayouts,
  pageForgeSectionRegistry,
  pageForgeSectionSchema,
  pageForgeSiteSchema,
  pageLimits,
  pageRegionIds,
} from "@internal/types";

import { AssistantService } from "../generation/provider";

// The original site generator proposes copy-only blocks.
const kinds = [
  "hero",
  "text",
  "cta",
] as const satisfies readonly (keyof typeof pageForgeSectionRegistry)[];
const metadata = {
  missingFacts: z.array(z.string().max(240)).max(12),
  summary: z.string().min(1).max(500),
};
const fields = {
  body: z.string().max(3000),
  heading: z.string().max(120),
  label: z.string().max(120),
};
const sectionWire = z.strictObject({ ...fields, ...metadata });
const headingWire = z.strictObject({ ...metadata, heading: z.string().trim().min(1).max(120) });
const compositionWire = headingWire.extend({
  body: fields.body,
  services: z
    .array(
      z.strictObject({
        body: z.string().max(600),
        title: z.string().trim().min(1).max(120),
      }),
    )
    .max(6),
});
const lookWire = z.strictObject({
  look: pageForgeLookSchema,
  summary: z.string().min(1).max(500),
});
const translationWire = z.strictObject({
  texts: z
    .array(z.strictObject({ id: z.int(), text: z.string().min(1).max(12_000) }))
    .min(1)
    .max(150),
});
const photoWire = z.strictObject({ description: z.string().trim().min(1).max(240) });
const introWire = z.strictObject({ ...metadata, body: z.string().trim().min(1).max(3000) });
const block = z.strictObject({
  ...fields,
  kind: z.enum(kinds),
  region: z.enum(pageRegionIds),
  target: z.string().max(64),
});
const siteWire = z.strictObject({
  ...metadata,
  pages: z
    .array(
      z.strictObject({
        blocks: z.array(block).min(1).max(20),
        layout: z.enum(pageForgeLayouts),
        slug: z
          .string()
          .max(64)
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        title: z.string().min(1).max(120),
      }),
    )
    .min(1)
    .max(pageLimits.pages),
  title: z.string().min(1).max(120),
});

function blockDocument(
  input: z.output<typeof block>,
  pageIds: Map<string, string>,
): PageForgeSection {
  const { body, heading, kind, label, target } = input;
  if (kind === "hero") return { body, heading, kind, schemaVersion: 1 };
  if (kind === "text") return { body, heading: heading || undefined, kind, schemaVersion: 1 };
  const pageId = pageIds.get(target);
  if (!pageId) throw new Error("Proposal action must point to a proposed page");
  return {
    destination: { pageId, type: "page" },
    heading: heading || undefined,
    kind,
    label,
    schemaVersion: 1,
  };
}

export function buildPageForgeSiteProposal(raw: unknown, limit: number) {
  const proposal = siteWire.parse(raw);
  if (proposal.pages.length > limit) throw new RangeError("Proposal exceeds page allowance");
  const pageIds = new Map(proposal.pages.map(({ slug }) => [slug, crypto.randomUUID()]));
  if (pageIds.size !== proposal.pages.length) throw new Error("Proposal repeats a page slug");
  const pages = proposal.pages.map(({ blocks, layout, slug, title }) => {
    const sections = blocks.map((entry) => ({
      document: blockDocument(entry, pageIds),
      id: crypto.randomUUID(),
    }));
    return {
      document: {
        layout,
        placements: sections.map(({ document, id }, index) => ({
          id: crypto.randomUUID(),
          presentation: {
            surface: "plain",
            variant: pageForgeSectionRegistry[document.kind][0],
            width: "contained",
          },
          region: blocks[index]?.region,
          sectionId: id,
          visible: true,
        })),
        schemaVersion: 1,
        title,
      },
      id: pageIds.get(slug),
      sections,
      slug,
    };
  });
  const draft = pageForgeSiteSchema.parse({
    pages,
    settings: {
      homePageId: pages[0]?.id,
      language: "en",
      navigation: pages.map(({ id }) => id),
      schemaVersion: 1,
      theme: "system",
      title: proposal.title,
    },
  });
  return { draft, missingFacts: proposal.missingFacts, summary: proposal.summary };
}

export function editPageForgeSectionCopy(current: PageForgeSection, raw: unknown) {
  const { missingFacts, summary, heading, body, label } = sectionWire.parse(raw);
  const section = pageForgeSectionSchema.parse(
    current.kind === "cta"
      ? { ...current, heading: heading || undefined, label }
      : { ...current, body, heading: current.kind === "text" ? heading || undefined : heading },
  );
  return { missingFacts, section, summary };
}

const system = [
  "Prepare a PageForge draft proposal. Use only facts in the supplied brief and quoted current copy.",
  "List missing facts instead of inventing names, dates, prices, guarantees, locations or testimonials.",
  "Return only content under the supplied schema. Do not include HTML, Markdown, scripts or asset URLs.",
].join(" ");

export type PageForgeTokenUsage = { inputTokens: number; outputTokens: number };

export class PageForgeProposalModel {
  constructor(
    private readonly assistant = new AssistantService(),
    private readonly report?: (usage: PageForgeTokenUsage) => void,
  ) {}

  async site(prompt: string, limit: number, signal?: AbortSignal) {
    const raw = await this.generate(
      prompt,
      `Propose up to ${limit} editable pages, homepage first. Use only registered kinds, layouts and compatible regions. Aside requires split-scroll. For a CTA copy its target page slug in target, otherwise use an empty target. Use an empty string for unused text fields.`,
      z.toJSONSchema(siteWire),
      signal,
    );
    return buildPageForgeSiteProposal(raw, limit);
  }

  async section(prompt: string, selected: PageForgeSection, signal?: AbortSignal) {
    const current = {
      body: selected.kind === "cta" ? "" : selected.body,
      heading: selected.heading,
      kind: selected.kind,
      label: selected.kind === "cta" ? selected.label : "",
    };
    const raw = await this.generate(
      JSON.stringify({ current, request: prompt }),
      "Revise the targeted copy only. Keep facts that still apply and leave unaffected text fields as supplied. Use an empty string for unused fields. The existing link destination, media and menu stay with the section.",
      z.toJSONSchema(sectionWire),
      signal,
    );
    return editPageForgeSectionCopy(selected, raw);
  }

  async pageLayout(
    prompt: string,
    rows: ReturnType<typeof pageLayoutOutline>,
    signal?: AbortSignal,
    wholePage = true,
  ) {
    const editWire = wholePage ? pageEditWire : rowEditWire;
    const schema = rows.length ? editWire : pageCreateWire;
    const raw = await this.generate(
      JSON.stringify({ request: prompt, rows }),
      rows.length
        ? "Propose only requested edits to the supplied rows and placements. Use the exact IDs. Pin a slot or balance the columns only on a two-column row, with null to unpin and leftPercent as the left column width. A background is plain, muted or card. To fix a phone layout, hide a section on the phone only when the request asks for it. Keep every other setting unchanged. Return no operations outside the supplied selection. Move a row or add a starter section only when the request asks for it, with beforeRowId as the row to put it before, or null for the end. An added section holds sample copy, so list the facts it still needs."
        : "Choose the layout and ordered, distinct starter sections for an empty page. Split places the first section on the left. Cover puts it in a full-height first row. The sections contain editable sample copy. Identify missing facts.",
      z.toJSONSchema(schema),
      signal,
    );
    return schema.parse(raw);
  }

  async composition(prompt: string, heading?: string, signal?: AbortSignal) {
    const create = heading === undefined;
    const raw = await this.generate(
      JSON.stringify({ heading, request: prompt }),
      create
        ? "Draft one section with a heading and a short introduction. Include ordered services only when requested. Otherwise return an empty services array."
        : "Revise only the selected heading, leaving its language unchanged unless requested.",
      z.toJSONSchema(create ? compositionWire : headingWire),
      signal,
    );
    if (create) return compositionWire.parse(raw);
    return { ...headingWire.parse(raw), body: "", services: [] };
  }

  async look(prompt: string, current: string, signal?: AbortSignal) {
    const looks = pageForgeLooks.map(({ brand, id }) => ({ colour: brand, id }));
    const raw = await this.generate(
      JSON.stringify({ current, looks, request: prompt }),
      "Choose the one supplied colour look that best fits the request, preferring a different one from the current look. Say why in one short sentence, in the language of the request.",
      z.toJSONSchema(lookWire),
      signal,
    );
    return lookWire.parse(raw);
  }

  async translate(
    texts: readonly { label: string; text: string }[],
    locale: "en" | "tr",
    signal?: AbortSignal,
  ) {
    const language = locale === "tr" ? "Turkish" : "English";
    const raw = await this.generate(
      JSON.stringify({ texts: texts.map((item, id) => ({ id, ...item })) }),
      `Translate every text into ${language}. Keep each id, the number of texts, names, numbers, prices, addresses and links exactly. Add nothing and leave nothing out. A label only says where the text is used.`,
      z.toJSONSchema(translationWire),
      signal,
    );
    const result = translationWire.parse(raw).texts;
    if (result.length !== texts.length || result.some((item, index) => item.id !== index))
      throw new Error("Proposal incomplete");
    return result.map((item) => item.text);
  }

  /** The only call that sends a picture. The caller decides whether that is allowed. */
  async photo(png: string, locale: "en" | "tr", signal?: AbortSignal) {
    const language = locale === "tr" ? "Turkish" : "English";
    const raw = await this.generate(
      [
        {
          content: [
            { detail: "low", image_url: `data:image/png;base64,${png}`, type: "input_image" },
          ],
          role: "user",
        },
      ],
      `Describe this photo in ${language} for someone who cannot see it, in one sentence of at most 150 characters. Say only what is visible. Do not name people or guess who or where it shows.`,
      z.toJSONSchema(photoWire),
      signal,
    );
    return photoWire.parse(raw).description;
  }

  async intro(
    prompt: string,
    current: { heading: string; description: string },
    signal?: AbortSignal,
  ) {
    const raw = await this.generate(
      JSON.stringify({ ...current, request: prompt }),
      "Revise only the introduction under the heading, leaving its language unchanged unless requested. Return the introduction as body.",
      z.toJSONSchema(introWire),
      signal,
    );
    return { ...introWire.parse(raw), heading: current.heading, services: [] };
  }

  async text(
    prompt: string,
    current: { heading: string; label: string; text: string },
    max: number,
    signal?: AbortSignal,
  ) {
    const wire = z.strictObject({ ...metadata, body: z.string().trim().min(1).max(max) });
    const raw = await this.generate(
      JSON.stringify({ ...current, request: prompt }),
      "Revise only the supplied text, named by its label, leaving its language unchanged unless requested. The heading is context only. Return the revised text as body.",
      z.toJSONSchema(wire),
      signal,
    );
    return { ...wire.parse(raw), heading: current.heading, services: [] };
  }

  private async generate(
    input: ResponseCreateParamsNonStreaming["input"],
    instructions: string,
    schema: Record<string, unknown>,
    signal?: AbortSignal,
  ) {
    const response = await this.assistant.generate(
      "EDITOR",
      {
        input,
        instructions: `${system} ${instructions}`,
        max_output_tokens: 8000,
        model: env.OPENAI_EDITOR_MODEL || "gpt-6-luna",
        reasoning: { effort: "none" },
        store: false,
        text: { format: { name: "pageforge_proposal", schema, strict: true, type: "json_schema" } },
      },
      signal,
    );
    if (response.usage)
      this.report?.({
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      });
    if (response.status !== "completed" || !response.output_text)
      throw new Error("Proposal incomplete");
    return JSON.parse(response.output_text) as unknown;
  }
}
