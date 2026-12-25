# Cards and buttons

Read this to pick a card or button and its variants. Defaults are in **bold**. The installed package can be older than this file, so confirm a prop in its types.

## Choose a card

| Need | Use | Import |
| --- | --- | --- |
| A surface for any content | `Card` | `/card` |
| An article or media teaser, where the whole card can be a link | `CardContent` | `/card` |
| A project with images, a team and links | `CardProject` | `/card` |
| A saved item with artwork, status and actions | `CollectionCard` | `/card` |
| An even grid, a set that dims the others, or rows that open | `CardGroup` | `/card` |
| One number with a trend and a small chart | `MetricCard` | `/metric-card` |
| Details that open on hover, focus or tap | `RevealCard` | `/reveal-card` |
| Body text behind one button | `CardTextReveal` | `/card-text-reveal` |
| A title with a row of tool icons | `CardTools` | `/card-tools` |
| A template, page or app to pick | `CatalogItemCard` | `/catalog-card` |
| An image with copy on top, and a second image on hover | `HoverOverlayCard` | `/hover-overlay-card` |
| A card that is one section of a page | `SectionCard` | `/section-card` |
| A titled panel with an accent line on top | `Paper` | `/paper` |

## Card props

`Card` renders an `<article>`. `title` renders an `h3`; for another level leave `title` out and write the heading as a child.

| Prop | Values | Use |
| --- | --- | --- |
| `type` | **default**, elevated, subtle, outline, ghost, glass, gradient | The surface. See the table below |
| `layout` | **stack**, plain, custom | `stack` adds padding and gap. `plain` is transparent and has no padding. `custom` puts children directly on the surface without padding |
| `title`, `description` | node | The heading and the line below it |
| `showDescription`, `showBody` | boolean | Set `false` to hide that part |
| `interaction` | **static**, lift | `lift` adds hover and focus styling. Use it only when the card can be activated |
| `appearance` | **default**, header, muted, subtle, none | Replaces the color and border that `type` set |
| `accent` | **off**, top, right, bottom, left | A colored bar on one edge. Change it with `accentGradient` and `accentSize` (pixels, 4) |
| `pattern` | **off**, dots, grid | A faint texture |
| `backdrop` | **none**, accent | A tinted wash from the top corner |
| `shimmer` | boolean | A thin arc that circles the border. A `borderEffect` turns it off |
| `spotlight` | **none**, accent, primary | A tint that follows a mouse |
| `hoverEffect` | **none**, glow, tilt, glow-and-tilt | Runs on hover and keyboard focus |
| `motion` | **none**, entrance, fade-in, float, pulse | Animation on mount. Delay it with `motionDelay` in milliseconds |
| `composition` | **none**, editorial, studio-glass, premium-beam, ambient-spotlight, iridescent-accent | A ready mix of the four props below |
| `effect`, `lighting`, `material`, `borderEffect` | See the types | One layer each. Each overrides `composition` |
| `asChild` | boolean | Gives the surface to your own element, such as a link. Draws no title or layers |
| `allowOverflow` | boolean | Lets a popover pass the edge of a decorated card |
| `fullWidth` | boolean | Fills the container |

| `type`     | Looks like                        | Use for                          |
| ---------- | --------------------------------- | -------------------------------- |
| `default`  | Card color, border, medium shadow | Most cards                       |
| `elevated` | Larger shadow                     | The one card that leads          |
| `subtle`   | Muted fill                        | Secondary cards                  |
| `outline`  | Border, transparent fill          | Cards on a tinted background     |
| `ghost`    | No border, fill or shadow         | Grouping without a surface       |
| `glass`    | Blurred and translucent           | Over an image or background only |
| `gradient` | Primary to accent tint            | One promoted card                |

```tsx
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { CollectionGrid } from "@mystudio/ui/collection-grid";

export function Plans() {
  return (
    <CollectionGrid columns={2}>
      <Card description="For one site." title="Starter">
        <Button href="/start" variant="outline">
          Start free
        </Button>
      </Card>
      <Card accent="top" description="For a whole studio." title="Studio" type="elevated">
        <Button href="/studio">Choose Studio</Button>
      </Card>
    </CollectionGrid>
  );
}
```

To make a whole card a link, give the surface to the link:

```tsx
import { Card } from "@mystudio/ui/card";
import { Link } from "@mystudio/ui/link";

export function GuideCard() {
  return (
    <Card asChild interaction="lift">
      <Link href="/guides/publish">Publish your first site</Link>
    </Card>
  );
}
```

