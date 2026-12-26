# Engineering conventions

## When to read

Use this guide for placement, dependencies, imports, localization or validation. See [architecture](architecture.md#enforced-workspace-boundaries) for enforced boundaries and [testing](testing.md#focused-runs) for verification.

## File and folder naming

Use these rules across all apps and packages. Framework-required filenames and generated files are exceptions, not alternative conventions.

| File or directory | Convention | Examples |
| --- | --- | --- |
| React components | PascalCase | `ComponentName.tsx`, `NavigationReview.tsx` |
| Component companion files | Same PascalCase basename, companion suffix | `ComponentName.test.tsx`, `ComponentName.stories.tsx`, `ComponentName.figma.ts`, `ComponentName.types.ts` |
| Component fixtures | Same component basename | `ComponentName.fixtures.ts`, `ComponentName.fixtures.tsx` |
| Component styles | Same component basename | `ComponentName.module.css` |
| Server operations, utilities and services | kebab-case | `get-random.ts`, `fetch-items.ts`, `save-design.ts` |
| Modules with a role | kebab-case, hyphen before the role | `chat-store.ts`, `theme-context.ts`, `draft-storage.ts` |
| Domain types and schemas | Plain name in the domain folder | `types.ts`, `schema.ts` |
| Files that export only hooks | camelCase with `use` prefix | `useAuth.ts`, `useQueryParams.ts`, `useAuth.test.ts` |
| Non-component companion files | Same source basename, companion suffix | `fetch-items.test.ts`, `fetch-items.fixtures.ts` |
| Folders | kebab-case | `navigation-review/`, `site-builder/` |
| Entry points and framework files | Required conventional names | `index.ts`, `page.tsx`, `layout.tsx`, `route.ts`, `actions.ts` |

Use PascalCase for component identifiers and camelCase for functions, hooks and ordinary variables. A `.tsx` extension alone does not make a file a component: use `.ts` when JSX is not needed. A test for a plain TypeScript module may use `.test.tsx` if it renders JSX; retain the source basename.

Keep component families together, including their parts. Do not add a role or companion suffix to the primary component filename. Prefer descriptive operation names over generic files such as `helpers.ts` when the operation has a clear purpose.

### Roles and companions

A hyphen names what a module is. A dot marks a file that belongs to another file with the same basename.

- Write `chat-store.ts`, not `chat.store.ts`. Its test is `chat-store.test.ts`.
- Use `types.ts` or `schema.ts` when the folder already names the domain. Use `<Name>.types.ts` only beside the `<Name>` source it describes.
- Name a service after its operation, such as `save-page.ts`. A `-service` suffix is optional.
- Keep a context in `<name>-context.ts` and its provider component in `<Name>Provider.tsx`.
- A store or context may also export its own hooks. Split them into `use*.ts` files when they grow or are reused elsewhere, not one file per hook by default.

### Fixtures, mocks and test support

- Use `.fixtures.ts` or `.fixtures.tsx` for synthetic data, sample props and reusable test or story scenarios. Do not use `.examples.*` for fixture modules. Actual usage examples, documentation, public asset paths and interface labels may still use the word examples.
- Colocate fixtures used by one component or module with that source. Prefer `.ts` unless the fixtures contain JSX.
- Use `__mocks__/` for reusable mock implementations, fake dependencies and test doubles. Use `__fixtures__/` for shared fixture data, `__test-utils__/` for test helpers and harnesses, and `__storybook__/` for shared story-only helpers or decorators.
- Place shared support in the narrowest common owning folder: component family, feature, domain, then workspace `src/`. Promote to workspace scope only when multiple independent domains need it. Cross-workspace harnesses belong in the designated devtools entry points.
- Keep support modules out of production imports, public barrels and package export maps, except explicitly designated development-tooling exports. Use synthetic data only. Follow the test runner's mock resolution rules; directory naming alone does not activate a mock.

```tree
src/
├── __mocks__/                  # Workspace-wide mock implementations
├── __fixtures__/               # Workspace-wide synthetic data
├── __test-utils__/             # Workspace-wide test helpers
├── __storybook__/              # Workspace-wide story helpers, if needed
└── navigation/
    ├── __mocks__/              # Navigation-specific shared mocks
    ├── __fixtures__/           # Navigation-specific shared data
    ├── navigation-review/
    │   ├── NavigationReview.tsx
    │   ├── NavigationReview.types.ts
    │   ├── NavigationReview.test.tsx
    │   ├── NavigationReview.stories.tsx
    │   ├── NavigationReview.figma.ts
    │   ├── NavigationReview.fixtures.ts
    │   └── index.ts
    └── services/
        ├── fetch-items.ts
        └── fetch-items.test.ts
```

Create support folders and companion files only when needed. Do not create empty scaffolding or duplicate fixtures merely to satisfy the layout. When renaming files, update their module references and relevant configuration; do not globally replace unrelated identifiers, labels or URLs.

Use `.tsx` for hooks only when they contain JSX. Use `pnpm exec devtools check conventions` to report all naming and source-organization findings. Add `--errors` (alias `--error`) for errors only, `--warnings` (alias `--warning`) for warnings only, or `--info` for informational suggestions only. Omit filters to show all three severities. Add `--fix --dry-run` to preview supported fixes for the selected severity, then `--fix` to apply them. Scope with `--path public-packages/ui` or `--changed`. Review the diff and rerun checks after fixes; unsupported findings remain manual. Only selected errors fail by default; `--strict` also fails on selected warnings. Informational suggestions never fail or trigger automatic fixes. Use `--json` for machine-readable diagnostics. The checker is read-only unless fixes are explicitly requested.

### Import paths

Use direct relative imports within a feature, including Next.js routes, utilities, hooks and test support. A missing index.ts is not a violation. Use package public exports across package boundaries; do not create barrels solely to satisfy the checker. For three or more parent traversals, prefer an existing shorter app-local `@/` alias only when TypeScript resolves both paths to the same file. The checker reports unresolved relative TypeScript imports when a valid project configuration is available; assets and loader-specific imports are excluded. Use `pnpm check:conventions --rule import-paths --fix --dry-run` to preview supported static import and re-export fixes, then omit `--dry-run` to apply. No barrel rewrites or guessed missing targets are performed.

## Where code goes

These rules apply to both apps, `apps/devstudio` and `apps/devportfolio`. Choose the first matching owner:

1. URL, metadata, handler or route-bound Server Action → `apps/<app>/src/app`.
2. App-only code → the role folder first, then the domain: screens in `src/components/<domain>`, shared server actions in `src/actions/<domain>`, server bindings in `src/lib/<domain>`.
3. PageForge builder, renderer or document operation → [PageForge](#pageforge).
4. Chat screens, guide workflows and proposal review → [Assistant](../packages/assistant/README.md#integration-boundaries).
5. Generic presentation → `@mystudio/ui`. Reusable server operations → `@internal/lib`. Shared contracts → `@internal/types`.

State lives with its feature. Generic state that other projects need goes to a public package. App-only state stays in the app.

See [workspace ownership](architecture.md#workspace-ownership) for the full map.

### Placement and Public Interfaces

- Keep packages independent of apps. Import declared subpaths with at most two segments after the package name, such as `@internal/lib/services/profile`. Avoid forwarding modules, sibling source imports and deep aliases. Move exports, dependencies and callers together.
- `lib` owns domain services, repositories and private database clients in `src/db`. Use `@mystudio/services` subpaths for auth, billing, Redis cache, fixed-window rate limiting and notifications. Keep services in flat domain folders with export-only index files and colocated tests. Keep billing presentation in `@mystudio/ui/billing`. Never import `@internal/*` or app code from `public-packages/`. Group tests by domain. Keep schemas and document models in `types` independently of config. Import `Database` and `Json` from `@internal/types/supabase`. Generic helpers belong in `utils`. Repositories never import services; the folder and import rules are in [source folders](#source-folders).
- Keep hooks, contexts, stores and storage adapters with the feature that owns them. Put generic state that other projects need in a public package, such as `@mystudio/services/storage`, `@mystudio/services/user` or `@mystudio/ui/toast`. Keep app-only state in the app. Keep portable visual components and their presentation contracts in `public-packages/ui/src`.
- Use `@internal/*` for private libraries and tools. Keep public npm packages under `public-packages/` with the `@mystudio` scope. Import UI through the public subpaths of `@mystudio/ui` in `public-packages/ui`.
- Keep `@mystudio/services`, `@mystudio/ui` and `@mystudio/devtools` free of workspace dependencies. Services and UI may list `@mystudio/devtools` as a dev dependency for their Vitest config. Hosts supply routes, translations, storage and data. Keep commands under `public-packages/devtools` and reusable presets in `public-packages/devtools/{biome,tsconfig,tsdown,vitest}`. Keep host overrides and Figma snapshots in `.config`. Each standalone check has a Commander entry in `checks/check-<name>.ts`. Configure command groups in `turbo.json` and project settings in `repo-cli.json`. See [package integration](reference/shared-packages.md) and [CLI tools](../public-packages/devtools/README.md).
- Consult the owning catalog before changing exports. Edit package guidance in `CATALOG.md` outside its `BEGIN`/`END` blocks, the manifest and source exports as needed. The export tables take their descriptions from JSDoc. For UI and services, run `pnpm generate:exports` instead of editing the export lists in the manifest. Run `pnpm generate:catalogs` and `pnpm check:catalogs`.

### Shared UI and PageForge

- Search the [component catalog](../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) and confirm [public exports](../public-packages/ui/package.json). Use subpaths such as `@mystudio/ui/button` and `@mystudio/ui/card`. Read the [variant guide](../DESIGN.md#card) for cards. Preserve legacy consumers until their screens migrate.
- Extend existing styled compositions with [semantic tokens](../public-packages/ui/src/styles/tokens/index.css). Use `gap-x-(--spacing-lg)` because `gap-x-lg` and `gap-y-sm` are absent from `spacing-utilities.css`. Storybook's `next/image` stand-in needs `absolute inset-0 size-full` for `fill`. Use generic glyphs with brand names in Lucide 1.x.
- Put reusable sections, chat presentation and portable controls in UI. Assistant workflows and PDF rendering belong in `assistant`. Keep routes, credentials and data access with their owners.
- Build shared primitives in [UI sections](../public-packages/ui/src/sections). Put PageForge code in one of four folders: `editor` (screens), `renderer` (page display), `document` (rules without React) or `catalog` (ready-made designs). Checks fail on any other top folder. Align the [schema](../packages/types/src/page/pageforge/schema.ts), SQL `site_sections_document_check`, `save_site_page` variant checks and [renderer](../packages/pageforge/src/renderer/PageComposition.tsx). Starters use `starter-kit.ts` from `packages/pageforge/src/catalog/templates/block-templates.ts`.

### Folder structure

Every workspace follows the same idea: group by domain first, then by role. Keep a domain's code together, share only what two or more domains use, and expose public folder APIs through an `index.ts` where needed. Private support folders do not require barrels.

**App.** Routes stay in `app`. Everything else is grouped by role, then by domain. Apps have no `src/features` folder. Add only the folders the app needs.

```tree
apps/<app>/src/
├── app/            # Next.js App Router pages, layouts, actions and handlers
├── actions/        # Server actions shared by several routes, one folder per domain
├── components/     # Screens and UI, one folder per domain
├── config/         # Static content and settings
├── env/            # The app's environment binding
├── hooks/          # Client hooks, one folder per domain
├── i18n/           # Locale helpers
├── lib/            # Server bindings and infrastructure, one folder per domain
├── providers/      # React providers
├── stores/         # Client stores, one folder per domain
├── styles/         # Global CSS
├── types/          # App types
└── utils/          # Pure helpers
```

Code that another app or package needs belongs in a package.

**Package.** A package holds one folder per domain or component family. Tests, stories and design mappings sit next to the source they cover. The manifest and guide stay at the root.

```tree
<package>/
├── package.json         # Declared exports
├── CATALOG.md           # Guide, with generated export tables
└── src/
    ├── <category>/
    │   └── <family>/
    │       ├── index.ts
    │       ├── <Name>.tsx
    │       ├── <Name>.types.ts
    │       ├── <Name>.test.tsx
    │       ├── <Name>.stories.tsx
    │       ├── <Name>.figma.ts
    │       └── <Name>.fixtures.ts
    └── styles/
```

**Naming and layout rules**

- Follow [file and folder naming](#file-and-folder-naming) and [fixture and mock placement](#fixtures-mocks-and-test-support).
- A single-domain package puts role folders directly under `src/`. A multi-domain package groups by feature first and role second.
- Parent components and their parts live in one folder, such as `Timeline.tsx` and `TimelineItem.tsx`.
- A domain never imports another domain's internals. Move shared code up to the role folder or into the package that owns it.

### `src/app` — routes only

Keep Next.js entry points here: pages, layouts, templates, loading/error/not-found/default variants, actions, HTTP handlers, sitemap, robots, icons and Open Graph images. Parse parameters, call a service and render a view. Keep status codes in handlers and colocate route, action and page tests. Keep each domain’s implementation in its [role folders](#folder-structure).

### Prefer Server Actions for app mutations

Use a colocated `actions.ts` for form submissions and other mutations from the UI whenever the operation can use Next.js Server Actions. Pass the action to the view and keep authorization, validation, and persistence in the app service it calls. Retire the corresponding write handler and update its callers and tests when all consumers use the action.

Load initial page data directly in Server Components. Where practical, return the updated data with the action result or revalidate the affected view to avoid a second browser request. Use Route Handlers when callers need a stable HTTP URL or request and response behavior such as webhooks, OAuth callbacks, scheduled jobs, streaming, cancellable processing, downloads, or independent client reads.

### PageForge

**PageForge owns editing and rendering. Studio connects it to the website. Lib owns stored data.** Start in the row that describes the change. A new editor control can live entirely in PageForge.

| What changes? | Where it belongs | Example |
| --- | --- | --- |
| A builder or inspector | [`packages/pageforge/src/editor`](../packages/pageforge/src/editor) | Resize handles and section selection |
| How a page looks, in the editor preview and on the public site | [`packages/pageforge/src/renderer`](../packages/pageforge/src/renderer) | Draw a section background or a collection list |
| What an edit means, independent of React or a signed-in user | [`packages/pageforge/src/document`](../packages/pageforge/src/document) | Theme inheritance, undo, clone and export |
| A ready-made section or site design | [`packages/pageforge/src/catalog`](../packages/pageforge/src/catalog) | Add a restaurant starter |
| How a screen connects to Studio | [`apps/devstudio/src/components/pageforge`](../apps/devstudio/src/components/pageforge) | Supply links, loaded data and callbacks to Page Builder |
| How a Studio request uses the feature | [`apps/devstudio/src/lib/pageforge`](../apps/devstudio/src/lib/pageforge) | Check the feature flag, redirect to sign-in, resolve a domain or prepare an image |
| A URL, Server Action or HTTP response | [`apps/devstudio/src/app`](../apps/devstudio/src/app) | Bind a save action, respond to a media request |
| A server operation and whose data it can use | [`packages/lib/src/services/pageforge`](../packages/lib/src/services/pageforge) | Open drafts for the confirmed owner or read a published release |
| How to read or write data | [`packages/lib/src/repositories/pageforge`](../packages/lib/src/repositories/pageforge) | Run an owner-scoped query or pass revision checks to a database function |

**Choosing between Studio and lib.** If the code needs Studio URLs, request settings or Next.js navigation, put it in Studio. If another server caller would need the same operation and permissions, put it in lib. A route or action can call a declared lib service directly. Add a Studio helper only when it does app-specific work.

**Names and imports**

- Follow the workspace-wide [file and folder naming rules](#file-and-folder-naming), including colocated companion files and Next.js entry-point exceptions.
- In Studio, group screens under `site-builder`, `page-builder`, `portfolio`, `assistant`, `publishing` or `public-site`. Section Builder opens inside Page Builder and lives in the [editor package](../packages/pageforge/src/editor/section-builder). Name Studio helpers for their job, such as `read-builder-page.ts`. Keep tests and stories beside their source.
- Group Studio services by the same screen areas. Keep image processing shared by editors and visitors in `media`. Share builder access and sign-in return paths in `src/lib/pageforge/access` and URL helpers in `src/lib/pageforge/routes.ts`.
- Portfolio is a PageForge feature. Put starters in [`src/catalog/templates`](../packages/pageforge/src/catalog/templates), conversions in [`src/document/portfolio`](../packages/pageforge/src/document/portfolio), and profile selection, saves and editor bindings in [`src/editor/portfolio`](../packages/pageforge/src/editor/portfolio). Keep portable portfolio layouts in [UI layout](../public-packages/ui/src/layout/portfolio), controls in [UI editors](../public-packages/ui/src/editors) and presentation types in [UI portfolio](../public-packages/ui/src/portfolio). Both preview and public layouts use the same [UI section renderer](../public-packages/ui/src/sections/RenderSection.tsx). Studio keeps request-bound portfolio code in [`src/lib/pageforge/portfolios/public`](../apps/devstudio/src/lib/pageforge/portfolios/public) and [loads an authorized source](../apps/devstudio/src/lib/pageforge/site-builder/transfer-source.ts) before conversion. Put portfolio server operations and private data access under `pageforge/portfolio` in the [lib service](../packages/lib/src/services/pageforge/portfolio) and [repository](../packages/lib/src/repositories/pageforge/portfolio) layers.
- In lib, use the same domain name for related services and repositories, such as `drafts.ts`, `collections.ts`, `domains.ts` or `releases.ts`. Studio imports `@internal/lib/services/pageforge-drafts`. Only lib imports the private repository.
- Keep the top folders of `packages/pageforge/src` to `catalog`, `document`, `editor` and `renderer`. To add one, update `sourceFolders` in [repo-cli.json](../repo-cli.json) and this guide together. `check-conventions` fails on any other folder, before each commit and in CI.
- Inside PageForge, keep React in `editor` and `renderer`. The editor may use every folder. The renderer and catalog may use `document`. The one exception is `starting-layout.ts` in `document/pages`, which reads the section catalog. Pass data and callbacks into the builders. Put shared document schemas in [`@internal/types/page`](../packages/types/src/page/pageforge) and generic controls in [`@mystudio/ui`](../public-packages/ui/src). Use the [declared PageForge exports](../packages/pageforge/package.json) from other workspaces.

**Choosing a route.** Use [`src/app/studio/sites`](../apps/devstudio/src/app/(studio-internal)/studio/sites) for owner pages and their Server Actions. For HTTP endpoints, choose by audience. [`src/app/api/studio/sites`](../apps/devstudio/src/app/api/studio/sites) serves signed-in owners, including draft assets and exports. [`src/app/api/pageforge`](../apps/devstudio/src/app/api/pageforge) serves visitors, including published media and reports. Keep [URL helpers](../apps/devstudio/src/lib/pageforge/routes.ts) in Studio. Verify access on the server for every entry point. Public reads use the published snapshot even when a newer draft exists.

See the [PageForge folder map and save example](../packages/pageforge/README.md#where-to-make-changes).

### `public-packages/ui` — reusable interface

Find the closest exported composition in the [UI catalog](../.agents/skills/using-mystudio-ui/references/CATALOG.md). UI owns portable controls, sections, theme and chat primitives. Assistant screens, model workflows and PDF rendering live in `@internal/assistant`.

Organize `@mystudio/ui` by the categories in the [Figma Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041). Use one kebab-case folder per component family. Group section templates in flat category folders such as `sections/editorial` and `sections/contact`. Keep the reusable frames and slots in `section` and profile-specific compositions under `portfolio`. Keep the parent, its parts and its stylesheets in that folder, using PascalCase for component files. Keep global tokens and foundation styles in `public-packages/ui/src/styles`.

Export the family and its public types from the folder's `index.ts`. Keep tests and Code Connect files next to the components they cover. Give each public component one colocated story file. Cover private parts through the parent stories; independently public parts have their own stories. For a single mapping, use `<Component>.figma.ts`. For related components, a [mapping file in the family folder](../public-packages/ui/src/socials/activity/Activity.figma.batch.json) can pair each approved Figma node with its own source and public import. Use a `.figma.batch.ts` template for each group that shares rendering logic. Link to that node in the Code Connect metadata; the UI catalog reads it from there. Keep the source tree in the [Code Connect configuration](../figma.config.json).

Run `pnpm check:ui-effects` to compare the Code Connect components' effect declarations with the Figma snapshot and the [saved component baseline](../.config/ui-effects-component-baseline.json). Run `pnpm check:ui-effects --figma-script` to print the read-only export script. Save the returned node data and date in the [snapshot](../.config/ui-effects-figma-snapshot.json). Record deliberate differences in the [allowlist](../.config/ui-effects-allowlist.json) and verify rendered variants in [Storybook](testing/manual-testing.md#ui-figma-visual-parity).

#### Public component imports

Run `pnpm generate:exports` after adding, moving or removing a public folder in `@mystudio/ui` or `@mystudio/services`. It fills `exports` and `publishConfig.exports` in `package.json` from two sources:

- An index file at `src/<name>/index.ts` or `src/<category>/<name>/index.ts` becomes `./<name>`. Folders under `sections` keep their path, as in `./sections/career`.
- `exports.config.json` beside the manifest lists the rest. Use `exports` for single files, stylesheets and extra names. Use `skip` for private folders and for folders that `exports` names differently.

A new folder with an index file is public unless `skip` lists it. The command stops when two folders want the same name, and `pnpm check:exports` fails when the lists are out of date.

Short subpaths match existing UI imports and let the component move between categories without changing consumer code. Keep public names unique across categories. Export package-wide styles under a dedicated subpath when consumers need them. Keep stories, tests, Code Connect templates and internal helpers outside the public export map.

```json
{
  "exports": {
    "./button": "./src/actions/button/index.ts"
  }
}
```

Consumers use `import { Button } from "@mystudio/ui/button"`. Describe each component in the JSDoc above its export; the catalog table takes it from there. Run `pnpm generate:catalogs --package @mystudio/ui` to refresh the [component guide](../.agents/skills/using-mystudio-ui/references/CATALOG.md). Run `pnpm --silent lookup Button --package @mystudio/ui` to check the current export and its usage.

#### Categories and boundaries

Create a category folder with its first component. The Design Library categories map to `typography`, `icons`, `actions`, `forms`, `cards`, `overlays`, `feedback`, `layout`, `navigation`, `displays` and `collections`. Product families also use `planning`, `socials`, `chat` and `editors`. Put ready-made page blocks, such as `HeroBlock` and `CTABlock`, in `blocks`, and the frames and slots they sit in under `section`. Keep shared artwork in `assets` and shared behavior in `theme`, `effects`, `motion` and `hooks`.

Keep SVG files in `public-packages/ui/src/assets`. Group reusable illustrations under `artwork/<family>` and profile examples under `examples`. Studio and Storybook serve these at `/artwork/…` and `/examples/…`. App-specific icons and fixtures live in `studio` or `storybook`. Keep public links relative so existing URLs survive checkout moves. Only put public files in these directories.

Hosts pass URLs and translated labels as props. Shared UI has no runtime workspace dependencies; only its Vitest config uses `@mystudio/devtools`. UI owns the toast provider, the theme provider, the theme store and applying the theme. Hosts pass storage keys, versions, defaults, translated text and account save callbacks through [the public UI contracts](reference/shared-packages.md#components-in-another-app). Keep application configuration, translation providers and domain packages outside UI. [`boundaries.test.ts`](../public-packages/ui/src/boundaries.test.ts) enforces this. `pnpm check:imports` does not read TypeScript sources with TypeScript 7.0.

Entries are server-safe unless their module starts with `"use client"`. Put hooks, context and Framer Motion behind a client entry, and keep tokens, types and pure helpers in a server-safe one.

#### Loading shared UI

Load `@mystudio/ui/foundation.css` once per document. Studio loads [its global stylesheet](../apps/devstudio/src/styles/globals.css). Use the [standalone package guide](../public-packages/ui/README.md) for host responsibilities and the [styling guide](../public-packages/ui/docs/styling.md) for source discovery and optional styles. Keep feature editors in their owning package.

#### Scoped themes

`ThemeScopeProvider` from `@mystudio/ui/theme/providers` themes one region and never writes the document root.

| Prop | Left out | Set |
| --- | --- | --- |
| `mode`, `brand` | Inherits the parent scope, then the document root. | Replaces it. The other one is carried along, because palettes need both. |
| `appearance` | Inherits key by key. | Overrides only the given keys. Saved legacy values are read as their current aliases. |

Reset a value by removing it. `system` mode, saved preferences and the first paint stay with the root `ThemeProvider` and its bootstrap script. Spread `useThemeScope()` on portal content, which mounts outside the scope. Use semantic tokens: `dark:` utilities are correct for a light scope inside a dark page, but not for a dark scope nested inside that light scope.

#### Motion

Nothing animates by default. Use a CSS class first; use `MotionPresence` from `@mystudio/ui/motion-presence` when content must animate as it is removed. Layout and `layoutId` animation arrive with the first component that needs them.

| Class | Behavior | Duration |
| --- | --- | --- |
| `motion-fade`, `motion-press`, `motion-lift` | Opacity, 97% press, 2px lift | Fast, 150ms |
| `motion-slide`, `motion-expand` | Directional entrance, height reveal | Medium, 300ms |
| `motion-reveal` | Content entrance | Smooth, 400ms |
| `motion-stagger` | Children enter 40ms apart, capped at 200ms | Slow, 500ms |
| `motion-shimmer` | One light sweep | 1.1s |
| `motion-shine` | Sweeps the host's `::after` paint on hover or focus | 800ms |
| `motion-float`, `-pulse`, `-glow`, `-spin`, `-bounce`, `-ping`, `-wiggle` | Optional decorative loops | Per effect, 1–3s |

The "None" transition preference stops functional motion, "None" animation stops decorative motion, and the device's reduced-motion setting stops both. Disabled controls drop decorative motion; show loading with a status indicator, not a decorative class. Content that is leaving is `inert`, so move focus before removing a focused element. Native timing comes from the [Figma motion board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2615-1402); Figma's decorative previews are not CSS timing specifications.

On December 10, 2026, `MotionPresence` bundled to 35 kB gzip with esbuild, React excluded, against 50 kB for `motion` with `AnimatePresence`. CSS presets add no JavaScript.

#### Storybook structure

Use one colocated `<Component>.stories.tsx` per public component. The [Storybook host](../apps/storybook-app/.storybook/main.ts) discovers package stories under `src/`. Use `UI/<Category>/<Component>` for the title and match the catalog's category and display name. Use typed `Meta`, `StoryObj<typeof meta>`, `autodocs`, and realistic default args. Set `layout` to `centered` for small controls, `padded` for larger components, or `fullscreen` for components that need the full canvas.

Declare stories in the following order. Include the groups that apply to the component's public API.

1. `Default` — the typical usage, with Storybook controls driven by args.
2. `Variants` — a compact, labeled comparison of supported visual variants. Add `Sizes` when size warrants a separate comparison.
3. Named states such as `Disabled`, `Loading`, `Empty` or `Error` — use realistic props and content for each supported state worth reviewing.
4. `Interaction` or a specific behavior name — use `play`, `userEvent`, and accessible queries to exercise key interactions, including keyboard use where relevant.
5. `InContext` — an optional example in a realistic form, layout or composition when standalone examples leave usage unclear.

Use the shared preview for theme and provider setup. Use fictional fixtures and mock callbacks following [fixture and mock placement](#fixtures-mocks-and-test-support). Review visual states in light and dark modes and check wider and narrow viewports for components that wrap, resize or overflow. Keep design-only comparisons in stories and cover behavior and edge cases in colocated tests.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "./index";

const meta = {
  title: "UI/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Save changes" },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-s">
      <Button {...args} variant="default">
        Default
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const Interaction: Story = {
  args: { onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Save changes" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
```

### Package source layout

For a single-domain package such as Trello, put role folders (components, services, middleware, providers, hooks, utilities or schemas) directly under `src/`. For a multi-domain package such as assistant, organize by feature first (`chat/`, `cv/`, `fitness/`, `studio/`), then by role. Lib groups domains inside service and repository layers. Colocate tests and keep shared packages independent of apps.

### Source folders

`check-conventions` fails on a top folder under a source root that is not listed in `sourceFolders` in [repo-cli.json](../repo-cli.json). Files directly in the root and support folders such as `__mocks__` are allowed. To add a folder, update `sourceFolders` and this section together.

Each listed root is checked for naming and imports, including `public-packages/devtools`, which has no `src/`.

- `packages/lib/src`: `db`, `repositories`, `services`. Repositories never import services. `db` never imports services, except `db/migrations/convert-v1-workspace.ts`. The rules are `lib-repositories-without-services` and `lib-db-without-services`.
- `packages/assistant/src`: `chat`, `companion`, `cv`, `fitness`, `generation`, `jobs`, `studio`. Browser code in `chat/ui`, `chat/state`, `studio/ui` and `companion` never imports models, providers, server replies, or lib. Tests and stories may. The rule is `assistant-browser-without-models`.
- `public-packages/ui/src`: the category folders listed in `sourceFolders`, which follow the [Figma Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041).

Import boundaries are checked by `pnpm check:imports`.

### Package entry points

Use one flat folder per service under `public-packages/services/src`. Colocate named implementations, their tests and types. Keep `index.ts` files in `public-packages/services` limited to exports. Define implementations in named files and list supported subpaths in the [services manifest](../public-packages/services/package.json). Use shallow imports such as `@mystudio/services/auth/oauth`. Keep browser, server and middleware entries separate.

### `packages/lib` — reusable services

Group operations and tests under `src/services/<domain>` and keep database clients and repositories private. Import generic Redis caching and fixed-window counters from `@mystudio/services/cache` and `@mystudio/services/rate-limiter`. Keep Studio quotas in `@internal/lib/services/rate-limits`. Use declared `@internal/lib/services/*` exports for operations, `@mystudio/services/auth/server` for cookie/session binding and `@internal/types/supabase` for `Database` and `Json`. For contracts and domain errors see [service and persistence boundaries](architecture.md#service-and-persistence-boundary).

### `packages/utils` — reusable helpers

Generic functions with no portfolio, publication, or billing rules live in `packages/utils` (`@internal/utils`): logging, URL and date helpers, and other shared utilities. Portfolio and CV locale definitions live in `packages/types/src/portfolio/languages.ts`.

### Other shared homes

Use [workspace ownership](architecture.md#workspace-ownership) for package responsibilities. Shared code receives verified identity and configuration from the app. Importing app code or its env module would reverse that dependency.

### Interface text

Add matching keys under `packages/config/src/i18n/messages/en/` and `packages/config/src/i18n/messages/tr/` for product-owned text rendered in HTML. This includes headings, labels, buttons, help text, validation errors, empty states, toasts, and accessible names. Load messages for the active locale with `getMessages` on the server or `useMessages` in React. Use named placeholders for dynamic values so each language can order the words naturally. User-authored profile and site content stays in the source document.

Keep `@mystudio/ui` independent of `@internal/config/i18n`. Resolve the locale in the host and pass the translated text through component props. Supply English defaults for optional labels and keep language-specific URLs and dynamic formatting in the caller.

Keep stable IDs, defaults, and numeric limits in their owning modules. Shared application constants belong in `@internal/config`. Values that define a schema's accepted input live with the contract in `@internal/types`. Localized labels for those values belong in the message catalogs.

### Examples

For a jobs feature, the route is `src/app/studio/jobs/page.tsx`, the colocated actions bind mutations, and `src/components/jobs` holds the screens and `src/lib/jobs` the app bindings. Lib owns shared listing normalization. HTTP requests use `src/app/api/jobs/route.ts`. For copy changes use [interface text](#interface-text).

## Tooling and dependencies

- Follow the Node engine and exact pnpm version in root `package.json`.
- Install with `pnpm install --frozen-lockfile`; keep one pnpm lockfile.
- Declare each dependency in the manifest of the package that imports it. Use `catalog:` for external versions managed in [pnpm-workspace.yaml](../pnpm-workspace.yaml), and use `workspace:*` for internal packages. Put test-only imports in `devDependencies`.
- Import another workspace through its public export map. Keep TypeScript path aliases within their owning workspace. For example, import `@internal/types/workspace` for a workspace contract.
- Change the catalog, affected manifests and generated lockfile together.
- Use Biome for formatting, lint and import assistance. Do not add competing formatter/linter configuration or weaken the complexity limit set in [biome.json](../biome.json).
- Never hand-edit generated Next.js files or commit build output, reports, credentials or private exports.

### Shared test and tooling code

Follow [fixture and mock placement](#fixtures-mocks-and-test-support) for package-specific test and Storybook helpers. Use `@mystudio/devtools/vitest` for shared harness setup and mocks. A UI story can use UI-owned helpers without introducing a dependency from UI into the test harness.

Library packages import `defineLibraryConfig` from `@mystudio/devtools/tsdown`. Use the [shared TypeScript and Biome presets](../public-packages/devtools/README.md#shared-presets) where appropriate. Keep development commands in [`public-packages/devtools`](../public-packages/devtools/README.md) (`@mystudio/devtools`) with no workspace dependencies. Give each check a `checks/check-<name>.ts` entry. Keep reusable defaults in `public-packages/devtools/.config/`, [Studio tools and overrides](../public-packages/devtools/README.md#studio-tools) in `public-packages/devtools/mystudio/` and design snapshots in `.config/`. Configure groups in `turbo.json` and host integrations in `repo-cli.json`. The [Code Connect configuration](../figma.config.json) discovers `.figma.ts` and `.figma.batch.json` files under `public-packages/ui/src`. Keep templates next to their UI source and run `pnpm figma:parse` to validate them locally.

Run `pnpm check:boundaries` and `pnpm check:imports` when you change an export, move a file across workspaces, or change a package dependency. See [what each check enforces](architecture.md#enforced-workspace-boundaries).

## TypeScript and modules

Use the existing strict TypeScript configuration. Prefer explicit domain types and validated boundaries over assertions and `any`. Accept untrusted external data as unknown and validate it before use. Keep functions focused and reuse domain helpers instead of duplicating validation across routes.

Follow the canonical [file and folder naming rules](#file-and-folder-naming) rather than copying inconsistent legacy filenames. Export through package entry points; avoid reaching into another package's private implementation. Preserve useful server/browser boundaries and avoid circular dependencies.

## React and presentation

Keep server-side data access behind domain services and use app adapters to bind the request context. Add client boundaries only for browser interaction, hooks and state. Portable components must not depend on private data access, route-specific assumptions or authentication providers.

Reuse existing primitives, theme tokens, localization resources and section renderer/editor contracts. Preserve existing defaults and reduced-motion behavior. Use semantic controls, accessible names and visible focus. Handle loading, empty, error and mobile states deliberately.

Keep portfolio language/theme settings independent from PDF settings where the product provides separate choices.

## Domain changes and persistence

A new saved property needs its type, validator, import/save handling, default and renderer updated together. Preserve older documents when a field is absent. Validate URLs and other externally supplied values before rendering or using them.

Choose records from authenticated authority on the server. Never trust payload owner IDs, usernames or editable identity metadata to grant access. Keep publication explicit. Respect revision conflicts instead of silently overwriting newer work.

Keep database migrations in the owning app's `supabase/migrations` directory. After applying one locally, run `pnpm supabase:typegen` and commit the updated types. The [local database helpers](../README.md#local-database-commands) select the app's Supabase project. Do not reintroduce Prisma or a second persistence path. Consult [SECURITY.md](../SECURITY.md) before changing ownership, publication, policies or transfer behavior.

## Environment configuration

Studio binds the shared T3/Zod schema in `apps/devstudio/src/env/index.ts`. Import validated settings through the app’s configured paths.

Update the owning schema and its environment example together. Studio uses `packages/config/src/env/index.ts`. Public settings also need explicit `process.env.NEXT_PUBLIC_*` entries in `experimental__runtimeEnv` so Next.js can bundle them. Only intentionally public values belong in `client`; credentials stay in `server`.

Copy examples into each app's `.env.local` for local credentials. Never overwrite existing local env files or copy real credentials into examples, logs, or documentation. Next.js loads env files; standalone scripts must load their environment explicitly.

Optional integrations remain optional. Empty strings normalize to `undefined`; flags and numeric limits remain strings. Preserve feature availability checks and existing fallback values. Validation occurs when the module is imported; do not claim explicit build-time validation unless it is wired into the build configuration.

Shared packages must not import either app's env module. Existing package-level env access and standalone tooling have separate lifecycles; migrate them deliberately through package-owned schemas or injected configuration. Tests that vary configuration should mock the app env boundary; keep schema validation tests against the real module. See [environment module verification](testing/manual-testing.md#environment-modules).

## Errors and observability

Return actionable but non-sensitive failures. Expected validation errors, authorization denials and stale-revision conflicts are different from unexpected service failures. Handle errors at the boundary that can add useful context; avoid recording the same exception repeatedly.

Use existing Pino entry points for server logging and the field conventions in [observability](observability.md). Do not log request bodies, tokens, CV content or raw provider errors. A monitoring outage must not break a user operation.

## Tests, commits and documentation

Test behavior, especially denied access and earlier defaults. Keep test accounts and fixtures synthetic. Run the checks appropriate to the change and disclose anything blocked.

Prefer small commits with descriptive titles such as `docs: explain profile publication boundaries`. PRs explain the problem, resulting behavior, compatibility, verification and remaining setup. Update documentation with the behavior it describes and link to authoritative configuration rather than duplicating version lists that drift.

### Changesets

Include a changeset in the same PR as any change that ships to users of `@mystudio/devtools`, `@mystudio/services` or `@mystudio/ui`. Skip it for app or `@internal/*` changes and for documentation, tests or tooling that leave the published packages unchanged.

1. Run `pnpm changeset` from the repository root and select each affected package.
2. Choose `patch` for compatible fixes, `minor` for compatible additions or `major` for breaking changes. Describe the effect on package users and any steps they need to take.
3. Include the generated `.changeset/*.md` file in the PR. Run `pnpm verify:changeset` to check coverage and `pnpm changeset:status` to confirm the version bumps.

The [release workflow](deployments.md#npm-package-checks) updates versions and changelogs in a separate release PR. Leave those edits to the workflow.
