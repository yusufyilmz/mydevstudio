# Theme

Read this to understand how a theme reaches the page, choose one, read or change it in code, or add theme controls. To fix a flash, a reset or a brand problem use [Change a theme preference](../workflows/change-theme-preference.md). To theme one region use [Scope a preview](../workflows/scope-preview.md).

## Contents

- [How it works](#how-it-works)
- [What can be set](#what-can-be-set)
- [Set up an app](#set-up-an-app)
- [Read and change the theme](#read-and-change-the-theme)
- [Controls and pickers](#controls-and-pickers)
- [Theme one region](#theme-one-region)
- [Use theme values in styles](#use-theme-values-in-styles)
- [Where to import from](#where-to-import-from)

## How it works

CSS variables carry the theme. Attributes on `<html>` choose their values:

```html
<html data-theme="paper" data-mode="light" data-brand="blue" data-radius="pill">
```

1. The server renders the page's default attributes.
2. The boot script reads the visitor's saved choices and changes the attributes before the first paint.
3. `ThemeProvider` applies the same choices after React mounts, then follows changes, the device's light or dark setting and other tabs.
4. Components use names such as `bg-card`. They change with the variables, without a new render.

The order from weakest to strongest is the page's own defaults, the preset of the theme that the visitor chose, then each single choice that the visitor made.

## What can be set

| Key | Values |
| --- | --- |
| `mode` | light, dark, system |
| `theme` | platform, studio, paper, graphite, bloom, gloom, ink, dune, harbor, minimal, business, ecommerce, restaurant, saas, fitness, editorial, winter, royal-indigo, amarena, riviera, canopy, kiln |
| `brand` | white, sand, gray, slate, red, orange, yellow, moss, green, emerald, aqua, cyan, blue, indigo, violet, magenta, pink, burgundy, graphite, copper, aurora |
| `font` | sans, serif, mono, noto-sans-thai, sarabun |
| `radius` | square, small, base, rounded, pill |
| `spacing` | compact, comfortable, spacious |

A **theme** is a full look: colors, font, corners, spacing and shadow. A **brand** changes only the color. A **mode** is light or dark. More keys set text size, weight, borders, shadow, blur, motion and effects. Read `appearanceOptions` from `/theme/appearance` for every key and value, because the installed release decides them. `interfaceThemePresets` shows what each theme sets.

## Set up an app

Most apps use `PageProviders` and `PageLayout`, which include all of this. See the `developing-page` skill. The parts are:

| Part | From | Job |
| --- | --- | --- |
| `createThemeStore({ storageKey, version })` | `/theme/providers` | Holds and saves the choices. Create one per app, outside components |
| `themeBootstrapScript({ storageKey, version, fallbackMode })` | `/theme/document` | Restores the choices before the first paint |
| `ThemeProvider` | `/theme/providers` | Applies the choices and serves the controls |

```tsx
"use client";

import type { ReactNode } from "react";

import { createThemeStore, ThemeProvider } from "@mystudio/ui/theme/providers";

const themeStore = createThemeStore({ storageKey: "acme:theme", version: 1 });

export function AppTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultMode="system" defaultTheme="paper" store={themeStore}>
      {children}
    </ThemeProvider>
  );
}
```

| `ThemeProvider` prop | Meaning |
| --- | --- |
| `store`, `defaultMode` | Required |
| `defaultTheme` | The page's theme. `null` removes it. Leaving it out keeps the one on the document |
| `brandReplacesTheme` | A chosen brand without a chosen theme removes the page's theme. Pass the same value to the boot script |
| `accent`, `defaultIconColor` (**inherit**) | The page's own accent and icon color |
| `defaultPointerEffects` | `false` keeps pointer effects off until the visitor allows them |
| `portfolioTheme` | A portfolio theme for this route |
| `resetMode` (**system**) | The mode that a reset chooses |

Use the same `storageKey` and `version` in the store and the script. A record with another version is ignored, so raise `version` only to drop old choices.

A saved theme applies only on a page that has a theme. With `defaultTheme={null}` the visitor's theme choice does not show.

For signed-in people, `useThemeAccount(store, account)` loads and saves the choices with the account. Pass `null` for a guest. `useThemeSync(store)` gives the save status and `retry`.

## Read and change the theme

`useAppearance` works in any client component below the provider.

```tsx
"use client";

import { Button } from "@mystudio/ui/button";
import { useAppearance } from "@mystudio/ui/theme/providers";

export function LookButtons() {
  const { mode, reset, setAppearanceVariables, setBrand } = useAppearance();

  return (
    <>
      <p>Now showing {mode} mode.</p>
      <Button onClick={() => setBrand("emerald")}>Green</Button>
      <Button onClick={() => setAppearanceVariables({ font: "serif", radius: "pill" })}>
        Soft and classic
      </Button>
      <Button onClick={() => setBrand(undefined)} variant="outline">
        Page color
      </Button>
      <Button onClick={reset} variant="ghost">
        Reset
      </Button>
    </>
  );
}
```

- `mode` is what shows, light or dark. `activeMode` is what the visitor chose, which can be `system` or `null`.
- `undefined` clears one choice and brings back the page's value.
- Choosing a `theme` clears the earlier single choices, except those that turn motion or effects off. To set both, pass them in one `setAppearanceVariables` call.
- The setters are `setMode`, `setTheme`, `setBrand`, `setFont`, `setFontSize`, `setRadius`, `setSpacing` and `setPortfolioTheme`. Use `setAppearanceVariables` for other keys.

Do not write `data-*` attributes on `<html>` yourself. The provider overwrites them and nothing is saved.

## Controls and pickers

| Component | From | Use |
| --- | --- | --- |
| `ThemeSettingsToggle` | `/theme/controls` | A header button with a light and dark switch and the full settings. It finds the provider itself |
| `ThemeModeSwitch` | `/theme/controls` | System, dark and light only. Pass `value` and `onValueChange` |
| `AppearanceOptions` | `/appearance` | The full settings inside your own page |
| `AppearanceConfigProvider` | `/appearance` | Translates the settings and hides some of them |
| `ThemeChoices` | `/theme-choices` | Theme samples or accent swatches that you control |
| `ColorPicker`, `PalettePicker` | `/theme/pickers` | Choose a color or palette for something you save, such as a site |
| `ThemePicker` | `/theme/pickers` | Choose a portfolio theme, not the app's theme |
| `AppearanceCustomizer` | `/theme-customizer` | An editor with a preview that leaves the page alone |

## Theme one region

`ThemeScopeProvider` from `/theme/providers` themes its own `<div>` and leaves the page alone.

```tsx
import type { ReactNode } from "react";

import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

export function SitePreview({ children }: { children: ReactNode }) {
  return (
    <ThemeScopeProvider appearance={{ radius: "pill" }} isolated mode="dark" theme="harbor">
      {children}
    </ThemeScopeProvider>
  );
}
```

Values that you leave out come from the surrounding page. `isolated` starts from the light platform theme instead. `mode` takes light or dark, not system. Reduced motion on the page always wins. The package's menus and dialogs follow the scope; your own portal needs `useThemeScope()`.

## Use theme values in styles

| Need               | Classes                                                              |
| ------------------ | -------------------------------------------------------------------- |
| Page               | `bg-background text-foreground`                                      |
| Card or menu       | `bg-card text-card-foreground`, `bg-popover text-popover-foreground` |
| Quiet area or text | `bg-muted`, `text-muted-foreground`                                  |
| Main action        | `bg-primary text-primary-foreground`                                 |
| Error text         | `text-destructive-text`. Keep `text-destructive` for accents         |
| Lines and focus    | `border-border`, `outline-ring`                                      |
| Spacing            | `gap-md`, `p-lg`                                                     |

Always pair a background with its own foreground. Fixed colors such as `bg-white` or `#fff`, and `dark:` copies of them, ignore the theme and brand.

## Where to import from

| Subpath | Holds |
| --- | --- |
| `/theme/providers` | `ThemeProvider`, `createThemeStore`, `ThemeScopeProvider` and the hooks. `/providers` is the same |
| `/theme/controls` | Toggle and mode switch |
| `/theme/pickers` | Color, palette and portfolio theme pickers |
| `/theme/appearance` | Options, presets and `cleanThemePreferences`. Safe on the server |
| `/theme/document` | Boot script and `applyDocumentTheme` |
| `/appearance` | The settings panel and its dialog. Not the same as `/theme/appearance` |
