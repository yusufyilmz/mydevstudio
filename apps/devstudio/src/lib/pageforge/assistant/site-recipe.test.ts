import { beforeEach, describe, expect, it, vi } from "vitest";

import { buildRecipeSite, pageRecipeSchema } from "@internal/pageforge/recipes";

import { createRecipeSite, proposeRecipeSite } from "./site-recipe";

const mocks = vi.hoisted(() => ({
  apply: vi.fn(),
  bill: vi.fn(),
  recipe: vi.fn(),
  site: vi.fn(),
  usage: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/env", () => ({ env: { SUPABASE_SERVICE_ROLE_KEY: "local-recipe-test" } }));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({
    applyTemplate: mocks.apply,
    readSite: mocks.site,
    usage: mocks.usage,
  }),
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowStudioAssistant: async () => true }));
vi.mock("@/lib/billing/server", () => ({
  createPremiumUsage: () => ({
    cancel: vi.fn(),
    finish: vi.fn(async () => undefined),
    reserve: mocks.bill,
  }),
  premiumAiConfigured: () => true,
}));
vi.mock("@internal/assistant/pageforge-recipe", () => ({
  generatePageForgeRecipe: mocks.recipe,
  pageRecipeBriefLimit: 4000,
}));

const owner = crypto.randomUUID();
const input = { brief: "Mira Sato draws maps.", requestId: crypto.randomUUID() };
const built = buildRecipeSite(
  pageRecipeSchema.parse({
    language: "en",
    missingFacts: [],
    pages: [
      {
        layout: "flow",
        sections: [
          {
            body: "Maps drawn by hand.",
            heading: "Mira Sato",
            items: [],
            label: "",
            scene: "intro-centered",
            surface: "plain",
            target: "",
            width: "contained",
          },
        ],
        slug: "home",
        title: "Home",
      },
    ],
    summary: "One page",
    title: "Mira Sato",
  }),
);
const facts = Array.from({ length: 14 }, (_, index) => `${index} ${"x".repeat(300)}`);

describe("New site from a brief", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile" }),
      user: { id: owner },
    });
    mocks.bill.mockResolvedValue(true);
    mocks.usage.mockResolvedValue({ pages: { limit: 5 }, sites: { limit: 3, used: 1 } });
    mocks.recipe.mockResolvedValue({ ...built, missingFacts: facts });
    mocks.apply.mockResolvedValue("site");
    mocks.site.mockResolvedValue({ settings: { homePageId: "home" } });
  });

  it("returns a review of the draft and saves nothing", async () => {
    const review = await proposeRecipeSite(input);
    expect(review.pages).toEqual([{ sections: 1, title: "Home" }]);
    expect(review.summary).toBe("One page");
    expect(review.missingFacts).toHaveLength(12);
    expect(review.missingFacts[0]).toHaveLength(240);
    expect(mocks.recipe.mock.calls[0]?.[0]).toMatchObject({ brief: input.brief, limit: 5 });
    expect(mocks.bill).toHaveBeenCalledOnce();
    expect(mocks.apply).not.toHaveBeenCalled();
  });

  it("does not spend a request when no more sites fit", async () => {
    mocks.usage.mockResolvedValue({ pages: { limit: 5 }, sites: { limit: 1, used: 1 } });
    await expect(proposeRecipeSite(input)).rejects.toMatchObject({ code: "PFG01" });
    expect(mocks.bill).not.toHaveBeenCalled();
    expect(mocks.recipe).not.toHaveBeenCalled();
  });

  it("creates the reviewed private draft and opens its home page in the simple editor", async () => {
    const { ticket } = await proposeRecipeSite(input);
    await expect(createRecipeSite(ticket)).resolves.toEqual({
      pageId: "home",
      path: "/studio/sites/site/pages/home?editor=simple",
    });
    const [key, handle, draft, siteId, request] = mocks.apply.mock.calls[0]!;
    expect([key, handle, siteId]).toEqual(["site-ai@1", undefined, undefined]);
    expect(draft.pages.map((page: { document: { title: string } }) => page.document.title)).toEqual(
      ["Home"],
    );
    expect(request).toEqual({ id: input.requestId, selection: { proposal: input.requestId } });
  });

  it("refuses another owner's review and a changed one", async () => {
    const { ticket } = await proposeRecipeSite(input);
    mocks.workspace.mockResolvedValue({ user: { id: crypto.randomUUID() } });
    await expect(createRecipeSite(ticket)).rejects.toMatchObject({ code: "40001" });
    await expect(createRecipeSite(`${ticket}x`)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.apply).not.toHaveBeenCalled();
  });
});
