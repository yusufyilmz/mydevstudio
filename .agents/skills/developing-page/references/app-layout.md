# Set up the app layout

Read this to create or change an app's root layout: `PageProviders`, `PageLayout`, header, footer and page effects. For what goes into `background`, `surface` and the effect props, read [backgrounds and effects](backgrounds-and-effects.md).

Confirm that the installed `@mystudio/ui` has these props. A skill can be newer than the package.

## Contents

- [The layers](#the-layers)
- [PageProviders](#pageproviders)
- [PageLayout props](#pagelayout-props)
- [Header and footer](#header-and-footer)
- [A complete example](#a-complete-example)
- [Traps](#traps)

## The layers

```text
app/layout.tsx        server: reads cookies, locale and account, receives header and footer slots
  PageProviders       the app's own client wrapper: locale and theme store around the shared one
    PageLayout        html, body, skip link, header, main, footer, effects, notifications
      page.tsx        StudioPage or PageMain with the content
```

Render `PageLayout` directly in `app/layout.tsx` when its props come from the server. Add an `AppLayout` client component between them only when the frame needs a hook, such as `usePathname`, or passes a function, such as the navigator's `getFallbackId`.

## PageProviders

`PageProviders` supplies the theme, icon defaults, words for the appearance controls, the companion's saved place and notifications. `PageLayout` must sit inside it, or it cannot show notifications.

| Prop | Use |
| --- | --- |
| `store` | Required. The app's one store from `createThemeStore({ storageKey, version })`. |
| `defaultMode` | Required. `light`, `dark` or `system`, until the visitor chooses. |
| `defaultTheme` | Theme until the visitor chooses. `null` removes `data-theme`; leaving it out keeps what the document has. |
| `accent`, `defaultIconColor` | Defaults for those two settings. |
| `brandReplacesTheme` | A chosen brand without a chosen theme removes `data-theme`, so the brand's colors apply. |
| `defaultPointerEffects` | `false` hides pointer effects, such as the mouse circle, until the visitor allows them. |
| `resetMode` | The mode that resetting the appearance returns to. |
| `portfolioTheme` | A portfolio theme for this route. |
| `icons` | Default `size` and `strokeWidth` of every Lucide icon. |
| `appearanceLabels` | Translated words for the appearance controls. English when left out. |
| `companionLayout` | Storage for the companion's position and size. |

Wrap it once per app in a `"use client"` file, because the store cannot cross from the server. Providers that only this app needs go in the same file: the locale goes around `PageProviders`, and data the page reads, such as a request, goes around `children` inside it. Do not add a second `ToastProvider` or `ThemeProvider`.

## PageLayout props

Only `children` is required. Nothing decorative is drawn until its prop is set.

**Document**

| Prop | Use |
| --- | --- |
| `lang` | Language of the page's words. Default `en`. |
| `mode` | `light` or `dark` for the first paint. Default `light`. Resolve `system` before passing it. |
| `theme` | Interface theme, with the font, corners and spacing it brings. |
| `brand` | A brand palette over the theme. |
| `appearance` | Single choices over the theme, such as `{ font: "serif", radius: "pill" }`. |
| `attributes` | The app's own `data-*` selectors on `html`. `undefined` values are left out. |
| `className` | Classes on `html`. |
| `bodyClassName` | Classes on `body`, such as font variables. Replaces the default `bg-background text-foreground`. |
| `style` | Inline styles and `--*` variables on `html`. |
| `bootScript` | Trusted script that runs before first paint to restore a saved theme. Build it with `themeBootstrapScript` and escape `<`. |
| `structuredData` | An object for JSON-LD. `PageLayout` escapes it. |
| `embed` | Draws a `div` instead of `html` and `body`, for Storybook and other hosts. `bootScript` and `structuredData` are then not drawn. |

**Frame**

| Prop | Use |
| --- | --- |
| `children` | The page. It goes in the one `main`. |
| `header` | Any node above `main`, usually `PageHeader`. |
| `footer` | Any node below `main`, usually `PageFooter`. It also makes `main` at least one screen tall. |
| `companion` | A floating helper outside `main`, such as an assistant launcher. |
| `skipLabel` | Translated words of the skip link. |

**Decoration**

| Prop | Takes |
| --- | --- |
| `background` | `Background` settings as an object, drawn fixed behind every page |
| `surface` | `{ composition, effect, lighting, material, borderEffect }`, painted on that same backdrop |
| `scroll` | `{ progress: true, toTop: true, next: { sectionIds } }` |
| `pointer` | `{ circle: true }` |
| `navigator` | `true`, or `{ items, label, getItemLabel, getFallbackId, selector, headingSelector }` |
| `celebration` | `{ burst, count }` |

## Header and footer

Both props take a finished element, so the app decides what is in them.

- **Same on every page:** pass the element from the root layout.
- **Different by URL:** pass parallel route slots, `app/@header` and `app/@footer`. Give each a `page.tsx` for `/`, a `[...rest]/page.tsx` for every other URL and a `default.tsx` that returns `null`. Without the catch-all, client navigation keeps the old header.
- **None:** pass nothing, or let the slot return `null`. A slot is always an element, so `main` keeps its one-screen height even when the footer slot draws nothing.

`PageHeader` from `@mystudio/ui/header` requires `brand`, `navigationLabel` and `menuLabel`. It also takes `links`, `menuGroups`, `navigationEnd`, `search`, `actions`, `settings` and `linkAs`. `PageFooter` from `@mystudio/ui/footer` requires `brand` and takes `groups`, `description`, `credit`, `action`, `language` and `settings`. Its `variant="platform"` brings MyStudio's own brand and words, so other apps leave it out.

## A complete example

The client wrapper:

```tsx
"use client";

import type { ReactNode } from "react";

import { PageProviders } from "@mystudio/ui/page-shell";
import { createThemeStore } from "@mystudio/ui/theme/providers";

const themeStore = createThemeStore({ storageKey: "acme:theme", version: 1 });

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <PageProviders defaultMode="light" defaultTheme="paper" store={themeStore}>
      {children}
    </PageProviders>
  );
}
```

The root layout, on the server:

```tsx
import type { ReactNode } from "react";

import { Brand } from "@mystudio/ui/brand";
import { Button } from "@mystudio/ui/button";
import { PageFooter } from "@mystudio/ui/footer";
import { PageHeader } from "@mystudio/ui/header";
import { PageLayout } from "@mystudio/ui/page-shell";

import { AppProviders } from "./AppProviders";

const links = [
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  const brand = <Brand aria-label="Acme" href="/" />;
  return (
    <AppProviders>
      <PageLayout
        background={{ dots: "fine", effect: "aurora" }}
        footer={<PageFooter brand={brand} groups={[{ links, title: "Pages" }]} />}
        header={
          <PageHeader
            actions={<Button href="/contact">Start a project</Button>}
            brand={brand}
            links={links}
            menuLabel="Open menu"
            navigationLabel="Main navigation"
          />
        }
        pointer={{ circle: true }}
        scroll={{ progress: true, toTop: true }}
        skipLabel="Skip to content"
        theme="paper"
      >
        {children}
      </PageLayout>
    </AppProviders>
  );
}
```

## Traps

- **Theme in two places.** `PageLayout` writes the server's first paint and `PageProviders` applies the theme after load. Give both the same theme and mode, or the page changes color when it loads.
- **Saved themes flash.** Without a `bootScript` or a cookie read on the server, a returning visitor sees the default first. The script's `storageKey` and `version` must match the store.
- **`surface` has two meanings.** `PageLayout`'s `surface` is the effects object. `background.surface` is the fill color, such as `card`.
- **Values that change after load.** `celebration.burst` needs state, so either the frame is a client component or the page draws `PaperBurst` itself.
- **The root layout stays mounted.** It does not run again on client navigation. Read the URL with `usePathname` in a client `AppLayout`, or put a decoration for one page in that page.
- **Do not use `PageShell` for a new app.** It draws the document only, without `main`, skip link, header, footer or notifications.
