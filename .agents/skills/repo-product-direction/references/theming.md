# Theme and appearance

Use the [UI foundation](../../../../public-packages/ui/src/styles/foundation.css). Load one foundation per document. Keep app preferences and published portfolio settings independent.

- Use `data-theme` for Platform or Studio, `data-mode` for light or dark and `data-brand` for an optional color. Pair semantic backgrounds with their foregrounds. Keep publication-specific `data-portfolio-theme` and RGB adapters intact.
- Use [shared option lists](../../../../public-packages/ui/src/theme/variables/options.ts) and their types for supported values. Apply local overrides with `ThemeScopeProvider` from `@mystudio/ui/theme/providers`. Preserve the existing store, bootstrap and save path.
- Use [spacing utilities](../../../../public-packages/ui/src/styles/tokens/sizing/spacing-utilities.css) such as `gap-md` and `p-sm`. Check the declared utility before using a directional class. Follow [DESIGN.md](../../../../DESIGN.md#effects-and-motion-variables) for shadows, materials, effect intensity, motion and reduced motion.
- Import the dialog, options and typed effect lists from `@mystudio/ui/appearance`. Use `@mystudio/ui/theme-customizer` for the theme editor preview. Keep persistence in the host.
- Verify light, dark and an alternate brand in `pnpm storybook`. Check density, radius, keyboard focus, motion and portaled controls, then check the consuming app and its saved appearance. Inspect the published theme separately when affected.
