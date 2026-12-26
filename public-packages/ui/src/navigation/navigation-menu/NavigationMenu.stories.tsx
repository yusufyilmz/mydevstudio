import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  BookOpen,
  Boxes,
  Compass,
  Heart,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Puzzle,
  Rocket,
  Settings,
  ShoppingBag,
  Tag,
  TrendingUp,
  Wand2,
} from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import { expect, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Background } from "../../layout/background";
import { Eyebrow } from "../../typography/eyebrow";
import { MenuItems, type MenuItemsItem } from "./MenuItems";
import { NavigationMenu } from "./NavigationMenu";
import { NavigationMenuDestination } from "./NavigationMenuDestination";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const navigationMenuStory = {
  args: { "aria-label": "Main", viewport: true },
  decorators: [
    (Story) => (
      <div className="p-s">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof NavigationMenu>;

const meta = {
  component: NavigationMenu,
  subcomponents: {
    MenuItems,
    NavigationMenuDestination,
    NavigationMenuNavbarItem,
    NavigationMenuPanel,
  },
  tags: ["autodocs"],
  title: "UI/Navigation/Navigation Menu",
} satisfies Meta<typeof NavigationMenu>;

export default meta;

type NavigationMenuStory = StoryObj<
  typeof navigationMenuStory & { component: typeof NavigationMenu }
>;

const build = [
  { description: "Start with a complete page.", icon: <LayoutTemplate />, title: "Templates" },
  { description: "Add a section to any page.", icon: <Layers />, title: "Sections" },
  { description: "Browse the shared UI library.", icon: <Boxes />, title: "Components" },
  { description: "See how components fit together.", icon: <Puzzle />, title: "Patterns" },
];

const resources = [
  { description: "Go from idea to your first page.", icon: <Rocket />, title: "Getting started" },
  { description: "Guides and practical examples.", icon: <BookOpen />, title: "Documentation" },
  { description: "Explore what others are making.", icon: <Compass />, title: "Showcase" },
  { description: "The latest additions to the studio.", icon: <Wand2 />, title: "What’s new" },
];

const slug = (title: string) => `#${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;

function ExplorePanel() {
  return (
    <NavigationMenuPanel className="w-[60rem] lg:grid-cols-[20fr_17fr_17fr] lg:gap-x-(--spacing-lg) lg:[&>*]:px-0">
      <div className="flex flex-col gap-s">
        <Eyebrow className="px-sm pb-(--spacing-s) font-sans text-xs leading-normal tracking-widest text-muted-foreground">
          Build
        </Eyebrow>
        {build.map((item) => (
          <NavigationMenuDestination {...item} href={slug(item.title)} key={item.title} />
        ))}
      </div>
      <div className="flex flex-col gap-s border-e-0">
        <Eyebrow className="px-sm pb-(--spacing-s) font-sans text-xs leading-normal tracking-widest text-muted-foreground">
          Resources
        </Eyebrow>
        {resources.map((item) => (
          <NavigationMenuDestination
            {...item}
            href={slug(item.title)}
            key={item.title}
            presentation="quiet"
          />
        ))}
      </div>
      <div className="flex min-h-100">
        <Card className="flex-1 overflow-hidden" layout="custom" type="subtle">
          <Background
            className="flex flex-1 flex-col gap-md p-sm sm:p-lg [&>[data-layer=effect]]:opacity-65"
            effect="orbs"
            surface="muted"
          >
            <Eyebrow className="font-sans text-xs leading-normal tracking-widest text-muted-foreground">
              Start building
            </Eyebrow>
            <LayoutTemplate aria-hidden="true" className="size-8 text-primary" strokeWidth={1.5} />
            <p className="text-2xl leading-tight font-semibold text-foreground">
              Start with a template.
            </p>
            <p className="text-sm text-muted-foreground">
              A starting point for your portfolio, store or workspace.
            </p>
            <div className="mt-auto flex flex-col gap-sm pt-md text-center">
              <Button className="min-h-11 h-auto whitespace-normal">Browse templates</Button>
              <p className="text-xs text-muted-foreground">Every detail is editable.</p>
            </div>
          </Background>
        </Card>
      </div>
    </NavigationMenuPanel>
  );
}

export const Default: NavigationMenuStory = {
  ...navigationMenuStory,
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuNavbarItem label="Overview" value="overview" />
      <NavigationMenuNavbarItem active label="Explore" showChevron value="explore">
        <ExplorePanel />
      </NavigationMenuNavbarItem>
      <NavigationMenuNavbarItem label="Docs" value="docs" />
    </NavigationMenu>
  ),
};

export const OpenPanel: NavigationMenuStory = {
  ...navigationMenuStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Explore" }));
    // The panel fades in, so it reads as hidden for the first frame.
    const first = await canvas.findByRole("link", { name: /Templates/ });
    await waitFor(() => expect(first).toBeVisible());
    const panel = first.closest('[data-slot="navigation-menu-panel"]');
    if (!panel) throw new Error("Missing open menu panel");
    const effect = panel.querySelector('[data-background-effect="orbs"]');
    if (!effect) throw new Error("Missing featured card artwork");
    await expect(effect.closest('[data-slot="card"]')).toHaveClass("shadow-md");
    await expect(getComputedStyle(effect).opacity).toBe("0.65");
    const action = canvas.getByRole("button", { name: "Browse templates" });
    await expect(action.scrollWidth).toBeLessThanOrEqual(action.clientWidth + 1);
    await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth + 1);
    const viewport = panel.closest('[data-slot="navigation-menu-viewport"]');
    if (!viewport) throw new Error("Missing menu viewport");
    await expect(getComputedStyle(panel).boxShadow).not.toContain("8px 16px");
    await expect(getComputedStyle(viewport).boxShadow).toContain("8px 16px");
  },
  render: Default.render,
};

export const InlinePanels: NavigationMenuStory = {
  ...navigationMenuStory,
  args: { ...navigationMenuStory.args, viewport: false },
  render: Default.render,
};

function MenuExample({ viewport }: { viewport: boolean }) {
  return (
    <div className="min-h-48">
      <NavigationMenu
        aria-label={viewport ? "Shared viewport menu" : "Inline menu"}
        viewport={viewport}
      >
        <NavigationMenuNavbarItem label="Overview" value="overview" />
        <NavigationMenuNavbarItem active label="Explore" showChevron value="explore">
          <NavigationMenuPanel>
            <div className="flex flex-col gap-xs">
              {build.slice(0, 2).map((item) => (
                <NavigationMenuDestination {...item} href={slug(item.title)} key={item.title} />
              ))}
            </div>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
        <NavigationMenuNavbarItem label="Docs" value="docs" />
      </NavigationMenu>
    </div>
  );
}

export const AllVariants: NavigationMenuStory = {
  ...navigationMenuStory,
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("navigation", { name: "Shared viewport menu" });
    const trigger = within(menu).getByRole("button", { name: "Explore" });
    await userEvent.click(trigger);
    const first = await canvas.findByRole("link", { name: /Templates/ });
    const viewport = first.closest('[data-slot="navigation-menu-viewport"]');
    if (!viewport) throw new Error("Missing shared viewport");
    await waitFor(() => expect(viewport).toBeVisible());
    // A genuinely tall panel must still scroll on short screens.
    if (viewport.scrollHeight <= Number.parseFloat(getComputedStyle(viewport).maxHeight)) {
      await expect(viewport.scrollHeight).toBe(viewport.clientHeight);
      await expect(viewport.scrollWidth).toBe(viewport.clientWidth);
    }
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
  },
  render: () => (
    <VariantGallery
      variants={[
        ["Shared viewport", <MenuExample key="shared-viewport" viewport />],
        ["Inline panel", <MenuExample key="inline-panel" viewport={false} />],
      ]}
    />
  ),
};

const menuItemsStory = {
  args: {
    "aria-label": "Portfolio sections",
    items: [
      { active: true, href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#skills", label: "Skills" },
      { href: "#education", label: "Education" },
      { href: "#testimonials", label: "Testimonials" },
    ],
    layout: "horizontal",
  },
  parameters: { layout: "padded" },
  render: (args) => <MenuItems {...args} />,
} satisfies Meta<typeof MenuItems>;

type MenuItemsStory = StoryObj<typeof menuItemsStory & { component: typeof MenuItems }>;

export const MenuItemsHorizontal: MenuItemsStory = {
  ...menuItemsStory,
};

export const MenuItemsVertical: MenuItemsStory = {
  ...menuItemsStory,
  args: { ...menuItemsStory.args, layout: "vertical" },
};

const accountViews: MenuItemsItem[] = [
  { href: "#overview", icon: <LayoutGrid />, label: "Genel bakış", shortLabel: "Genel" },
  { href: "#bids", icon: <TrendingUp />, label: "Tekliflerim", shortLabel: "Teklifler" },
  {
    active: true,
    href: "#purchases",
    icon: <ShoppingBag />,
    label: "Alışverişlerim",
    shortLabel: "Alışveriş",
  },
  { href: "#sales", icon: <Tag />, label: "Satışlarım", shortLabel: "Satışlar" },
  { href: "#saved", icon: <Heart />, label: "Kaydettiklerim", shortLabel: "Kayıtlar" },
  { href: "#settings", icon: <Settings />, label: "Ayarlar" },
];

const tabPositions = (tabs: HTMLElement[], edge: "left" | "top") =>
  new Set(tabs.map((tab) => Math.round(tab.getBoundingClientRect()[edge]))).size;

export const MenuItemsTabs: MenuItemsStory = {
  ...menuItemsStory,
  args: { "aria-label": "Account views", items: accountViews, layout: "tabs" },
  play: async ({ canvas, userEvent }) => {
    const tabs = canvas.getAllByRole("link");
    // One row needs a 56rem container; narrower previews stack the tabs.
    const oneRow = canvas.getByRole("navigation").clientWidth >= 896;
    await expect(tabPositions(tabs, "top")).toBe(oneRow ? 1 : 2);
    await expect(new Set(tabs.map((tab) => Math.round(tab.offsetWidth))).size).toBe(1);
    await expect(canvas.getByRole("link", { name: /^Alışveriş/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await userEvent.tab();
    await expect(tabs[0]).toHaveFocus();
  },
};

/** Narrow containers stack the icon over the short label, three to a row. */
export const MenuItemsTabsNarrow: MenuItemsStory = {
  ...MenuItemsTabs,
  decorators: [
    (Story) => (
      <div className="w-[21.375rem]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const tabs = canvas.getAllByRole("link");
    await expect(tabPositions(tabs, "top")).toBe(2);
    await expect(tabPositions(tabs, "left")).toBe(3);
    await expect(canvas.getByRole("link", { name: "Alışveriş" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    for (const tab of tabs) {
      await expect(tab.offsetHeight).toBeGreaterThanOrEqual(44);
      await expect(tab.scrollWidth).toBeLessThanOrEqual(tab.clientWidth);
    }
  },
};

export const MenuItemsAllVariants: MenuItemsStory = {
  ...menuItemsStory,
  parameters: { ...menuItemsStory.parameters, layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Horizontal",
          <MenuItems key="horizontal" {...args} aria-label="Horizontal portfolio sections" />,
        ],
        [
          "Vertical",
          <MenuItems
            key="vertical"
            {...args}
            aria-label="Vertical portfolio sections"
            layout="vertical"
          />,
        ],
        [
          "Tabs",
          <MenuItems aria-label="Account views" items={accountViews} key="tabs" layout="tabs" />,
        ],
      ]}
      wide
    />
  ),
};

const navigationMenuDestinationStory = {
  args: {
    description: "Start with a complete page.",
    href: "#templates",
    presentation: "prominent",
    title: "Templates",
  },
  render: (args) => (
    <NavigationMenu aria-label="Main" defaultValue="open" viewport={false}>
      <NavigationMenuNavbarItem label="Explore" value="open">
        <NavigationMenuPanel className="w-80">
          <NavigationMenuDestination {...args} />
        </NavigationMenuPanel>
      </NavigationMenuNavbarItem>
    </NavigationMenu>
  ),
} satisfies Meta<typeof NavigationMenuDestination>;

type NavigationMenuDestinationStory = StoryObj<
  typeof navigationMenuDestinationStory & { component: typeof NavigationMenuDestination }
>;

export const NavigationMenuDestinationProminent: NavigationMenuDestinationStory = {
  ...navigationMenuDestinationStory,
  play: async ({ canvas }) => {
    const panel = canvas
      .getByRole("link", { name: /Templates/ })
      .closest('[data-slot="navigation-menu-panel"]');
    if (!panel) throw new Error("Missing panel");
    // The panel must not shrink to the width of its trigger on small screens.
    const trigger = canvas.getByRole("button", { name: "Explore" });
    await expect(panel.clientWidth).toBeGreaterThan(trigger.offsetWidth * 2);
  },
};

export const NavigationMenuDestinationQuiet: NavigationMenuDestinationStory = {
  ...navigationMenuDestinationStory,
  args: { ...navigationMenuDestinationStory.args, presentation: "quiet" },
};

export const NavigationMenuDestinationAllVariants: NavigationMenuDestinationStory = {
  ...navigationMenuDestinationStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <NavigationMenuPrimitive.Root aria-label="Destination examples">
      <VariantGallery
        variants={[
          [
            "Prominent",
            <NavigationMenuDestination key="prominent" {...args} presentation="prominent" />,
          ],
          ["Quiet", <NavigationMenuDestination key="quiet" {...args} presentation="quiet" />],
        ]}
        wide
      />
    </NavigationMenuPrimitive.Root>
  ),
};

const navigationMenuNavbarItemStory = {
  args: { label: "Explore", showChevron: false, value: "explore" },
  render: (args) => (
    <NavigationMenu aria-label="Main">
      <NavigationMenuNavbarItem {...args} />
    </NavigationMenu>
  ),
} satisfies Meta<typeof NavigationMenuNavbarItem>;

type NavigationMenuNavbarItemStory = StoryObj<
  typeof navigationMenuNavbarItemStory & { component: typeof NavigationMenuNavbarItem }
>;

export const NavigationMenuNavbarItemDefault: NavigationMenuNavbarItemStory = {
  ...navigationMenuNavbarItemStory,
};

export const NavigationMenuNavbarItemActive: NavigationMenuNavbarItemStory = {
  ...navigationMenuNavbarItemStory,
  args: { ...navigationMenuNavbarItemStory.args, active: true },
};

export const NavigationMenuNavbarItemWithChevron: NavigationMenuNavbarItemStory = {
  ...navigationMenuNavbarItemStory,
  args: { ...navigationMenuNavbarItemStory.args, showChevron: true },
};

export const NavigationMenuNavbarItemAllVariants: NavigationMenuNavbarItemStory = {
  ...navigationMenuNavbarItemStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Default",
          <NavigationMenu aria-label="Default navigation item" key="default">
            <NavigationMenuNavbarItem {...args} value="default" />
          </NavigationMenu>,
        ],
        [
          "Active",
          <NavigationMenu aria-label="Active navigation item" key="active">
            <NavigationMenuNavbarItem {...args} active value="active" />
          </NavigationMenu>,
        ],
        [
          "With chevron",
          <NavigationMenu aria-label="Navigation item with chevron" key="with-chevron">
            <NavigationMenuNavbarItem {...args} showChevron value="chevron">
              <NavigationMenuPanel>Explore the UI library.</NavigationMenuPanel>
            </NavigationMenuNavbarItem>
          </NavigationMenu>,
        ],
      ]}
    />
  ),
};

const navigationMenuPanelStory = {
  parameters: { layout: "padded" },
  render: (args) => <NavigationMenuPanel {...args} />,
} satisfies Meta<typeof NavigationMenuPanel>;

type NavigationMenuPanelStory = StoryObj<
  typeof navigationMenuPanelStory & { component: typeof NavigationMenuPanel }
>;

const destinations = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Destinations</p>
    <NavigationMenuDestination
      description="Start with a complete page."
      href="#templates"
      title="Templates"
    />
  </div>
);

const navigationMenuPanelResources = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Resources</p>
    <NavigationMenuDestination
      description="Read the guides."
      href="#guides"
      presentation="quiet"
      title="Guides"
    />
  </div>
);

const featured = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Featured</p>
    <p className="text-sm text-foreground">Sample content for the featured column.</p>
  </div>
);

export const NavigationMenuPanelThreeColumns: NavigationMenuPanelStory = {
  ...navigationMenuPanelStory,
  render: (args) => (
    <NavigationMenuPrimitive.Root>
      <NavigationMenuPanel {...args}>
        {destinations}
        {navigationMenuPanelResources}
        {featured}
      </NavigationMenuPanel>
    </NavigationMenuPrimitive.Root>
  ),
};

export const NavigationMenuPanelAllVariants: NavigationMenuPanelStory = {
  ...navigationMenuPanelStory,
  render: (args) => (
    <NavigationMenuPrimitive.Root aria-label="Panel examples">
      <VariantGallery
        variants={[
          [
            "One column",
            <NavigationMenuPanel key="one-column" {...args}>
              {destinations}
            </NavigationMenuPanel>,
          ],
          [
            "Two columns",
            <NavigationMenuPanel key="two-columns" {...args}>
              {destinations}
              {navigationMenuPanelResources}
            </NavigationMenuPanel>,
          ],
          [
            "Three columns",
            <NavigationMenuPanel key="three-columns" {...args}>
              {destinations}
              {navigationMenuPanelResources}
              {featured}
            </NavigationMenuPanel>,
          ],
        ]}
        wide
      />
    </NavigationMenuPrimitive.Root>
  ),
};
