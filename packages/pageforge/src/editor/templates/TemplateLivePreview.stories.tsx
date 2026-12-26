import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageForgeStarters, starterPageContent } from "../../catalog/templates/templates";
import { TemplateLivePreview } from "./TemplateLivePreview";

const starter = pageForgeStarters.find(({ id }) => id === "restaurant-menu");
if (!starter) throw new Error("The restaurant starter is required for the preview story.");
const backHref = `/studio/sites/templates?starter=${starter.id}`;

const meta = {
  args: {
    backHref,
    footer: starter.footer,
    label: starter.label,
    look: starter.look,
    pages: starter.pages.map((page) => ({
      content: starterPageContent(page),
      id: page.id,
      key: page.key,
    })),
    siteName: starter.siteName,
  },
  component: TemplateLivePreview,
  id: "apps-mystudio-views-pageforge-template-live-preview",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=679-6154",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  tags: ["autodocs"],
  title: "PageForge/Templates/Template Live Preview",
} satisfies Meta<typeof TemplateLivePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

function followPreviewFragment(link: HTMLElement) {
  const fragment = link.getAttribute("href");
  if (!fragment?.startsWith("#")) throw new Error("Expected a preview link to a page fragment.");
  // Keep the Storybook test runner on its current document while notifying the preview.
  window.history.replaceState(window.history.state, "", fragment);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export const RestaurantMenu: Story = {
  play: async ({ canvas, userEvent }) => {
    const preview = canvas.getByRole("region", { name: "Template preview" });
    const phone = canvas.getByRole("button", { name: "Phone" });
    const dark = canvas.getByRole("button", { name: "Dark" });

    await userEvent.click(phone);
    await userEvent.click(dark);
    if (
      phone.getAttribute("aria-pressed") !== "true" ||
      preview.getBoundingClientRect().width > 375
    ) {
      throw new Error(
        `The phone control must constrain the canvas to 375px (width ${preview.getBoundingClientRect().width}, selected ${phone.getAttribute("aria-pressed")}).`,
      );
    }
    if (!preview.querySelector('[data-mode="dark"]')) {
      throw new Error("The dark choice must update the rendered starter appearance.");
    }

    followPreviewFragment(canvas.getByRole("link", { name: "See the menu" }));
    await canvas.findByRole("heading", { level: 2, name: "Menu" });
    if (!preview.querySelector('[data-mode="dark"]')) {
      throw new Error("Navigating between preview pages must preserve the selected appearance.");
    }
    followPreviewFragment(canvas.getByRole("link", { name: "Skip to content" }));
    await canvas.findByRole("heading", { level: 2, name: "Menu" });

    await userEvent.click(canvas.getByRole("button", { name: "Desktop" }));
    await userEvent.click(canvas.getByRole("button", { name: "Light" }));
    if (
      !preview.querySelector('[data-mode="light"]') ||
      preview.getBoundingClientRect().width <= 375
    ) {
      throw new Error("Returning to Desktop and Light must update the same canvas.");
    }
    if (
      canvas.getByRole("link", { name: "Back" }).getAttribute("href") !== backHref ||
      canvas.getByRole("link", { name: "Use template" }).getAttribute("href") !==
        `${backHref}#apply-template`
    ) {
      throw new Error("Preview actions must lead back to the same starter and its existing form.");
    }
  },
};
