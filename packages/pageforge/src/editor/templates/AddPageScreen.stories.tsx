import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { type AddPageIssue, AddPageLayouts, AddPageScreen } from "./AddPageScreen";
import { addPagePages, addPageSite } from "./starter-story-helpers";

const meta = {
  args: {
    action: fn(async (_previous: AddPageIssue | null, _form: FormData) => "save" as const),
    back: "/studio/sites",
    layout: "restaurant-menu.menu",
    pages: addPagePages,
    requestId: "10000000-0000-4000-8000-000000000011",
    site: addPageSite,
  },
  component: AddPageScreen,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AddPageScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Page title" })).toHaveValue("Menu");
  },
};

export const SaveFailed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create private page" }));
    await canvas.findByText(/could not save the page/);
  },
};

export const Turkish: Story = { args: { locale: "tr" } };

export const Layouts: Story = {
  render: ({ back, site }) => (
    <AddPageLayouts
      back={back}
      blankHref={`${back}?layout=blank`}
      layoutHref={(layout) => `${back}?layout=${layout}`}
      site={site}
    />
  ),
};
