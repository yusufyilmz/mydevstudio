import type { PageForgeSection } from "@internal/types";
import type { PageForgePageDraft } from "@internal/types/page";

import { designKit } from "./design-kit";
import { starterArtwork } from "./starter-artwork";
import { fixtureId } from "./starter-kit";

type Menu = NonNullable<Extract<PageForgeSection, { kind: "text" }>["menu"]>;
type Dish = Menu["categories"][number]["items"][number];

const theme = { font: "serif" } as const;
const quiet = { layout: "plain", type: "ghost" } as const;

const dish = (name: string, price?: number, dietary?: string): Dish => ({
  ...(dietary && { dietary }),
  name,
  ...(price !== undefined && { price }),
});

function dishes(categories: Menu["categories"], heading?: string, body = "") {
  return {
    body,
    ...(heading && { heading }),
    kind: "text",
    menu: { categories, currency: "EUR" },
    schemaVersion: 1,
  } satisfies PageForgeSection;
}

/** "Olive & Ember" from the Studio design file: a table, tonight's dishes, the hearth and hours. */
export function oliveEmberHome(): PageForgePageDraft {
  const kit = designKit(40);
  const visit = (label: string, title: string, body: string) =>
    kit.card(title, { body, card: quiet, description: label });
  kit.row(
    { backgroundAssetId: starterArtwork.oliveTable.id, minHeight: 440, width: "bleed" },
    { name: "Cover photo" },
  );
  kit.row(
    {},
    {
      alignment: "center",
      header: {
        actions: [
          kit.button("See the menu", { pageId: fixtureId(41), type: "page" }),
          kit.button("Opening hours", { anchor: "visit", type: "anchor" }, "outline"),
        ],
        eyebrow: "A seasonal neighbourhood restaurant",
        title: "Fire, olive oil and whatever came in this morning.",
        variant: "display-lg",
      },
    },
  );
  kit.row(
    { gap: "none", leftPercent: 44, width: "bleed" },
    {
      content: [kit.picture(starterArtwork.oliveDish, "Charred plums and cream on a plate")],
      name: "Dish photo",
    },
    dishes(
      [
        {
          items: [
            dish("Burnt leek, hazelnut", 11, "Brown butter, sherry vinegar · V · GF"),
            dish("Wood-roast bream", 24, "Fennel, preserved lemon · GF"),
            dish("Hand-cut pappardelle", 18, "Slow ragù, aged pecorino"),
            dish("Charred plums", 9, "Bay leaf cream · V"),
            dish("Lamb shoulder for two", undefined, "Back on Friday"),
          ],
          name: "From the kitchen",
        },
      ],
      "Tonight",
      "Changes with the market. Dietary notes beside each plate.",
    ),
  );
  kit.row(
    { gap: "none", leftPercent: 43, width: "bleed" },
    {
      background: { radius: "none", surface: "primary" },
      header: {
        description:
          "One oven, oak and olive wood, lit at noon. Bread first, then everything else.",
        title: "Everything starts at the hearth.",
        variant: "display-sm",
      },
    },
    {
      content: [kit.picture(starterArtwork.oliveHearth, "A fire burning in a brick oven")],
      name: "Hearth photo",
    },
  );
  kit.row(
    {},
    {
      anchor: "visit",
      content: [
        kit.group({ layout: "row" }, [
          visit("Hours", "Tuesday to Sunday, 12:00 – 22:00", "Closed Monday"),
          visit("Find us", "12 Example Street, Old Town", "Two minutes from the market"),
          visit("Book", "Opens your own reservation service", "Add the link to your booking page."),
        ]),
      ],
      header: { title: "Come in", variant: "display-sm" },
    },
  );
  return kit.page("Home", { theme });
}

export function oliveEmberMenu(): PageForgePageDraft {
  const kit = designKit(41);
  kit.row(
    {},
    {
      alignment: "center",
      header: {
        description:
          "Served Tuesday to Sunday. V vegetarian · GF gluten free · prices include service.",
        title: "Menu",
        variant: "display-lg",
      },
    },
  );
  kit.row(
    { width: "reading" },
    dishes([
      {
        items: [
          dish("Olives, orange, fennel seed", 5, "V · GF"),
          dish("Burnt leek, hazelnut", 11, "V · GF"),
          dish("Anchovy toast", 8),
        ],
        name: "Small plates",
      },
      {
        items: [
          dish("Wood-roast bream", 24, "GF"),
          dish("Lamb shoulder for two", undefined, "GF"),
          dish("Half chicken, lemon, thyme", 21, "GF"),
        ],
        name: "From the fire",
      },
      {
        items: [dish("Hand-cut pappardelle", 18), dish("Ricotta gnocchi, sage", 16, "V")],
        name: "Pasta",
      },
      {
        items: [dish("Charred plums, bay cream", 9, "V"), dish("Olive oil cake", undefined, "V")],
        name: "Sweet",
      },
    ]),
  );
  kit.row(
    { backgroundAssetId: starterArtwork.oliveHearth.id, minHeight: 360, width: "bleed" },
    { name: "Hearth photo" },
  );
  return kit.page("Menu", { theme });
}
