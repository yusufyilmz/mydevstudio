# Backgrounds and effects

Read this to add a background, light, scroll, pointer, navigator, celebration or marquee effect to a page or to the whole app.

## Pass settings or an element

Look at the prop's type first, because `background` takes two different things:

| Where | `background` takes | Example |
| --- | --- | --- |
| `PageLayout`, `PageMain`, `StudioPage` | A settings object | `background={{ effect: "orbit", dots: "fine" }}` |
| `Section` | An element | `background={<SectionBackground className="h-full" effect="mesh" />}` |

Never pass `<Background />` to the first group. They draw it themselves, fixed behind the page and hidden from screen readers.

The artwork in `effects/background`, such as the orbit, halo and fold, has no import of its own. Choose it by name with `effect`. The only element these settings need is `orbitIcon`, the icon in the middle of `orbit-beam`:

```tsx
<PageMain background={{ effect: "orbit-beam", orbitIcon: <Rocket aria-hidden="true" /> }}>
```

`children` in the settings is hidden from screen readers and cannot be clicked, so use it only for decoration of your own.

## Choose the place

| It should appear | Put it in                                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| On every page    | A `PageLayout` prop                                                        |
| On one page      | `PageMain` or `StudioPage` `background`, or the component inside that page |
| In one section   | `Section` `background`, or the component inside the section                |

A page background is drawn over the one from `PageLayout`. Its fill is opaque. Set `surface: "transparent"` to let the app's background show through.

## Background settings

Every layer is optional and they combine. Start with one `effect` or one `gradient`.

| Setting | Values |
| --- | --- |
| `surface` | `default`, `primary`, `secondary`, `accent`, `card`, `muted`, `destructive`, `success`, `warning`, `info`, `popover`, `transparent` |
| `effect` | `aurora`, `mesh`, `orbs`, `grid`, `spotlight`, `waves`, `grain`, `milky-way`, `platform`, `login-orbit`, `eclipse`, `folded-light`, `portfolio-halo`, `home-orbit`, `orbit`, `orbit-beam`, `fold`, `halo` |
| `gradient` | `cosmic`, `primary`, `secondary`, `accent`, `rainbow`, `sunset`, `ocean`, `forest`, `fire`, `ice`, `earth`, `sky`, `platform` |
| `customGradient` | `{ type, from, to, angle, x, y, width, height, opacity }` with color roles. Use it or `gradient`, not both. |
| `pattern` | `noise`, `dots`, `grid`, `diagonal`, `stripes`, `waves` |
| `image` | `blobs`, `topo`, `constellation`, `triangles`, `circuit`, `rings` |
| `dots` | `fine`, `wide` or `{ size, radius, color, opacity }` |
| `grid` | `regular`, `wide` or `{ width, height, thickness, color, opacity }` |
| `lines` | `regular`, `wide` or `{ angle, size, thickness, color, opacity }` |
| `mask` | `fixed-spotlight`, `cursor-spotlight` or `{ cursor, x, y, radius }` |
| `animation` | `float`, `pulse`, `glow`, `spin`, `bounce`, `ping`, `wiggle` |
| `overlay` | `gradient`, `subtle`, `medium`, `strong`, `primary`, `accent`. It sits in front of the other layers, so use it to calm a busy background. |
| `blur` | `sm` to `3xl` |

Some settings do nothing useful on a page background, because it is fixed and ignores the pointer. Use them on a `Background` or `SectionBackground` in the content instead:

- `cursor-spotlight` stays in the center.
- `parallax` does not move and `reveal` runs at once.
- `radius` and `shadow` have no edge to show on.

For `scrollProgress`, `scrollToTop` and `scrollButton`, use `PageLayout`'s `scroll` prop.

## Surface effects

`surface` on `PageLayout` adds light and material to the backdrop. The same keys work inside `background`, and `surface` wins when both set one. `Card` takes them as props.

