# @mystudio/ui

## 5.3.0

### Minor Changes

- 60d199a: Refactors
- 7b211b8: Improve `Media`:
  
  - `priority` now preloads the cover image, with the same referrer policy as the image, so apps can drop their own preload. The image no longer has `loading="eager"`.
  - Add `sizes` to serve resized copies through Next.js. Without it, the browser still loads the image URL directly.
  - Add `unavailableLabel` to translate the message for a missing or failed image. The line below it now shows only the title.
  - An image with an empty `title` is decorative and shows no message when it is missing or fails.
  - `videoUrl` and `captionsUrl` accept same-origin paths such as `/tour.mp4`. `VideoPlayer` accepts them too.
  - Opening or closing the YouTube player keeps keyboard focus on its button.
- 7b211b8: Add a `tabs` layout to `MenuItems`, with an icon, a short label for narrow screens and a gradient edge on the current tab.

### Patch Changes

- 7b211b8: Keep inline `NavigationMenu` panels at a readable width on small screens instead of shrinking them to their trigger.

## 5.2.1

### Patch Changes

- 25f3e47: Remove the resting shadow from ghost cards.
- 25f3e47: The styling guide now names the right import path for `ThemeScopeProvider`.

## 5.2.0

### Minor Changes

- 685b7a1: Restructure and formats

## 5.1.0

### Minor Changes

- 2358610: `Carousel` accepts `autoplay="glide"`: the slides scroll without stopping, in a loop, with the same pause button, hover and keyboard focus pauses. It stays still for reduced motion, when motion or continuous effects are turned off, and when there are too few slides to loop.
  
  While a carousel plays by itself, stepped or gliding, its slide position is no longer announced to screen readers.
- 67dfa23: Add `phrases` to `HeroBlock`, which types them out on a second line of the title with a pause control. `phraseLabels` names the control.
- ea44666: Allow SiteLoginScreen and LoginPanel to render host artwork in place of the default preview.
- ea44666: `HeroBlock` takes `light="fold"` to draw a folded plane instead of the aurora on the `hero-orbit` layout.

### Patch Changes

- ecdb6e5: Move the editor shell, preview and toolbar sources under `editors`. Public import paths stay the same.
- 2358610: `Section layout="landing"` now has 5rem of bottom padding, so a landing section no longer ends flush against the next one. `FeatureBlock` gains the same space. Pass a `pb-*` or `py-*` class to replace it.
- 86d262e: Let `PageHeading` take any content as its accent line.
- 86d262e: Keep the theme demo block, theme toggle and theme mode switch with the other theme code. Import paths are unchanged.

## 5.0.0

### Major Changes

- e9cb864: One place for every theme value and rule.
  
  - `themeOptions` is gone. Use `appearanceOptions` from `@mystudio/ui/theme/appearance`.
  - The `ThemePreferences` type is gone. Use `SavedAppearance` for stored choices and `AppearanceValues` for checked ones.
  - `useAppearanceSettings` is gone. Use `useAppearance` from `@mystudio/ui/theme/provider`.
  - `@mystudio/ui/appearance` exports components and their label types only. Import values, `updateAppearance` and types from `@mystudio/ui/theme/appearance`. The picker helpers `appearanceSections`, `choices`, `matchesSetting`, `matchingEffects` and `themePalette` are no longer public.
  - A saved retired value, such as the shadow `deep`, now applies before the first paint.
  - `ThemeCustomizer` is now `AppearanceCustomizer`, and `ThemePicker` is now `PortfolioThemePicker`. Their props types follow. The import paths stay.
  - `@mystudio/ui/appearance-dialog` and `@mystudio/ui/appearance-options` are gone. Import from `@mystudio/ui/appearance`.
  - `@mystudio/ui/portfolio-appearance` is gone. The portfolio editor controls are part of PageForge.
  - `appearanceOptions` lists current names only: the radius values `none`, `moderate` and `circle`, the border value `moderate`, the animation values `base` and `elastic`, and the transition value `elastic` are gone. `cleanThemePreferences` still maps saved ones to the current names.
  - A saved value that is not in the lists, such as a removed portfolio theme, is now ignored instead of written to the page.
