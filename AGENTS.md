<!-- mystudio:agents.md:begin id=overview -->
<!-- Edit .agents/rules.yaml and source metadata, not the marked blocks. -->

# AGENTS.MD

## Project Overview

[mystudio](package.json) — MyStudio is a turborepo application for building websites, portfolios and PDF CVs in one private workspace.

PageForge builds sites, including portfolios. Studio is the signed-in workspace at `/studio`. These instructions apply across the repository.

### Apps and Packages

- `apps/`
  - [`devportfolio/`](apps/devportfolio/package.json) ([instructions](apps/devportfolio/AGENTS.md)) ([guide](apps/devportfolio/README.md))
  - [`devstudio/`](apps/devstudio/package.json) ([instructions](apps/devstudio/AGENTS.md)) ([guide](apps/devstudio/README.md))
  - [`storybook-app/`](apps/storybook-app/package.json) ([guide](apps/storybook-app/README.md))
- `packages/` ([guide](packages/README.md))
  - [`assistant/`](packages/assistant/package.json) — `@internal/assistant` ([guide](packages/assistant/README.md))
  - [`config/`](packages/config/package.json) — `@internal/config` ([guide](packages/config/README.md))
  - [`lib/`](packages/lib/package.json) — `@internal/lib`
  - [`pageforge/`](packages/pageforge/package.json) — `@internal/pageforge` ([guide](packages/pageforge/README.md))
  - [`trello/`](packages/trello/package.json) — `@internal/trello` ([guide](packages/trello/README.md))
  - [`types/`](packages/types/package.json) — `@internal/types` ([guide](packages/types/README.md))
  - [`utils/`](packages/utils/package.json) — `@internal/utils` ([guide](packages/utils/README.md))
- `public-packages/`
  - [`devtools/`](public-packages/devtools/package.json) — `@mystudio/devtools` ([guide](public-packages/devtools/README.md))
  - [`services/`](public-packages/services/package.json) — `@mystudio/services` ([guide](public-packages/services/README.md))
  - [`ui/`](public-packages/ui/package.json) — `@mystudio/ui` ([guide](public-packages/ui/README.md))

Use the [workspace map](.agents/skills/repo-architecture/references/workspace.md) to choose an owner. Check the owning manifest, catalog and implementation before changing an interface.

<!-- mystudio:agents.md:end id=overview -->

<!-- mystudio:agents.md:begin id=toolchains -->

## Languages and Toolchains

- Use Node.js `v26.13.1` and `pnpm@12.30.1`.
- Biome, Playwright, Next.js, React, Storybook, Tailwind CSS, Turborepo, TypeScript, Vite, Vitest.

Use the pins in `.nvmrc` and the root `packageManager`. Align workflow pins with them. Use `catalog:` for external dependencies and `workspace:*` for internal ones. Update manifests, the workspace catalog and lockfile together. Use Biome for lint and formatting.

<!-- mystudio:agents.md:end id=toolchains -->

<!-- mystudio:agents.md:begin id=session-start -->

## Session Start Protocol