| Key | Values |
| --- | --- |
| `composition` | A ready mix: `editorial`, `studio-glass`, `premium-beam`, `ambient-spotlight`, `iridescent-accent` |
| `lighting` | `ambient`, `directional`, `accent`, `edge` |
| `material` | `glass`, `frosted`, `translucent`, `metallic`, `iridescent`, `floating`. Replaces the `surface` fill. |
| `borderEffect` | `gradient`, `beam`, `reflective`, `shine`. Best on a card, since a page has no visible edge. |
| `effect` | The same names as above |

Every key also takes `none`. A single key overrides the composition: `{ composition: "editorial", borderEffect: "none" }`.

## Scroll, pointer, navigator and celebration

| Effect | On every page | On one page |
| --- | --- | --- |
| Reading progress bar | `scroll={{ progress: true }}` | `ScrollProgress` from `@mystudio/ui/scroll-progress` |
| Back to top | `scroll={{ toTop: true }}` or `{ toTop: { offset, bounce, children } }` | `ScrollToTop` from `@mystudio/ui/scroll-to-top` |
| Next section button | `scroll={{ next: { sectionIds, backToTop: true } }}` | `ScrollButton` from `@mystudio/ui/scroll-button` |
| Circle that follows the mouse | `pointer={{ circle: true }}` | `MouseCircle` from `@mystudio/ui/mouse-circle` |
| Rail of page sections | `navigator` or `navigator={{ items, label }}` | `Navigator` from `@mystudio/ui/navigator` |
| Confetti | `celebration={{ burst }}` | `PaperBurst` from `@mystudio/ui/paper-burst` |

- Section ids belong to one page, so `ScrollButton` normally goes in the page.
- Use `next` with `backToTop`, or `toTop`, but not both. Two floating buttons overlap.
- Without `items`, the navigator lists each `section` or `[data-page-section]` in `main` that has its own `h1` or `h2`. It draws nothing for fewer than two. `getFallbackId` and `getItemLabel` are functions, so only a client component can pass them.
- Confetti runs each time `burst` changes, and `0` throws nothing. `PaperBurst` fills its parent, which must be positioned. Also say in text what happened.

```tsx
"use client";

import { useState } from "react";

import { Button } from "@mystudio/ui/button";
import { PaperBurst } from "@mystudio/ui/paper-burst";

export function PublishButton({ label }: { label: string }) {
  const [burst, setBurst] = useState(0);
  return (
    <div className="relative">
      <Button onClick={() => setBurst((count) => count + 1)}>{label}</Button>
      <PaperBurst burst={burst} />
    </div>
  );
}
```

## Effects that wrap content

`PageLayout` has no prop for these. Put them in the page.

| Component | Import | Use |
| --- | --- | --- |
| `Marquee` | `@mystudio/ui/marquee` | A looping strip of logos or words. Needs `label`. Items are drawn twice, so give them no ids. Takes `variant`, `direction`, `duration`, `fadeEdges`. |
| `Unveil` | `@mystudio/ui/unveil` | Reveals content when it is first scrolled to. `variant` is `sweep` or `rise`; `index` staggers a group. |
| `PointerDepth` | `@mystudio/ui/pointer-depth` | Tilts or pulls a card toward the mouse. `mode` is `tilt` or `magnetic`; `sheen` is `glare` or `foil`. |
| `ScrollProcess` | `@mystudio/ui/scroll-process` | Steps that advance while scrolling |
| `StatCounter`, `TypedPhrases` | `@mystudio/ui/stat-counter`, `@mystudio/ui/typed-phrases` | Numbers that count up, phrases that type themselves |

## Restraint and checks

- Use one leading effect per screen. Keep forms, tables and other working screens plain unless asked.
- The components handle reduced motion and the visitor's own effect settings. Do not add CSS animation of your own beside them.
- Check text contrast over the background in light and dark, then check with reduced motion and at a narrow width.
