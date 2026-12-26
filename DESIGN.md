---
version: alpha
name: MyStudio
description: MyStudio uses a shared React library and semantic themes for Platform pages, the Studio workspace and sites created in PageForge. Each site keeps its own visual identity.

colors:
  # mystudio:design.md:begin id=colors
  background: "#ededed"
  foreground: "#0a0a0a"
  card: "#f9f9f9"
  popover: "#ffffff"
  primary: "#0a0a0a"
  primary-foreground: "#ffffff"
  secondary: "#151515"
  secondary-foreground: "#ededed"
  muted-foreground: "#757575"
  destructive: "#ff5f53"
  destructive-text: "color-mix(in srgb, #ff5f53 65%, #0a0a0a)"
  border: "color-mix(in srgb, #0a0a0a 14%, transparent)"
  ring: "#959595"
  background-dark: "#0a0a0a"
  foreground-dark: "#f3f3f3"
  card-dark: "#151515"
  popover-dark: "#151515"
  primary-dark: "#033cf8"
  primary-foreground-dark: "#151515"
  secondary-dark: "#595959"
  secondary-foreground-dark: "#ffffff"
  muted-foreground-dark: "#d2d2d2"
  destructive-dark: "#e90507"
  destructive-text-dark: "color-mix(in srgb, #e90507 65%, #f3f3f3)"
  border-dark: "color-mix(in srgb, #f3f3f3 18%, transparent)"
  ring-dark: "#b2b2b2"
  background-platform: "#0b111b"
  foreground-platform: "#edf3fa"
  card-platform: "#0d1420"
  popover-platform: "#121b29"
  primary-platform: "#76e0eb"
  primary-foreground-platform: "#0a212c"
  secondary-platform: "#121b29"
  secondary-foreground-platform: "#d5e2eb"
  muted-foreground-platform: "#9aaabd"
  destructive-platform: "#ff9499"
  destructive-text-platform: "color-mix(in srgb, rgb(255 148 153) 65%, rgb(237 243 250))"
  border-platform: "#202d3b"
  ring-platform: "#7be5ef"
  background-platform-light: "#f6f8fb"
  foreground-platform-light: "#192a3d"
  card-platform-light: "#ffffff"
  popover-platform-light: "#ffffff"
  primary-platform-light: "#0d6e84"
  primary-foreground-platform-light: "#f6f8fb"
  secondary-platform-light: "#ecf2f8"
  secondary-foreground-platform-light: "#192a3d"
  muted-foreground-platform-light: "#536981"
  destructive-platform-light: "#a82438"
  destructive-text-platform-light: "color-mix(in srgb, rgb(168 36 56) 65%, rgb(25 42 61))"
  border-platform-light: "#cfdce7"
  ring-platform-light: "#0d6e84"
  background-portfolio: "#090f1a"
  foreground-portfolio: "#eaf1f9"
  card-portfolio: "#101929"
  popover-portfolio: "#101929"
  primary-portfolio: "#67d8e7"
  primary-foreground-portfolio: "#090f1a"
  secondary-portfolio: "#162234"
  secondary-foreground-portfolio: "#eaf1f9"
  muted-foreground-portfolio: "#a0b1c6"
  destructive-portfolio: "#ff9499"
  destructive-text-portfolio: "color-mix(in srgb, rgb(255 148 153) 65%, rgb(234 241 249))"
  border-portfolio: "#2b3c51"
  ring-portfolio: "#67d8e7"
  background-portfolio-light: "#f6f8fb"
  foreground-portfolio-light: "#192a3d"
  card-portfolio-light: "#ffffff"
  popover-portfolio-light: "#ffffff"
  primary-portfolio-light: "#0d6e84"
  primary-foreground-portfolio-light: "#f6f8fb"
  secondary-portfolio-light: "#ecf2f8"
  secondary-foreground-portfolio-light: "#192a3d"
  muted-foreground-portfolio-light: "#536981"
  destructive-portfolio-light: "#a82438"
  destructive-text-portfolio-light: "color-mix(in srgb, rgb(168 36 56) 65%, rgb(25 42 61))"
  border-portfolio-light: "#cfdce7"
  ring-portfolio-light: "#0d6e84"
  # mystudio:design.md:end id=colors
typography:
  display:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.025em
  h2:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.025em
  h3:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  h4:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  lead:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.625
    letterSpacing: 0
  body:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  body-sm:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  button:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  caption:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  eyebrow:
    fontFamily: "var(--font-mono, ui-monospace), monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.15em
  code:
    fontFamily: "var(--font-mono, ui-monospace), monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  # mystudio:design.md:begin id=rounded
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  full: 9999px
  # mystudio:design.md:end id=rounded
spacing:
  # mystudio:design.md:begin id=spacing
  unit: 4px
  xs: 4px
  s: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  # mystudio:design.md:end id=spacing
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-outline:
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-ghost:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-destructive:
    backgroundColor: "{colors.destructive-platform-light}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  icon-button:
    # Default variant of presentation="icon". Compact icon sizes are documented below.
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    size: 36px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
    height: 22px
    padding: 0 8px
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: 16px
  input:
    # Input and its multiline variant use shadow-md and a 2px focus ring.
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    height: 36px
    padding: 0 12px
  textarea:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: 64px
    padding: 8px 12px
  card-ghost:
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
  card-outline:
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
  header-floating:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.2xl}"
    height: 56px
  dialog:
    # 145deg gradient from 8.5% primary mixed into card to card at 75%.
    # shadow-lg, max-w-lg by default (sm: max-w-sm, lg: max-w-2xl).
    # The close control is inset by spacing.md from the top and right.
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: 24px
  section-card:
    backgroundColor: "{colors.card-portfolio}"
    textColor: "{colors.foreground-portfolio}"
    rounded: 14px
    padding: 24px
  studio-primary:
    backgroundColor: "{colors.primary-portfolio}"
    textColor: "{colors.background-portfolio}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 12px
  platform-page:
    backgroundColor: "{colors.background-platform}"
    textColor: "{colors.foreground-platform}"
  platform-card:
    backgroundColor: "{colors.card-platform}"
    textColor: "{colors.foreground-platform}"
  platform-button:
    backgroundColor: "{colors.primary-platform}"
    textColor: "{colors.primary-foreground-platform}"
  platform-page-light:
    backgroundColor: "{colors.background-platform-light}"
    textColor: "{colors.foreground-platform-light}"
  platform-card-light:
    backgroundColor: "{colors.card-platform-light}"
    textColor: "{colors.foreground-platform-light}"
  platform-button-light:
    backgroundColor: "{colors.primary-platform-light}"
    textColor: "{colors.primary-foreground-platform-light}"
---

# MyStudio

## Overview

Use this guide to design MyStudio screens. For another app, start with the [UI quick start](public-packages/ui/README.md) and [styling guide](public-packages/ui/docs/styling.md). The values above describe the White brand in light mode at comfortable density and base radius. Named Studio and portfolio values are examples for those surfaces.