- 64f3654: Every page now has one frame. `PageProviders` and `PageLayout` from `@mystudio/ui/page-shell` replace `PlatformLayout` and `StudioLayout`, and the `@mystudio/ui/platform-layout` and `@mystudio/ui/studio-layout` entries are removed. Pass the header and footer to `PageLayout` as `header` and `footer`, built with `PageHeader` and `PageFooter`.
  
  `PageLayout` owns the page's one `main`. `PageMain`, `StudioPage`, the portfolio layouts, `CompositionFrame`, the editor workspace and the sign-in screens now render no `main`, so an app that used them without `PageLayout` must add one. A published page's own header and footer sit inside that `main`.
- e9cb864: Rename `StudioPageHeading` from `@mystudio/ui/studio` to `PageBanner` from `@mystudio/ui/page-banner`.

### Minor Changes

- e9cb864: Keep all SVG icons and drawings in `@mystudio/ui/icons`, and add `@mystudio/ui/initials-icon` for favicon markup.
- e9cb864: Add `useAppearance` to `@mystudio/ui/theme/provider`: `setTheme`, `setFont`, `setFontSize`, `setRadius`, `setSpacing`, `setBrand`, `setPortfolioTheme`, `setMode`, `setAppearanceVariables` and `reset`.
  
  `@mystudio/ui/theme/appearance` now exports `appearanceAttributes`, the one rule that turns settings into `data-*` selectors and style variables. The document, the script that runs before paint and `ThemeScope` share it, so effect colors and strengths now also apply to the whole document.
  
  `ThemeProvider` keeps a page's own `data-brand` until the visitor chooses a brand.
- 6ff3477: Keep mobile navigation inside the viewport and align page menus with their trigger. Support decorated router links in Button, a warning tone in Banner and frameless, high-priority cover images in Media.
- e9cb864: Every `Button` variant now shares the same heights. Primary (the default) and subtle use 28, 32, 36 and 40px for `sm`, `md`, `lg` and `xl` instead of 40, 46, 52 and 60px. `secondary` is now filled with the secondary color, so it no longer looks like `outline`.
- 64f3654: `LoginPanel` has a new card layout, checks the email address before sending it and shows errors with `Alert`. It no longer shows parser or network messages, and it stays busy after a successful sign-in. The `notice` now sits below the card, `showBrandRow` hides the brand row under a host header and `SiteLoginScreen` shows the Google icon. The branded layout has decorative grain, fold, orbit and mesh light layers. New labels: `invalidEmail` and `invalidEmailHint`.
- 80c5c83: Add `JsonLd`, `SiteSchema`, `ArticleSchema`, `createSiteSchema`, `createArticleSchema` and `createLlmsText` to `@mystudio/ui/seo`, and a `languages` option to `createPageMetadata` for hreflang links.
- e9cb864: Add effects: `pointer-depth` (tilt or magnetic pull, with glare or foil), `unveil` (reveal on scroll), `stat-counter`, `typed-phrases` and `paper-burst`. `PageHeading` and `SectionHeading` take `textEffect="glint"`.
- 5f3c2a3: Add `PageProviders` and `PageLayout` to `@mystudio/ui/page-shell`.
  
  `PageLayout` frames every page from the root layout: the document, a skip link, your header and footer around the page's one `main`, the page effects (`background`, `surface`, `scroll`, `pointer`, `navigator`, `celebration`) and notifications. `PageProviders` sets up the theme, appearance words, the companion's saved place and notifications around it, so an app only adds its own providers, such as its locale. Its `icons` prop sets the default size and stroke of every icon.
  
  An embedded `PageShell` or `PageLayout` given no `mode` now follows the host page instead of forcing light. `PageLayout` takes `theme`, `brand` and `appearance`, and writes their `data-*` selectors on the document or the embedded frame.
- 6ff3477: Add orbit, orbit-beam, fold and halo effects to Background, with an optional decorative orbitIcon for the beam.
- 6ff3477: Support MyStudio platform branding and defaults through `PageFooter` instead of a separate footer wrapper.
- e9cb864: Add an `icon` prop to `Link`.

### Patch Changes

