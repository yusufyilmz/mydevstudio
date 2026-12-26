# UI Storybook and Code Connect QA

Use this guide when reviewing a component or updating a mapping in the MyStudio workspace. Start with the [design review](../../../DESIGN.md#ui-review) and [design and code comparison](../../../.agents/skills/design-implementation/workflows/compare-and-sync.md). Run commands from the repository root unless a step specifies another directory.

[UIV2-007](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1) · [Design Library plan](../../../.agents/plans/2026-12-12-ui-design-library.md) · [Manual checklist](../../../docs/testing/manual-testing.md#ui-storybook-qa)

## Story structure

- Follow **Browse components** on Welcome to the [shared UI catalog](../../../.agents/skills/using-mystudio-ui/references/CATALOG.md). Find the public imports and Figma links there, then open the component’s stories from the Storybook sidebar.
- Open [Welcome](http://localhost:6006/?path=/story/storybook-welcome--welcome) for the entry points and [Tokens & themes](http://localhost:6006/?path=/story/storybook-foundations--overview) for live specimens. Compare the five groups with [Foundations in the Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3144-3723). Values come from the shared CSS. Use the [open foundation gaps](../../../DESIGN.md#open-gaps) for known gaps between Figma and the runtime.
- Colocate stories with the public component. Start with a useful standalone example and named variants. Add composition stories when the component accepts slots or participates in a larger layout. Keep story IDs stable. See [SectionHeading](http://localhost:6006/?path=/story/ui-sections-section-heading--responsive-compositions) for width groups with labeled specimens.
- The UI component canvas provides a neutral frame and constrained width. Use `layout: "fullscreen"` for stories that need the full viewport. Keep `pageCanvas` and `sectionCanvas` for their existing page and section uses.
- Run `pnpm storybook` for the combined library on port 6006. Use the toolbar for brand, light/dark, density, radius, viewport, and motion. For independent inline examples, use the public `ThemeScopeProvider`. Document-level controls also affect portals. A portal owned by an individual scope must receive that scope's attributes.
- Each category needs a stable visual fixture and isolated interaction cases. Use the existing Chromatic addon to record and approve the first comparison for each stable fixture. The mixed composition and responsive heading fixtures request 390px and 1440px captures. Keep fictional content and freeze clocks, randomness, and data. Avoid capturing transient steps as baseline states. Record the approved reference build and capture URLs in the handoff.
- Keep the story title and export names stable. Start with **Default** and add labeled variants, relevant sizes and states, then responsive, appearance, motion, content, interaction or composition stories where the component supports them. Reuse [VariantGallery](../src/__mocks__/VariantGallery.tsx) for comparison cells. Its `data-story-variant` value equals the visible label. Exercise real focus, keyboard and loading behavior in separate stories when it changes the specimen.
- Use `parameters.design` with [figmaDesign](../src/__mocks__/figma-design.ts) for a master or a story-specific variant. The shared UI catalog supplies clickable Figma links. The public addon-designs compatibility table does not verify a package for Storybook 11 and the addon is absent from the lockfile. [Addon documentation](https://github.com/storybookjs/addon-designs)
- [Storybook Connect](https://www.chromatic.com/docs/figma-plugin/) links a Figma component, variant or instance to a published Chromatic story. It requires an editor and a Chromatic collaborator. Track this under `storybook_association`. Code Connect uses the React snippet and owns the separate columns below.

### Register and ID verification

Use the default build index for the [UI catalog](../../../.agents/skills/using-mystudio-ui/references/CATALOG.md). The [manual checks](../../../docs/testing/manual-testing.md#contents) use `pnpm storybook`, which loads the combined library. The [source folders](../../../apps/storybook-app/.storybook/story-scope.ts) differ between these modes. A story with an automatic title can have two IDs. To check a manual link, prefix the index command below with `STORYBOOK_SCOPE=combined` and match the story by `importPath` and `exportName`.

The [family register](figma/ui-migration-register.csv) records the source files, Figma IDs, Storybook examples and review gaps for each component family. Store paths relative to the repository root. Set `stories` to the owning CSF paths and `story_ids` to the real IDs from the generated index. Use `storybook_variants` for JSON entries with `nodeId`, `storyId`, and an optional `cell` equal to the gallery label. Record missing implementations, unmapped variants and shared specimens in `storybook_gap`. Record render, accessibility and Dev Mode findings in the Notion task linked in `task`. A valid entry proves the story resolves in the index.

```sh
pnpm --filter storybook-app exec storybook index -o /tmp/ui-catalogue-index.json
node apps/storybook-app/scripts/check-catalogue.ts /tmp/ui-catalogue-index.json
```

For expressive buttons, compare the standalone story with an actual Studio action in the same theme.

## Category Definition of Done

| Gate | Evidence to record |
| --- | --- |
| Source and design | Current source SHA, category ticket and canonical Figma masters. Inventory public exports, variants, states, slots, and current callers. Link Figma playback and screenshots, with unverified interactions identified. |
| Tokens | Review token deltas first. Link approved Figma variables and shared source, or record that the category requires no token changes. Compare the consuming screen with the component under the same settings. |
| Stories and visual QA | Colocated isolated and composed stories with realistic data. Check phone, tablet and desktop, all three densities, light/dark and an alternate brand. Exercise independent scopes and scoped portals where relevant. Include approved baseline or diff links and explain intentional visual changes. |
| Interaction and accessibility | Cover keyboard order, visible focus, activation, dismissal, disabled/loading and reduced motion where applicable. Add story play functions, focused tests and a manual checklist. Record exact commands and results. |
| Integration | Typecheck, affected tests and builds, catalog/exports/architecture checks where applicable. For new client hooks, dependencies or server consumers, verify server imports and hydration where relevant and record before/after build or bundle evidence. |
| Code Connect | Record exact exported component, source path, canonical node, property and nested-instance checks, local parse result, and Dev Mode result separately. Use the procedure below. |
| Integration | Record affected callers, blockers and the rollback path. Link the reviewable implementation and update the ticket's **How to test**. |

## Code Connect migration

December 12 · The maintainer confirmed publication of all 235 `React` mappings after the framework label was corrected. Figma MCP returned the expected source and import for ten sampled masters. Verify Dev Mode and Storybook associations separately. Earlier `React v2` lookup results in the [family register](figma/ui-migration-register.csv) predate publication.

- Toolbar, Toggle, SidebarNavigationList, TrainingWeekSelector and SectionHeading returned snippets without empty prop expressions or lookup errors in this sample.
- Check the returned snippets on actual instances before sign-off. Button, Calendar, LanguageSelector and TrainingWeekDay returned empty JSX expressions. Code returned a missing `Text#947:0` property on all 22 variants.

Check icons in their consuming components for the correct glyph, sizing, stroke, colour and accessible name. The 876 glyphs share one inventory row. The 14 existing local icon templates are optional examples. Exclude individual icons from required mapping and publication totals. Verify swaps on the consuming master.

[figma.config.json](../../../figma.config.json) selects standalone `.figma.ts` templates and `.figma.batch.json` groups under `public-packages/ui/src` with the `React` label. For a group, check every entry against its own source and import. The [previous mappings](https://github.com/yusufyilmz/mystudio/blob/e2ed5844d4bbb857f0c2b5430a92abf882981777/figma.config.json) also used `React`. Verify the source and snippet on each shared target before treating a remote match as current.

1. Run `pnpm figma:parse` and check each canonical node, label, public import and source path. Keep compatibility IDs distinct from active masters.
2. Compare enum keys, booleans, text fields, slots and swaps against Figma. Verify the public examples. Use `pnpm figma:preview` and `pnpm figma:check` for authenticated preview and dry-run validation when authorized.
3. Publish only with explicit approval. Verify Dev Mode and nested imports separately after publication.

For [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332), compare the [public export](../src/section/section-heading/index.ts) and [template](../src/section/section-heading/SectionHeading.figma.ts) with Dev Mode. Check responsive levels, hidden text and nested actions.

### Nested previews

Figma can run the published child template when previewing a local parent. If the child still looks up a property such as `Label#118:0`, a standalone preview may pass while its parent fails. The [nested example helper](../src/__mocks__/nested-example.figma.helpers.ts) retries this specific error for recognized children using the same renderer as the local standalone template. Keep that renderer in a sibling `.figma.helpers.ts` file. Preserve real instance overrides, nested imports and unknown swaps. The compatibility SectionCard uses the Card renderer directly because its published child can emit unquoted text without returning a property error.

Run `node --test public-packages/ui/tools/nested-code-connect.test.mjs` from the repository root. Check both the standalone child and its parent with `pnpm figma:preview`. Inspect the actual variant and any unresolved instances. A successful preview can still contain an icon placeholder. Typecheck the generated JSX with its returned imports before approval.

## UIV2-007 verification

On 16 December, the combined static index resolved 240 of 275 registered families and 346 exact variant links. The 35 rows without an indexed example include design references, unfinished editors and retired components. The register keeps their gaps visible. The old InputGroup master no longer resolves. Use ChatInput for the current composer. [NotificationPreferences](http://localhost:6006/?path=/story/ui-socials-notification-preferences--default) has a public export and indexed stories.

Run `node apps/storybook-app/scripts/check-catalogue.ts apps/storybook-app/storybook-static/index.json` after the combined build. It checks declared exports, source paths, template links and story ownership. The authenticated Code Connect dry run validated the current templates. The 12 December publication is a historical record. Publication of local changes, Storybook Connect and visual approval are separate checks.

### Earlier evidence

The current and UI-only static builds passed index validation. The combined build and both package typechecks passed. The focused UI Vitest run passed 150 tests and the Storybook discovery suite passed three. In Chrome, the compact and expressive Button, Card, ContentTabs, WeekSelector, Background and both composer matrices rendered with the expected number of cells. Chrome also rendered the compact ChatWindow and comment error. Escape closed the Dialog and restored focus. The automated story runner could not bind a local port, and the running server's previous configuration did not index the new catalogue route. Catalogue search and the full accessibility and visual comparison remain open.

An earlier December 12 run passed 43 focused Chromium stories and 20 Studio browser cases. Use the [pilot checklist](../../../docs/testing/manual-testing.md#ui-design-library-pilot) for visual review. The [Design Library plan](../../../.agents/plans/2026-12-12-ui-design-library.md) tracks remaining effects and accessibility work.

## Category handoff

Record the results for the reviewed family. Mark unverified checks explicitly.

```text
Category and issue:
Current checkout, SHA, and dependency tickets:
Refreshed Figma master, variable, and reference links:
Token deltas and approval:
Figma playback/screenshots and unverified states:
Public API, variants, slots, source, and current consumers:
Implementation scope, excluded work, and rollback:
Isolated/composed stories, theme matrix, and visual baseline or diff links:
Keyboard/focus/loading/disabled/reduced-motion evidence:
Commands, outputs, build/client boundary or bundle evidence:
Mapping source/master IDs, enum/boolean/instance checks, and Dev Mode result:
Consumers, publication status, and blockers:
How to test and PR or local review links:
```
