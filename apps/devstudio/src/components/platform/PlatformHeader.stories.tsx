import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PlatformHeader } from "./PlatformHeader";

const meta = {
  args: { locale: "en" },
  component: PlatformHeader,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "App/Page Shell/Platform Header",
} satisfies Meta<typeof PlatformHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/login");
  },
};

export const SignedInHome: Story = {
  args: { homeAction: { href: "/studio", signedIn: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "My studio" })).toHaveAttribute(
      "href",
      "/studio",
    );
  },
};

export const Turkish: Story = { args: { locale: "tr" } };

export const OnSignInScreen: Story = {
  args: { hideAction: true },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link", { name: "Sign in" })).toBeNull();
  },
};
