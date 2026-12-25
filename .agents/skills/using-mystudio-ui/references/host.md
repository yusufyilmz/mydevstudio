# MyStudio notes for @mystudio/ui

Facts about this repository only. `devtools skills install` does not copy this file.

## Find a component

- Compare the [component contracts](../../../../DESIGN.md#05-shared-ui-component-contracts) with the actual [exports](../../../../public-packages/ui/package.json).
- Run `pnpm --silent lookup "Button" --package @mystudio/ui --limit 1 --max-tokens 1000` with the exact export. Query the returned ID for props, importers, stories and tests.
- For styles, start with the [styling policy](../../../../DESIGN.md#02-stylesheet-architecture-and-mandatory-styling-policy) and [stylesheet setup](../../../../public-packages/ui/docs/styling.md). Open [spacing](../../../../DESIGN.md#spacing), [effects](../../../../DESIGN.md#effects-and-motion-variables) or [theming](../../../../DESIGN.md#theming-pipeline) for the affected property.
- Before a visual edit follow [repo-ui](../../repo-ui/SKILL.md) and [repo-storybook](../../repo-storybook/SKILL.md). For page landmarks use [developing-page](../../developing-page/SKILL.md), for Figma [design-implementation](../../design-implementation/SKILL.md).

## Owners

| Part | Studio | MyDevPortfolio |
| --- | --- | --- |
| Global stylesheet | [globals](../../../../apps/devstudio/src/styles/globals.css), which scans the app, PageForge, Assistant and Trello | [globals](../../../../apps/devportfolio/src/styles/globals.css), which scans the app and PageForge |
| Providers | [PageProviders](../../../../apps/devstudio/src/providers/page/PageProviders.tsx) | [PageProviders](../../../../apps/devportfolio/src/providers/PageProviders.tsx) |
| Theme store | [theme-store](../../../../apps/devstudio/src/stores/theme-store.ts) | [theme-store](../../../../apps/devportfolio/src/stores/theme/theme-store.ts) |

Studio runs the boot script from [AppLayout](../../../../apps/devstudio/src/components/layout/AppLayout.tsx). Keep its inline script escaping intact. Published themes belong to PageForge.

## Library source

| Subject | Source |
| --- | --- |
| Boot script and document theme | [bootstrap-script](../../../../public-packages/ui/src/theme/apply/page/bootstrap-script.ts), [apply-theme](../../../../public-packages/ui/src/theme/apply/page/apply-theme.ts), [ThemeProvider](../../../../public-packages/ui/src/theme/providers/theme-provider/ThemeProvider.tsx) |
| Choices and validation | [options](../../../../public-packages/ui/src/theme/variables/options.ts), [preferences](../../../../public-packages/ui/src/theme/variables/preferences.ts). After adding a choice, [sync the packaged model](../../../../docs/reference/shared-packages.md#synchronize-persisted-choices). |
| Cards and buttons | [cards](../../../../public-packages/ui/src/cards), [button](../../../../public-packages/ui/src/actions/button) |
| Section, layout and typography | [section](../../../../public-packages/ui/src/section), [layout](../../../../public-packages/ui/src/layout), [typography](../../../../public-packages/ui/src/typography) |
| Scopes and portals | [ThemeScopeProvider](../../../../public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.tsx), [useThemeScope](../../../../public-packages/ui/src/theme/providers/theme-scope/theme-scope-context.ts), forwarding in [DropdownMenu](../../../../public-packages/ui/src/overlays/dropdown-menu/DropdownMenu.tsx), the isolated example in [its stories](../../../../public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.stories.tsx) |

## Verify

Extend [scope tests](../../../../public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.test.tsx) for inheritance, portals and unaffected siblings.

```sh
pnpm test public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.test.tsx
pnpm test:storybook public-packages/ui/src/theme/providers/theme-scope/ThemeScopeProvider.stories.tsx
pnpm test public-packages/ui/src/theme/apply/page public-packages/ui/src/theme/providers/theme-provider/ThemeProvider.test.tsx
```

For a visible change run the [rendered review](../../repo-ui/references/rendered-review.md).

Then follow the [verification gates](../../../../AGENTS.md#verification-gates). Use the [evaluation cases](evaluation.md) when revising this skill.
