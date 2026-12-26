import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SiteLookAssistant, type SiteLookSuggestion } from "./SiteLookAssistant";

const suggestion: SiteLookSuggestion = {
  brand: "aqua",
  expected: "copper",
  look: "calm",
  summary: "A quiet blue suits a studio near the sea.",
};
const meta = {
  args: {
    actions: { apply: fn(async () => "saved" as const), propose: fn(async () => suggestion) },
    onSaved: fn(),
    theme: { brand: "copper" },
  },
  component: SiteLookAssistant,
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SiteLookAssistant>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Suggest a look" })).toBeDisabled();
  },
};

export const Suggested: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the feeling you want" }),
      "Calm, like the sea",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Suggest a look" }));
    await expect(await canvas.findByText(suggestion.summary)).toBeVisible();
    await expect(canvas.getByText("Calm")).toBeVisible();
  },
};

export const Saved: Story = {
  play: async (context) => {
    await Suggested.play?.(context);
    const { args, canvas, userEvent } = context;
    await userEvent.click(canvas.getByRole("button", { name: "Use this look" }));
    await expect(await canvas.findByRole("status")).toHaveTextContent("Look saved.");
    await expect(args.onSaved).toHaveBeenCalledWith("aqua");
  },
};

export const AllowanceUsed: Story = {
  args: {
    actions: {
      apply: fn(async () => "failed" as const),
      propose: fn(async () => ({ error: "quota" as const })),
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the feeling you want" }),
      "Calm",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Suggest a look" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("AI allowance");
  },
};
