import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import type { PageForgeReview } from "@internal/types";

import { ReleaseReviewView } from "./ReleaseReviewView";

const home = {
  audience: "public",
  id: "home",
  included: true,
  revision: 1,
  slug: "home",
  title: "Home",
  visible: true,
} as const;
const menu = { ...home, builderRevision: 4, id: "menu", slug: "menu", title: "Menu" };
const draft: PageForgeReview = {
  active: null,
  collections: [],
  handle: "olive-kitchen",
  history: [],
  livePages: [],
  liveTranslations: [],
  pages: [home, menu],
  samples: [],
  settings: {
    homePageId: "home",
    navigation: ["menu"],
    schemaVersion: 1,
    theme: "system",
    title: "Olive Kitchen",
  },
  token: "1".repeat(32),
  unapprovedImages: 0,
};
const live: PageForgeReview = {
  ...draft,
  active: "current",
  history: [
    { createdAt: "2026-12-20", id: "current", number: 2 },
    { createdAt: "2026-12-18", id: "previous", number: 1 },
  ],
  livePages: [
    { changed: false, id: "home", path: "", title: "Home" },
    { changed: true, id: "menu", path: "menu", title: "Menu" },
  ],
};

const meta = {
  args: { change: fn(async () => {}), review: draft, siteId: "olive" },
  component: ReleaseReviewView,
} satisfies Meta<typeof ReleaseReviewView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPublication: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Publish reviewed draft" }));
    await expect(args.change).toHaveBeenCalledOnce();
  },
};
export const SampleContent: Story = {
  args: { review: { ...draft, sampleFooter: true, samples: ["Home", "Home", "Menu"] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/starter content remains on Home, Menu/)).toBeVisible();
    await expect(canvas.getByText(/footer still shows sample details/)).toBeVisible();
  },
};
export const ThingsToFix: Story = {
  args: { checks: { home: ["imageDescription", "placeholder", "heading", "heavyImage"] } },
};

export const Live: Story = { args: { result: "publish", review: live } };
export const Restored: Story = {
  args: { locale: "tr", result: "restore", review: { ...live, active: "previous" } },
};
export const Withdrawn: Story = {
  args: { result: "withdraw", review: { ...draft, history: live.history } },
};
export const PendingRemoval: Story = {
  args: {
    review: { ...live, pages: [home, { ...menu, audience: "private", liveAudience: "public" }] },
  },
};
export const MissingPageAccess: Story = {
  args: { review: { ...live, pages: [{ ...home, audience: undefined, included: undefined }] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Publish reviewed draft" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Restore release 1" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Withdraw live site" })).toBeEnabled();
  },
};
export const Empty: Story = { args: { review: { ...draft, handle: null, pages: [] } } };
export const Blocked: Story = {
  args: {
    result: "stale",
    review: {
      ...live,
      pages: [
        { ...home, unavailableLinks: true },
        { ...menu, stale: true },
      ],
      unapprovedImages: 1,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Publish reviewed draft" })).toBeDisabled();
    await expect(canvas.getByRole("alert")).toBeVisible();
  },
};