- e9cb864: Render the `Media` cover with `next/image`, unoptimized so the browser still loads the URL directly.
- 64f3654: Fix `DecorativeIcon` importing `cn` through the package name in the published build.
- e9cb864: Show menu and portfolio project covers with `Media`, which adds a fallback when an image fails to load.
- 64f3654: `PageLayout` keeps the footer below the first screen: on a page with a footer, `main` is at least one screen tall.

## 4.0.0

### Major Changes

- 220acb7: `PageHeader` and `PageFooter` no longer contain the MyStudio brand or copy, so any app can use them. `PlatformLayout` and `StudioLayout` supply it and keep their props.
  
  - `PageHeader` needs a `brand` in place of `homeHref`. It also takes `menuGroups`, `navigationEnd`, `linkAs`, `closeLabel`, `className`, `barClassName` and a `current` flag on each link. Without links it shows no menu button.
  - `PageFooter` needs a `brand` in place of `homeHref`. Use `groups` for `footerGroups`, `action` for `createHref`, and `description`, `navigationLabel` and `credit` or `copyright` for `footerLabels`. It also takes `themeLabels`, `settings`, `className` and `contentClassName`.
  - `MobileMenu` takes a `closeLabel`. `PlatformLayout` and `StudioLayout` take `labels.closeMenu`.

### Patch Changes

- 2ebf150: Restore the orbit backdrop in `ChatWindow` (now without card border and shadow), the hover tint on lifted cards, and hover highlighting in `ThemeDemoBlock` and `LibraryBlock`.

## 3.0.0

### Major Changes

- 1a94455: The Platform and Studio layouts now compose the shared `PageHeader`, `PageMain` and `PageFooter`. `PlatformLayout`, `StudioLayout`, `StudioPage` and `StudioPageHeading` keep their import paths and props.
  
  - `PlatformHeader` and `StudioHeader` are removed. Use `PageHeader` from `@mystudio/ui/header`.
  - `PlatformFooter` and `StudioFooter` are removed. Use `PageFooter` from `@mystudio/ui/footer` and pass `language` where you passed `footerLanguage`.
  - `StudioHeading` is removed. Use `StudioPageHeading`, which takes the same props.
  - The matching `Props` types are removed. Use `PageHeaderProps` and `PageFooterProps`.

## 2.3.0

### Minor Changes

- ccc22b9: Add the `brandReplacesTheme` option to `ThemeProvider`, `applyDocumentTheme` and `themeBootstrapScript`: a chosen brand without a chosen theme removes `data-theme` and sets `data-brand`. It is off by default. `ThemeProvider` no longer requires `accent`.
- ccc22b9: Add the `labels` prop to `ThemeModeSwitch` for translated group and mode names. The English names stay the default.

## 2.2.0

### Minor Changes

