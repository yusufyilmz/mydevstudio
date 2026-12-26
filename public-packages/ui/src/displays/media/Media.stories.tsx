import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { GroupedVariantGallery } from "../../__mocks__/VariantGallery";
import { Media } from "./Media";

const meta = {
  args: { imageUrl: "/examples/atlas-interface.svg", title: "Atlas fixture" },
  component: Media,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[22.5rem]">
      <Media {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Displays/Media",
} satisfies Meta<typeof Media>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PriorityCover: Story = {
  args: { className: "aspect-video", presentation: "cover", priority: true },
  play: async ({ canvas }) => {
    const image = canvas.getByRole("img");
    await expect(image).not.toHaveAttribute("loading", "lazy");
    await expect(image).toHaveAttribute("fetchpriority", "high");
  },
};

export const ResizedCover: Story = {
  args: {
    className: "aspect-video",
    presentation: "cover",
    sizes: "(max-width: 22.5rem) 100vw, 22.5rem",
  },
  play: async ({ args, canvas }) => {
    const image = canvas.getByRole("img");
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("sizes", args.sizes);
  },
};

export const Cover: Story = {
  play: async ({ canvas }) => {
    const image = canvas.getByRole("img");
    const card = image.closest('[data-slot="media"]');
    if (!card) throw new Error("Missing Media surface");
    await expect(getComputedStyle(card).boxShadow).toContain("5px 10px");
    const inset = image.getBoundingClientRect().x - card.getBoundingClientRect().x;
    const spacing = Number.parseFloat(getComputedStyle(card).getPropertyValue("--spacing-md"));
    await expect(inset).toBeCloseTo(
      spacing * Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
      0,
    );
  },
};

export const CoverHover: Story = {
  play: async ({ canvas }) => {
    const image = canvas.getByRole("img");
    const style = getComputedStyle(image);
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      style.getPropertyValue("--motion-scale").trim() === "0" ||
      style.getPropertyValue("--motion-decor").trim() === "0";
    if (reduced) {
      await expect(["none", "1"]).toContain(style.scale);
    } else {
      await waitFor(() => expect(style.scale).toBe("1.06"));
      await expect(style.transitionDuration).toBe("0.2s");
    }
  },
  render: (args) => (
    <div className="max-w-[22.5rem]">
      <Media {...args} data-state="cover-hover" />
    </div>
  ),
};

export const CoverReducedMotion: Story = {
  ...CoverHover,
  globals: { motion: "reduced" },
};

export const WithCaption: Story = {
  args: { caption: "A closer look at the work." },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("A closer look at the work.")).toBeVisible();
    await expect(canvasElement.querySelector("figure")).not.toBeNull();
  },
};

export const ImageError: Story = {
  args: { imageUrl: "/missing-cover-for-storybook.jpg", title: "Ridgeline portfolio" },
};

export const TranslatedImageError: Story = {
  args: {
    imageUrl: "/missing-cover-for-storybook.jpg",
    title: "Antika saat",
    unavailableLabel: "Görsel yüklenemedi",
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("status")).toHaveTextContent("Görsel yüklenemedi");
  },
};

export const VideoConsent: Story = {
  args: { imageUrl: undefined, title: "Example project video", youtubeId: "dQw4w9WgXcQ" },
};

export const VideoLoaded: Story = {
  args: { imageUrl: undefined, title: "Example project video", youtubeId: "dQw4w9WgXcQ" },
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Load YouTube video: Example project video" }),
    );
    const player = canvasElement.querySelector("iframe");
    const frame = player?.closest('[data-slot="media"]');
    if (!frame) throw new Error("Missing player or Media surface");
    await expect(getComputedStyle(frame).boxShadow).toContain("5px 10px");
    const unload = canvas.getByRole("button", { name: "Unload video" });
    await expect(getComputedStyle(unload).minHeight).toBe("36px");
    await expect(unload).toHaveFocus();
  },
};

export const SourceLink: Story = {
  args: {
    caption: "Posted on Instagram.",
    imageUrl: undefined,
    sourceUrl: "https://www.instagram.com/p/ABC123/",
    title: "Ridgeline portfolio",
  },
};

export const Unavailable: Story = {
  args: { imageUrl: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Media unavailable");
  },
};

