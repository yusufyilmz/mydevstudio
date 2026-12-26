import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { type DescribePhoto, SimplePhotoText } from "./SimplePhotoText";

const section = pageForgeSectionDraftSchema.parse({
  document: {
    content: [
      {
        id: "20000000-0000-4000-8000-000000000002",
        kind: "media",
        media: { alt: "", assetId: "20000000-0000-4000-8000-000000000009", crop: "fit" },
      },
    ],
    kind: "composition",
    schemaVersion: 2,
  },
  id: "20000000-0000-4000-8000-000000000001",
});

const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"><rect width="4" height="3" fill="gray"/></svg>')}`;

const meta = {
  args: {
    assetUrl: () => picture,
    describe: fn<DescribePhoto>(async () => ({ description: "A map spread on a wooden table." })),
    onApply: fn(),
    section,
  },
  component: SimplePhotoText,
  parameters: { layout: "centered" },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.section);
    return (
      <SimplePhotoText
        {...args}
        onApply={(next) => {
          args.onApply(next);
          setCurrent(next);
        }}
        section={current}
      />
    );
  },
} satisfies Meta<typeof SimplePhotoText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Suggested: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Describe with AI" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Use description" }));
    await expect(canvas.getByLabelText("Photo description")).toHaveValue(
      "A map spread on a wooden table.",
    );
    await expect(args.onApply).toHaveBeenCalledOnce();
  },
};

export const ByHandOnly: Story = { args: { describe: undefined } };

export const AllowanceUsed: Story = {
  args: { describe: fn<DescribePhoto>(async () => ({ error: "quota" })) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Describe with AI" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("AI allowance");
  },
};
