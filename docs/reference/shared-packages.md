# Shared packages in MyStudio

Use this guide to connect packages to a MyStudio app. To install UI on its own, start with [the consumer guide](../../public-packages/ui/README.md).

| Package | Responsibility | Must not depend on |
| --- | --- | --- |
| [`@mystudio/devtools`](../../public-packages/devtools/README.md#shared-presets) | Development commands and TypeScript, Biome, tsdown and check presets | Other workspace packages and project data |
| [`@mystudio/services`](../../public-packages/services/README.md) | Supabase auth, billing, Redis caching, fixed-window rate limits, notifications and Web Push | Private workspaces, repositories, UI, app routes |
| `@mystudio/ui` | Controls, cards, editors, section primitives, design tokens and foundation CSS | Other workspace packages, authentication, data access, app routes |
| `@internal/types` | Saved document schemas and appearance choices | Application routes or React components |
| `@internal/pageforge` | Site builders, templates and portfolio rendering | App routes or credentials |
| `@internal/lib` | Portfolio repositories, ownership and provisioning | Application route implementations |
| `apps/devstudio` | Portfolio routes, page content and auth configuration | Other apps |

Authentication verifies identity. Application guards and database policies still authorize access. The portfolio's `requireWorkspace` and main-owner review moderation stay in the portfolio app. They are not part of generic sign in and must not be reused to authorize workouts.

## Authentication in another Next.js app

For an app in this workspace, add `@mystudio/services` as a `workspace:*` dependency. Install `@supabase/ssr` and `@supabase/supabase-js` alongside Next.js and React. Add `@mystudio/ui` if you use its components. Include the source packages you consume in `transpilePackages`.

Create typed Supabase clients using `@mystudio/services/auth/client` in browser code and `@mystudio/services/auth/server` on the server. The server factory reads Next.js cookies; `@mystudio/services/auth/middleware` exports `updateSession(request, env)` for `proxy.ts`. These entrypoints remain separate so browser code does not import Next.js server APIs. Each app supplies its own Supabase URL and public key environment variables. No service-role key is used.

For example, a future fitness app could configure handlers as follows:

```ts
import { env } from "@/env";
import { createAuthHandlers } from "@mystudio/services/auth/handlers";
import { createClient } from "@mystudio/services/auth/server";

// Supply a distributed attempt check for both the client and normalized email.
export function createFitnessAuth(
  allowPasswordSignIn: (request: Request, email: string) => Promise<boolean>,
) {
  return createAuthHandlers({
    allowPasswordSignIn,
    afterSignIn: async (_client) => {
      // Optional fitness provisioning, using only the verified account.
      // Keep workout ownership checks and database RLS in the fitness domain.
    },
    callbackPath: "/auth/callback",
    createClient: () => createClient(env),
    loginPath: "/login",
    successPath: "/dashboard",
  });
}
```

Create the handlers with `const auth = createFitnessAuth(allowPasswordSignIn)`. Route files export `auth.google` as POST, `auth.callback` as GET, `auth.signIn` as POST and `auth.signOut` as DELETE at the app's chosen paths. Mutating endpoints check the request Origin. Return paths come from server configuration, not query parameters or forwarded host headers. Both password and OAuth completion verify the user before application provisioning; failed verification/provisioning clears the local session.

Use `requireConfirmedUser(client)` from `@mystudio/services/auth` for protected server operations. Session-refresh middleware alone is not an authorization guard. Apply app-specific ownership checks and database RLS for every private resource.

Register each app's callback in Supabase and its origin in Google. Sharing auth code does not automatically share cookies across different domains. Whether future apps share one identity database or use separate Supabase projects is an explicit app configuration choice; this refactor does not change account/session scope.

## Billing in Studio

The [Studio billing page](../../apps/devstudio/src/components/billing/BillingSettings.tsx) passes labels, prices, usage and actions to [`@mystudio/ui/billing`](../../public-packages/ui/src/displays/billing). Use `@mystudio/services/billing` for plan periods, usage tracking, pricing validation and safe redirects. Studio owns the plan names, feature limits, portfolio assignment and [Stripe storage adapter](../../apps/devstudio/src/lib/billing/stripe-store.ts). The [server binding](../../apps/devstudio/src/lib/billing/server.ts) supplies a session client for account actions and separate service settings for usage reservations. [Stripe settings](../../apps/devstudio/src/lib/billing/settings.ts) keep return paths and customer idempotency keys stable. The [webhook route](../../apps/devstudio/src/app/api/billing/webhook/route.ts) verifies the signed raw body and rejects live events before synchronization.

## Components in another app

Use the [UI package guide](../../public-packages/ui/README.md) for installation, the account menu, sign-in, localized labels, reusable page controls and state. The [styling guide](../../public-packages/ui/docs/styling.md) covers Tailwind, optional styles and nested themes. UI can be installed independently of the authentication package.

## Theme in another app

`@mystudio/ui/theme/providers` owns the theme provider, the theme store and applying the theme. The host passes:

- a storage key and version to `createThemeStore`;
- the default mode, theme and pointer effects, and `resetMode`, to `ThemeProvider`;
- the same key and version to `themeBootstrapScript` from `@mystudio/ui/theme/document`;
- account values and a `save` callback to `useThemeAccount` or `store.connectAccount`. `save` gets the changed keys and the full settings, and must reject when the save fails;
- translated text and hidden settings to `AppearanceConfigProvider` from `@mystudio/ui/appearance`.

`ui` makes no network calls and has no workspace dependencies.

## MyStudio integration

| Responsibility | Where to change it |
| --- | --- |
| Credential endpoints, legal links and translations | [Login route](../../apps/devstudio/src/app/(platform)/login/page.tsx) and [layout labels](../../apps/devstudio/src/lib/i18n/labels.ts) |
| Saved preferences, account sync and notifications | [Theme store](../../apps/devstudio/src/stores/theme-store.ts), [account sync](../../apps/devstudio/src/components/account/AccountPreferences.tsx) and [page providers](../../apps/devstudio/src/providers/page/PageProviders.tsx) |
| App CSS and source scanning | [Studio global stylesheet](../../apps/devstudio/src/styles/globals.css) loads the foundation, browser and document defaults, and PageForge portfolio styles. |
| Page and section editing | [PageForge](../../packages/pageforge/README.md#section-builder-reference) owns builders, portfolio layout and PDF settings. |

MyStudio uses the Tailwind PostCSS integration. Storybook uses [the Vite integration](../../apps/storybook-app/vite.config.ts). Dependency versions are pinned in the [workspace catalog](../../pnpm-workspace.yaml).

### Synchronize persisted choices

After changing a source in [the UI model list in `uiModels.files`](../../repo-cli.json), run `pnpm exec devtools figma sync-ui-models`. Add `--dry-run` to preview changes or `--check` to fail on stale copies without writing. A CLI test checks the packaged copies against their sources.

### Validate the integration

Run `pnpm verify` and the affected builds. [Shared component checks](../../apps/devstudio/tests/ui-component-styles.test.ts) and [app view checks](../../apps/devstudio/tests/component-styles.test.ts) detect missing stylesheets. Browser checks cover Chromium with desktop and mobile viewports. Record other browser results separately.