- 5e89385: Add the `eclipse`, `folded-light`, `portfolio-halo` and `home-orbit` effects to `Background`, `Card` and page backgrounds.
- de092e7: Refactors
- de092e7: Add `@mystudio/ui/page-shell`: the document frame that apps share. Pass the language, mode, theme attributes, an optional boot script, structured data and `background` (any `Background` settings, drawn behind the page), and wrap your providers as children.
- cf4d5fc: Add `@mystudio/ui/theme/document`, which applies a theme and saved choices to the page (`applyDocumentTheme`, `themeBootstrapScript` with the host's storage key and version), and `useIsMobile` at `@mystudio/ui/is-mobile`. Export `cleanThemePreferences`, `themePreferenceAliases` and the `ThemePreferences` type from `@mystudio/ui/theme/appearance`.
- 5e89385: `Notifications` takes translated `copy` (including the unread text), `seeAllHref`, an item `href` and a polite `notice` area. Defaults look and behave as before.
- 5e89385: Add `@mystudio/ui/notification-inbox` (`NotificationInbox`, `NotificationMarkAll`, `PendingFieldset`, `FocusOnMount`), the `useBrowserOnline` and `useNotificationRefresh` hooks on `@mystudio/ui/notifications`, and `unreadBadge="count"` for the bell.
- cf4d5fc: Add `ToastProvider` and `useNotification` to `@mystudio/ui/toast`. The provider holds the current notification and the show and close actions; place a `ToastViewport` inside it to draw the toast.
- 5e89385: Add `PageMain` to `@mystudio/ui/page-shell` and `StudioPage` to `@mystudio/ui/studio` for one main landmark with shared widths, heading and an optional page background. `PlatformLayout` accepts `background`.
- 5e89385: Add `@mystudio/ui/theme/provider` (`createThemeStore`, `ThemeProvider`, `useThemeAccount`, `useThemeSync`, `useThemeSettings`) and the saved theme record helpers in `@mystudio/ui/theme/document`. Add `AppearanceConfigProvider` to `@mystudio/ui/appearance` for translated panel, dialog and toggle text and hidden settings, `closeLabel` on `DialogContent` and `clearLabel` on `SearchBar`.

  `MouseCircle` now follows the `effect-allow-pointer-effects` setting: it is hidden when pointer effects are off, including through reduced motion or a "none" transition or animation choice.

## 2.1.0

### Minor Changes

- 9b93e8f: Add the marketing-page compositions: `feature-block`, `library-block`, `showcase-block`, `theme-demo-block`, `site-mockup`, `portfolio-demo` and `preview-theme`; `HeroBlock layout="hero-orbit"`; `Section layout="landing"`; `Button size="landing"`; and `SectionHeading variant="landing"`.

  `FAQBlock variant="landing"` now styles itself (it needed app CSS before) and shows answers as `FAQList` cards instead of an accordion. It also accepts an `accent` line.

  `SectionHeadingVariant`, the button sizes and `SectionLayout` each gain a value; add it to any exhaustive map over these types.

## 2.0.0

### Major Changes

- 549bad7: The `./portfolio`, `./portfolio/appearance`, `./portfolio/catalog` and `./portfolio/controls` import paths are removed. Import from the new paths instead: `portfolio-appearance`, `portfolio-chrome`, `portfolio-layouts`, `portfolio-sections`, `portfolio-languages`, `portfolio-preview`, `portfolio-controls`, `section-catalog`, `cv`, `cv-fields`, `jobs`, `editor-workspace`, `publication`, `revision-history` and `draft-recovery`. `./portfolio/styles.css` is unchanged.

### Minor Changes

- 549bad7: Portfolio theme colors, corner radius and title font now come from CSS. Set `data-portfolio-theme` on any element to show a theme, and `data-preview-accent` to show an accent. `ThemeChoices` and `PalettePicker` options accept `attributes` for this.

## 1.1.0

### Minor Changes

- a25058f: `@mystudio/ui` now includes its component catalog. `devtools catalogs --ui` copies it into `UI-CATALOG.md` when the UI package is installed from npm, and keeps text outside the `component-catalog` markers.

## 1.0.0

### Major Changes

- 42a217f: Initial package versions

## 0.4.0

### Minor Changes

- c74c558: Restructure

## 0.3.0

### Minor Changes

- e76407e: Add optional canvas zoom controls and responsive sticky columns to the shared page preview. Keep preview zoom separate from the authored layout. Add the Amarena, Riviera, Canopy and Kiln appearance presets and their semantic theme colors. Let site previews isolate their appearance from Studio, and honor the selected spacing inside filtered collections. Support approved motion backgrounds with an accessible playback control, reduced motion and a still poster fallback.
- 132cd71: Expose shared section frames, categorized templates and the portfolio layouts and controls used by PageForge. Existing section component imports keep working. Share `MoveButtons` and the immutable `moveItem` helper through the sortable list entry.

  Reuse shared form fields, tabs, carousels, cards and steps in section templates and portfolio editors. Support visible labels on select fields, rich content in read-only steps, links in wizard steps and accessible labels on carousel controls.

### Patch Changes

- 71c3dd4: Load the stylesheets that services, pricing, certification, newsletter, testimonial and theme preview components use, so they render styled without a host import.

## 0.2.1

### Patch Changes

- e9f36df: Update changesets

## 0.2.0

### Minor Changes

- a13d487: Add the Breadcrumb components at `@mystudio/ui/breadcrumb` and ship compiled UI modules, type declarations and styles. Update repository paths for the public UI and services packages.
