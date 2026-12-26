<!-- mystudio:agents.md:begin id=overview -->
<!-- Edit .agents/rules.yaml and source metadata, not the marked blocks. -->

# AGENTS.MD

## Project Overview

[devstudio](package.json) — Next.js app for MyStudio.

<!-- mystudio:agents.md:end id=overview -->

<!-- mystudio:agents.md:begin id=toolchains -->

## Languages and Toolchains

- Use Node.js `>=26` and `pnpm@12.30.1`.
- Playwright, Next.js, React, Storybook, TypeScript, Vitest.

<!-- mystudio:agents.md:end id=toolchains -->

<!-- mystudio:agents.md:begin id=session-start -->

## Session Start Protocol

1. Read the [Studio app workflow](../../.agents/skills/repo-development/workflows/studio.md) before editing. It holds the route, access, naming and test rules.
2. Read the repository [AGENTS.md](../../AGENTS.md) for shared checks, the owner map and the [skill map](../../AGENTS.md#skill-map).

<!-- mystudio:agents.md:end id=session-start -->

<!-- mystudio:agents.md:begin id=quick-start -->

## Quick Start

Install dependencies with `pnpm install --frozen-lockfile`.

<!-- mystudio:agents.md:end id=quick-start -->

<!-- mystudio:agents.md:begin id=commands -->

## Daily Commands

- `pnpm build` — Build the project
- `pnpm dev` — Start development
- `pnpm lint` — Run the linter
- `pnpm test` — Run tests
- `pnpm typecheck` — Check types

<!-- mystudio:agents.md:end id=commands -->

<!-- mystudio:agents.md:begin id=hard-constraints -->

## Hard Constraints

Preserve unrelated changes and keep credentials out of source control and logs.

<!-- mystudio:agents.md:end id=hard-constraints -->

<!-- mystudio:agents.md:begin id=skill-map -->

## Skill Map

Use the repository [skill map](../../AGENTS.md#skill-map) to choose a skill for the task. Follow its linked skills in order.

<!-- mystudio:agents.md:end id=skill-map -->

<!-- mystudio:agents.md:begin id=conventions -->

## Conventions

### Placement

- Keep Next.js entry points and route-bound Server Actions in `apps/devstudio/src/app`. Pass fetched data, navigation and actions into screens. Group screens by domain under `src/components`, server bindings under `src/lib`, shared server actions under `src/actions`, and colocate tests. Use `src/components` for page shells and menus, `src/i18n` for locale helpers, `src/styles` for global CSS and fonts, and `src/lib` across app features. Cache server-confirmed display fields with `useUserStorageSync` from Studio’s `src/stores/account/user-store.ts`.
- Keep app-specific plans, storage and actions in Studio’s `src/lib/billing`. `@internal/lib` owns Studio quota policies. Use `@internal/lib/services/calendar` with Studio calendar service bindings.
- Keep homepage sections, preview data and styles in `apps/devstudio/src/components/platform/home`.
- Check `isPlaceholderUsername()` before linking public profiles with a default `cv-<uuid>` username. Match homepage and README claims to the [feature inventory](../../docs/features.md), including setup requirements. Keep both `packages/config/src/i18n/messages/{en,tr}/home.ts` FAQs aligned with visible feature cards.
- Compare light, dark and one alternate theme with the [live site](https://mydevstudio.vercel.app/) when changing Studio visuals.

### MyStudio Page Domains

Read [product direction](../../.agents/skills/repo-product-direction/SKILL.md) for Studio and PageForge tickets or user-facing pages. Use Notion tickets and V12 screens for scope, content and flow. Keep existing URLs. Use the same names in Figma, React, architecture and docs. Some names below are planned and have no component yet, so search before importing one.

| Category | Directory | Page, layout and navigation | Purpose |
| --- | --- | --- | --- |
| Platform Pages | `platform` | `PlatformPage`, `PlatformHeader`, `PlatformNavigation` | Product pages, pricing, examples, templates, docs, legal and authentication. Some require sign-in. |
| Studio Pages | `studio` | `StudioPage`, `StudioHeader`, `StudioNavigation` | Signed-in site management, builders, Calendar, Assistant and account settings, including `/[username]/edit`. |
| Site Pages | `site` | `SitePage`, `SiteLayout`, `SiteNavigation` | User-created portfolios, shops, blogs and CVs. Sites may be public, private, password-protected or unpublished. |

Keep App and Workspace within Studio. The root layout renders `AppLayout`, which adds the providers and the shared `PageLayout` with the page's one `<main>`; pages never write another. The `@header` and `@footer` slots mirror the route groups, one `page.tsx` per URL that has a header or footer. Studio URLs get them from `studio/[...path]`, and `[...rest]` draws nothing. Studio screens render `StudioPage` from `@mystudio/ui/studio`; pass `background` there or to `PageMain` for a page background. Keep shared components independent of these domains. Never call `notFound()` in `apps/devstudio/src/app/layout.tsx`. Return `null` from the layout lookup and let the route page call it. Next 16 tags this error as `NEXT_HTTP_ERROR_FALLBACK;404`.

### Environment and Database

Studio binds `@internal/config/env` in `apps/devstudio/src/env/index.ts`. Update the owning schema and environment example together. Studio uses `packages/config/src/env/index.ts`. See [environment configuration](../../docs/conventions.md#environment-configuration).

Studio owns the Supabase configuration and migrations for all apps. Add migrations under `apps/devstudio/supabase/migrations` and run the [app-specific local helpers](../../README.md#local-database-commands) from the root.

<!-- mystudio:agents.md:end id=conventions -->

<!-- mystudio:agents.md:begin id=verification -->

## Verification Gates

Verify the changed behavior and report any checks you could not run.

### Browser Tests

For browser tests run `pnpm exec playwright install chromium`, `pnpm --filter devstudio build:e2e` and `pnpm test:e2e`. CI skips the Studio browser suite while `browser-studio` in [ci.yml](../../.github/workflows/ci.yml) has `if: false`, so run affected journeys locally.

<!-- mystudio:agents.md:end id=verification -->

<!-- mystudio:agents.md:begin id=topic-docs -->

## Topic Docs and When to Read

Check the nearest README for setup and usage.

<!-- mystudio:agents.md:end id=topic-docs -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
