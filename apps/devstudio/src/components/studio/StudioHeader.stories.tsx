import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StudioHeader } from "./StudioHeader";

const meta = {
  args: { links: [{ href: "/studio/sites", label: "Sites" }], locale: "en" },
  component: StudioHeader,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "App/Page Shell/Studio Header",
} satisfies Meta<typeof StudioHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithSites: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).toHaveAttribute("data-context", "studio");
  },
};

export const WithoutSiteBuilder: Story = { args: { links: [] } };

export const Turkish: Story = { args: { locale: "tr" } };
