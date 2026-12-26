import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { CreateSiteScreen } from "./CreateSiteScreen";

const meta = {
  args: {
    action: fn(async () => ({ title: "" })),
    owner: "story",
    requestId: "10000000-0000-4000-8000-000000000009",
    sitesPath: "/studio/sites",
  },
  beforeEach: () => window.sessionStorage.removeItem("pageforge.start.story"),
  component: CreateSiteScreen,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof CreateSiteScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Turkish: Story = {
  args: { locale: "tr" },
};

export const SuggestsADesign: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe your site" }),
      "a menu for our restaurant",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Suggest a start" }));
    const suggestions = canvas.getByRole("region", { name: "Suggested for you" });
    await expect(suggestions.querySelector("a")?.getAttribute("href")).toContain(
      "starter=restaurant-menu&editor=simple",
    );
  },
};

export const NoMatch: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Describe your site" }), "zzzz qqqq");
    await userEvent.click(canvas.getByRole("button", { name: "Suggest a start" }));
    await canvas.findByText(/No design matches yet/);
  },
};

export const BlankDraft: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Start with a blank page" }),
      "Seasonal menu",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Create private draft" }));
    await expect(args.action).toHaveBeenCalledTimes(1);
  },
};

export const FilteredByCategory: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Business" }));
    await expect(
      canvas.getByRole("button", { name: "Business" }).getAttribute("aria-pressed"),
    ).toBe("true");
  },
};

export const UnfinishedSetup: Story = {
  beforeEach: () =>
    window.sessionStorage.setItem(
      "pageforge.start.story",
      JSON.stringify({
        handle: "",
        look: "warm",
        pages: ["intro", "menu"],
        starter: "restaurant-menu",
        title: "Fictional Table",
      }),
    ),
  play: async ({ canvas }) => {
    await canvas.findByRole("link", { name: "Resume" });
  },
};
