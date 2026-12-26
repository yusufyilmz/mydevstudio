# Sections, layout and typography

Read this to compose a page band, arrange content or set text. Defaults are in **bold**. Paths are subpaths of `@mystudio/ui`. For the page frame, its header, width and effects use the `developing-page` skill.

## Contents

- [Build a section](#build-a-section)
- [Section parts](#section-parts)
- [Layout components](#layout-components)
- [Typography](#typography)
- [Rules](#rules)

## Build a section

`Section` renders its slots in this order: `background` (behind), `header`, `cover`, children, `footer`.

```tsx
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { CollectionGrid } from "@mystudio/ui/collection-grid";
import { Section } from "@mystudio/ui/section";
import { SectionBackground } from "@mystudio/ui/section-background";
import { SectionFooter } from "@mystudio/ui/section-footer";
import { SectionHeader } from "@mystudio/ui/section-header";

export function Services() {
  return (
    <Section
      aria-labelledby="services-title"
      background={<SectionBackground className="absolute inset-0" preset="mesh" />}
      footer={
        <SectionFooter
          actions={<Button href="/contact">Get in touch</Button>}
          supportingText="Not sure where to start?"
        />
      }
      header={
        <SectionHeader
          description="Three ways to work together."
          eyebrow="Services"
          id="services-title"
          level={2}
          title="What we do"
        />
      }
    >
      <CollectionGrid>
        <Card description="Pages that load fast." title="Websites" />
        <Card description="One clear identity." title="Branding" />
        <Card description="Help after launch." title="Support" />
      </CollectionGrid>
    </Section>
  );
}
```

| `Section` `layout` | Width                                  | Use for                           |
| ------------------ | -------------------------------------- | --------------------------------- |
| **contained**      | 75rem, centered, padded                | Most sections                     |
| `compact`          | Full, less padding                     | Dense app screens                 |
| `reading`          | 47.5rem                                | Articles and long text            |
| `bleed`            | Full, most padding                     | Color bands and wide media        |
| `landing`          | `--landing-width` (1200px), 5rem below | Marketing pages                   |
| `custom`           | None                                   | The caller sets width and spacing |

`landing` sets no gap or top padding, so space its children yourself. Set `--landing-width` on an ancestor to change its width.

## Section parts

| Component | Import | Use | Main props |
| --- | --- | --- | --- |
| `SectionHeader` | `/section-header` | A heading with actions | Everything of `SectionHeading`, `actions`, `layout` **stacked**, inline, compact |
| `SectionHeading` | `/section-heading` | A heading without a wrapper for actions | `id`, `title` and `level` (1 to 3) are required. `eyebrow`, `description`, `accent`, `variant`, `textEffect`, `stat` |
| `SectionContent` | `/section-content` | A column of blocks in reading order | Standard `div` props |
| `SectionFooter` | `/section-footer` | The next step | `supportingText`, `actions`, `links`, `showDivider` (on), `layout` **inline**, stacked |
| `SectionBackground` | `/section-background` | Decoration behind a section | `preset` aurora, editorial, grid, mesh, spotlight, **transparent** |
| `SectionCard` | `/section-card` | A `Card` in its own `<section>` | `Card` props except `layout` |
| `CollectionGrid` | `/collection-grid` | Equal columns | `columns` 1, 2, **3**, 4. Always one column on phones |
| `ContentGroup` | `/content-group` | Related blocks | `layout` **stack**, row, grid, split (1:2), masonry |
| `SplitLayout` | `/split-layout` | Side content beside main content | `aside`, `layout` **aside-left**, aside-right, stacked. `aside` comes first on phones |

`SectionHeading` `variant` is standard by default. `display-sm`, `display` and `display-lg` grow the title, `theme-accent` colors it, `library` and `library-stat` are editorial, and `landing` is for marketing pages. `stat` works with `library-stat`. `accent` adds a second, colored line.

The package has more section views, such as `SectionFrame`, `SectionTabs`, `SectionAccordion`, `SectionCarousel` and `SectionCollection`. They have no public path, so an app cannot import them. Use these instead:

| Need | Use |
| --- | --- |
| Tabs, accordion or carousel from data | `ContentTabs` `/content-tabs`, `AccordionCollection` `/accordion-collection`, `ContentCarousel` `/content-carousel` |
| One list that can switch between views | `ItemCollections` `/item-collections` |
| A finished section for one subject | `/sections/…`. Search the [catalog](CATALOG.md) |

## Layout components

| Component | Import | Use | Main props |
| --- | --- | --- | --- |
| `Flex` | `/flex` | A row or column with theme gaps | `direction`, `gap` and `padding` none to xl, `align`, `justify`, `center`, `wrap`, `background`, `border`, `radius`, `shadow`, `as` |
| `Paper` | `/paper` | A titled panel | `title`, `titleLevel` 2 to 6, `showAccent` (on), `enhancedSurface`, `glass`, `highlight` |
| `AspectRatio` | `/aspect-ratio` | Media that must not shift the page | `ratio` 16:9, 4:3, 1:1 |
| `ScrollArea` | `/scroll-area` | A region that scrolls vertically | `viewportLabel`. Set a height with `className` |
| `Separator` | `/separator` | A line between groups | `orientation`, `decorative` (on). Set `false` when it separates distinct content |
| `Resizable` | `/resizable` | Two panels with a draggable divider | `first`, `second` and `handleLabel` are required. `orientation`, `split`, `onLayoutChange` |
| `Background` | `/background` | Decoration behind a page or panel | See the `developing-page` skill |
| `StudioPage` | `/studio` | One app screen with its heading | `title`, `description`, `back`, `actions` |
| `PageHeader`, `PageFooter` | `/header`, `/footer` | The site's header and footer | See the `developing-page` skill |
| `ErrorPage`, `NotFoundPage` | `/error-page`, `/not-found-page` | Error routes in Next.js | `labels`, `homeHref` |
| `PreviewToolbar` | `/preview-toolbar` | Device and light or dark switch above a preview | `device`, `appearance` and their change handlers |

`Paper` renders its title as plain text until you set `titleLevel`.

Choose `Flex` for a toolbar or row, `CollectionGrid` for equal items, `ContentGroup` for blocks in a section and `SplitLayout` for a sidebar. Plain Tailwind classes are fine for a one-off arrangement.

## Typography

| Component | Import | Use |
| --- | --- | --- |
| `PageHeading` | `/page-heading` | The heading of a page, with breadcrumb and actions |
| `SectionHeading` | `/section-heading` | The heading of a section |
| `Typography` | `/typography` | Any other text |
| `Heading1` to `Heading6`, `Body1`, `Body2`, `Lead`, `Caption`, `Muted` | `/typography` | Short names for one `Typography` variant |
| `Eyebrow` | `/eyebrow` | The small label above a title. `as` **p**, span |
| `ContentText` | `/content-text` | A plain title, body and closing line. All strings |

**PageHeading.** `heading` is an object: `title`, `level`, `eyebrow`, `description`, `accent`. `level` defaults to 2, so set `level: 1` for the page's `h1`. `role` is a style name, not an ARIA role:

| `role`                          | Use for                                                 |
| ------------------------------- | ------------------------------------------------------- |
| **standard**, `standard-accent` | Content pages. The second paints `accent` as a gradient |
| `app-page`                      | App screens                                             |
| `centered-page`                 | Short centered pages                                    |
| `cinematic`, `landing`          | Marketing heroes                                        |
| `off`                           | Breadcrumb and actions without a title                  |

`textEffect` on both headings is **none**, gradient or glint. It paints the `accent` line, or the title when there is none.

**Typography.** `variant` sets the look and the element: `h1` to `h6` and `code` render their own tag, the rest render `p`. Use `as` when the look and the element differ.

| Prop | Values |
| --- | --- |
| `variant` | h1 to h6, lead, large, subtitle1, subtitle2, **body1**, body2, small, caption, overline, muted, code, success, info, warning, destructive, inherit |
| `color` | default, muted, primary, secondary, accent, card, popover, success, info, warning, destructive |
| `weight` | thin to black |
| `align`, `transform`, `decoration` | The CSS values |
| `truncate` | **none**, truncate (one line), truncate-2 to truncate-5 (lines) |

`inherit` adds no size, color or weight, so use it when the parent sets them.

```tsx
import { PageHeading } from "@mystudio/ui/page-heading";
import { Typography } from "@mystudio/ui/typography";

export function Intro() {
  return (
    <>
      <PageHeading
        heading={{ accent: "Make it yours.", level: 1, title: "Build your site" }}
        role="standard-accent"
      />
      <Typography as="h2" variant="h4">
        Recent projects
      </Typography>
      <Typography color="muted" truncate="truncate-2" variant="body2">
        A short summary that stops after two lines.
      </Typography>
    </>
  );
}
```

## Rules

- Pass the heading's `id` to `aria-labelledby` on `Section`. Without it, the section is not a named landmark.
- Do not nest a `Section` in a `Section`. Group blocks with `SectionContent` or `ContentGroup`.
- Follow the heading order. Change the size with `variant`, not with the level.
- Set spacing with the `gap-*` and `p-*` token names (`xs`, `s`, `sm`, `md`, `lg`, `xl`), so the spacing setting of the theme applies.
