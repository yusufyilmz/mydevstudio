# One page structure: `PageLayout`

Design, 2026-12-24. Status: **approved**.

## Why

Every app should be built the same way: MyStudio's public pages, Studio, published sites, MyDevPortfolio, and later apps such as Mezatonline and a fitness app. The model is [magic-portfolio's root layout](https://github.com/once-ui-system/magic-portfolio/blob/main/src/app/layout.tsx): one place draws the document, providers, background, header, `<main>` and footer. Pages return content only.

## Goals

- One `PageLayout` in `@mystudio/ui`, used once per app, in the root layout.
- Exactly one `<main>` on every page. No page or renderer draws its own.
- Header and footer are props. Leave one out and it is not drawn.

## Not goals

- No `variant="platform" | "studio"`.
- No new header or footer design.
- Mezatonline and the fitness app are not built here.

## Must never happen

- MyStudio's header or footer on a user's published site or custom domain.
- A Studio header showing stale account or site data after navigation.
- Two `<main>` elements on one page.

## Constraints

- `@mystudio/ui` is published and never imports `@internal/*`.
- A Next root layout does not re-render on client navigation.
- Page metadata stays in `page.tsx` and `layout.tsx`. Only JSON-LD can be a component.
- Removing the old layouts is a major release of `@mystudio/ui`, which is accepted.

## Approaches

1. **`PageLayout` in each route layout.** Simple in Next, but it appears in several places in every app. Not chosen: one structure per app is the point.
2. **One at the root, header picked in the browser from the URL.** Studio's header needs account and site data from the server, and the root does not re-run to fetch it. Published sites would also load Studio's header code. Not chosen.
3. **One at the root, header and footer filled by Next parallel routes.** Chosen. The root still holds the only `PageLayout`. The `@header` and `@footer` folders run on the server for each URL.

## The component

```tsx
<PageProviders {...theme}>
  <PageLayout
    lang="en"                        // optional, defaults to "en"
    header={header}                  // optional
    footer={footer}                  // optional
    background={backgroundProps}     // optional, fixed behind the page
    surface={{ material: "glass" }}  // optional, painted on the same backdrop
    scroll={{ progress: true, toTop: true }}
    pointer={{ circle: true }}
    navigator={navigatorProps}       // or true
    celebration={{ burst }}
    companion={companion}            // optional
    structuredData={structuredData}
    className={htmlClasses}          // <html>
    bodyClassName={bodyClasses}      // <body>
    attributes={{ "data-accent": "cyan" }}
    mode="light"
    bootScript={themeScript}         // runs before first paint
    skipLabel="Skip to content"
  >
    {children}                       // inside the only <main id="page-content">
  </PageLayout>
</PageProviders>
```

`PageProviders` stays outside and draws nothing of its own, only context. The notification view moves from it into `PageLayout`, because `PageLayout` draws `<html>`. Without a `PageProviders` around it, `PageLayout` draws no notification view.

Each folder in `effects/` has its own prop, and an omitted prop draws nothing. Pieces that wrap content, such as `PointerDepth`, `ScrollProcess` and `Unveil`, stay in pages.

`main` is full width with no padding. Each page sets its own width. Studio's look is the default.

A single-surface app passes its header and footer directly. It needs no parallel routes.

## devstudio

```text
app/
  layout.tsx                  PageLayout header={header} footer={footer}
  @header/                    one page.tsx per URL with a header, in the same route groups
    [...rest]/page.tsx        every other URL, draws nothing
  @footer/                    the same, without the editor
  studio/layout.tsx           form styles and companion only
```

Next ignores optional catch-alls in slots, so `studio` needs both `page.tsx` and `[...path]/page.tsx`. The folders decide the result: public header for home and legal pages, Studio header for Studio and editors, nothing for chat, previews, published sites and every other URL.

`StudioPage` keeps its title, back button and actions and stops drawing `<main>`.

## What is removed

`PlatformLayout` and `StudioLayout`. `PageMain` becomes internal to `PageLayout`. `PageShell` and `PageProviders` stay exported. 17 files render their own `<main>` today and stop doing so.

## Order of work

1. **Prove the slots on a small slice.** The header clears on client navigation, a custom domain shows none, and the build passes with `[username]` beside `[...rest]`. If any of these fails, stop and revisit this design.
2. Add `PageLayout` with stories and tests.
3. Switch devstudio and remove every inner `<main>` in the same change, so pages never nest two.
4. Switch devportfolio.
5. Remove the old layouts. Update the page skill, devstudio's `AGENTS.md`, the manual testing guide and add the major changeset.

## Verification

- Unit: one `<main>`, optional header and footer, skip link reaches `main`.
- Browser: home, to Studio, to a published site, checking the header at each step.
- Custom domain: no MyStudio header or footer.
- Build both apps, and run `pnpm verify` at the end.

## Left to the builder

Exact prop types, which `PageShell` props pass through, where the gradient and Studio form styles live so published sites do not get them, and the dynamic segment names in the slots.