1. Run `pwd`, `git rev-parse --show-toplevel` and `git status --short`. Read files before editing, preserve staged and unstaged work, and compare before copying between checkouts.
2. Read the `AGENTS.md` of the app or package you edit: [devstudio](apps/devstudio/AGENTS.md) or [devportfolio](apps/devportfolio/AGENTS.md). Then read the relevant [skills](#skill-map). For a known file, go directly to the needed heading, prerequisites and source lines.
3. For discovery, use lookup before `grep`, `rg` or `find` across `apps`, `packages` or `public-packages`. Start with `pnpm --silent lookup "Button" --package @mystudio/ui --limit 1 --max-tokens 1000`. Replace the query and omit the package if unknown. Search exact export names, check every plausible owner against source and pass a result ID as the next query for details. See [lookup](.agents/skills/repository-lookup/SKILL.md) for cursors and budgets.
4. Keep reads of large catalogs and `DESIGN.md` bounded. For a skill symlink error, run `rg -n --glob SKILL.md "<keyword>" .agents/skills`. Check `git status` again before debugging failing tests, especially when shared UI has local edits.

<!-- mystudio:agents.md:end id=session-start -->

<!-- mystudio:agents.md:begin id=quick-start -->

## Quick Start

Install dependencies with `pnpm install --frozen-lockfile`.

For a first run, use `pnpm dev:setup` to create the app's local environment file and `pnpm dev:studio` to start the app. Setup never overwrites an existing file. For local sign-in, first run `pnpm supabase:setup` to start the database and apply local migrations, then use `pnpm dev:setup --supabase` instead. See [local setup](README.md#start-locally) for details and [browser tests](docs/testing.md#focused-runs) for fixtures.

<!-- mystudio:agents.md:end id=quick-start -->

<!-- mystudio:agents.md:begin id=commands -->

## Daily Commands

- `pnpm build:devportfolio` — Build the dedicated portfolio editor
- `pnpm build:devstudio` — Build MyStudio for production
- `pnpm check` — Check staged changes without writing
- `pnpm check:agents` — Check AGENTS.md without writing
- `pnpm check:design` — Check the DESIGN.md values without writing
- `pnpm check:health` — Run maintenance checks and save the report
- `pnpm dev:both` — Start Studio and MyDevPortfolio together
- `pnpm dev:devportfolio` — Start MyDevPortfolio on port 3002
- `pnpm dev:studio` — Start MyStudio on port 3001
- `pnpm figma:diff` — For published Figma comparisons or syncs into code, use [design implementation](.agents/skills/design-implementation/SKILL.md) and the [release handoff](DESIGN.md#figma-ui-handoff)
- `pnpm generate:agents-md` — Regenerate this guide after changing its inputs
- `pnpm generate:artifacts` — Regenerate package exports, catalogs and this guide
- `pnpm generate:catalogs` — Regenerate package catalogs
- `pnpm generate:design-md` — Refill the DESIGN.md values from the CSS
- `pnpm generate:exports` — Refill the UI and services exports from their folders
- `pnpm lookup` — Add a query to search all repository references
- `pnpm storybook` — Start Storybook on port 6006
- `pnpm supabase:start` — Start the local Studio database
- `pnpm supabase:start:full` — Include Supabase Studio
- `pnpm test` — Run unit tests, optionally filtered by path
- `pnpm test:affected` — Test what changed since origin/main
- `pnpm test:cli` — Run the devtools tests, which verify leaves out
- `pnpm test:fast` — Run unit tests except the devtools package
- `pnpm test:unit` — Run the unit projects in one Vitest invocation
- `pnpm typecheck` — Check root and workspace types
- `pnpm verify` — Run repository and security checks, affected typechecks and `test:fast`

To run the tests that import a source file, use `pnpm exec vitest related <file> --run`. For one test file or folder, run `pnpm test <path>` from the root, such as `pnpm test packages/utils/src/logger`. The argument matches every path that contains it, so pass a path instead of a bare file name. A wrong path also exits 0, so check the file count. For a story file, run `pnpm test:storybook <file>`; browser tests use their own `vitest.storybook.config.mts`. Use this instead of the `npx` command in the Storybook block. For a single package typecheck, run `pnpm exec tsc --noEmit -p .` inside the package and preserve its exit code. After adding a workspace dependency, run `pnpm install --offline` before typechecking.

<!-- mystudio:agents.md:end id=commands -->

<!-- mystudio:agents.md:begin id=hard-constraints -->

## Hard Constraints

- Only stage, commit or publish when requested. Production data changes, migrations, profile publication, role or ownership changes need explicit authorization.
- Enforce identity, authorization, RLS and ownership on the server. App adapters supply verified identity, validated configuration, cookies and responses. Preserve owner filters, publication, origin and attempt checks, and revision guards. Private or missing profiles never fall back to another owner.
- Keep secrets, private data, CV content, raw prompts and request bodies out of logs and commits. Preserve local environment files. Keep TypeScript, lint, test and security checks enforced. See [security](SECURITY.md).
- For persisted fields, cover types, validation, imports, saves and rendering for older documents. Every new site image field must pass through `private.pageforge_section_asset_ids` for publication approval and public image access.
- Edit the sources of generated files. For this guide, edit [project rules](.agents/rules.yaml), [project settings](repo-cli.json) or the relevant metadata. Run `pnpm generate:agents-md` and review the diff. Leave the Turbo and Storybook managed blocks intact.

<!-- mystudio:agents.md:end id=hard-constraints -->

<!-- mystudio:agents.md:begin id=skill-map -->

## Skill Map

Choose the row that matches the task. Follow linked skills in order and open only the relevant references. If no skill matches, use the manifest, catalog and nearest implementation.

### Process Skills

When the Superpowers skills are installed, use `brainstorming` for open design choices, `test-driven-development` before behavior changes and `verification-before-completion` before completion claims. Repository rules take precedence. See [optional skills](.agents/README.md#optional-user-installed-skills).

### Package and App Skills

| When you need to… | Skill |
| --- | --- |
| Find a symbol, guide or design rule | [repository-lookup](.agents/skills/repository-lookup/SKILL.md) |
| Keep a long task or session cheap | [save-tokens](.agents/skills/save-tokens/SKILL.md) |
| Decide where a change belongs | [repo-architecture](.agents/skills/repo-architecture/SKILL.md) |
| Set up the workspace or fix CI | [repo-workflow](.agents/skills/repo-workflow/SKILL.md) |
| Scope a product change and check business rules | [repo-product-direction](.agents/skills/repo-product-direction/SKILL.md) → [repo-business](.agents/skills/repo-business/SKILL.md) |
| Create or resume an implementation plan | [create-plan](.agents/skills/create-plan/SKILL.md) |
| Implement or debug Studio features and shared packages | [repo-development](.agents/skills/repo-development/SKILL.md) |
| Use @mystudio/ui components, styles or scoped themes in an app | [using-mystudio-ui](.agents/skills/using-mystudio-ui/SKILL.md) |
| Integrate @mystudio/services or replace a local helper | [using-mystudio-services](.agents/skills/using-mystudio-services/SKILL.md) |
| Add or restructure a page, its heading, width or background, or set up an app layout and page effects | [developing-page](.agents/skills/developing-page/SKILL.md) |
| Build UI and document its states | [repo-ui](.agents/skills/repo-ui/SKILL.md) → [repo-storybook](.agents/skills/repo-storybook/SKILL.md) |
| Change site sections or PageForge blocks | [repo-sections](.agents/skills/repo-sections/SKILL.md) |
| Plan, design, review or organize work in Figma | [design-review](.agents/skills/design-review/SKILL.md) |
| Build from Figma, compare code with a design or use Code Connect | [design-implementation](.agents/skills/design-implementation/SKILL.md) |
| Review an interface in the browser | [repo-ui](.agents/skills/repo-ui/SKILL.md) |
| Write a manual testing checklist | [manual-feature-guide](.agents/skills/manual-feature-guide/SKILL.md) |
| Select checks and prepare a pull request | [repo-workflow](.agents/skills/repo-workflow/SKILL.md) → [repo-pr](.agents/skills/repo-pr/SKILL.md) |
| Review code, a diff or a pull request | [repo-review](.agents/skills/repo-review/SKILL.md) |
| Create a skill or shorten its instructions | [create-skill](.agents/skills/create-skill/SKILL.md) → [compact-context](.agents/skills/compact-context/SKILL.md) |
| Define a new subagent | [create-subagent](.agents/skills/create-subagent/SKILL.md) |
| Prepare a session handoff | [compact-context](.agents/skills/compact-context/SKILL.md) |

### Repository Agents

| When you need to… | Agent |
| --- | --- |
| Review MyStudio changes for auth, owner isolation, billing, origin-check and revision-conflict regressions. | [security-reviewer](.agents/agents/security-reviewer.md) |

<!-- mystudio:agents.md:end id=skill-map -->

<!-- mystudio:agents.md:begin id=conventions -->

## Conventions

Read [engineering conventions](docs/conventions.md) before changing code or package boundaries.

Name a file that exports only hooks in camelCase with the `use` prefix (e.g. `useIsMobile.ts`); use `.tsx` only for JSX and preserve the basename in companions. Join module roles with a hyphen (`chat-store.ts`, `chat-context.ts`), even when the module also exports a hook. A dot marks a companion of another file (`chat-store.test.ts`). Run `pnpm exec devtools check conventions --changed` to check naming and source layout. See [convention checks](public-packages/devtools/README.md#convention-checks) for flags. Prefer explicit folder index.ts public exports for cross-folder imports; allow direct imports within the same folder, test support and barrel implementation. Respect package and server/client boundaries. Use `pnpm exec devtools check conventions --rule import-paths` to review relative imports; review deep-import warnings by hand.

### Placement and Shared Code

Packages never import apps, and `public-packages/` never imports `@internal/*`. Search the [component catalog](.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) before building UI, and consult the owning catalog before changing exports. Before adding or moving code, exports, dependencies or PageForge sections, read [placement and public interfaces](docs/conventions.md#placement-and-public-interfaces) and [shared UI and PageForge](docs/conventions.md#shared-ui-and-pageforge).

### Environment and Database

Each app owns its environment binding. Studio owns the database migrations for all apps. Read the app's guide: [devstudio](apps/devstudio/AGENTS.md) or [devportfolio](apps/devportfolio/AGENTS.md). Expose public keys through `experimental__runtimeEnv` and keep shared modules independent of app env. See [environment configuration](docs/conventions.md#environment-configuration).

### Editing and Agent Files

Edit canonical files in `.agents/{skills,agents,hooks,plans}`. Claude directories are symlinks. Only Claude Code runs hooks from `.claude/settings.json`. Preview links with `pnpm skills symlink --dry-run`. See the [agent guide](.agents/README.md).

Other apps install the skills listed in `sharedSkills` with `devtools skills install <name>`, so keep their shared files free of this repository. The command also writes `references/CATALOG.md` for the `using-mystudio-*` skills from the installed package. Keep paths and commands of this repository in their `references/host.md`, and add a `@mystudio/devtools` changeset when a shared file changes.

Re-read files after `pnpm exec biome check --write <paths>`. On macOS use `sed -i ''` for in-place edits.

<!-- mystudio:agents.md:end id=conventions -->

<!-- mystudio:agents.md:begin id=verification -->

## Verification Gates

| Change | Targeted checks |
| --- | --- |
| Markdown or agent instructions | `pnpm check:docs` and `pnpm check:links`. Add `pnpm check:skills` for skills. |
| TypeScript or shared UI | Run affected Vitest tests and typechecks. Exercise relevant UI stories. |
| Next.js routes, actions or config | Run route or action tests, typecheck and build the affected app. |
| Database, RLS or migrations | Review authorization and ownership explicitly and record evidence. |
| Navigation, publication or UI flows | Run relevant fixture-backed Playwright tests. |
| Exports or package boundaries | Run `pnpm check:exports`, `pnpm check:imports` and affected typechecks. |
| Tooling, Turbo or CI | Run `pnpm test:cli`, relevant checks and affected builds. Inspect workflow changes. |
| `public-packages/devtools` | Run its matching tests while working and `pnpm test:cli` once at the end. |

**`pnpm verify` does not run the devtools tests.** They also check root files, so run `pnpm test:cli` as well when you change `public-packages/devtools`, `.github`, `.husky`, `.config`, `turbo.json`, `biome.json`, `repo-cli.json` or the scripts in the root `package.json`. Otherwise skip it; CI runs it on every ready PR.

**Run long checks in the background.** Start `pnpm verify`, `pnpm test` and builds as background tasks when your agent supports it, and continue with work that does not edit files. An edit during the run can make its result wrong. Run one long check at a time. Read the exit code and the failures before you report a result. Run single test files in the foreground.

Other checks: `pnpm lint`, `pnpm build`.

### Testing

Colocate same-basename tests and stories with source, including `route.test.ts`. Put cases and lifecycle hooks inside `describe` and helpers at module scope. Start DOM view tests with `// @vitest-environment jsdom`. For browser tests, use the owning app's guide for its commands and CI status. Use fictional fixtures. Report local, hosted and provider verification separately.

### Required Manual Feature Documentation

Update the feature checklist and contents entry in the [Studio guide](docs/testing/manual-testing.md#contents) for every new or changed feature in the same PR. For Notion roadmap tasks also update **How to test**. Record prerequisites, clickable URLs, routes, actions and expected and actual results. Mark unexecuted steps **Not run**. Follow the [manual review contract](.agents/skills/manual-feature-guide/references/manual-feature-review.md).

### Pull Requests

Follow the [commit and pull request conventions](docs/conventions.md#tests-commits-and-documentation).

Review the diff for scope and secrets. Update docs for changed commands, boundaries or behavior. During implementation run `pnpm lint` and focused tests. For a small change, run only the matching tests and affected typechecks, then say which wider checks you skipped. After a larger change, run `pnpm verify` once at the end, plus `pnpm test:cli` if you touched [devtools or root config](#verification-gates). Tell the user before a small request spreads across packages. Add relevant builds for UI, routes or runtime configuration. Confirm the affected selection includes local changes and new workspaces. Run `pnpm test` and `pnpm typecheck` if uncertain.

If a PR changes what an `@mystudio/*` package ships, run `pnpm changeset` and include the generated `.changeset/*.md` file in the PR. Check the planned releases with `pnpm changeset:status`. See [changesets](docs/conventions.md#changesets) for scope and version choices.

Before a PR run `pnpm verify`; CI runs all typechecks, tests and builds on ready PRs. Report actual results, skipped checks and blockers. See [Verify](.github/workflows/ci.yml), [PR health and quality](.github/workflows/pr-health.yml) and [browser CI](.github/workflows/e2e.yml).

<!-- mystudio:agents.md:end id=verification -->

<!-- mystudio:agents.md:begin id=topic-docs -->

## Topic Docs and When to Read

Use the [workflow index](docs/README.md#current-studio-workflows) to locate a manual checklist and the [design system](DESIGN.md) for visual decisions. For package moves, read [placement rules](docs/conventions.md#where-code-goes) and [boundaries](docs/architecture.md#enforced-workspace-boundaries). When testing the design skills, use the evaluation cases for [design review](.agents/skills/design-review/references/evaluation.md) and [design implementation](.agents/skills/design-implementation/references/evaluation.md).

- [Documentation](docs/README.md) — Use this index when the owning guide is unclear.
- [Architecture](docs/architecture.md) — Use this guide for package ownership, request boundaries and data flow.
- [Engineering conventions](docs/conventions.md) — Use this guide for placement, dependencies, imports, localization or validation.
- [App deployments and free GitHub Actions](docs/deployments.md) — Use this guide to check how CI selects a production release and to find the workflow that owns it.
- [Design registers](docs/designs/README.md) — Plans and registers for the UI foundation and the token and effect audit.
- [MyStudio guides](docs/dev-studio/README.md) — Read this when the change is about the portfolio studio: accounts, publication, sections, CV import, premium access, billing, or the assistant.
- [Evidence records](docs/evidence/README.md) — Open a record to see what was done on a past date.
- [Features](docs/features.md) — Read this to see what MyStudio currently does, which capabilities need OpenAI, Redis, or Stripe, and which flows are still local or sandbox-only.
- [Observability](docs/observability.md) — Read this before adding logs, changing log levels, or planning hosted error monitoring.
- [Reference records](docs/reference/README.md) — Ownership, routing and access decisions for package integration and publishing.
- [Testing and verification](docs/testing.md) — Use this guide to choose a check, run one suite or interpret CI.
- [Manual testing](docs/testing/manual-testing.md) — For a feature review, read the shared prerequisites and its checklist below.

<!-- mystudio:agents.md:end id=topic-docs -->

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:

   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```

4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
