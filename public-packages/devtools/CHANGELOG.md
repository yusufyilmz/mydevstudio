# @mystudio/devtools

## 2.6.1

### Patch Changes

- 8edd85a: Accept Next.js intercepting route folders, such as `(.)sign-in`, in the conventions check.

## 2.6.0

### Minor Changes

- 60d199a: Refactors

## 2.5.1

### Patch Changes

- 25f3e47: The `developing-page` skill now explains how to build an app layout, every `PageProviders` and `PageLayout` prop, and how to pass backgrounds and effects.
- 25f3e47: `devtools check conventions` now accepts Next.js route folders and file names in an app at the repository root (`src/app`).
- 25f3e47: The `using-mystudio-services` skill now has a guide for each area: sign-in, billing, request limits and cache, browser storage and notifications. Each lists the functions, options, results and a full example.
- 25f3e47: The `using-mystudio-ui` skill now explains every component category, the card and button variants, section, layout and typography components, and how the theme works. It also names the right import paths for the theme provider and scope.

## 2.5.0

### Minor Changes

- 685b7a1: Restructure and formats

## 2.4.0

### Minor Changes

- 86d262e: Catalog generation reads each package's `package.json` exports and source JSDoc. `CATALOG.md` is now the file you edit: only its `BEGIN`/`END` blocks are rewritten, and `catalog.guide.md` is no longer read. Move guide content into `CATALOG.md`, and turn `<!-- registry:name -->` markers into `BEGIN:registry:name` / `END:registry:name` blocks.
- 3b869a9: Add `devtools testing transform-mocks`, which rewrites `vi.mock("path")` to `vi.mock(import("path"))` so that a moved module fails the typecheck.

### Patch Changes

- ecdb6e5: Document that `pnpm verify` runs its checks, affected typechecks and the cached tests of affected workspaces together.

## 2.3.0

### Minor Changes

- e9cb864: Refactor tools
- f5f8dd3: `devtools skills install` can also install the repository, design and agent skills: `compact-context`, `create-plan`, `create-skill`, `create-subagent`, `design-implementation`, `design-review`, `repo-development`, `repo-pr`, `repo-review`, `repo-storybook`, `repo-ui`, `repo-workflow`, `repository-lookup` and `save-tokens`. Skills that a named skill links to are installed with it. Project notes belong in each skill's `references/host.md`, which is never replaced.

### Patch Changes

- 64f3654: The `developing-page` skill describes the shared page frame: `PageLayout` owns the one `main`, and pages render their content alone.

## 2.2.0

### Minor Changes

- 1a94455: `devtools check conventions` now checks naming and imports in every source root listed in `sourceFolders`, including roots without `src/`. It also fails on an unknown `--rule` name instead of reporting zero findings. Fix or remove any script that passes one, such as `--rule barrel-imports`.
  
  It also accepts `--changed --all`, which checks every file that a branch changes, including committed ones.
- 1a94455: Add `devtools generate exports`. It fills `exports` and `publishConfig.exports` from a package's source folders and its `exports.config.json`. `devtools check exports` now fails when those lists are out of date. Packages without the config file are unaffected.

### Patch Changes

- 1a94455: `devtools skills install` and `devtools generate catalog --ui` add a "Component index" heading to a new UI catalog, so markdownlint accepts its heading levels.
- 1a94455: The `developing-page` skill now starts by naming the page's job and ends with checks of the running page: main action, long text, states, next steps and narrow layout. The `using-mystudio-ui` skill also asks for every real state of a control and one shadow level per surface.
  
  `using-mystudio-ui` now keeps its rules and export table in `SKILL.md` and moves its steps into four workflows: choose a control, fix missing styles, change a theme preference and scope a preview. `devtools skills install using-mystudio-ui` copies them too. An app with an earlier copy needs `--force` once.

## 2.1.0

### Minor Changes

- ccc22b9: Add `devtools skills install <name>`, which copies the shared `using-mystudio-ui`, `using-mystudio-services` or `developing-page` skill into an app. The command also writes the installed package's catalog into the skill as `references/CATALOG.md`. Edited skills are left alone unless `--force` is set.
  
  `devtools generate catalog` and `devtools check catalogs` now cover those skill catalogs too, and `devtools lookup` searches them.

### Patch Changes

- ccc22b9: `skills scaffold` now writes a `SKILL.md` with the sections a complete skill needs, each marked to fill in, instead of only a title and description. The reference and workflow drafts are marked too, so an unfilled file fails validation.