export const CustomMedia: Story = {
  args: {
    caption: "Any media can sit inside, such as a video player.",
    children: (
      <div className="grid aspect-video place-items-center rounded-2xl border border-border bg-muted text-muted-foreground">
        Custom media
      </div>
    ),
    imageUrl: undefined,
    title: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Custom media")).toBeVisible();
    await expect(canvas.queryByRole("status")).toBeNull();
  },
};

export const NativeVideo: Story = {
  args: {
    caption: "A walkthrough of the studio.",
    imageUrl: undefined,
    title: "Studio walkthrough",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByLabelText("Studio walkthrough")).toBeVisible();
    await expect(canvasElement.querySelector("video")).toHaveAttribute("controls");
  },
  render: ({ caption, title = "Studio walkthrough" }) => (
    <div className="max-w-[22.5rem]">
      <Media caption={caption} title={title} videoUrl="/walkthrough.mp4" />
    </div>
  ),
};

const portfolio = {
  details: {
    description: "A personal portfolio with projects and a CV.",
    label: "Portfolio",
    link: { href: "https://mydevstudio.vercel.app/yusufyilmz", label: "View a portfolio" },
    title: "Ideas made real.",
  },
  imageUrl: "/examples/orbit-brand.svg",
  title: "Orbit brand study",
} as const;

export const PortfolioPreview: Story = {
  args: portfolio,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: portfolio.title })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: portfolio.details.title })).toBeVisible();
    await expect(canvas.getByRole("link", { name: portfolio.details.link.label })).toHaveAttribute(
      "href",
      portfolio.details.link.href,
    );
  },
  render: (args) => (
    <div className="max-w-[54rem]">
      <Media {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  play: async ({ canvasElement }) => {
    const frames = canvasElement.querySelectorAll('[data-slot="media"]');
    await expect(frames.length).toBeGreaterThan(0);
    for (const frame of frames) {
      await expect(getComputedStyle(frame).boxShadow).toContain("5px 10px");
    }
  },
  render: () => (
    <div className="grid min-w-0 grid-cols-1 gap-lg">
      <section aria-label="Portfolio preview" className="grid min-w-0 max-w-[54rem] gap-sm">
        <h2 className="text-xl font-semibold">Portfolio preview</h2>
        <Media {...portfolio} />
      </section>
      <GroupedVariantGallery
        groups={[
          [
            "Covers and captions",
            [
              ["Cover", <Media key="cover" {...meta.args} />],
              [
                "Cover · hover",
                <Media key="cover-hover" {...meta.args} data-state="cover-hover" />,
              ],
              ["Caption", <Media key="caption" {...meta.args} caption="Atlas interface study." />],
            ],
          ],
          [
            "Video",
            [
              [
                "Video consent and playback",
                <Media
                  key="video-consent-and-playback"
                  title="Studio tour"
                  youtubeId="dQw4w9WgXcQ"
                />,
              ],
              [
                "Native video",
                <Media
                  imageUrl={portfolio.imageUrl}
                  key="native-video"
                  title="Studio walkthrough"
                  videoUrl="/walkthrough.mp4"
                />,
              ],
            ],
          ],
          [
            "Source links",
            [
              [
                "Social link",
                <Media
                  key="social-link"
                  sourceUrl="https://www.instagram.com/p/ABC123/"
                  title="Ridgeline portfolio"
                />,
              ],
            ],
          ],
          [
            "Fallbacks",
            [
              [
                "Image error",
                <Media
                  imageUrl="/missing-cover-for-storybook.jpg"
                  key="image-error"
                  title="Ridgeline portfolio"
                />,
              ],
              ["Unavailable", <Media key="unavailable" title="This project is offline." />],
            ],
          ],
          [
            "Custom media",
            [
              [
                "Custom media",
                <Media caption="Brand palette" key="custom-media">
                  <div
                    aria-label="Primary, accent and muted colours"
                    className="grid aspect-video grid-cols-3 overflow-hidden rounded-2xl"
                    role="img"
                  >
                    <div className="bg-primary" />
                    <div className="bg-accent" />
                    <div className="bg-muted" />
                  </div>
                </Media>,
              ],
            ],
          ],
        ]}
      />
    </div>
  ),
};