| Task | Start here |
| --- | --- |
| Build a screen | [Product surfaces](#product-surfaces) · [Component contracts](#05-shared-ui-component-contracts) · [PageForge builders](#pageforge-builders) |
| Plan or refine a page | [Journey inventory](.agents/skills/design-review/workflows/plan-work.md) · [Visual references](.agents/skills/design-review/workflows/page-art-direction.md#choose-a-reference) · [Section pilot](.agents/skills/design-review/workflows/sections.md#pilot-one-section) |
| Audit or organize Figma | [Family review](.agents/skills/design-review/workflows/component-review.md) · [Shared dependencies](.agents/skills/design-review/SKILL.md#protect-shared-work) · [Consolidation](.agents/skills/design-review/references/library-organization.md#merge-or-move) |
| Style a component | [Theme settings](#theming-pipeline) · [Spacing](#spacing) · [Component shadows](#which-components-need-a-shadow) · [Effect variables](#effects-and-motion-variables) |
| Review a design | [Figma library](#figma-library) · [Figma lookup](#look-up-a-record) · [UI review](#ui-review) · [Active plans](#active-ui-plans) · [Visual checks](#visual-verification-and-checks) |
| Check previous work | [Handoff steps](#figma-ui-handoff) · [December handoff](#figma-handoff-for-13-december-2026) · [Foundation evidence](#foundation-verification-for-december-2026) · [Open gaps](#open-gaps) |

### Visual direction

Give each screen a clear heading and primary action. Group related content with space and type before adding a card. Reserve elevation for distinct surfaces and keep the active theme’s foreground and background pairs together.

### Consumer workflow

Check the [catalog](.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) and [exports](public-packages/ui/package.json). Reuse the closest component, supply app data and actions through props, then compare the story and consuming screen at the same width and theme.

### Product surfaces

| Surface | User goal | Design owner |
| --- | --- | --- |
| Platform | Understand MyStudio, explore examples or sign in | [Platform components](apps/devstudio/src/components/platform) supply product content, navigation and calls to action. |
| Studio | Manage sites, tools and account settings | [Studio](apps/devstudio/src/components/studio) keeps navigation stable and makes the active workspace, selection and save status clear. |
| Site | Read or interact with a creator’s page | [PageForge](packages/pageforge/README.md) renders the creator’s content, layout and theme. Visibility and access depend on the site. |

### AI lookup guide

From the repository root, search once and use a result ID to retrieve the complete section with its prerequisites.

```sh
pnpm --silent lookup "card" --limit 2
pnpm --silent lookup "<result-id>" --max-tokens 4000
```

The [lookup CLI](public-packages/devtools/README.md#token-bounded-repository-lookup) returns one JSON response across sources. Add `--package @mystudio/ui` or `--package @internal/pageforge` for package-specific guides and exports. Keep the query and filters when following a cursor. Increase the budget if a section is too large.

#### Look up a record

Search the [Figma family register](public-packages/ui/docs/figma/ui-migration-register.csv) by master ID, family or source path. The result can include the guide itself. Select the entry from `ui-migration-register.csv` and use its `ledger:` ID to read the full row. Inspect the live master for individual variants.

```sh
pnpm --silent lookup "118:1103" --package @mystudio/ui --limit 4 --max-tokens 4000
pnpm --silent lookup "<record-id>" --max-tokens 4000
```

Check screens and templates on the [live Figma pages](#figma-library). Use the [Plugin API](public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame) for current layer values and bindings.

### 01 Design principles and sources of truth

| Decision | Check |
| --- | --- |
| What should it look like? | The approved master and the Notion task linked in its [register row](public-packages/ui/docs/figma/ui-migration-register.csv). |
| How does it behave? | The component, tests and [Storybook](http://localhost:6006/) interactions in the active theme. |
| Which values can change? | The [semantic tokens](public-packages/ui/src/styles/tokens/index.css), [appearance options](public-packages/ui/src/theme/variables/options.ts) and [theme presets](public-packages/ui/src/theme/variables/presets.ts). |
| Where does saved content belong? | The [PageForge section contract](packages/pageforge/docs/section-contract.md) and [app integration guide](docs/reference/shared-packages.md#mystudio-integration). |

### 02 Stylesheet architecture and mandatory styling policy

#### Styling policy (mandatory)

Use shared components and Tailwind utilities for layout, type, colors, spacing, radii, states and motion. Prefer existing variants and token-based values. Avoid copying utilities into new classes or introducing a screen-specific palette. Use the existing motion library only when the interaction requires orchestration beyond CSS.

Reserve custom CSS for resets, tokens, fonts, third-party overrides and behavior utilities cannot express. Document the reason alongside a new exception. Keep existing component styles with their owner and simplify them when practical.

#### Entry points

Load [`@mystudio/ui/foundation.css`](public-packages/ui/src/styles/foundation.css) once. It includes Tailwind, tokens, surface rules and source discovery for UI. A host can opt into `@mystudio/ui/browser-base.css` and `@mystudio/ui/document.css`. The [`cn` helper](public-packages/ui/src/styles/cn.ts) merges classes without adding styles.

MyStudio’s [global stylesheet](apps/devstudio/src/styles/globals.css) scans app and feature package sources and imports `@mystudio/ui/portfolio/styles.css`. Keep the portfolio palette in its optional UI stylesheet so hosts can load the foundation independently.

#### Where to edit

| Change | File |
| --- | --- |
| New brand or mode token | [Color primitives](public-packages/ui/src/styles/tokens/color/primitives.css) and [modes](public-packages/ui/src/styles/tokens/color/modes.css) |
| Shared interface theme | [Theme choices](public-packages/ui/src/theme/variables/options.ts), [presets](public-packages/ui/src/theme/variables/presets.ts) and [interface palettes](public-packages/ui/src/styles/tokens/color/interface.css) |
| Appearance | [Shadows](public-packages/ui/src/styles/tokens/appearance/shadow.css), [radius](public-packages/ui/src/styles/tokens/appearance/radius.css), [borders](public-packages/ui/src/styles/tokens/appearance/border.css), [surfaces](public-packages/ui/src/styles/tokens/appearance/surface.css), [fonts](public-packages/ui/src/styles/tokens/appearance/font.css) and [timing](public-packages/ui/src/styles/tokens/appearance/timing.css) |
| Sizing | [Spacing](public-packages/ui/src/styles/tokens/sizing/spacing.css), [utilities](public-packages/ui/src/styles/tokens/sizing/spacing-utilities.css) and [containers](public-packages/ui/src/styles/tokens/sizing/containers.css) |
| Opt-in effects | [Intensity](public-packages/ui/src/styles/tokens/effects/intensity.css), [presets](public-packages/ui/src/styles/tokens/effects/presets.css) and [recipes](public-packages/ui/src/styles/tokens/effects/index.css) |
| Shadcn semantic token | `public-packages/ui/src/styles/tokens/color/palettes.css` |
| Document defaults | `public-packages/ui/src/styles/foundation/document.css` |
| Section layout | [Section](public-packages/ui/src/section/section/Section.tsx) |
| Site header or nav | [Header](public-packages/ui/src/layout/header/Header.tsx) and [navigation](.agents/skills/using-mystudio-ui/references/CATALOG.md#navigation) |

Use [platform primitives](public-packages/ui/src/styles/tokens/color/platform.css) for Platform-specific values. For published sites, check the [PageForge palette and section rules](packages/pageforge/docs/portfolio-presentation.md).

## Colors

### 03 Theme and token foundations

#### Surface shadows

Use `shadow-sm` as the minimum resting shadow for cards, dialogs, menu surfaces, navigation buttons, palette tiles and other interactive controls. Preserve larger elevations and focus rings. The shared [surface styles](public-packages/ui/src/styles/foundation/surfaces.css) follow the active shadow strength, including the user’s None setting.

#### Color pickers

Use [ColorPicker](public-packages/ui/src/theme/pickers/color-picker/ColorPicker.tsx) from `@mystudio/ui/color-picker` for the brand or companion swatches shown in Appearance. Default clears the override. Brand swatches follow the preview mode. Use [PalettePicker](public-packages/ui/src/theme/pickers/palette-picker/PalettePicker.tsx) from `@mystudio/ui/palette-picker` for preview tiles with a type sample and accent dot. The theme variant also previews the preset’s corners and shadow. Use the chip or swatch variant for compact choices.

#### Theming pipeline

Use `ThemeScopeProvider` from `@mystudio/ui/theme-scope` to preview a [theme preset](public-packages/ui/src/theme/variables/presets.ts). For example, `<ThemeScopeProvider theme="paper" mode="light">` applies the Paper design to one subtree. Use a brand override to change the accent while keeping the layout. Check overlays rendered outside the scope separately.

UI includes its own [appearance choices](public-packages/ui/src/theme/variables/options.ts) and [preference normalization](public-packages/ui/src/theme/variables/preferences.ts). The host supplies persistence through `ThemeContext` from `@mystudio/ui/theme/context`. [Theme application](public-packages/ui/src/theme/apply/page/index.ts) restores preferences before paint and writes them to the page. Each app creates a store with `createThemeStore` and passes it to the [theme provider](public-packages/ui/src/theme/providers/theme-provider/ThemeProvider.tsx) from `@mystudio/ui/theme/provider`.

For a persisted choice, [synchronize the packaged model](docs/reference/shared-packages.md#synchronize-persisted-choices). Use `appearanceOptions[key]` for the allowed list and `AppearanceValue<typeof key>` for its type. The list includes intensity and [46 effect overrides](#effects-and-motion-variables).

| Setting | Attribute | Accepted values | Runtime target |
| --- | --- | --- | --- |
| `theme` | `data-theme` | [`appearanceOptions.theme`](public-packages/ui/src/theme/variables/options.ts) | The attribute selects the [Platform or Studio palette](public-packages/ui/src/styles/tokens/color/themes.css) or a [named interface palette](public-packages/ui/src/styles/tokens/color/interface.css). ThemeScopeProvider and the personal editor apply the pack's other settings. |
| `mode` | `data-mode` | `light`, `dark` | The mode store resolves the `system` preference before paint. |
| `accent` | `data-accent` | `cyan`, `violet`, `emerald` | Platform accent selection for older settings. |
| `brand` | `data-brand` | `white`, `sand`, `gray`, `slate`, `red`, `orange`, `yellow`, `moss`, `green`, `emerald`, `aqua`, `cyan`, `blue`, `indigo`, `violet`, `magenta`, `pink`, `burgundy`, `graphite`, `copper`, `aurora` | An optional brand sets primary and focus colors on named themes. Published pages use `data-accent`. |
| `companion` | `data-companion` | `white`, `sand`, `gray`, `slate`, `red`, `orange`, `yellow`, `moss`, `green`, `emerald`, `aqua`, `cyan`, `blue`, `indigo`, `violet`, `magenta`, `pink` | `--companion-accent` |
| `portfolio-theme` | `data-portfolio-theme` | `studio`, `paper`, `graphite`, `bloom`, `gloom`, `ink`, `dune`, `harbor` | `--portfolio-*` in [portfolio themes](packages/types/src/portfolio/themes.ts) |
| `gradient` | `data-gradient` | `none`, `subtle`, `vivid` | `--gradient` |
| `font` | `data-font` | `sans`, `serif`, `mono`, `noto-sans-thai`, `sarabun` | `--font-family` and the Studio font override |
| `weight` | `data-weight` | `light`, `normal`, `medium`, `semibold`, `bold` | `--font-weight` |
| `tracking` | `data-tracking` | `normal`, `tight`, `wide` | `--tracking` |
| `font-size` | `data-font-size` | `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, `6xl` | Document root `font-size` |
| `line-height` | `data-line-height` | `none`, `tight`, `snug`, `normal`, `relaxed`, `loose` | Document root `line-height` |
| `scale` | `data-scale` | `small`, `base`, `large`, `90`, `95`, `100`, `105`, `110`, `120` | `--scale-factor`, which sets `--text-scale` |
| `spacing` | `data-spacing` | `compact`, `comfortable`, `spacious` | `--spacing-xs` through `--spacing-3xl` |
| `radius` | `data-radius` | `none`, `square`, `small`, `base`, `moderate`, `rounded`, `pill`, `circle` | `--radius-scale` and radius tokens |
| `container` | `data-container-size` | `small`, `medium`, `large` | `--container-*` |
| `border` | `data-border` | `none`, `thin`, `base`, `thick`, `moderate` | `--border-width` |
| `shadow` | `data-shadow` | `none`, `soft`, `medium`, `strong` | `--shadow-level` and [elevation](#elevation--depth) |
| `blur` | `data-blur` | `none`, `soft`, `medium`, `strong`, `extra`, `huge`, `gigantic` | `--blur-level` |
| `opacity` | `data-opacity` | `none`, `soft`, `medium`, `strong` | `--opacity-level` |
| `animation` | `data-animation` | `none`, `smooth`, `bouncy` after normalization. Older preferences also accept `base` and `elastic`. | `--anim-speed`, `--anim-ease`, `--motion-decor` |
| `transition` | `data-transition` | `none`, `base`, `smooth`, `bouncy` after normalization. Older preferences also accept `elastic`. | `--transition-duration`, `--transition-ease`, `--motion-scale` |
| `ease` | `data-ease` | `standard`, `emphasized` | `--ease-in-out` |
| `perspective` | `data-perspective` | `flat`, `normal`, `dramatic` | `--perspective` |
| `effect-intensity` | `data-effect-intensity` | `none`, `subtle`, `balanced`, `expressive` | [Effect presets](#effects-and-motion-variables). Balanced is the default. |

Use the theme, mode and brand props on [ThemeScopeProvider](public-packages/ui/src/theme/providers/theme-scope//ThemeScopeProvider.tsx). Use its `appearance` prop for local overrides such as spacing, intensity or glow. The dialog forwards the scope to its portal. Font size and line height use root selectors. The companion and portfolio preferences also need the document provider to apply their variables.

Use `--blur-level` and `--opacity-level` for new components. The [appearance rules](public-packages/ui/src/styles/tokens/appearance/surface.css) define the blur steps (0, 4, 12, 16, 24, 40 and 64px) and the unitless opacity steps (0, 0.25, 0.5 and 0.75). Preserve the distinct legacy `--blur` and `--opacity` values for existing consumers.

[Preference normalization](public-packages/ui/src/theme/variables/preferences.ts) keeps older settings usable. Animation maps `base` to `smooth`. Animation and transition map `elastic` to `bouncy`. Border maps `moderate` to `base`. Radius maps `none`, `moderate` and `circle` to `square`, `base` and `pill` respectively. Shadow maps `subtle` to `soft` and `deep` to `strong`. Spacing maps `cozy`, `extra`, `relaxed` and `wide` to `spacious`.

The serif choice (`data-font="serif"`) is Georgia: `--font-serif: Georgia, "Times New Roman", serif` in `tokens/appearance/font.css`. Figma's `font-family` Serif mode shows Source Serif 4 as a stand-in because Georgia is not installed in Figma.

The [RGB defaults](public-packages/ui/src/styles/foundation/platform-rgb.css) supply channels for the [PageForge adapter](public-packages/ui/src/layout/portfolio/pages/portfolio.css). On Platform and portfolio roots with a resolved mode, the adapter maps them to semantic roles only when both `data-brand` and `data-theme` are absent. The [Tailwind mapping](public-packages/ui/src/styles/tokens/color/tailwind.css) exposes these roles as utilities.

#### Shared interface themes in Figma

In [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3723), select **Theme → More**, then choose **Winter** or **Royal Indigo** under **Theme / More**. Set **Mode** independently. Leave **Brand** at **Default** to inspect the theme’s primary, its foreground and the focus ring. A brand override must leave the theme’s surfaces intact.

Use `winter` and `royal-indigo` with [ThemeScopeProvider](public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.tsx) or the [shared appearance options](public-packages/ui/src/theme/variables/options.ts). Both use Platform’s non-color defaults. Keep the Indigo brand, legacy accent and portfolio themes independent. In the personal appearance dialog, the single reset beside Search restores Page default and follows the device’s color mode.

[extended palettes](public-packages/ui/src/styles/tokens/color/interface-roles.css) as supplied. Keep Footer on the page palette. Royal Indigo Light footer text on the dedicated dark footer surface measures only 1.08:1.

Use the [status colors](public-packages/ui/src/styles/tokens/color/tailwind.css) on StatusIndicator dots and on the info and success treatments in Tag, Chip, Banner and Toast. Other themes fall back to their existing semantic colors. On tinted light tiles, the icon stroke mixes in foreground for contrast. Keep the text label visible. Interactive Tag and Chip actions and Carousel indicators need at least a 24 × 24 px target and a separate visible focus outline for each action.

| Figma theme  | Mode  | Background | Primary   | Primary foreground | Focus ring |
| ------------ | ----- | ---------- | --------- | ------------------ | ---------- |
| Winter       | Light | `#FBF9F4`  | `#103D34` | `#FFFFFF`          | `#103D34`  |
| Winter       | Dark  | `#092F29`  | `#E4C89A` | `#092F29`          | `#E4C89A`  |
| Royal Indigo | Light | `#FAF8F5`  | `#6336DD` | `#FFFFFF`          | `#6B47D1`  |
| Royal Indigo | Dark  | `#151023`  | `#B09AF7` | `#151023`          | `#BBA3FD`  |

Keep separate roles when their values happen to match. For example, Royal Indigo has distinct colors for the card and popover, muted and secondary surfaces, and primary and focus ring. Compare each foreground with its own surface.

| Binding | Use after the Figma cleanup |
| --- | --- |
| Accent and gradient end color | Bind to `Mode → controls/accent`. Preserve the CSS name `--accent`. |
| Small gaps and padding | Use `Spacing → spacing/sm` and `--spacing-sm`. At a 16px root, Compact is 8px, Comfortable is 12px and Spacious is 16px. |
| Extra-large corners | Use `Radius → radius/xl` and `--radius-xl`. Keep corner shape independent of spacing density. |
| Picker swatches | Keep the white, yellow, green and blue picker aliases linked to shared primitives. |
| Motion | Use `Motion / Timing scale` for fast, medium and slow durations and the two interaction curves. Compare curve control points before reusing a CSS easing. |

Retired Figma IDs do not authorize removing CSS properties. Keep archive-only swatches and private alias helpers out of the public picker. Check the resolved public role when a dependency is hidden.

#### Variable migration

Use the [Theme variables](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3861-21968) guide to locate roles. Verify the actual collection, ID, alias, WEB name and resolved value on a consumer. Keep surface, foreground, focus, density and radius roles independent even when values coincide. Preserve public CSS names and fallbacks.

Follow the [migration workflow](.agents/skills/design-review/workflows/variable-migration.md). Prove the mapping on a representative owner and customized consumer across affected themes and modes before expanding. Retirement requires explicit scope, verified migration and zero remaining dependencies, including archived, prototype and external use. Keep compatibility when coverage is incomplete.

#### Reference palette

Use the active brand for emphasis. For validation messages, `text-destructive-text` mixes 65% danger and 35% foreground. Reserve the raw danger role for accents such as invalid borders and tints.

Values are in the header at the top of this file, filled from the CSS by `pnpm generate:design-md`. A `portfolio` suffix means the default portfolio look, `data-portfolio-theme="studio"`.

| Token                              | Use                                          |
| ---------------------------------- | -------------------------------------------- |
| `{colors.background}`              | Page background                              |
| `{colors.foreground}`              | Primary text and primary buttons             |
| `{colors.card}`                    | Cards                                        |
| `{colors.muted-foreground}`        | Secondary text                               |
| `{colors.primary}`                 | Default button, badge, selection             |
| `{colors.primary-foreground}`      | Text on primary                              |
| `{colors.secondary}`               | Secondary button                             |
| `{colors.destructive}`             | Invalid borders and tints                    |
| `{colors.destructive-text}`        | Validation text                              |
| `{colors.border}`                  | Soft borders on cards, fields, and menus     |
| `{colors.ring}`                    | Focus ring                                   |
| `{colors.primary-portfolio}`       | Published-page accent on the dark canvas     |
| `{colors.primary-portfolio-light}` | Same accent when the published page is light |
| `{colors.background-portfolio}`    | Published page background                    |
| `{colors.card-portfolio}`          | Published cards and header surface           |
| `{colors.foreground-portfolio}`    | Published body text                          |

Sixteen brand ramps exist (sand, gray, slate, red, orange, yellow, moss, green, emerald, aqua, cyan, blue, indigo, violet, magenta, pink). Each ramp runs from step 100 (darkest) to 1200 (lightest), with 15%, 30%, and 50% mixes of step 600. Without an interface theme, switching `data-brand` retints the entire palette. It does not change radii, type, or spacing.

Each interface theme supplies Light and Dark colors. Published pages pair `data-mode` with `data-portfolio-theme` independently of the interface theme.

#### Platform palette

Platform pages use this palette, in Dark by default. The source is `public-packages/ui/src/styles/tokens`.

| Role                     | Dark      | Light     |
| ------------------------ | --------- | --------- |
| Background               | `#0b111b` | `#f6f8fb` |
| Text                     | `#edf3fa` | `#192a3d` |
| Card                     | `#0d1420` | `#ffffff` |
| Popover                  | `#121b29` | `#ffffff` |
| Primary                  | `#76e0eb` | `#0d6e84` |
| Text on primary          | `#0a212c` | `#f6f8fb` |
| Secondary and muted fill | `#121b29` | `#ecf2f8` |
| Muted text               | `#9aaabd` | `#536981` |
| Accent fill              | `#192a35` | `#ecf2f8` |
| Destructive              | `#ff9499` | `#a82438` |
| Focus ring               | `#7be5ef` | `#0d6e84` |
| Border                   | `#202d3b` | `#cfdce7` |

#### Roles that differ from the ramp default

These come from the Figma Palette Pilot reconciliation. The source is `public-packages/ui/src/styles/tokens/color/palettes.css`.

| Palette       | Roles                            | Value                          |
| ------------- | -------------------------------- | ------------------------------ |
| Emerald Light | primary, focus ring / muted text | step 400 `#0c6551` / `#0b765c` |
| Violet Light  | primary, focus ring, muted text  | step 400 `#7d04e4`             |
| Slate Light   | primary, focus ring, muted text  | step 400 `#52586f`             |
| White Light   | muted text, focus ring           | gray 400 `#595959`             |
| White Dark    | accent foreground                | gray 200 `#151515`             |

The 12 light palettes without a Figma mode (Aqua, Blue, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red, Yellow) use step 400 for primary, focus ring and muted text. Studio Light uses cyan 400 for muted text and focus ring. These values are in code only. `--info` fills take `--info-foreground`, which is black.

Filled danger buttons read `--button-danger-fill` and `--button-danger-text`. White and the other standard Light brand palettes use `#a82438` under white text, because white on red-600 is below 4.5:1.

| White palette role                     | Light     | Dark      |
| -------------------------------------- | --------- | --------- |
| `--destructive-text` (validation text) | `#a94139` | `#f15d5e` |
| `--destructive` (raw danger color)     | `#ff5f53` | `#e90507` |
| `--button-danger-fill`                 | `#a82438` | `#ff9499` |
| `--button-danger-text`                 | `#ffffff` | `#0b111b` |

The Figma White brand variables match the validation text and filled danger button colors above. **Known gap.** The destructive `Typography` variant and some legacy text styles still read the raw `--destructive` token, so they can render `#ff5f53` in White Light.

Gradients have two shared recipes in `tokens/appearance/surface.css`, set with `data-gradient` and matched by the Figma paint styles of the same name: **Subtle** runs 180° from primary to secondary, and **Vivid** runs 120° through accent, primary and secondary. Appearance thumbnails preview these recipes.

The [December comparison](#figma-and-chromium-results) covered nine palettes. Check [open gaps](#open-gaps) and the live Figma modes before treating another palette as approved.

#### Platform backdrop

MyStudio platform pages start with the Platform palette in dark mode. Saved viewer preferences take precedence. Published websites and app pages keep their existing appearance defaults.

Platform controls use a distinct focus ring and popover surface in Dark. Input borders use the Platform palette with more contrast than the decorative borders. Success and warning retain their green and orange fills across brands. Use the paired foreground on filled controls and the status text tokens on plain or tinted surfaces.

Use `gradient="platform"` on `Background` for the radial glow and add `effect="milky-way"` when a surface needs the static dot field and orbit artwork. See the [Background implementation](public-packages/ui/src/layout/background/Background.tsx).

For page lights use `Background` with `surface="transparent"` and `radius="none"`. Use `effect="halo"` for a soft glow, `fold` for two angled planes, `orbit` for three stationary rings or `orbit-beam` for the end-aligned beam with an optional decorative `orbitIcon`. Size the layer in the host. The beam follows the reading direction and hides the icon below the medium breakpoint.

## Typography

### 04 Typography, spacing, shapes and elevation

Component and body type is Geist, loaded by the app root layout as `--font-geist-sans`. Eyebrows and code use `font-mono` (`--font-mono`). Storybook points it at Geist Mono; the Studio app uses the default monospace stack and loads Geist Mono as `--font-geist-mono` for monospace accents. Inter is not loaded.

| Style | Size | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `{typography.display}` | 36px | 700 | 1.25 | -0.025em | `Typography` h1 |
| `{typography.h2}` | 30px | 700 | 1.25 | -0.025em | h2 |
| `{typography.h3}` | 24px | 600 | 1.25 | -0.025em | h3 |
| `{typography.h4}` | 20px | 600 | 1.25 | -0.025em | h4 |
| `{typography.lead}` | 18px | 500 | 1.625 | 0 | Lead |
| `{typography.body}` | 16px | 400 | 1.625 | 0 | Body |
| `{typography.body-sm}` | 14px | 400 | 1.625 | 0 | Small body |
| `{typography.button}` | 14px | 500 | 1.25 | 0 | Buttons |
| `{typography.caption}` | 12px | 400 | 1.5 | 0 | Captions, badges |
| `{typography.eyebrow}` | 11px | 500 | 1.6 | 0.15em | Section labels, uppercase |
| `{typography.code}` | 14px | 400 | 1.5 | 0 | Inline code on `{colors.muted-foreground}` surface |

The type scale is multiplied by `--text-scale` (default 1): 12, 14, 15, 16, 18, 19, 20, 24, and 30px. The 11px eyebrow and 36px display sizes are fixed and are not multiplied. Section body copy uses `text-body` (`--text-body`, 15px); item titles use `text-item` (`--text-item`, 19px). Both follow the existing Small/Base/Large scale.

`SectionHeading` separates semantic `level` (1/2/3) from visual `variant`. The default `standard` uses `text-section`, capped at 42px (`clamp(27px, 3vw, 42px)`). Approved editorial display headings are opt-in: `display-sm` caps at 52px, `display` at 60px, and `display-lg` at 64px. These viewport clamps do not multiply by the body text scale. Preserve intermediate approved Figma display sizes as art direction; they are not standard section headings or a claim that every composition ships in React. Published portfolio hero titles have their own `clamp(54px, 7vw, 110px)`, weight 600, and tracking `-0.07em` (other portfolio types use smaller clamps; see [PortfolioLayout](packages/pageforge/src/editor/portfolio/PortfolioLayout.tsx)).

In `@mystudio/ui`, `layout="responsive"` picks the Figma mobile, desktop or wide size from the width of the heading's own column. The `theme-accent` second line, and the PageHeading `cinematic` and `standard-accent` accent lines, fade from the text colour into the theme colour; `landing` uses a solid mix of the two.

Marketing pages use `Section layout="landing"` (1200px by default, set `--landing-width` to change it; 5rem bottom padding, replaceable through `className`), `SectionHeading variant="landing"` (`clamp(34px, 4vw, 51px)`, 36px on phones) and `Button size="landing"` (48px minimum height). These have no Figma masters yet.

The shared Figma masters are [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332) and [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-1103). Button labels use Geist with linked `Code/Button/Medium` or `Code/Button/SemiBold` styles and `font/sans` + `text/sm` bindings. Portfolio display font overrides remain separate.

## Layout

### Spacing

Comfortable is the default. The appearance controls offer Compact, Comfortable, and Spacious. These presets adjust semantic padding and gaps. The 4px Tailwind unit stays fixed so controls and icons keep their intended dimensions.

| Token           | Compact | Comfortable | Spacious |
| --------------- | ------- | ----------- | -------- |
| `{spacing.xs}`  | 2px     | 4px         | 6px      |
| `{spacing.s}`   | 4px     | 8px         | 10px     |
| `{spacing.sm}`  | 8px     | 12px        | 16px     |
| `{spacing.md}`  | 12px    | 16px        | 20px     |
| `{spacing.lg}`  | 16px    | 24px        | 28px     |
| `{spacing.xl}`  | 24px    | 32px        | 40px     |
| `{spacing.2xl}` | 32px    | 48px        | 56px     |
| `{spacing.3xl}` | 48px    | 64px        | 72px     |

The Figma binding `spacing/section-gutter-compact` maps to `--spacing-section-gutter-compact` at 1rem, 1.25rem and 1.5rem (16/20/24px at the default root size). Keep `spacing/lg` on the [Compact Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2540-1414).

Saved Relaxed, Cozy, Wide, and Extra preferences resolve to Spacious.

Fixed 40px spacing uses Tailwind's existing ten-unit step (`spacing/10` in Figma, `--spacing-10 = 10 × --spacing` in code). It remains 40px across density modes. Use `spacing/xl` for density-aware 24/32/40px spacing; do not bind a fixed Comfortable 40px padding to its 32px default. Invariant pill rounding uses the existing `--radius-full: 9999px`, mapped to `radius/full` in every Figma radius mode.

Published portfolios ([PortfolioLayout](packages/pageforge/src/editor/portfolio/PortfolioLayout.tsx)) are at most 1440px wide with 56px side padding (28px below 900px, 20px below 600px). Standard published `.folio-section` blocks use 56px vertical padding (38px below 600px). See [Published page chrome](#published-page-chrome) for heading and layout variants.

Disclosure indicators stay 44px and carousel controls 48px at every density.

#### Spacing conversions

Match the comfortable value at a 16px root before converting fixed utilities to density-aware spacing. For example, use `px-sm py-xs mt-md` for responsive 12px, 4px and 16px spacing. Keep intentional offsets, zero, auto and fixed geometry. A named utility must exist in the [utility sheet](public-packages/ui/src/styles/tokens/sizing/spacing-utilities.css).

| Prefix           | Available suffixes                              |
| ---------------- | ----------------------------------------------- |
| `gap`, `p`       | `xs`, `s`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` |
| `px`, `py`       | `xs`, `s`, `sm`, `md`, `lg`, `xl`               |
| `pt`, `mt`, `mb` | `xs`, `s`, `sm`, `md`, `lg`                     |
| `pb`, `mx`, `my` | `xs`, `sm`, `md`, `lg`                          |
| `m`              | `xs`, `sm`, `md`, `lg`, `xl`                    |

For other combinations use `gap-x-(--spacing-lg)`, `gap-y-(--spacing-sm)`, `pb-(--spacing-s)` or `ml-(--spacing-md)`. Check the [class merger](public-packages/ui/src/styles/cn.ts) with `gap-0`, `p-0` and axis overrides at every density.

## Elevation & Depth

Surfaces are mostly flat. `lg` is the usual maximum; only floating navigation and the lightbox use `xl`.

| Token | Offset Y | Blur | Light | Dark | Use |
| --- | --- | --- | --- | --- | --- |
| `xs` | 0.5px | 1px | 6% | 25% | Small chrome |
| `sm` | 1px | 3px | 7.5% | 31.25% | Tags, chips, logo tiles, table frames |
| `md` | 2px | 4px | 8% | 33.3% | Cards, folder tabs, carousel items, avatar, alert, select, inline toast |
| `lg` | 5px | 10px | 12% | 50% | Dialogs, elevated and glass cards, media, menus, tooltips, pickers, floating toast |
| `xl` | 8px | 16px | 16% | 66.7% | Floating navigation panels, lightbox |
| `2xl` | 16px | 32px | 20% | 83.3% | Not used |

The percentages are Soft opacity. Values live in the [shadow recipes](public-packages/ui/src/styles/tokens/appearance/shadow.css).

| Setting | Values | Sets |
| --- | --- | --- |
| `data-shadow` | none, soft (default), medium, strong | `--shadow-level` (0, 1, 2, 3), which multiplies opacity |
| `--elevation-color` | Light: black. Dark: 32% brand, 68% black | Shadow tint |

Put one shadow on the outer surface and keep nested frames flat.

### Surfaces and states

| Element | Treatment |
| --- | --- |
| Default card | `shadow-md`, 1px inside border at 75% |
| Glass card | `shadow-lg`, 24px backdrop blur |
| Published card | `0 6px 26px rgb(0 0 0 / 0.05)` |
| Site header | Floating glass: 65% card fill, `backdrop-blur-2xl`, hairline, soft shadow |
| Dialog | Card fill, 145° primary-to-card gradient, hairline, `{rounded.2xl}`, `p-lg`, `shadow-lg` |
| Field | Input uses card fill, `shadow-md` and `{rounded.2xl}`. [Standalone Textarea](#input-and-textarea) uses background fill. |
| Focus | Buttons use a 2px outline. Fields use `ring-2 ring-ring` and `border-ring`. Both use the `ring` color. |
| Published focus | 2px `{colors.primary-portfolio}` outline, 4px offset |
| Disabled | Muted fill and text. Published pages fade to 48% |

### Which components need a shadow

Give the visible surface one elevation treatment. Leave ordinary layout wrappers, inline content, artwork and nested media flat. Check the [shared surface rules](public-packages/ui/src/styles/foundation/surfaces.css) and the component together. The foundation enforces a resting minimum of `sm` on eligible controls, even for some `shadow-xs` and `shadow-none` classes. Verify the computed shadow in the host and respect the user’s None setting.

| Surface | Resting elevation and exceptions |
| --- | --- |
| Fields and pickers | Input and its multiline variant use `md`. Standalone Textarea, select triggers, OTP digits and date dropdowns have the shared control minimum. Unstyled fields inside ChatInput leave elevation to the frame. |
| Search and filters | Check the field, filter frame and chips separately. Keep focus rings visible. |
| Agent and assistant | AgentAvatar uses `md` while thinking or writing and `sm` otherwise. AgentCompanion’s notice owns `md`. Check the small AssistantFeedbackItem control in context. |
| Editor | LookPicker uses `md`, PreviewFrame `lg` and AppearanceCustomizer `sm`. SortableList raises the dragged row from its `sm` panel to `lg` until drop or cancellation. Check slider and switch thumbs and resize handles separately. |
| Calendar | [DatePicker](public-packages/ui/src/forms/calendar/DatePicker.tsx) uses `lg` and the [schedule](public-packages/ui/src/planning/event-calendar/EventCalendar.tsx) uses `md`. The reviewed Figma treatment used `sm`. |
| Cards and collections | Standalone cards use `md`. Elevated, glass, lifted and direct Masonry cards use `lg`. Check keyboard focus, fine-pointer hover and clipping. FolderStack uses `md` on tabs, `lg` on its active sheet and `sm` on reset. |
| Media | Standalone Media, VideoPlayer and a valid IFramePreview use `lg`. CodeBlock and the LocationMap viewport use `sm`. Lightbox uses a borderless `xl` panel. |
| Navigation and menus | [Floating navigation](public-packages/ui/src/navigation/menu-styles.ts) and its context menus use `xl`. Other floating menus, popovers, tooltips, hover cards and standalone Command use `lg`. Keep menu rows borderless and avoid a second command surface inside dialogs. |
| Overlays | Dialogs use `lg`. Sheet and Drawer use [directional panel shadows](public-packages/ui/src/overlays/panel.css) with a 50% black backdrop. Select lists and default or enhanced Paper use `md`. Glass Paper uses `lg` and backdrop blur. |
| Feedback | Floating and compact Toast use `lg`. Inline Toast, Alert and Avatar use `md`. Tags, chips and EmptyState tiles use `sm`. |

Preserve Button variants, the floating Header’s composite effects and Paper’s highlight. Check one axis at a time. `shadow-md` follows shadow strength, while `data-elevation="ambient"` follows effect intensity.

### Scrollbars

Every scrolling area gets a thin, trackless scrollbar tinted from `--foreground` ([base styles](public-packages/ui/src/styles/tokens/base.css)). Hide one with `[scrollbar-width:none]`.

### Motion

| Motion | Timing | Detail |
| --- | --- | --- |
| Card hover | 150ms card transition | Static cards have no interaction-driven lift. `interaction="lift"` adds a theme-controlled lift, stronger hover border and `shadow-lg`. |
| Card hover glow | 150ms | Primary at 20%, 16px blur. Off with reduced motion or None shadows |
| Dialog open | 200ms | Fade and scale from 95% |
| Tabs indicator | 150ms | `--transition-fast` |
| Button lift and sweep | 200–400ms | `--transition-base`, `--transition-smooth` |
| Media crop | 200ms ease-out | Scale to 1.06 |
| Card entrance | 300–400ms | 8px reveal |
| Card float and pulse | 2s loop | −12px, or 0.55 opacity |
| Animated background | 3s | `--primary` at 18% and 10% |

Ambient artwork reads `--motion-decor` and functional motion reads `--motion-scale`. Reduced motion sets both to zero.

| Token                 | Value                          |
| --------------------- | ------------------------------ |
| `--transition-fast`   | 150ms                          |
| `--transition-base`   | 200ms                          |
| `--transition-medium` | 300ms                          |
| `--transition-smooth` | 400ms                          |
| `--transition-slow`   | 500ms                          |
| `--ease-in-out`       | `cubic-bezier(0.4, 0, 0.2, 1)` |

| Attribute | Values | Sets |
| --- | --- | --- |
| `data-transition` | none, base, smooth, bouncy | `--transition-duration`, `--transition-ease`, `--motion-scale` |
| `data-animation` | none, smooth, bouncy (after [normalization](public-packages/ui/src/theme/variables/preferences.ts)) | `--anim-speed`, `--anim-ease`, `--motion-decor` |
| `data-ease` | standard, emphasized | `--ease-in-out` |
| `data-perspective` | flat (300px), normal (800px), dramatic (1200px) | `--perspective` |

### Effects and motion variables

Check the [effect presets and recipes](public-packages/ui/src/styles/tokens/effects/index.css) and [motion inputs](public-packages/ui/src/styles/tokens/motion.css). Compare live values in [Storybook Effects](http://localhost:6006/?path=/story/storybook-effects--default).

| To set | Write |
| --- | --- |
| A preset for a scope | `data-effect-intensity`: none, subtle, balanced (default), expressive |
| One value | `data-effect-glow-blur="14px"`; it wins over the preset and is inherited |
| A recipe | An attribute from the table below, on the element |
| Card and Background | `material`, `borderEffect`, `lighting`, `effect`, `composition` props |
| Headings | `textEffect="gradient"` on `SectionHeading` and `PageHeading` |
| Scrolling | `Background` props `reveal`, `parallax`, `scrollProgress`, `scrollToTop`, `scrollButton` |
| Between sections | Place [Marquee](http://localhost:6006/?path=/story/ui-effects-marquee--default) from `@mystudio/ui/marquee` between two section frames. Use `plain` for inherited styling, `tinted` for a subtle break or `ribbon` for a brand band. Choose `direction`, `duration` in seconds and `fadeEdges`. Keep the pause control and use children without IDs because the loop repeats them. |
| A saved preference | [Lists](public-packages/ui/src/theme/variables/options.ts), editor in `@mystudio/ui/appearance` |

| Recipe attribute | Values |
| --- | --- |
| `data-material` | glass, frosted, translucent, metallic, iridescent, floating |
| `data-border-effect` | gradient, beam, reflective, shine |
| `data-effect-border` | shimmer, on a positioned surface. Set `--motion-border-outset` to its border width to align the shimmer with the outside edge. |
| `data-elevation` | ambient, directional, inset, glow |
| `data-lighting` | ambient, directional, accent, edge |
| `data-fill` | gradient |
| `data-mask` | fade-right, fade-bottom, feathered, clip, diagonal, radial-reveal |
| `data-background-effect` | aurora, mesh, orbs, grid, spotlight, waves, grain, milky-way, platform, login-orbit, eclipse, folded-light, portfolio-halo |
| `data-background-image` | topo, constellation, triangles, circuit, rings, blobs |
| `data-text-effect` | gradient, word-in |
| `data-hover` | lift |
| `data-pointer` | magnetic, tilt |

The tables below list each preset. Swap the leading `data-` for `--` to get the CSS variable. Durations take `ms` or `s`; unitless numbers stay unitless.

#### Glow

| Attribute | None | Subtle | Balanced | Expressive |
| --- | --- | --- | --- | --- |
| `data-effect-glow-color` | `var(--primary)` | `var(--primary)` | `var(--primary)` | `var(--primary)` |
| `data-effect-glow-opacity` | `0%` | `15%` | `40%` | `75%` |
| `data-effect-glow-blur` | `0px` | `8px` | `20px` | `38px` |
| `data-effect-glow-spread` | `0px` | `0px` | `0px` | `2px` |

#### Ambient shadow

| Attribute                            | None  | Subtle | Balanced | Expressive |
| ------------------------------------ | ----- | ------ | -------- | ---------- |
| `data-effect-ambient-shadow-opacity` | `0%`  | `8%`   | `13%`    | `20%`      |
| `data-effect-ambient-shadow-blur`    | `0px` | `18px` | `45px`   | `60px`     |
| `data-effect-ambient-shadow-y`       | `0px` | `6px`  | `20px`   | `28px`     |
| `data-effect-ambient-shadow-spread`  | `0px` | `-3px` | `-8px`   | `-12px`    |

The color is `--foreground` mixed with transparent at the shadow opacity.

#### Materials

| Attribute                          | None  | Subtle | Balanced | Expressive |
| ---------------------------------- | ----- | ------ | -------- | ---------- |
| `data-effect-glass-opacity`        | `0%`  | `20%`  | `30%`    | `45%`      |
| `data-effect-frosted-opacity`      | `0%`  | `45%`  | `68%`    | `82%`      |
| `data-effect-translucent-opacity`  | `0%`  | `25%`  | `40%`    | `55%`      |
| `data-effect-glass-blur`           | `0px` | `4px`  | `12px`   | `24px`     |
| `data-effect-frosted-blur`         | `0px` | `12px` | `16px`   | `40px`     |
| `data-effect-glass-border-opacity` | `0%`  | `20%`  | `40%`    | `60%`      |

#### Gradient, border and pattern

| Attribute                      | None     | Subtle   | Balanced | Expressive |
| ------------------------------ | -------- | -------- | -------- | ---------- |
| `data-effect-gradient-angle`   | `135deg` | `135deg` | `135deg` | `135deg`   |
| `data-effect-gradient-opacity` | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-border-width`     | `0px`    | `1px`    | `2px`    | `3px`      |
| `data-effect-beam-width`       | `0px`    | `2px`    | `3px`    | `3px`      |
| `data-effect-beam-intensity`   | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-shine-opacity`    | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-pattern-size`     | `24px`   | `16px`   | `24px`   | `32px`     |
| `data-effect-pattern-gap`      | `22px`   | `32px`   | `22px`   | `16px`     |
| `data-effect-pattern-opacity`  | `0%`     | `15%`    | `32%`    | `50%`      |
| `data-effect-mask-size`        | `100%`   | `85%`    | `65%`    | `55%`      |
| `data-effect-mask-position`    | `50%`    | `50%`    | `50%`    | `50%`      |
| `data-effect-mask-feather`     | `0%`     | `20%`    | `35%`    | `55%`      |

#### Motion settings

| Attribute | None | Subtle | Balanced | Expressive |
| --- | --- | --- | --- | --- |
| `data-effect-motion-duration` | `0ms` | `150ms` | `300ms` | `500ms` |
| `data-effect-motion-easing` | `linear` | `cubic-bezier(0.4, 0, 0.2, 1)` | `cubic-bezier(0.4, 0, 0.2, 1)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `data-effect-motion-delay` | `0ms` | `0ms` | `60ms` | `100ms` |
| `data-effect-motion-stagger` | `0ms` | `40ms` | `80ms` | `120ms` |
| `data-effect-motion-translate` | `0px` | `2px` | `6px` | `12px` |
| `data-effect-motion-scale` | `1` | `1.01` | `1.03` | `1.06` |
| `data-effect-motion-rotate` | `0deg` | `1deg` | `3deg` | `6deg` |
| `data-effect-motion-tilt` | `0deg` | `3deg` | `8deg` | `12deg` |
| `data-effect-motion-perspective` | `800px` | `800px` | `800px` | `800px` |
| `data-effect-parallax-speed` | `0` | `0.12` | `0.25` | `0.4` |
| `data-effect-reveal-distance` | `0px` | `12px` | `24px` | `40px` |
| `data-effect-spring-stiffness` | `180` | `220` | `180` | `140` |
| `data-effect-spring-damping` | `22` | `28` | `22` | `14` |
| `data-effect-spring-mass` | `1` | `1` | `1` | `1` |

#### Motion accessibility

| Attribute                           | Full motion | Reduced motion | Touch |
| ----------------------------------- | ----------- | -------------- | ----- |
| `data-effect-allow-motion`          | `1`         | `0`            | `1`   |
| `data-effect-allow-parallax`        | `1`         | `0`            | `1`   |
| `data-effect-allow-pointer-effects` | `1`         | `0`            | `0`   |
| `data-effect-allow-continuous`      | `0`         | `0`            | `0`   |
| `data-effect-duration-multiplier`   | `1`         | `0`            | `1`   |
| `data-effect-distance-multiplier`   | `1`         | `0`            | `1`   |

Reduced motion, `data-transition="none"` or `data-animation="none"` stops motion, including nested opt-ins. Continuous effects need `data-effect-allow-continuous="1"` and a pause control.

#### Shared recipe values

These come from the preset and have no saved setting.

| CSS variable                  | None                        | Subtle | Balanced | Expressive |
| ----------------------------- | --------------------------- | ------ | -------- | ---------- |
| `--effect-glass-color`        | `var(--card)`               | same   | same     | same       |
| `--effect-glass-border-color` | `var(--border)`             | same   | same     | same       |
| `--effect-gradient-start`     | `var(--primary)`            | same   | same     | same       |
| `--effect-gradient-end`       | `var(--accent)`             | same   | same     | same       |
| `--effect-beam-duration`      | 4s                          | 6s     | 4s       | 3s         |
| `--effect-beam-track-opacity` | 0%                          | 10%    | 18%      | 24%        |
| `--effect-beam-rest-angle`    | 220deg                      | 220deg | 220deg   | 220deg     |
| `--effect-shine-color`        | `var(--primary-foreground)` | same   | same     | same       |
| `--effect-shine-angle`        | 105deg                      | 105deg | 105deg   | 105deg     |
| `--effect-shine-strength`     | 0%                          | 36%    | 36%      | 36%        |
| `--effect-shine-duration`     | 1.1s                        | 1.1s   | 1.1s     | 1.1s       |
| `--effect-shine-easing`       | `var(--ease-out-expo)`      | same   | same     | same       |
| `--effect-reflective-opacity` | 0%                          | 55%    | 100%     | 100%       |
| `--effect-iridescent-angle`   | 120deg                      | 120deg | 120deg   | 120deg     |

## Shapes

Figma `radius/lg` and `radius/xl` map to `var(--radius-lg)` and `var(--radius-xl)`. In Base mode they are 8px and 12px, the same as `rounded-lg` and `rounded-xl`, and `data-radius` scales both. Published portfolios set them to the owner's portfolio radius. The following utility scale is multiplied by `--radius-scale` (default 1). Controls stay small. Cards are the roundest component surface.

| Token | Value | Use |
| --- | --- | --- |
| `{rounded.xs}` | 2px | Smallest chrome |
| `{rounded.sm}` | 4px | Tight chrome |
| `{rounded.md}` | 6px | Standalone Textarea, `presentation="icon"`, compact `sm`/`xs` and `icon-sm`/`icon-xs` |
| `{rounded.lg}` | 8px | Compact `default`, `lg`, `icon` and `icon-lg` buttons. Studio buttons use this token too. |
| `{rounded.xl}` | 12px | Cards |
| `{rounded.2xl}` | 16px | Dialogs, portfolio fields, large shells |
| `{rounded.full}` | 9999px | Badges, dialog close, theme toggle, status dot |

Published chrome includes fixed 10px navigation and language triggers. Studio buttons use `rounded-lg`, which follows the active radius token, including portfolio theme overrides.

## Components

### 05 Shared UI component contracts

The recipes below are the pieces that define the look, in the same sense as Airbnb's search bar, listing card, and primary button. Controls, sections, editors, and chat surfaces from `public-packages/ui` are listed in [the UI catalog](.agents/skills/using-mystudio-ui/references/CATALOG.md). Visual rules stay here. The catalog is the inventory. Package catalogs are generated with `pnpm generate:catalogs`; edit `catalog.guide.md` for written guidance and run `pnpm check:catalogs` to verify the outputs.

#### Toggle controls

Use `@mystudio/ui/toggle` for one on/off button. Choose the icon or label presentation. A pressed toggle has a light brand tint and border. Use `ToggleGroup` and `ToggleGroupItem` from `@mystudio/ui/toggle-group` for single or multiple choices. A single group allows clearing the selected option.

Use `@mystudio/ui/segmented-control` when one choice must remain selected. Arrow keys select the adjacent segment and the raised indicator follows it. In the toggle-group presentation, arrows move focus and Space or Enter selects the button.

#### Button

`public-packages/ui/src/actions/button`

Use `Button` from `@mystudio/ui/button`. The default is `variant="primary" size="md"`, a 32px primary action. Every variant shares the same heights, so buttons line up side by side. Choose `secondary`, `subtle`, `outline`, `ghost`, `text`, `destructive` or `link` for quieter actions. Set `appearance`, `effect` and `motion` directly on Button. Classic appearance and no decorative motion or effect are the defaults.

Sizes are `xs` (24px), `sm` (28px), `md` (32px), `lg` (36px) and `xl` (40px). The square icon sizes are `icon-xs` (24px), `icon-sm` (28px), `icon` (32px) and `icon-lg` (36px). See [button styles](public-packages/ui/src/actions/button/styles.ts) for hover, focus and disabled states.

#### Link

Use `Link` from `@mystudio/ui/link` for text destinations. Links inherit the surrounding type size. Default and muted links keep their underline in body copy. Plain links suit standalone navigation and underline on hover. All variants show a visible keyboard focus outline. Use `showExternalIcon` when an external destination needs a visual cue. See the [Link component source](public-packages/ui/src/navigation/link/Link.tsx).

#### Icon button

Use `Button` with `presentation="icon"` and a descriptive `aria-label`. The square sizes are 24px (`xs`), 28px (`sm`), 36px (default) and 40px (`lg`). All use `rounded-md`. The `default` variant uses `bg-primary` and `text-primary-foreground`. Use `outline` for a border and background fill, or `ghost` for a transparent button at rest.

#### Icons & quick actions

Use Lucide icons through `@mystudio/ui/icons`, which re-exports `lucide-react`. Do not create a separate icon registry or duplicate existing icons.

Icons follow text color by default. Choose `inherit`, `primary`, `foreground` or `muted` with `data-icon-color`, the provider's `defaultIconColor` or a local `ThemeScopeProvider` appearance override. Saved choices take precedence over the provider default. Buttons and links retain their text color. Explicit Lucide colors and icon utility classes take priority. Try the [icon playground](http://localhost:6006/?path=/story/ui-icons--provider-settings) to compare size and stroke settings.

[Figma icon reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3738)

Prefer shared `IconButton` or Button's icon-only variants for recognizable, compact actions.

| Action                 | Preferred icon |
| ---------------------- | -------------- |
| Send message           | ArrowUp        |
| Submit input           | ArrowRight     |
| Clear / Close / Cancel | X              |
| Add                    | Plus           |
| Confirm                | Check          |
| Edit                   | Pencil         |
| Delete                 | Trash2         |
| Search                 | Search         |
| Stop generation        | Square         |
| Retry / Refresh        | RefreshCw      |
| More actions           | Ellipsis       |
| Copy                   | Copy           |
| Download               | Download       |
| Upload                 | Upload         |
| Reorder                | GripVertical   |

**Rules:**

- Check existing shared components and Lucide exports before creating any action control.
- Prefer icon-only actions in inputs, composers, toolbars, cards, editors, headers and compact layouts.
- Use text or icon-and-text buttons when the action is ambiguous or represents an important workflow decision.
- Provide accessible names and tooltips for icon-only actions.
- Preserve semantic colors, sizing, disabled, hover, focus, pressed and loading states.
- Use existing theme tokens and shared component variants.
- Match the approved Figma icon and interaction behavior.
- Do not use custom SVGs when an appropriate Lucide icon exists.
- Review action consistency across Light and Dark themes and desktop and mobile layouts.

#### Badge

[Badge](public-packages/ui/src/feedback/badge/Badge.tsx) from `@mystudio/ui/badge` is a non-interactive pill. Use `default` for primary emphasis, `secondary` for muted emphasis or `destructive` for danger. The other variants are `outline`, `ghost` and `link`. Pair color with a meaningful label.

#### Card

Use [Card](public-packages/ui/src/cards/card/Card.tsx) from `@mystudio/ui/card`. Select a surface with `type`. The default `stack` layout uses `p-md` and `gap-md`. `SectionCard` uses the same surface with optional title and description slots.

| `type`     | Surface                             | Shadow      |
| ---------- | ----------------------------------- | ----------- |
| `default`  | Card fill and 75% border            | `shadow-md` |
| `elevated` | Solid lead panel                    | `shadow-lg` |
| `glass`    | Translucent fill and backdrop blur  | `shadow-lg` |
| `gradient` | Primary through card to accent      | `shadow-md` |
| `subtle`   | Muted fill with a softer border     | `shadow-md` |
| `ghost`    | Transparent fill and border         | None        |
| `outline`  | Transparent fill and visible border | `shadow-md` |

`interaction` defaults to `static`, which adds no movement. Opt in to `lift` for actionable cards. It applies the theme's lift recipe on hover or keyboard focus, strengthens the border on fine-pointer hover and uses `shadow-lg` on hover or keyboard focus. `appearance` can override the fill and border. The `none` appearance removes the shadow. Compare [Default](http://localhost:6006/?path=/story/ui-cards-card--default) and [Elevated](http://localhost:6006/?path=/story/ui-cards-card--elevated) in both themes.

#### Input and textarea

`public-packages/ui/src/forms/input` and `public-packages/ui/src/forms/textarea`

Use `<Input textarea rows={3} />` to show three lines and scroll when the text exceeds them. Omit `rows` to let the styled field grow with its content.

[Input](public-packages/ui/src/forms/input/Input.tsx) is 36px tall by default, 44px with `density="comfortable"` and 59px with `size="lg"`. Its multiline variant uses the same minimum heights. Both use `border-input`, `bg-card`, `rounded-2xl` and `shadow-md`. Keyboard focus adds a ring. Errors use a destructive border and a tinted focus ring. Disabled fields use 60% opacity.

[Textarea](public-packages/ui/src/forms/textarea/Textarea.tsx) starts at 64px with `rounded-md` and a muted foreground border. Its large size starts at 107px with card fill and larger corners. Check the [resting shadow](#which-components-need-a-shadow) with the foundation loaded.

Use Input’s `icon` and `iconPosition` props for a decorative 16px glyph at the logical start or end. Header, Appearance and CatalogPicker use [SearchBar](public-packages/ui/src/navigation/search-bar/SearchBar.tsx) for the search icon. Use the same SearchBar with `layout="wide"` or `layout="compact"` for category filters, reset and live result status.

#### Settings row and file upload

`@mystudio/ui/settings-row` displays a title with an optional icon and description. Its switch variant keeps the 36 × 20px control beside the copy as text wraps and uses the title as the accessible name.

`@mystudio/ui/file-upload` pairs a labeled file chooser with a single-line filename and helper or error copy. The consuming form sets file constraints and handles validation and submission.

#### Dialog

`public-packages/ui/src/overlays/dialog`

The centered panel sits over a 50% black overlay with a small backdrop blur. It uses `bg-card` and a 145° gradient from an 8.5% primary mix to card at the 75% stop, a hairline, `rounded-2xl` (16px at Base), `p-lg` (24px at Comfortable) and `shadow-lg`. The default `md` size caps width at `max-w-lg`. Use `max-w-sm` with `sm` or `max-w-2xl` with `lg`. It fades and scales in over 200ms. The title is 20px semibold and the description is 14px muted. The close control sits `--spacing-md` from the top and right. See [modal styles](public-packages/ui/src/overlays/modal-styles.ts) and [Dialog](public-packages/ui/src/overlays/dialog/Dialog.tsx).

#### Typography component

`public-packages/ui/src/typography`

Use the named variants instead of setting size by hand. `h1`–`h6` map to the table above. `body1` is `{typography.body}`. `body2` and `small` are 14px. `caption` and `overline` are 12px. Overline is uppercase with wide tracking. `code` sits on `{colors.muted-foreground}` with `{rounded.sm}` and 6px horizontal padding. Color options are `default`, `muted`, `primary`, `destructive`, `success`, `warning`, and `info`.

#### Flex layout

`public-packages/ui/src/layout/flex`

`Flex` is the layout primitive. Direction, gap, and alignment use the spacing scale (`xs` through `3xl`). `FlexRow`, `FlexCol`, and `FlexStack` are the row, column, and stacked column. Gap defaults to `{spacing.md}` when a stack does not set one.

### 06 Navigation and page chrome

In [Navigation](.agents/skills/using-mystudio-ui/references/CATALOG.md#navigation), keep related parts beside the parent and import them from the same package entry. For example, `@mystudio/ui/sidebar` provides `Sidebar`, `TeamSwitcher`, `NavMain`, `SidebarNavigationList`, `SidebarNavRow` and `NavUser`. These parts share the sidebar’s collapsed state. Each keeps its own Figma master, story and tests.

#### Page frame

Each app's root layout renders [PageLayout](public-packages/ui/src/layout/page-shell/PageLayout.tsx) from `@mystudio/ui/page-shell` once. It draws the skip link, the header, the page's one `main`, the footer and page effects. Pages render their content alone. Studio picks its floating [PageHeader](public-packages/ui/src/layout/header/PageHeader.tsx) and responsive [PageFooter](public-packages/ui/src/layout/footer/PageFooter.tsx) by URL in the `@header` and `@footer` slots. Hide the footer in the portfolio editor. Supply account, language and permission-dependent controls from the app. Site pages keep their own branding and navigation.

#### Header

[Header](public-packages/ui/src/layout/header/Header.tsx) from `@mystudio/ui/header` accepts leading content, navigation, search, settings and actions. Choose the `public`, `studio` or `portfolio` context and a viewport preset. The host owns sticky positioning and menu behavior.

#### Profile menu

[ProfileMenu](public-packages/ui/src/navigation/profile-menu/ProfileMenu.tsx) from `@mystudio/ui/profile-menu` opens a dropdown by default from a 40px avatar button. Keep the border and elevation on the menu surface. Rows have no individual borders. Pass [localized link groups and a sign-out action](public-packages/ui/README.md#account-menu). The app supplies permitted destinations and handles the session. Use `presentation="panel"` for an embedded menu with custom children and a footer.

#### Footer

[Footer](public-packages/ui/src/layout/footer/Footer.tsx) from `@mystudio/ui/footer` arranges brand, navigation, settings and copyright in desktop rows or mobile stacks. Keep the final row clear of floating actions.

#### Published page chrome

Use the site’s own navigation, page title, theme and language controls. Preserve the template’s type hierarchy and the author’s palette at every width. For sticky headers, test the first heading and anchor destinations with zoom and a wrapped navigation label. Check the [portfolio presentation guide](packages/pageforge/docs/portfolio-presentation.md) for renderer-specific rules.

### 07 Display and media components

#### FolderStack

[FolderStack](public-packages/ui/src/collections/folder-stack/FolderStack.tsx) from `@mystudio/ui/folder-stack`

Layered folder tabs. Selecting a tab brings its layer forward and dims the rest. Hover previews a tab without selecting it. A reset control (with an accessible `resetLabel`) clears the selection and returns the stack to its resting layers. Selection and reset must be reachable by keyboard.

#### Steps

[Steps](public-packages/ui/src/collections/steps/Steps.tsx) from `@mystudio/ui/steps`

Use numbers for a sequence or icons for named sections. The current marker takes the primary color and a soft glow. In a sidebar, space the markers across its full height and extend the connectors between them. Allow scrolling when the list needs more room. Below 6rem of available width, stack the marker above the label and hide the connector. In Appearance, selecting a step scrolls to the section and scrolling updates the current step. Keep Reset beside the search field and use the medium corner radius for the field.

#### Timeline

[Timeline](public-packages/ui/src/collections/timeline/Timeline.tsx) from `@mystudio/ui/timeline` with `@mystudio/ui/timeline-item` children

A left connector line with one marker per entry. Markers are small filled dots on the connector. The active or current entry takes the accent marker and stronger text. Items keep 16px padding and vertical rhythm. Connectors use the hairline color, never the accent.

#### Media

`@mystudio/ui/media`, `@mystudio/ui/iframe-preview` and `@mystudio/ui/location-map`

Every external or embedded source defines five states: **preview** (stable aspect ratio, reserved height), **consent** (explain the third-party source and ask before loading), **loading**, **error** (message and safe retry or a link out), and **external source** (label the origin). Never stretch or crop screenshots until the UI becomes misleading. Map frames use the 400px, 12px-radius frame. Do not show blurred private screenshots in public cards.

#### Data display

`@mystudio/ui/data-table`, `@mystudio/ui/collection-grid` and `@mystudio/ui/list`

Tables use semantic tokens with a hairline header, tabular numerals, and a sticky header when scrolling. Filters sit above the data and show active filters as removable tags. Lists reuse Card or Item rows. Every collection defines its **empty state**: an explanation, a clear action if allowed, and no fabricated records.

### 08 Chat and companion components

`public-packages/ui/src/chat`

Compose [ChatWindow](public-packages/ui/src/chat/chat-window/ChatWindow.tsx) with `@mystudio/ui/chat-input` and `@mystudio/ui/chat-starters`. Keep requests, permissions and persistence with the host. Existing Studio and visitor screens still use legacy chat contracts.

#### Chat contracts

- **Composer** shows three draft lines in inline and stacked layouts, with scrolling for longer messages. Enter sends, Shift+Enter adds a line and Stop returns focus to the draft. A starter fills the draft without submitting.
- **Feature guide and starters** use the shared effect compositions on individual cards. The guide uses a labelled bell-off button to turn off automatic tips.
- **Messages** use `@mystudio/ui/chat-bubble` or `@mystudio/ui/chat-message-bubble`. All bubbles use the active brand tint, with a stronger fill and border for sent messages. Set `arriving` only for new items. Keep keys stable during streaming. History stays still.
- **Conversation details** use a small monospace note with a transparent background. An optional info button reveals the detail and closes it with Escape.
- **Conversation layout** keeps 6px between the thread and composer. Scrollable threads use a short edge fade where there are more messages to reveal.
- **Motion** uses a 200ms fade and 6px rise for new messages and notices. Respect reduced motion for entrances and the dots in `@mystudio/ui/chat-typing`.
- **Companion** uses `@mystudio/ui/agent-companion` and `@mystudio/ui/agent-notice`. The floating Studio launcher starts at [60 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=4390-5924) on the homepage and in Studio. The dock and Theme settings share a 16 px zoom step and a 48–208 px range. Preserve saved sizes and positions. The notice carries `shadow-md`. Keep the wrapper transparent.
- **Neutral assistant** uses `agent="neutral"` on the avatar, companion or guided companion to omit the product badge and accessories. Supply the host’s translated name. Studio remains the default avatar.

### 09 Sections and page compositions

#### Section library

Find the [section primitives](.agents/skills/using-mystudio-ui/references/CATALOG.md#sections) in `public-packages/ui/src/sections`. Use `Card` for service items and `RadioButton` for labelled choices in `RadioGroup`. Pass the form name and selected value to the group. Existing `SectionCard` wrappers and custom `RadioGroupItem` labels remain supported.

Use `@mystudio/ui/section` for the shared frame. It accepts a background, header, cover, content and footer. Keep screen-specific headings, item counts and calls to action in the consumer.

The [Engineer portfolio](packages/pageforge/src/editor/portfolio/EngineerPage.tsx) accepts `heroVariant="plain"` for a transparent, borderless introduction or `heroVariant="framed"` for a tinted panel with a border. The featured layout defaults to plain unless a background image or video needs the framed panel for contrast. Both variants keep the Selected work cards.

#### Homepage and reusable controls

The [homepage](apps/devstudio/src/components/platform/home/HomePage.tsx) introduces the product, shows websites and Studio, then lets visitors try a theme and browse the library before the FAQ and final action. Preview changes stay inside the preview. The app supplies localized copy, examples, routes and sign-in state.

| Need | Reuse | Keep with the consumer |
| --- | --- | --- |
| Expand questions | `@mystudio/ui/faq-list` | Translations, heading and page anchors |
| Browse examples | `@mystudio/ui/library-picker` | Item IDs, previews, results text and selected item |
| Try a theme | `@mystudio/ui/theme-choices` | Available options, current value and save behavior |

See the [component guide](public-packages/ui/README.md#reusable-page-controls) and [homepage checks](docs/testing/manual-testing.md#home).

#### PageForge builders

[Site Builder](packages/pageforge/src/editor/site-builder) manages the site and its pages. Selecting a page opens [Page Builder](packages/pageforge/src/editor/page-builder) to arrange sections. **Edit section** opens [Section Builder](packages/pageforge/src/editor/section-builder) for content and appearance. Keep the selected page, section and return action clear.

Inherit the site theme until a page or section sets an override. Verify that clearing the override restores inheritance. Changing Studio appearance must leave the website and its preview intact. Compare the same template, content and revision through preview, application, saved and reopened draft, and confirmed published output. Check neighboring sections for leakage. Use the [PageForge reference](packages/pageforge/README.md#section-builder-reference) for saved values, supported variants and inventory commands.

#### Functional sections

Use the shared section frame for reusable presentation. The feature supplies data, permissions, actions and [state handling](#theme-and-state-matrix).

| Feature | Interaction |
| --- | --- |
| Calendar and tasks | Preserve chronological order, show the active date and pair status colors with text or icons. |
| Boards | Keep the current column clear and make horizontal scrolling discoverable on mobile. |
| Fitness | Prioritize touch targets, completion and readable numbers for reps and time. |
| Jobs | Identify sources and access limits before an irreversible action. |
| Assistant | Distinguish loading, proposed changes and confirmed results. Label sources. |

### 10 Website and app templates

#### Website templates

Templates are editorial compositions assembled from reusable sections. Each template has its own **independent brand identity** (palette, type pairing, imagery), expressed through `data-portfolio-theme` and section settings, not by forking shared components. A template never copies a shared control: it composes `public-packages/ui` components and sections, and it adds only a layout and art direction. Template starters live in `packages/pageforge/src/catalog/templates/block-templates.ts`.

The [Editorial Portfolio starter](packages/pageforge/src/catalog/templates/portfolio-starters.ts) uses PageForge's cover, split and flow layouts. The Split layout keeps the aside in view while the main content scrolls when the page container is at least 48rem wide. Below that width, the aside follows the main content in reading order.

#### App templates

For Studio editors, keep the workspace title, current selection, save status and preview together. For a schedule or tracking app, lead with the relevant date and task list, then open details for the selected item. Keep app-specific actions outside reusable template controls.

## Do and don't

Reuse semantic tokens, [shared icons](public-packages/ui/src/icons) and public component variants. Keep app links, translations and account decisions in the host. Avoid hard-coded palettes and nested shadows on ordinary rows.

### Interaction states

Show focus, pending work, errors and recovery. Keep actions reachable by keyboard and touch. Respect reduced motion and preserve edits when a save fails.

### 11 Responsive, accessibility and interaction rules

#### Responsive layout and density

Use existing breakpoints and available CSS variables as the source of truth. For new compositions, target:

| Width | Gutters | Layout |
| --- | --- | --- |
| 320–639px | 16px | One-column content; horizontal tabs scroll with visible affordance; drawers for long navigation |
| 640–1023px | 24px | Flexible two-column cards where readable; editors switch between stacked/toggleable preview |
| 1024–1279px | 32px | Side navigation + workspace, bounded content |
| >=1280px | 40px | Limit reading/content width to ~1200–1280px; avoid infinitely stretched text |

Maintain the existing **4px base scale and Compact / Comfortable / Spacious presets**; do not replace them with an incompatible 8px-only spacing model. Composition gaps should generally use multiples of 8px, with 4px for small icon/label alignment. Desktop marketing sections may use the existing 56px published-section rhythm. Prefer 44px usable touch targets for primary mobile interactions; the 24–36px compact controls documented above remain appropriate in dense desktop toolbars when their tap targets are enlarged on touch layouts. Use tabular numerals for hours, workout reps, prices and analytics.

Image handling: avatar 1:1, portfolio/feature preview 16:9 or contained original ratio, card preview 4:3 or 16:9 consistently within its grid; never stretch or crop screenshots to the point that their UI becomes misleading. Reserve media height before loading. Do not show blurred private screenshots in public gallery cards.

#### Motion and interaction language

The established quiet 150ms hover transition and 200ms dialog animation remain the default. **Framer Motion is already a workspace dependency**, but is optional per screen. Use motion sparingly:

- Card hover: static cards have no interaction-driven lift. `interaction="lift"` uses the active motion recipe for movement, strengthens the border on fine-pointer hover and uses `shadow-lg`. Keep nested buttons independently reachable and avoid combined hover effects that obscure labels.
- Section entrance: opacity + 8–12px translation over 220–320ms, once when relevant; no page-wide cascade of dozens of animated controls.
- Dialogs/drawers: focus trapped and restored; no animation that delays interaction. Keyboard Escape closes dismissible overlays.
- Theme switching: no flash of incorrect appearance across route changes; changing palette must not silently reset density or radius settings.
- Calendar/task interactions: direct and predictable drag/drop indicators; completion status is readable without relying on bounce, confetti or color alone.
- Under `prefers-reduced-motion: reduce`: remove decorative transforms, parallax, scroll reveals and autoplay; preserve clear instantaneous state changes. On touch devices, never hide a mandatory action behind hover.

Use the existing component and palette semantics from the sections above, not new one-off CSS colors. WCAG AA contrast targets: 4.5:1 for normal text, 3:1 for large text and relevant non-text UI boundaries. Keyboard focus must be visible on both dark studio and light component canvas, ideally using the established outline/ring tokens. Preserve zoom usability at 200%, including dialogs and mobile navigation.

#### Theme and state matrix

Test these as _independent_ dimensions: interface theme (for example Platform, Studio or Paper), mode (light/dark/system), brand palette (`data-brand`), density, radius/text scales, and published portfolio RGB theme (`data-portfolio-theme`). Do not overwrite publication-specific palettes via the editor's component theme. Read [Tailwind and theme reference](public-packages/ui/docs/styling.md) and [shared token entry](public-packages/ui/src/styles/tokens/index.css) before editing the token pipeline.

Every major block must define:

| State | Expected treatment |
| --- | --- |
| Loading | Skeleton matches final text/media geometry and reserves space |
| Empty | Useful explanation, clear action if allowed, no fabricated sample records |
| Error | Error message + safe retry while preserving user edits |
| Permission denied | Explicit sign-in/access state, without private data fallback |
| Saving/processing | Non-duplicating action, disabled only as needed, status announced |
| Success | Confirmed result and clear next action, not an optimistic promise |
| Offline/notification unavailable | Honest fallback and recovery instructions |

For authentication, billing, AI and saved tasks, **visual polish must not change behavior**: keep the server as authority for access, published snapshots, subscriptions, revisions, and ownership. Do not make disabled integrations look available.

#### Component ownership and reuse

1. Keep reusable controls and section primitives in [UI](public-packages/ui/README.md). UI has no workspace dependencies. Pass labels, routes, state and callbacks through its public API.
2. Keep builders, templates and published portfolio rendering in [PageForge](packages/pageforge/README.md). Put MyStudio screen composition and server bindings in the app's [components](apps/devstudio/src/components) and [server bindings](apps/devstudio/src/lib).
3. Cover reusable controls with [Storybook interactions](public-packages/ui/docs/storybook.md) using fictional data. Include a realistic composition and test the same behavior in the host.

### 12 Figma governance and visual acceptance

#### Figma design governance

1. Approved Figma masters define visual appearance. React defines shipped behavior.
2. Reuse shared components and keep their master IDs and editable properties. Never detach a shared component to restyle it.
3. Mark every design as **approved** or **proposal**. Only approved designs drive implementation.
4. Verify desktop, tablet and mobile layouts in Light, Dark and one alternate theme.
5. Never duplicate shared UI components inside section or template libraries. Import the shared master.
6. Track visual approval, React parity and Code Connect publication as three independent states.

Record differences in the [owning review](#active-ui-plans) when authorized. Preserve approved compositions and existing dependencies. Keep review-only work read-only, including mode changes and test frames. [Protect shared work](.agents/skills/design-review/SKILL.md#protect-shared-work) before edits.

#### Library organization

Place each family directly under its category. Group the canonical master or set with linked Light and Dark specimens at identical content, state and width. Separate supplementary QA and label simulations. Use two columns for wide examples, three for mixed families or four for compact controls where they fit. Wrap or stack wider groups. Fit outer documentation frames to content plus consistent padding. Inspect neighboring bounds at normal zoom.

Preserve intrinsic dimensions, meaningful responsive widths, master and variant IDs, keys, overrides, bindings and prototype destinations. Count family-owned bindings separately from inherited values, overrides and intentional exceptions. Inspect compositions even when a page has zero local masters.

#### Visual acceptance checklist

For changes to prominent screens, capture and review **375×812 mobile, 768×1024 tablet and 1440×900 desktop**. Include light/dark foundation states; for published portfolios, test light/dark user-selected portfolio themes; include one alternate brand, text scaling and Compact/Spacious density. Check 320px widths and 200% text zoom.

- No horizontal page overflow, clipped headings or scroll-locked dialogs.
- Header, primary CTA, information hierarchy and forms readable without hover.
- Screenshot/preview media displays at stable aspect ratios without layout shift.
- [Measure contrast](.agents/skills/design-review/references/visual-quality.md#measure-legibility) after compositing at the weakest point behind text or icons across crops and states. Compare unrounded ratios with the [contrast targets](#motion-and-interaction-language).
- Verify keyboard order, visible focus and return, accessible names, touch targets, reduced motion and long localized text. Activate nested controls with decorative effects enabled to catch blocked hits.
- Compare hierarchy, type, spacing, imagery and depth with an approved example at actual size. A correct binding count cannot clear a visual regression.
- Calendar chronological ordering and task controls remain usable on touch.
- Loading, empty, failure, disabled and permission states have coherent visual output.
- Authentication, private-profile visibility, persisted preferences, billing and state revisions remain unchanged by visual-only work.
- Follow the [verification gates](AGENTS.md#verification-gates) for the affected surface and record any checks that still need review.

### Known gaps

Check [open foundation gaps](#open-gaps) and [Storybook QA](public-packages/ui/docs/storybook.md) for known differences. Verify rendered contrast and live associations separately.

## UI review

For a full Figma review, follow the [family workflow](.agents/skills/design-review/workflows/component-review.md) and report [one decision per family](.agents/skills/design-review/SKILL.md#finish). For a page or section, check the [composition and responsive examples](.agents/skills/design-review/workflows/page-art-direction.md#compose-one-frame). Before changing a shared master, verify [who inherits the change and how to recover](.agents/skills/design-review/SKILL.md#protect-shared-work).

Review a single family or composition at a time. Start with the [existing master](#look-up-a-record) and compare the same states in its story and a real consumer. Follow the [visual acceptance checklist](#visual-acceptance-checklist) for page changes.

### Figma library

[Open MyStudio in Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyStudio).

| Area | Figma page | Review scope |
| --- | --- | --- |
| UI | [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041) | Shared masters, [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3723) and [Effects & Motion](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3733). |
| Specialist libraries | [Scheduling & Planning](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20897) · [Socials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20898) · [Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20899) · [Chat & AI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20902) | Reusable controls and interactions owned by these families. |
| Sections | [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2135-843) | Reusable section families, layouts and functional compositions. |
| Platform | [Marketing & Access](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1196-57982) | Product discovery, entry and sign-in. |
| Studio | [App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=753-10874) · [Site Editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1196-57985) · [Preview & Publishing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1196-57986) | Signed-in screens, editing and release flows. |
| Library | [Discovery & Details](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=741-57941) · [Preview & Application](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1196-57989) | Find a design, inspect it and apply it. |
| Sites | [Website Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=103-314) · [Template Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=527-314) | Published page compositions and website starters. |

Confirm live page names, master IDs and approved variants before editing.

Use the [design review mode guide](.agents/skills/design-review/SKILL.md#choose-a-mode) for the authorized scope. [Notion](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f) tracks dependencies and status. Follow the [page review queue](.agents/plans/mystudio-page-creation-and-editing-plan.md#page-review-order) after Sections.

### Figma UI handoff

For published changes start with [release comparison](.agents/skills/design-implementation/workflows/compare-and-sync.md#published-releases) and [`pnpm figma:diff`](public-packages/devtools/README.md#figma-release-comparison). Confirm both version IDs and scope. Even an empty master diff requires separate variable evidence for that pair. Mark missing release evidence **Not verified**.

Use [design and code review](.agents/skills/design-implementation/workflows/compare-and-sync.md#match-the-same-experience) to separate shared token changes from component differences. Report where code is better and where behavior or structure diverges substantially. Both may apply. Its approved follow-up retained the searchable picker, one System and Page default reset, the readable Footer and the selected card's border and badge.

Before resizing a component, [match its variant and parent width](public-packages/devtools/mystudio/design-library/design-library.md#match-the-story-to-the-reference). The 20 December local replay resolved all 11 differences against the 12 December sample by correcting Storybook fixtures. The compact Button and Studio primary keep their distinct sizes. The mobile Cover fits its parent. Check [sidebar focus and phone layouts](docs/testing/manual-testing.md#ui-design-library-pilot) separately from frame dimensions.

Start with the [current Figma index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1840-903). Reuse an earlier review only when its master, dependencies and reviewed states still match.

1. Find the master ID in the [family register](#look-up-a-record) or the [owning plan](#active-ui-plans). Check the live variants and shared dependencies.
2. Compare the [public React export](public-packages/ui/package.json) in [Storybook](http://localhost:6006/) with the same content, width, theme and state. Use [the shared audit](#ui-review) for effects, motion and accessibility.
3. When authorized, update the existing family record or owning task with the master link, reviewed scope, source, story and remaining gaps. Keep design approval, browser evidence and [Code Connect status](public-packages/ui/docs/storybook.md#code-connect-migration) separate.

Keep the [family register](public-packages/ui/docs/figma/ui-migration-register.csv) and [Storybook guide](public-packages/ui/docs/storybook.md#register-and-id-verification) with the UI package. Record results with the component owner. Publication requires explicit authorization.

### Active UI plans

Choose the plan that owns the master. Use the [same checklist](#execution-checklist) for every plan. Each plan tracks its own progress and links to the existing Notion tasks.

| Plan | Scope |
| --- | --- |
| [Design Library](.agents/plans/2026-12-12-ui-design-library.md) | Shared foundations, controls, effects, assets and reusable components |
| [Sections](.agents/plans/2026-12-12-ui-sections.md) | Structure, compositions, templates and Section Builder handoff |
| [Editors & Customizers](.agents/plans/2026-12-12-ui-editors.md) | Appearance, layout choices, outline, canvas, inspectors and builder integration |
| [Socials](.agents/plans/2026-12-12-ui-socials.md) | Activity, comments, reactions, notifications and messages |

#### Completed local reviews

- [Chat and AI](docs/testing/manual-testing.md#ui-chat) tracks Storybook and Dev Mode follow-up for [UIV2-033](https://app.notion.com/p/43131f7bdb5681d9a649eb10336205f2) and [UIV2-034](https://app.notion.com/p/43131f7bdb5681c5949bf01a202a173b).
- [Planning](docs/testing/manual-testing.md#ui-planning) covers calendar and board checks for [UIV2-029](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a) and [UIV2-030](https://app.notion.com/p/43131f7bdb56813b83f9d9fc2837925a).
- [Homepage](docs/testing/manual-testing.md#home) covers the app composition and its reusable UI controls.

### Scope and reuse

1. Record the task, owner, baseline revision, page and node IDs, allowed edits and exclusions. For a review, collect evidence only. For a Figma or React change, edit the requested side and report differences on the other. For paired work, verify each independently.
2. Check the [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041) by purpose, aliases and properties. Compare each visible part with the [catalog](.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index), exports, story, tests and actual consumer. Record the master and variant IDs, public import or parent slot, decision and reason. Reuse a variant or compose existing primitives before adding a new contract.
3. Preserve IDs, keys, swaps, properties, overrides, prototype links and reference specimens. Check icon size, stroke, contrast and accessibility on the parent. Keep decorative icons hidden from assistive technology. Report missing states or slots to the owner.
4. For parallel reviews, use one owner per folder and coordinate sequential Figma calls. Follow [checkout and Storybook rules](AGENTS.md) for implementation. Keep publication separate from verification.

| Design Library layer | React folder under `public-packages/ui/src` | Check first |
| --- | --- | --- |
| [Overlays](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-118844) | `overlays` | Menu, dialog and panel surfaces, clipping and keyboard focus |
| [Layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-118854) | `layout` | Density, responsive gaps, raised surfaces and resize handles |
| [Feedback](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-118849) | `feedback` | Floating toast versus inline feedback, contrast and motion |
| [Display & Media](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-118864) | `displays` | Media and player frames, nested elevation, Lightbox navigation, density and overflow |
| [Collections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3374-22068) | `collections` | Folder tabs and sheets, unclipped Masonry card shadows |

### Capture the baseline

Use the [extraction workflow](public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check). For example, `node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --effects "Overlays"` emits a script to run with `use_figma`. Use `--page` for another page and narrow large reads by family, variant and layer range. Check for truncation. Inspect standalone layers and overrides outside the extractor's master inventory separately.

Capture before screenshots and exact layer values for each affected set or standalone component. Record the state, content, width, mode IDs, variable aliases, style IDs, instance scale, overrides, visible and hidden children, layer order, Auto Layout, fill/hug/fixed sizing, constraints and clipping. Compare the same fixture in Storybook when applicable. Mark unavailable evidence **Not verified**.

Pilot one representative family with a nested surface and meaningful states. Verify the pilot before expanding to related families. Review shared primitives before their consumers, then compositions, compatibility cases and a fresh scan of the original scope.

### Compare Figma bindings with the active theme

Inspect existing modes on a frame in [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3723). In an authorized test scope, apply a local mode and clear it to verify inheritance from the parent.

| Figma control | Choices | CSS |
| --- | --- | --- |
| Theme | Platform, Studio, Paper, Graphite, Bloom, Gloom, Ink, Dune, Harbor or More | `data-theme` selects a named theme. More opens the second collection in Figma. |
| Theme / More | Minimal, Business, Ecommerce, Restaurant, SaaS, Fitness, Editorial, Winter or Royal Indigo | Use the selected theme’s key. Check [implementation status](#shared-interface-themes-in-figma) for Winter and Royal Indigo. |
| Mode | Light or Dark | `data-mode` |
| Brand | Default follows the theme. A color overrides primary, primary foreground and ring. | Omit `data-brand` for Default |
| Shadow | Soft by default, None, Medium or Strong | `data-shadow` |
| Radius | Base, Square, Small, Rounded or Pill | `data-radius` |
| Spacing | Comfortable, Compact or Spacious | `data-spacing` |

Use a [scoped Figma lookup](public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame) for each relevant layer's collection, variable ID, alias chain, mode and WEB binding. Compare the resolved value with the [theme sources](public-packages/ui/src/styles/tokens/index.css) and actual computed style. Verify the default, an inherited value, a local override and its removal.

| Area | Figma checks | Theme and browser checks |
| --- | --- | --- |
| Colour | Select the palette with Theme and, when needed, Theme / More. Use Mode for Light or Dark and Brand for the primary and focus colors. Check text, fills, strokes, icons and gradient stops. | `data-theme`, `data-mode`, `data-brand`, `data-accent`, `data-portfolio-theme` and applicable surface or companion settings. Pair `background`, `card`, `popover`, `primary` and `muted` with their correct foregrounds. Check `border`, `input`, `ring` and status roles. |
| Typography | Inspect mixed ranges separately. Check text styles, family, weight, size, line height, letter spacing and root scale. | `data-font`, `data-font-size`, `data-scale`, `data-weight`, `data-line-height`, `data-tracking`. Check `--font-*`, `--text-*`, `--tracking`, wrapping, truncation, baseline and intentional display type. |
| Layout | Spacing on horizontal and vertical padding, gaps, rows, grids and responsive groups. Inspect negative offsets and zero gaps. | `data-spacing`, `data-container-size` (preference `container`), min/max width, wrapping, stacking and overflow. Test the actual parent width as well as the viewport. |
| Corners and outlines | Radius per corner and Border / Width per side. Preserve asymmetric corners, pills, circles, image masks, fixed strokes and borderless states. | `data-radius` → `--radius-scale`, `--radius-*`. `data-border` → `--border-width`. Check inside strokes and focus outlines independently. |
| Surface | Shadow, Effects / Backdrop blur, Effects / Perspective and Opacity / Level. Check gradient direction, transparency and blending. | `data-shadow` → `--shadow-level`, `data-blur` → `--blur-level`, `data-opacity` → `--opacity-level`, `data-perspective` → `--perspective`. Check `data-gradient` separately from decorative gradient inputs. |

Preserve paint opacity, visibility, blend mode and masks. After using `setBoundVariableForPaint`, read the resolved paint in both modes. Keep the original paint if its alpha changes. Check instance scaling against the intended size before editing it. Read computed RGB with alpha at one, then compare alpha separately to avoid rounding errors.

Use the [UI appearance model](public-packages/ui/src/theme/variables/options.ts), [controls](public-packages/ui/src/theme/appearance/index.ts) and [scope stories](public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.stories.tsx) to check nested previews. For portalled content, read `useThemeScope()`. Verify the document, sibling previews and saved preferences stay unchanged. Compare a default, inherited value, local override and reset.

### Tokens and effects in code

- Match type, line height, radius and [spacing](#spacing-conversions) to the active scope. Keep deliberate geometry where no token matches. Document exceptions. Use semantic pairs for surfaces and text, and distinct roles for inputs, borders, focus and status.
- Trace a [recipe](#effects-and-motion-variables) from the component to the active attribute, pseudo-element and computed value. Compare `data-effect-<suffix>` with `--effect-<suffix>`. Use [Effect intensity](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3855-39255) for preset names and [Effects & Motion](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3733) for examples. Verify the actual variable binding on the consumer.
- Test the 40 intensity inputs separately from the six motion accessibility settings. Verify omitted, zero, explicit and reset values. Omission inherits. `none` selects the undecorated preset. Preserve units and the `"0"` and `"1"` switches. Verify preset fallback without typed CSS `attr()`.
- Check [elevation](#which-components-need-a-shadow), focus rings, glows and directional panel shadows independently. Inspect clipping and layer order.

### Additional theme values

Figma WEB bindings describe the connection to code. Verify the [14 shared recipe values](#shared-recipe-values) separately from editable preferences. Trace the relevant recipe through these variables.

| Source | Values to trace |
| --- | --- |
| Effects / Surfaces | `--floating-glass-*` including highlight and shadow layers, `--button-glow-*`, `--background-pattern-dot-*`, `--background-pattern-grid-spacing`, `--background-pattern-line-width`, `--background-effect-wash-duration`, `--text-gradient-duration`, `--marquee-duration`, `--crossfade-duration` |
| Effects / Background effect, Background image, Lighting and Mask | `--background-effect-tint`, `--background-effect-tint-soft`, `--background-effect-tint-fade`, `--background-effect-detail`, `--background-image-opacity`, `--background-image-duration`, `--lighting-strength`, `--lighting-falloff`, `--mask-solid`, `--mask-clear` |
| Motion / Timing scale and Easing preference | `--transition-fast`, `--transition-base`, `--transition-medium`, `--transition-smooth`, `--transition-slow` (150, 200, 300, 400, 500ms), `--easing-standard`, `data-ease` and `--ease-in-out` |
| Motion / Transition preference and Animation preference | `data-transition`, `--transition-duration`, `--transition-ease`, `--motion-scale` for functional motion. `data-animation`, `--anim-speed`, `--anim-ease`, `--motion-decor` for decoration. The transform scale `--effect-motion-scale` serves a different purpose. |

### Effects in Figma

Inspect inherited effects, instance overrides and the full stack of drop shadows, inner shadows, blur, glow and lighting. For raw effects without `effectStyleId`, compare type, color, alpha, offset, blur, spread, blend mode, visibility and order.

Match the whole stack to an existing shadow, directional panel or background blur style. Preserve gradients, masks, overlays, patterns, shaders and textures. Record missing composite styles and unsupported fields. Leave proposed effects separate. Check the style’s own bindings in every relevant mode, including None. Record intentional React differences for Navigation, Calendar and VideoPlayer.

### Verify interaction and motion

Prefer native reactions on the canonical component. Label any linked simulation and explain the limitation. Record saved configuration, actual prototype playback and runtime behavior separately.

Follow prototype triggers to their destination variants. Inspect Smart Animate, native tracks and keyframes using the [handoff workflow](public-packages/devtools/mystudio/design-library/design-library.md#handoff-and-comparison). Record which properties change, trigger, delay, duration, easing or spring, stagger, playback limits and loop. Check hover, focus-visible, press, selected, disabled, loading, enter, exit, disclosure, drag and scroll where supported. Preserve intentional motion and report missing states separately.

Trace `data-hover`, `data-pointer`, `data-motion`, `data-reveal`, `data-parallax`, `data-text-effect`, `data-transition-effect` and `data-marquee` to active handlers or CSS. Inspect computed transforms, opacity and layout during playback with `getAnimations()`. Verify reduced motion, disabled transitions, disabled animations and `data-effect-allow-motion="0"` independently, including nested overrides. Content must remain visible and usable. Check keyboard alternatives, touch without hover, dismissal, focus return and pause or stop controls for continuous movement.

### Visual verification and checks

Compare the same content, assets, fonts, state and component width before and after the change. Include both a standalone story and a composed example.

| Axis | Coverage |
| --- | --- |
| Colour and brand | Platform Light and Dark. Check Sand, Violet and Copper where supported, plus any product-specific theme. |
| Responsive layout | Reference dimensions, 1440, 768 and 375px where available, then the narrowest supported container. Try long translated text, empty and overflowing content. |
| Density and geometry | Compact, Comfortable, Spacious. Check type scale, border, radius, hit targets, wrapping, masks and overflow. |
| Depth and material | None, Soft, Medium, Strong shadow strength. Check backdrop blur and opacity separately, including zero and the strongest supported value. |
| Decoration | None, Subtle, Balanced, Expressive intensity. Check contrast and focus with all decoration disabled. |
| Interaction | Keyboard, fine pointer and touch. Full and reduced motion. Check focus order, accessible names, non-colour cues and action feedback. |

For code changes, reproduce a discrepancy with a focused story or test. Recheck the public API, accessibility and consuming screen after the fix. Replace `<folder>` with the affected family.

```sh
pnpm exec vitest run --project @mystudio/ui public-packages/ui/src/<folder>
(cd public-packages/ui && pnpm exec tsc --noEmit -p .)
pnpm exec biome check public-packages/ui/src/<folder>
pnpm test:storybook public-packages/ui/src/<folder>
pnpm check:ui-effects
pnpm verify
pnpm --filter storybook-app build-storybook:ui
```

`pnpm check:ui-effects` compares components against a [fixed baseline](.config/ui-effects-component-baseline.json). Investigate flags against the owning surface before changing styles.

For the Storybook CLI, run `npx storybook tools test run <story-files>` from `apps/storybook-app`. Include focused states and `AllVariants`. Investigate [effect snapshot flags](public-packages/devtools/mystudio/design-library/design-library.md#refresh-the-effects-audit-for-this-page) against the actual owner. For mapping changes follow [Code Connect QA](public-packages/ui/docs/storybook.md#code-connect-migration). Record local parsing, variant mappings, remote associations, Storybook links and Dev Mode separately. Never infer publication from a local check.

### Batch report

Rescan the same IDs and layers after any changes. Count each affected property or layer once per finding using the same scope before and after. Use **Not run**, **Blocked** or **N/A** with a reason where a measurement is unavailable. Reserve zero for a verified absence.

| Compare before and after | Include with each result |
| --- | --- |
| Missing token bindings for color, typography, spacing, radius and strokes | Layer, token ID, mode and measured value |
| Missing, raw, duplicate or incorrect elevation | Visible owner and complete effect stack |
| Blur, gradient, mask, pattern, clipping and layout | Exact width, mode and before/after captures |
| Reuse, overrides, scaled or detached instances | Master and variant IDs, dependency or missing binding |
| Interaction, motion and accessibility | Reproduction steps, result and remaining risk |

Link the task, master and variant IDs, changed node IDs grouped by fix, source paths, public exports, story URLs, before/after captures, measurements and check results. Record preserved exceptions, unresolved dependencies and the next owner. Keep design, React, browser verification and Code Connect statuses independent. Leave blocked work open.

### Execution checklist

- [ ] **P1.1** Confirm scope, permissions, current IDs and ownership.
- [ ] **P1.2** Check the Design Library and public exports for every reusable part. Record decisions and gaps.
- [ ] **P1.3** Capture the inventory, measurements, screenshots and baseline counts.
- [ ] **P2.1** Verify one pilot across bindings, elevation, effects, interactions and modes before expanding.
- [ ] **P2.2** Complete the remaining in-scope families and compositions in dependency order.
- [ ] **P3.1** Repeat the scan and applicable checks. Confirm no unexplained token gaps, broken relationships, clipped effects, duplicated shadows or regressions.
- [ ] **P3.2** Attach evidence, exceptions and remaining work to the owning record. Mark only verified scope complete.

## Figma handoff for 13 December 2026

This checklist records the React changes awaiting Figma review on that date. Recheck the [family register](public-packages/ui/docs/figma/ui-migration-register.csv) and live instances before acting. An unchecked item records a pending comparison at handoff. Confirm current scope with the [owning plan](#active-ui-plans).

Run `pnpm storybook` from the repository root. Open the [MyStudio library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041) beside the linked stories. Figma links below point to existing targets or reference frames. Some Theme stories retain `ui-editors` in their URLs.

### Foundations and shared actions

- [ ] **Elevation.** Apply the shared small shadow as the resting minimum on raised surfaces and controls. Include cards, buttons, tabs, navigation items, inputs, toggles, menus, tooltips, dialogs, sheets and picker tiles. Keep stronger shadows and visible focus rings. Respect the active shadow preference. Leave plain layout wrappers and text flat. Compare [shadow contrast](http://localhost:6006/?path=/story/ui-theme-theme-scope--shadow-contrast) with the [surface rules](public-packages/ui/src/styles/foundation/surfaces.css).
- [ ] **Themes.** Compare [interface themes](http://localhost:6006/?path=/story/ui-theme-theme-scope--interface-themes) and [independent previews](http://localhost:6006/?path=/story/ui-theme-theme-scope--independent-previews). Check typography, radius, spacing, brand, companion color and shadow together. A nested preview can show its own theme while the surrounding controls retain theirs.
- [ ] **[Toggle](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=240-4069) and ToggleGroup.** Match [toggle variants](http://localhost:6006/?path=/story/ui-actions-toggle--all-variants), [labeled controls](http://localhost:6006/?path=/story/ui-actions-toggle--label), [single](http://localhost:6006/?path=/story/ui-actions-toggle-group--single) and [multiple selection](http://localhost:6006/?path=/story/ui-actions-toggle-group--multiple). Show pressed, unpressed, focused and disabled states. The code uses Radix for interaction.
- [ ] **[SegmentedControl](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=795-13575).** Compare [all variants](http://localhost:6006/?path=/story/ui-actions-segmented-control--all-variants) and [grouped buttons](http://localhost:6006/?path=/story/ui-actions-segmented-control--toggle-group-presentation). Keep selection distinct from keyboard focus. Show how disabled options are skipped.
- [ ] **Link.** Match [default, muted and plain variants](http://localhost:6006/?path=/story/ui-src-navigation-link--variants) and the [external arrow](http://localhost:6006/?path=/story/ui-src-navigation-link--external). Show hover and keyboard focus. Local routes use Next.js. External destinations, downloads and fragment links use native anchors.

### Page structure, header and footer

Use these names for Figma pages and compositions. Existing URLs stay the same.

| Area | Ownership | Compare |
| --- | --- | --- |
| Platform Pages | MyStudio product pages, including home, legal and authentication. Some require sign-in. | [Visitor](http://localhost:6006/?path=/story/app-page-shell-platform-header--visitor), [signed in](http://localhost:6006/?path=/story/app-page-shell-platform-header--signed-in-home), [Turkish](http://localhost:6006/?path=/story/app-page-shell-platform-header--turkish) |
| Studio Pages | The signed-in workspace, including editors, applications and settings. The username edit route belongs here. | [Sites](http://localhost:6006/?path=/story/app-page-shell-studio-header--with-sites), [without the site builder](http://localhost:6006/?path=/story/app-page-shell-studio-header--without-site-builder), [Turkish](http://localhost:6006/?path=/story/app-page-shell-studio-header--turkish) |
| Site Pages | User-authored experiences, including public, private, protected and unpublished sites. | [Portfolio footer](http://localhost:6006/?path=/story/ui-layout-footer--portfolio). Sites draw their own header and footer. |

- [ ] **[Header](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=713-5616).** Keep the translucent rounded surface. Add a fine brand-colored lower edge with a bright center fading toward both ends and a broader glow below. Use the [header surface values](public-packages/ui/src/layout/header/surface.ts) to match the falloff. Check dark mode and a different brand.
- [ ] **Platform header and footer.** Compose [PageHeader](http://localhost:6006/?path=/story/ui-layout-header-page-header--default) and [PageFooter](http://localhost:6006/?path=/story/ui-layout-footer-page-footer--default). Include brand, centered section links, language, theme mode, sign-in or My Studio action and optional account menu. Check the narrow menu and longer Turkish labels.
- [ ] **Studio header and footer.** Compose [PageHeader](http://localhost:6006/?path=/story/ui-layout-header-page-header--default) with workspace links, account tools, examples, help and theme mode. Include [PageFooter](http://localhost:6006/?path=/story/ui-layout-footer-page-footer--default) and an editor composition with the footer hidden.
- [ ] **[Footer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=713-5815).** Preserve the newer styling. Compare [all variants](http://localhost:6006/?path=/story/ui-layout-footer--all-variants), [saved portfolio](http://localhost:6006/?path=/story/ui-layout-footer--saved-portfolio) and [mobile](http://localhost:6006/?path=/story/ui-layout-footer--mobile). Cover owner or product identity, description, grouped links or custom navigation, Explore and contact links, optional action and platform invitation, credit or copyright, language and theme settings. Check missing optional content and stacked mobile rows.

Studio's [root AppLayout](apps/devstudio/src/components/layout/AppLayout.tsx) handles document setup and providers once. [ThemeScopeProvider](public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.tsx) scopes appearance. The [UI theme store](public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.tsx) holds saved preferences under the key each app supplies. Keep shared components independent of page ownership.

### Appearance and pickers

- [ ] **Collections → Steps.** Use [all variants](http://localhost:6006/?path=/story/ui-collections-steps--all-variants) and [icons](http://localhost:6006/?path=/story/ui-collections-steps--with-icons). Retain the Timeline-style connectors. Support numbers or icons, optional descriptions, current and disabled states, and read-only or interactive lists.
- [ ] **Theme → [AppearanceDialog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1535-7142) and [AppearanceOptions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1535-6421).** Compare [wide light](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light), [compact dark](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) and [options](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--playground). Keep the smaller-radius search field and Reset appearance button together above the settings. Stretch the icon steps down the wide sidebar. Show Theme, Color, Font, Size, Surface, Motion and Effects. Check the current step, filtered results and live preview. The large dialog width changed from `max-w-2xl` to `max-w-3xl`.
- [ ] **Theme → [PalettePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-6430).** Match the [interface theme grid](http://localhost:6006/?path=/story/ui-editors-palette-picker--interface-theme) inside Appearance. Include Default with a reset symbol, an Aa sample, paired colors, a label, preset-specific type and corner treatment, and a tinted selected tile with a brand outline. Keep the Light, Dark and System cards separate from theme presets.
- [ ] **Theme → ColorPicker.** Use the shared [brand](http://localhost:6006/?path=/story/ui-theme-color-picker--brand) and [companion](http://localhost:6006/?path=/story/ui-theme-color-picker--companion) choices, including inherited Default. Compare [keyboard focus](http://localhost:6006/?path=/story/ui-theme-color-picker--keyboard) with selection. ColorPicker supplies theme-aware choices to PalettePicker.
- [ ] **Theme → [ThemePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-6590) and [AppearanceCustomizer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-11567).** Group these with the other theme controls. Check [theme options](http://localhost:6006/?path=/story/ui-theme-theme-picker--theme-options), [independent scopes](http://localhost:6006/?path=/story/ui-theme-theme-customizer--independent-scopes) and [compact layout](http://localhost:6006/?path=/story/ui-theme-theme-customizer--compact). The code moved out of Editors.

### EditorToolbar save states

- [ ] Update the [toolbar master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-24180) against [reviewed save states](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--reviewed-save-states). Top left holds the document name and a small status icon. Top right holds Add page, Save and Preview in that order. Use plus, save and eye icons. Remove the earlier text pill and divider.
- [ ] Center the [page buttons](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--page-navigation) in a second row. Only the current page gets the tint and underline. Show switching pages, adding a page, [no page row](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--without-pages) and a [long translated name](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--narrow-translated-title).
- [ ] Match the [save lifecycle](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--save-lifecycle). Use one spinner beside the name. Keep full labels available on hover and in screen-reader announcements. Save also disables when no handler is supplied.

| State             | Icon beside the name                     | Save action               |
| ----------------- | ---------------------------------------- | ------------------------- |
| Draft             | Muted document and pencil                | Save                      |
| Unsaved changes   | Warning-colored pencil                   | Save                      |
| Saving            | Brand spinner, respecting reduced motion | Disabled                  |
| All changes saved | Success check in a circle                | Disabled                  |
| Save failed       | Error cross in a circle                  | Retry with circular arrow |
| Newer revision    | Warning triangle in the error color      | Disabled                  |

### Components moved out of Editors

The public imports stayed the same. Keep the existing Figma masters available. If reorganizing them later, preserve their instances, variants, overrides and prototype links.

- [ ] **Displays → [SitePreview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1411-2239).** Match [wide](http://localhost:6006/?path=/story/ui-displays-site-preview--wide), [compact portfolio](http://localhost:6006/?path=/story/ui-displays-site-preview--compact-portfolio) and [compact CV](http://localhost:6006/?path=/story/ui-displays-site-preview--compact-cv). Keep the browser frame, address, Portfolio and CV tabs, caption and optional footer. The sample content stays outside the reusable frame.
- [ ] **Navigation → [WizardStepper](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=868-18010).** Compare [all variants](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--all-variants) and [mobile error](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--mobile-error). Show horizontal progress bars, completed, current and upcoming steps, and the error message. Keep this separate from the vertical Steps used in Appearance.

### Proposals from the handoff

These were proposals at handoff. Check current imports and ownership before considering any move.

- SortableList could move to Collections. Keep the [current behavior](http://localhost:6006/?path=/story/ui-editors-sortable-list--ready), including the check for item changes during a drag. Use the [sortable list examples](public-packages/ui/src/editors/sortable-list/SortableList.stories.tsx) to compare keyboard, pointer and button reordering.
- PreviewFrame could join Displays. Review generic filters and pickers for Forms or Collections. Build the actual Studio page and section editing flows before deciding how much of the inspector, workspace, draft recovery and publishing UI should be shared.
- Check ChoiceTiles, SortableList, LayoutPicker, SourcePicker and CatalogPicker consumers before removing or moving a control.

#### Reference frames for the next design pass

[Studio flow start](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3103-48918) · [ThemeLab specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3869-17696) · [PreviewFrame specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3869-17698) · [Mobile CatalogPicker QA](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3801-61284) · [Desktop CatalogPicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3801-61278)

### Socials

- [ ] Compare [Expanded comments](http://localhost:6006/?path=/story/ui-socials-comment-comments--expanded) with [Comments](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=714-6527). Use a thin divider between top-level threads only. Replace action text with a thumbs-up and reply arrow. Fill the thumb when liked and keep the count separate.
- [ ] Check the 12 px comfortable gap, 44 px desktop and 20 px compact reply offsets, and 8 px unread dots with a 1 px inner border. Compare [notification preferences](http://localhost:6006/?path=/story/ui-socials-notification-preferences--default) across all ten states.
- [ ] Check playback in Present. The [Socials plan](.agents/plans/2026-12-12-ui-socials.md) records the local preview results and outstanding Dev Mode review.

### Final Figma checks

- [ ] Compare light, dark and one alternate theme at desktop and phone widths. Include long labels, hover, keyboard focus, disabled controls and reduced motion.
- [ ] Verify existing instances after any category moves. Check component properties, links and Code Connect mappings before publishing.
- [ ] Record any remaining differences in the Notion task linked in the [migration register](public-packages/ui/docs/figma/ui-migration-register.csv). The [manual guide](docs/testing/manual-testing.md) has the browser checks. Passing stories do not establish Figma parity.

## Foundation verification for December 2026

[Design Library plan](.agents/plans/2026-12-12-ui-design-library.md) · [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3723) · [Token reconciliation](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) · [Shared theme extraction](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7)

These results describe the December 12–13 comparison at `0f67e05d` with local changes. Use the [current theme settings](#theming-pipeline) to implement a component and [the review steps](#compare-figma-bindings-with-the-active-theme) to reproduce a measurement.

### Figma and Chromium results

| Scope | Recorded result |
| --- | --- |
| Theme, mode and brand | Figma matched 200 values across 40 combinations for background, card, primary, primary foreground and ring. The five foundation groups had semantic bindings, with 140 text styles and 13 effect styles in the file. |
| Palette samples | Chromium matched 567 samples across Copper, Platform, Violet, Emerald, Sand, Slate, Graphite, White and Aurora in light and dark. RGB allowed one 8-bit step with alpha measured separately. |
| Shadow strength | Six styles retained their IDs. All 960 color and opacity comparisons passed across four strengths. The Editors review matched 32 strength and mode cases. Four directional panel styles lacked direct color bindings. |
| Scoped appearance | The [browser pilot](public-packages/devtools/mystudio/design-library/design-library.md#replay-the-pilot-in-chromium) matched 96 shadow cases after the scope fix for 36 stale direct reads of `1184:1049`. It also matched 120 radius and 324 text-size cases at a 16px root. Nine other pilot comparisons differed. The shared library remained unpublished at handoff. |
| Effects | The Appearance review covered 46 variables across 172 mode values. All 144 numeric Chromium comparisons passed at None, Subtle, Balanced and Expressive. |
| Migration | Across 23 brands, two modes and three densities, the original foundation and app comparisons matched 24 semantic roles and rendered text, fills, padding, radii, shadows and dark display. These 138 combinations per entry covered explicit brand hosts only. |

### Resolved color decisions

The December review reconciled these roles in Figma and code.

| Role | Mode | Decision |
| --- | --- | --- |
| Primary, ring, muted text | Emerald light | `#0c6551`, `#0c6551`, `#0b765c`. The muted value uses `--clr-emerald-450`. |
| Primary, ring, muted text | Violet and Slate light | Step 400 of each ramp. |
| Muted text, ring | White light | `--clr-gray-400`. |
| Accent foreground | White dark | `--clr-gray-200`. |
| Filled danger action | Violet, Emerald, Sand, Slate light | `--button-danger-fill` is `#a82438` with white. `--destructive` is unchanged for error and validation text. |
| Input | Platform light and dark | Figma matched the source mixes. |

These additional changes were recorded in code only at the time.

| Role | Mode | Decision |
| --- | --- | --- |
| Primary, ring, muted text | Aqua, Blue, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red and Yellow light | Step 400 of each ramp. |
| Filled danger action | The same 12 palettes, light | `#a82438` with white. |
| Muted text, ring | Studio light | `--clr-cyan-400`. |
| `--info-foreground` | All | Black, like success and warning (was white, 2.99:1 on `--info`). Figma `info-foreground` (`VariableID:737:8114`) still pointed to white at review. |

### Effect intensity reconciliation

The December 12 inventory of 56 intensity and nine accessibility variables included 46 editable settings and 15 other WEB bindings. Four have no WEB binding (shadow X offset, reduced-motion flag and two preview switches). The shared [ambient color](#ambient-shadow) resolves foreground and opacity once. `--spacing-section-gutter-compact` follows density at 16/20/24px. Use it only where Figma binds that gutter. The Compact Section master uses `spacing/lg`.

The Figma intensity modes map to the [shared effect presets](#effects-and-motion-variables). Figma has separate preset collections for Background effect, Background image, Lighting and Mask. Platform and Login orbit share one mode and CSS rule. Effects / Surfaces holds single-value presets for floating glass, button glow, pattern, wash, text gradient, marquee and crossfade. A zero duration in a Background effect or Lighting mode marks an unused input for that recipe.

The December 12 refresh covers the variable inventory and raw intensity values. Full visual checks of combinations, missing brand modes and publication remain open. See [token tests](public-packages/ui/src/motion/effect-tokens.test.ts) and the [browser checklist](docs/testing/manual-testing.md#ui-design-library-pilot).

### Open gaps

The following differences were open at the December review. Check the [live bindings](public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame) before treating them as current.

- The Palette Pilot lacked Aqua, Blue, Burgundy, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red and Yellow modes. The December 10 Chromium samples passed the tested text and focus combinations in both modes. Figma approval remains separate.
- Raw `--destructive` measured about 3:1 as text or under white. A Violet dark brand Tag measured 2.77:1. Use [validation text and action roles](#reference-palette) and check contrast against the rendered surface.
- Figma’s `border-strong` roles had no CSS equivalent. Check gradient angles on rectangles and compare the actual Card glass and gradient recipes. Inspect the active binding on the [Input set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=199-2228) and its [compact control](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=199-2230) before changing colors.
- Figma’s type scale used Georgia while the Serif mode used Source Serif 4. Check typography inheritance and `container` → `data-container-size` under UIV2-004. Compare rem values at a 16px root and compare Pill after visual clamping. Legacy Soft blur was 8px versus 4px in CSS, and medium opacity was 0.8 versus 0.5.
- Desktop appearance reset, persistence and palette checks passed. The nine published-portfolio checks reported the wrong mode or theme on both the changed and baseline checkouts using an alternate Chromium binary. Recheck on the current fixture build before claiming this is resolved.

### Recheck the foundations

Run `pnpm --filter @mystudio/ui exec vitest run src/styles src/theme` for styles, palette and scope checks. When persisted options change, [synchronize the packaged model](docs/reference/shared-packages.md#synchronize-persisted-choices). Build with `pnpm --filter devstudio build:e2e` and repeat the [appearance and portfolio checks](docs/testing/manual-testing.md#contents) for a named theme and a published page without a brand override.

The recorded workspace checks used Node 26.13.1 and pnpm 12.30.1. Frozen installation, exports, architecture, catalogs, 21 focused UI cases, typecheck, fixture and Storybook builds passed. The themes playground ran at 1440px and 390px. The design schema linter 0.4.0 reported zero errors and 18 warnings on the original review, then 19 warnings after the transparent ghost-button check. The earlier formatting run flagged two unrelated files on the baseline. These measurements apply only to that snapshot.

### Earlier design evidence

Check the current family register and source before reusing a result.
