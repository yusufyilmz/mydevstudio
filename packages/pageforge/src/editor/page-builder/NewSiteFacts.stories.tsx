import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { forgetNewSiteFacts, rememberNewSiteFacts } from "../shared/new-site-facts";
import { NewSiteFacts } from "./NewSiteFacts";

const meta = {
  args: { pageId: "story-new-site" },
  beforeEach: () => {
    rememberNewSiteFacts("story-new-site", ["Your email address", "The year you started"]);
    return () => forgetNewSiteFacts("story-new-site");
  },
  component: NewSiteFacts,
} satisfies Meta<typeof NewSiteFacts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Listed: Story = {
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Your email address")).toBeVisible();
  },
};

export const Dismissed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Dismiss" }));
    await expect(canvas.queryByText("Your email address")).toBeNull();
  },
};