## Props of the other cards

| Component | Main props |
| --- | --- |
| `CardContent` | `layout` **stacked**, split, overlay; `size` sm, **md**, lg, xl; `tone` **semantic**, media; `treatment`; `overlay` **none**, light, medium, heavy, gradient; `media`, `title`, `description`, `author`, `metadata`, `href` |
| `CardProject` | `title`, `headingLevel` 2 or **3**, `media` **none**, single, carousel; `images`, `caseStudyHref`, `projectHref`, `team` with `showTeam`, `avatars` |
| `CollectionCard` | `title`, `media`, `content`, `metadata`, `status`, `actions`, `elevated`, `flush` |
| `CardGroup` | `group` **metrics**, focus (both take cards as children) or expandable (takes `items`); `defaultOpenId`, `reveal` |
| `MetricCard` | `label`, `value`, `change`, `trend` up, down, **flat**; `view` **regular**, compact; `series`, `revealChart` |
| `RevealCard` | `heading`, `subtitle`, `brief`, `details`, `media`; `mode` **standard**, rich, quiet; `expanded` with `onExpandedChange`, or `defaultExpanded`; `hints`, `shimmer` (on) |
| `CardTextReveal` | `title`, `children`, `defaultOpen` |
| `CardTools` | `title`, `description`, `tools` as `{ icon, label, href? }` |
| `CatalogItemCard` | `kind` app, content, page, template; `state` **default**, selected, unavailable; `title`, `summary`, `preview`, `primaryAction`, `secondaryAction` |
| `HoverOverlayCard` | `image`, `hoverImage`, `title`, `description`, `href` |

`CardContent` shows a scrim only with `layout="overlay"`. When copy sits on an image, set `overlay` and `tone="media"`, or the text can be unreadable. `RevealCard` shows `media` only in `rich` mode.

## Button

`Button` from `/button` renders a native button with `type="button"`, so a submit button needs `type="submit"`. With `href` it renders a link.

| Prop | Values | Use |
| --- | --- | --- |
| `variant` | **primary**, default, secondary, subtle, outline, ghost, text, link, destructive, unstyled | See the table below |
| `size` | xs 24px, sm 28px, **md** 32px, lg 36px, xl 40px, landing 48px or more, icon, icon-xs, icon-sm, icon-lg | Use `landing` only on marketing pages |
| `startIcon`, `endIcon` | node | Icons beside the label |
| `loading`, `loadingLabel` | boolean, text | Shows a spinner, keeps the width and blocks clicks. Translate `loadingLabel` |
| `appearance` | **classic**, aurora, glass, luminous, signature | A decorated finish. Works with primary, default, secondary, subtle and outline |
| `motion` | **none**, lift, glow, sweep | Hover and focus motion |
| `effect` | **none**, shimmer, spotlight | Native buttons only, not links |
| `linkAs` | component | Your router's link. `href` can then be a URL object |
| `presentation="icon"` | — | An icon alone. Requires `aria-label`. Takes `variant` default, outline or ghost and `size` xs, sm, default or lg. No `appearance`, `effect` or `motion` |

| `variant`              | Use for                                           |
| ---------------------- | ------------------------------------------------- |
| `primary`              | The one main action of a view                     |
| `secondary`, `outline` | Actions beside it                                 |
| `subtle`, `ghost`      | Toolbars and repeated row actions                 |
| `text`, `link`         | Low-emphasis actions in copy                      |
| `destructive`          | Delete and similar. Confirm it with `AlertDialog` |
| `unstyled`             | Your own look on the button's behavior            |

```tsx
import { ActionGroup } from "@mystudio/ui/action-group";
import { Button } from "@mystudio/ui/button";
import { Trash2 } from "lucide-react";

export function EditorActions({ saving }: { saving: boolean }) {
  return (
    <ActionGroup>
      <Button loading={saving} loadingLabel="Saving" type="submit">
        Save
      </Button>
      <Button href="/preview" variant="outline">
        Preview
      </Button>
      <Button aria-label="Delete page" presentation="icon" variant="ghost">
        <Trash2 aria-hidden="true" />
      </Button>
    </ActionGroup>
  );
}
```

## Rules

- Use one primary button per view. Two compete, and neither leads.
- Pick a variant before adding classes. A class that sets color breaks in some themes.
- Decorate one card, not a grid of them. Keep one shadow level per surface.
- Do not nest a button or link inside a card that is itself a link.
- Give a card no click handler. Put a real link or button in it, so the keyboard reaches it.
