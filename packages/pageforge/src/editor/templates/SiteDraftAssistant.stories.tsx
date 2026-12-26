import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SiteDraftAssistant, type SiteDraftReview } from "./SiteDraftAssistant";

const review: SiteDraftReview = {
  missingFacts: ["Your email address", "The year you started"],
  pages: [
    { sections: 4, title: "Home" },
    { sections: 1, title: "Contact" },
  ],
  summary: "A short portfolio with your map work first.",
  ticket: "story",
};
const meta = {
  args: {
    actions: {
      create: fn(async () => ({ pageId: "page", path: "/studio" })),
      propose: fn(async () => review),
    },
    brief: "Mira Sato draws illustrated maps.",
    open: fn(),
  },
  component: SiteDraftAssistant,
} satisfies Meta<typeof SiteDraftAssistant>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoDescription: Story = {
  args: { brief: "" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Draft it with AI" })).toBeDisabled();
  },
};

export const Reviewed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Draft it with AI" }));
    await expect(await canvas.findByText(review.summary)).toBeVisible();
    await expect(canvas.getByText("Your email address")).toBeVisible();
  },
};

export const PlanFull: Story = {
  args: {
    actions: { create: fn(), propose: fn(async () => ({ error: "capacity" as const })) },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Draft it with AI" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("another site");
  },
};
