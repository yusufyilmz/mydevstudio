# MyStudio page types

Facts about this repository only. `devtools skills install` does not copy this file or the Studio, platform and site workflows.

| Page | Example | Workflow |
| --- | --- | --- |
| Signed-in workspace | `/studio/billing` | [Studio page](../workflows/studio-page.md) |
| Product, legal or sign-in | `/`, `/privacy` | [Platform page](../workflows/platform-page.md) |
| A customer's portfolio or site | `/[username]` | [Site page](../workflows/site-page.md) |
| MyDevPortfolio | Setup screen | [Generic page](../workflows/generic-page.md) |

The full-screen tools here are Page Builder, Site Builder, the template gallery and chat. Leave their page structure alone.

For a new or restructured page run the full [rendered review](../../repo-ui/references/rendered-review.md).

After a change follow the [verification gates](../../../../AGENTS.md#verification-gates).

## Root layouts here

| App | Files | Note |
| --- | --- | --- |
| MyStudio | [AppLayout](../../../../apps/devstudio/src/components/layout/AppLayout.tsx), [PageProviders](../../../../apps/devstudio/src/providers/page/PageProviders.tsx), [root layout](../../../../apps/devstudio/src/app/layout.tsx) | `AppLayout` is a client component: it follows the URL's theme and passes the navigator a function. |
| MyDevPortfolio | [root layout](../../../../apps/devportfolio/src/app/layout.tsx), [PageProviders](../../../../apps/devportfolio/src/providers/PageProviders.tsx) | Renders `PageLayout` on the server and reads the theme from cookies. Copy this one for a simple app. |

- MyStudio's header and footer come from `app/@header` and `app/@footer`. Their folders mirror the route groups: add a `page.tsx` for a URL to give it a header or footer. Every other URL falls to `[...rest]`, which draws nothing. The loaders are in `components/platform` and `components/studio`. Run `page-chrome.spec.ts` after a change.
- `AppLayoutProps` lets the root layout pass only `companion`, `footer`, `header` and `skipLabel` to the frame. `AppLayout` sets the rest itself: the mouse circle, the navigator, `data-*` attributes and the boot script. To add `scroll`, `background` or `celebration` for the whole app, set it in the `frame` object there. It then also reaches customers' published sites, so ask before you do.
- The body class `platform-page-background` paints the platform gradient on themed pages. An opaque page `background` covers it.
- See every frame prop drawn in the [PageLayout stories](../../../../public-packages/ui/src/layout/page-shell/PageLayout.stories.tsx) and every background in the [Background stories](../../../../public-packages/ui/src/layout/background/Background.stories.tsx).
- After changing `AppLayout`, run `pnpm test apps/devstudio/src/components/layout` and `pnpm test apps/devstudio/tests/one-main.test.ts`.
