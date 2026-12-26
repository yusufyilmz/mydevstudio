import type { PageForgePageDraft } from "@internal/types/page";

import { designKit } from "./design-kit";
import type { StarterArtwork } from "./starter-artwork";
import { starterArtwork } from "./starter-artwork";
import { fixtureId } from "./starter-kit";

const quiet = { layout: "plain", type: "ghost" } as const;

/** "Alex Rivera" from the Studio design file: four projects, a work history and a way to write. */
export function alexRiveraHome(): PageForgePageDraft {
  const kit = designKit(10);
  const contact = { pageId: fixtureId(11), type: "page" } as const;
  const fact = (label: string, title: string) =>
    kit.card(title, { card: quiet, description: label });
  const project = (title: string, detail: string, art: StarterArtwork, alt: string) =>
    kit.card(title, {
      card: { presentation: { kind: "project" } },
      description: detail,
      media: { alt, aspect: "16:9", assetId: art.id },
    });
  const job = (years: string, title: string, place: string) =>
    kit.card(title, { body: place, card: quiet, description: years });

  kit.row(
    {},
    {
      content: [
        kit.group({ layout: "row" }, [
          fact("Based in", "Lisbon"),
          fact("Focus", "Product · Web"),
          fact("Available", "From March"),
        ]),
      ],
      header: {
        actions: [
          kit.button("See the work", { anchor: "work", type: "anchor" }),
          kit.button("Say hello", contact, "outline"),
        ],
        description:
          "I design calm interfaces for busy products, then build them in React with the same care.",
        title: "Designer who ships the front end.",
        variant: "display-lg",
      },
    },
  );
  kit.row(
    {},
    {
      anchor: "work",
      content: [
        kit.group({ layout: "grid" }, [
          project(
            "Wayfinder, a walking companion",
            "App · 2026",
            starterArtwork.portfolioApp,
            "Two phone screens with a walking route",
          ),
          project(
            "Night Programme",
            "Print · 2025",
            starterArtwork.portfolioPosters,
            "A set of posters for an evening programme",
          ),
          project(
            "Ledger for small studios",
            "Web · 2025",
            starterArtwork.portfolioDashboard,
            "A dashboard with a chart and a list of invoices",
          ),
          project(
            "Corner Press",
            "Identity · 2024",
            starterArtwork.portfolioIdentity,
            "A logo on stationery",
          ),
        ]),
      ],
      header: { title: "Selected work", variant: "display-sm" },
    },
  );
  kit.row(
    { leftPercent: 42 },
    {
      header: {
        description: "Nine years across product studios and one stubborn side project.",
        title: "Experience",
        variant: "display-sm",
      },
    },
    {
      content: [
        kit.group({ collection: "timeline", layout: "stack" }, [
          { ...job("2023 – now", "Design engineer", "Plot Labs"), current: true },
          job("2020 – 2023", "Product designer", "Northwind Studio"),
          job("2018 – 2020", "Interface designer", "Freelance"),
          job("2017", "Junior designer", "Paper Kite"),
        ]),
      ],
      name: "Work history",
    },
  );
  kit.row(
    { theme: { mode: "dark" }, width: "bleed" },
    {
      alignment: "center",
      header: {
        actions: [kit.button("Start a conversation", contact)],
        description: "Usually replies within two days.",
        title: "Have a project in mind?",
        variant: "display",
      },
    },
  );
  return kit.page("Home");
}

export function alexRiveraContact(): PageForgePageDraft {
  const kit = designKit(11);
  const fact = (label: string, title: string) =>
    kit.card(title, { card: quiet, description: label });
  kit.row(
    {},
    {
      content: [
        kit.group({ layout: "row" }, [
          fact("Good at", "Design systems, prototypes in code"),
          fact("Learning", "Motion that explains"),
          fact("Away from the desk", "Allotment, slow trains"),
        ]),
      ],
      header: {
        description:
          "I started in print, moved to product design and kept going until I could build what I drew. I like small teams, plain words and interfaces that get out of the way.",
        title: "Hello. I'm Alex.",
        variant: "display-lg",
      },
    },
  );
  kit.row(
    { leftPercent: 42 },
    {
      header: {
        description:
          "Tell me what you are making, who it is for and when you need it. hello@example.com works too.",
        title: "Say hello",
        variant: "display-sm",
      },
    },
    { content: [kit.text("", { inquiry: {} })], name: "Contact form" },
  );
  return kit.page("Contact");
}
