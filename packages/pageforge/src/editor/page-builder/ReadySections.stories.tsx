import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { pageForgeLookAppearance } from "../../catalog/templates/looks";
import { starterArtwork, starterArtworkUrl } from "../../catalog/templates/starter-artwork";
import { ReadySections } from "./ReadySections";

const pageId = "10000000-0000-4000-8000-000000000001";
const settings = {
  homePageId: pageId,
  navigation: [pageId],
  schemaVersion: 1 as const,
  theme: "light" as const,
  title: "Print shop",
};

const meta = {
  args: {
    add: fn(),
    assets: Object.values(starterArtwork)
      .slice(0, 6)
      .map(({ id, label }) => ({ bytes: 200, id, label, status: "approved" as const })),
    assetUrl: starterArtworkUrl,
    close: fn(),
    more: fn(),
    navigationLabels: { [pageId]: "Home" },
    page: { document: { groups: [], schemaVersion: 2, title: "Home" }, sections: [] },
    pageId,
    settings: { ...settings, appearance: pageForgeLookAppearance("warm") },
  },
  component: ReadySections,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ReadySections>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SiteTheme: Story = {
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const [first] = await body.findAllByRole("button", { name: /^Add / });
    if (!first) throw new Error("No ready section is offered");
    await userEvent.click(first);
    await expect(args.add).toHaveBeenCalledOnce();
  },
};
export const DarkTheme: Story = { args: { settings: { ...settings, theme: "dark" } } };
export const WithoutPhotos: Story = { args: { assets: [] } };
