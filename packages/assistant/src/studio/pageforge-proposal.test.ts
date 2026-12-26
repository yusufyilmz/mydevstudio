import { describe, expect, it, vi } from "vitest";

import { createStartingLayout } from "@internal/pageforge/pages";
import {
  pageForgeAssistantProposal,
  pageForgeEditorProposal,
  pageLayoutOutline,
} from "@internal/pageforge/pages/assistant";
import type { PageForgeSection } from "@internal/types";

import type { AssistantService } from "../generation/provider";
import {
  buildPageForgeSiteProposal,
  editPageForgeSectionCopy,
  PageForgeProposalModel,
} from "./pageforge-proposal";

const hero = {
  body: "Original",
  heading: "Welcome",
  image: { alt: "Original image", assetId: "77700000-0000-4000-8000-000000000001" },
  kind: "hero",
  schemaVersion: 1,
} satisfies PageForgeSection;

describe("PageForge assistant proposals", () => {
  it("describes a photo from the picture alone, at low detail and without storing it", async () => {
    const generate = vi.fn().mockResolvedValue({
      output_text: JSON.stringify({ description: "A map on a table" }),
      status: "completed",
    });
    const model = new PageForgeProposalModel({ generate } as unknown as AssistantService);

    await expect(model.photo("cG5n", "tr")).resolves.toBe("A map on a table");

    const request = generate.mock.calls[0]?.[1];
    expect(request.input).toEqual([
      {
        content: [{ detail: "low", image_url: "data:image/png;base64,cG5n", type: "input_image" }],
        role: "user",
      },
    ]);
    expect(request.instructions).toContain("Turkish");
    expect(request.store).toBe(false);
  });

  it("bounds layout output to registered sections and rejects unrequested page data", async () => {
    const generate = vi.fn();
    const model = new PageForgeProposalModel({ generate } as unknown as AssistantService);
    const create = {
      kind: "page-create",
      layout: "single",
      missingFacts: [],
      sections: ["Hero"],
      summary: "Add intro",
    };
    const request = (value: unknown) => {
      generate.mockResolvedValueOnce({ output_text: JSON.stringify(value), status: "completed" });
      return model.pageLayout("Start simple", []);
    };
    await expect(request(create)).resolves.toEqual(create);
    await expect(request({ ...create, sections: ["Unknown"] })).rejects.toThrow();
    await expect(request({ ...create, style: "hostile" })).rejects.toThrow();
    expect(generate.mock.calls[0]?.[1]).toMatchObject({ store: false });
  });

  it("restricts a populated page to edit operations in the registered proposal schema", async () => {
    const generate = vi.fn();
    const model = new PageForgeProposalModel({ generate } as unknown as AssistantService);
    const { design } = createStartingLayout("Portfolio", {
      layout: "split",
      sections: ["Profile", "Work"],
    });
    const rows = pageLayoutOutline(design);
    const plan = {
      kind: "page-edit",
      missingFacts: [],
      operations: [{ rowId: rows[0]!.id, type: "gap", value: "tight" }],
      summary: "Tighten the gap",
    };
    const request = (value: unknown) => {
      generate.mockResolvedValueOnce({ output_text: JSON.stringify(value), status: "completed" });
      return model.pageLayout("Make it more compact", rows);
    };
    await expect(request(plan)).resolves.toEqual(pageForgeEditorProposal.parse(plan));
    expect(pageForgeAssistantProposal.safeParse(plan).success).toBe(false);
    await expect(
      request({ ...plan, operations: new Array(13).fill(plan.operations[0]) }),
    ).rejects.toThrow();
    await expect(request({ ...plan, operations: [{ type: "script" }] })).rejects.toThrow();
    expect(generate.mock.calls[0]?.[1]).toMatchObject({
      store: false,
      text: { format: { schema: { additionalProperties: false }, strict: true } },
    });
  });

  it("limits composition suggestions to editable copy and restricts heading edits", async () => {
    const generate = vi.fn();
    const model = new PageForgeProposalModel({ generate } as unknown as AssistantService);
    const copy = { heading: "Our kitchen", missingFacts: [], summary: "Shorter heading" };
    const section = {
      ...copy,
      body: "A summer menu",
      services: [{ body: "On site", title: "Lunch" }],
    };
    const respond = (value: unknown) =>
      generate.mockResolvedValueOnce({ output_text: JSON.stringify(value), status: "completed" });
    respond(section);
    await expect(model.composition("Draft a menu", undefined)).resolves.toEqual(section);
    respond({ ...section, url: "https://example.test" });
    await expect(model.composition("Draft a menu", undefined)).rejects.toThrow();
    respond(section);
    await expect(model.composition("Shorten", "Our summer kitchen")).rejects.toThrow();
    respond(copy);
    await expect(model.composition("Shorten", "Our summer kitchen")).resolves.toMatchObject(copy);
    expect(generate.mock.calls.at(-1)?.[1]).toMatchObject({
      input: JSON.stringify({ heading: "Our summer kitchen", request: "Shorten" }),
      store: false,
    });
  });

  it("limits an intro edit to the introduction", async () => {
    const generate = vi.fn();
    const model = new PageForgeProposalModel({ generate } as unknown as AssistantService);
    const copy = { body: "Open late", missingFacts: [], summary: "Shorter intro" };
    const current = { description: "We are open late", heading: "Our kitchen" };
    const request = (value: unknown) => {
      generate.mockResolvedValueOnce({ output_text: JSON.stringify(value), status: "completed" });
      return model.intro("Shorten", current);
    };
    await expect(request(copy)).resolves.toEqual({
      ...copy,
      heading: "Our kitchen",
      services: [],
    });
    await expect(request({ ...copy, heading: "New" })).rejects.toThrow();
    await expect(request({ ...copy, body: " " })).rejects.toThrow();
    expect(generate.mock.calls[0]?.[1]).toMatchObject({
      input: JSON.stringify({ ...current, request: "Shorten" }),
      store: false,
    });
  });

  it("revises one block text within the limit of its field", async () => {
    const copy = { body: "Open late", missingFacts: [], summary: "Shorter" };
    const generate = vi.fn();
    const model = new PageForgeProposalModel({ generate } as never);
    const current = { heading: "Our kitchen", label: "Subtitle", text: "We are open late" };
    const request = (value: unknown) => {
      generate.mockResolvedValueOnce({ output_text: JSON.stringify(value), status: "completed" });
      return model.text("Shorten", current, 10);
    };
    await expect(request(copy)).resolves.toEqual({
      ...copy,
      heading: "Our kitchen",
      services: [],
    });
    await expect(request({ ...copy, body: "Longer than ten" })).rejects.toThrow();
    await expect(request({ ...copy, body: " " })).rejects.toThrow();
    expect(generate.mock.calls[0]?.[1]).toMatchObject({
      input: JSON.stringify({ ...current, request: "Shorten" }),
      store: false,
    });
  });

  it("assembles a validated two-page proposal with an internal action", () => {
    const proposal = buildPageForgeSiteProposal(
      {
        missingFacts: ["Opening hours"],
        pages: [
          {
            blocks: [
              {
                body: "A small studio",
                heading: "Welcome",
                kind: "hero",
                label: "",
                region: "hero",
                target: "",
              },
              {
                body: "",
                heading: "",
                kind: "cta",
                label: "See services",
                region: "main",
                target: "services",
              },
            ],
            layout: "cover",
            slug: "home",
            title: "Home",
          },
          {
            blocks: [
              {
                body: "Design workshops",
                heading: "Services",
                kind: "text",
                label: "",
                region: "main",
                target: "",
              },
            ],
            layout: "flow",
            slug: "services",
            title: "Services",
          },
        ],
        summary: "A two-page studio site",
        title: "Fictional studio",
      },
      5,
    );
    expect(proposal.draft.settings.homePageId).toBe(proposal.draft.pages[0]?.id);
    expect(proposal.draft.pages[0]?.sections[1]?.document).toMatchObject({
      destination: { pageId: proposal.draft.pages[1]?.id, type: "page" },
    });
    expect(proposal.missingFacts).toEqual(["Opening hours"]);
  });

  it("rejects an invalid section kind and an over-limit proposal", () => {
    const input = {
      missingFacts: [],
      pages: [
        {
          blocks: [
            { body: "", heading: "", kind: "script", label: "", region: "hero", target: "" },
          ],
          layout: "flow",
          slug: "home",
          title: "Home",
        },
      ],
      summary: "Fixture",
      title: "Fixture",
    };
    expect(() => buildPageForgeSiteProposal(input, 1)).toThrow();
    expect(() =>
      buildPageForgeSiteProposal(
        {
          ...input,
          pages: ["home", "about"].map((slug) => ({
            blocks: [{ ...input.pages[0]?.blocks[0], heading: "Valid heading", kind: "hero" }],
            layout: "flow",
            slug,
            title: "Page",
          })),
        },
        1,
      ),
    ).toThrow();
  });

  it("keeps the existing target's protected fields and changes only the requested copy", () => {
    const change = editPageForgeSectionCopy(hero, {
      body: "New copy",
      heading: "Refined heading",
      label: "",
      missingFacts: [],
      summary: "Refined the wording",
    });
    expect(change.section).toEqual({ ...hero, body: "New copy", heading: "Refined heading" });
  });
});