## 2.0.0

### Major Changes

- 652b10a: The default `checkConfigDirectory` is now `.config` instead of `tools/configs`. Move your check overrides and data from `tools/configs/` to `.config/`, or set `"checkConfigDirectory": "tools/configs"` in `repo-cli.json` to keep the old location.

### Minor Changes

- de092e7: Refactors
- 108d09f: Make `catalogs` and `check-catalogs` fail when a `catalog.guide.md` names a package import missing from `exports` or a `src/` path that does not exist.
- 108d09f: Add the `catalogOutputs` setting to write a package catalog outside its folder. Catalog generation, lookup and affected lint follow the configured file.
- cf4d5fc: Add a read-only source convention checker with workspace scoping and JSON diagnostics. It reports dotted module roles and companions whose basename differs from their source, and renames both with `--fix`.
- cb4474f: `check duplicates` also reads a project override named `jscpd.json`, the new name of the bundled preset. `check ui-effects` also reads its data as `ui-effects-` prefixed files directly in `checkConfigDirectory`.
- cb4474f: `devtools check skills` now also checks the documents agents read, runs Biome formatting and markdownlint when installed, and accepts `--external`. `--affected` checks the affected files itself instead of running the `check:skills` script.

  The skill file size warning drops from 65,536 to 8,000 bytes.

  It also rejects `pnpm --filter` commands that name no package or a missing script.
- 5e89385: Let `check-conventions` limit the top folders of a source root through `sourceFolders` in `repo-cli.json`, add `--root`, and run its errors on the staged snapshot with `devtools check conventions`.

### Patch Changes

- 652b10a: `check conventions` treats icons built with `createLucideIcon` as React components, so their files use PascalCase.
- 5e89385: The Vitest preset no longer resolves the removed `runtime` workspace.

## 1.3.0

### Minor Changes

- 549bad7: Generate `AGENTS.md` as one marked block per topic. Text outside blocks is preserved, `skipTopics` drops a topic, and existing generated guides convert on the next run.
- 549bad7: Add `devtools design` and `devtools check-design`, which fill the color, spacing and corner values in the `DESIGN.md` header from project CSS. Install `jsdom` and `@tailwindcss/node` to use them.
- 549bad7: Add `devtools lookup --pretty` for indented results, colored in a terminal when `jq` is installed.

## 1.2.0

### Minor Changes

- 32a9a2f: Set `agents.workspaceGuides` to `false` in `repo-cli.json` to leave the workspace guides out of the generated `AGENTS.md`.

## 1.1.0

### Minor Changes

- a25058f: `devtools --help` now describes every check, uses color in the terminal and shows examples. `devtools help <command>` opens the help of one command, and `devtools --version` prints the installed version.
- a25058f: `@mystudio/ui` now includes its component catalog. `devtools catalogs --ui` copies it into `UI-CATALOG.md` when the UI package is installed from npm, and keeps text outside the `component-catalog` markers.

## 1.0.0

### Major Changes

- 42a217f: Initial package versions

## 0.3.0

### Minor Changes

- c74c558: Restructure

## 0.2.0

### Minor Changes

- 132cd71: Expose shared section frames, categorized templates and the portfolio layouts and controls used by PageForge. Existing section component imports keep working. Share `MoveButtons` and the immutable `moveItem` helper through the sortable list entry.

  Reuse shared form fields, tabs, carousels, cards and steps in section templates and portfolio editors. Support visible labels on select fields, rich content in read-only steps, links in wizard steps and accessible labels on carousel controls.

## 0.1.2

### Patch Changes

- e9f36df: Update changesets

## 0.1.1

### Patch Changes

- a13d487: Include the missing `devtools ci changes` command in the npm package and fix the generated package manifest template. Generated internal packages now include a private Turbo tag.

## 0.1.0

### Minor Changes

- 6687a2b: Add `devtools ci changes`. It tells CI whether an app is affected by a push, pull request or manual run, using `--app`, `--app-path`, `--shared-path` and `--shared-file` for your own layout. It uses only Node built-ins, so it also runs before dependencies are installed.
- a5b80c3: The CLI and shared presets now use `@mystudio/devtools`. Replace `@mydevstudio/dev-tools` in your development dependencies and preset imports. The `devtools`, `cli-agents` and `cli-lookup` commands keep their names.
