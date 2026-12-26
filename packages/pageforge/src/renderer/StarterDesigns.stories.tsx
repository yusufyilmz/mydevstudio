import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageForgeLookAppearance } from "../catalog/templates/looks";
import { starterArtwork, starterArtworkUrl } from "../catalog/templates/starter-artwork";
import { pageForgeStarters } from "../catalog/templates/templates";
import { PageDocument } from "./PageDocument";

function designOf(id: string, key = "intro") {
  const starter = pageForgeStarters.find((entry) => entry.id === id);
  const page = starter?.pages.find((entry) => entry.key === key);
  if (!starter?.look || !page?.design) throw new Error(`Starter ${id} has no designed ${key} page`);
  const appearance = pageForgeLookAppearance(starter.look);
  return {
    assets: Object.values(starterArtwork).map((art) => art.id),
    assetUrl: starterArtworkUrl,
    content: page.design,
    hrefForPage: (target: string) =>
      starter.pages.some((entry) => entry.id === target) ? `#${target}` : undefined,
    navigationLabels: Object.fromEntries(
      starter.pages.map((entry) => [entry.id, entry.document.title]),
    ),
    pageId: page.id,
    settings: {
      appearance,
      footer: starter.footer,
      homePageId: starter.pages[0]?.id ?? null,
      navigation: starter.pages.map((entry) => entry.id),
      schemaVersion: 1 as const,
      theme: "light" as const,
      title: starter.siteName ?? starter.label,
    },
  };
}

const meta = {
  args: designOf("restaurant-menu"),
  component: PageDocument,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageDocument>;
export default meta;
type Story = StoryObj<typeof meta>;

export const RestaurantHome: Story = {};
export const RestaurantMenu: Story = { args: designOf("restaurant-menu", "menu") };
export const PortfolioHome: Story = { args: designOf("portfolio") };
export const PortfolioContact: Story = { args: designOf("portfolio", "contact") };
export const Services: Story = { args: designOf("local-service") };
