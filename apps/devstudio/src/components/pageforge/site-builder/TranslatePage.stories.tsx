import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { getMessages } from "@internal/config/i18n";

import { TranslatePage } from "./TranslatePage";

const meta = {
  args: {
    actions: {
      create: fn(async () => ({ pageId: "copy" })),
      propose: fn(async () => ({
        rows: [
          { from: "About us", to: "Hakkımızda" },
          { from: "Maps drawn by hand.", to: "Elle çizilmiş haritalar." },
        ],
        ticket: "story",
      })),
    },
    labels: getMessages("en").studio.languages.ai,
    language: "tr",
    open: fn(),
    siteId: "site",
    source: { id: "about", title: "About" },
  },
  component: TranslatePage,
} satisfies Meta<typeof TranslatePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reviewed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Translate About with AI" }));
    await expect(await canvas.findByText("Hakkımızda")).toBeVisible();
  },
};

export const NeedsSaving: Story = {
  args: {
    actions: { create: fn(), propose: fn(async () => ({ error: "changed" as const })) },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Translate About with AI" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Page design");
  },
};
