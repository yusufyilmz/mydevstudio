import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createSection } from "../../document/sections";
import { SimpleSectionPanel } from "./SimpleSectionPanel";

const id = (n: number) => `10000000-0000-4000-8000-0000000000${n}`;

const heading = createSection(id(41));
heading.document.header = { description: "Cooked over fire.", title: "Come in" };

const cards = createSection(id(42));
cards.document.header = { title: "This week" };
cards.document.content = [
  {
    children: [43, 44, 45].map((n) => ({ id: id(n), kind: "card" as const, title: `Dish ${n}` })),
    id: id(46),
    kind: "group",
    layout: "row",
  },
];

const meta = {
  args: {
    more: fn(),
    preview: fn(),
    revision: 1,
    section: heading,
    setVisible: fn(),
    visible: true,
  },
  component: SimpleSectionPanel,
} satisfies Meta<typeof SimpleSectionPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HeadingLayouts: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Centred" }));
    await expect(args.preview).toHaveBeenCalledOnce();
  },
};
export const BlockLayouts: Story = {
  args: { section: cards },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("button", { name: "Side by side" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Grid" }));
    await expect(args.preview).toHaveBeenCalledOnce();
  },
};
export const NothingSelected: Story = { args: { section: undefined } };
