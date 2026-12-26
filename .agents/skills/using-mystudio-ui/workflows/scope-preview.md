# Scope a preview or portal

1. Wrap the smallest region in `ThemeScopeProvider` from `@mystudio/ui/theme/providers`. Put `theme`, `brand` and resolved `mode` on the scope. Use `appearance={{ spacing: "compact" }}` for density alone. Resolve System at the root.
2. The package overlays, such as `DropdownMenu`, already forward the scope. In custom portal content call `useThemeScope()` below the provider. Spread the attributes on the detached surface and merge its styles with the returned `style`.
3. Compare computed colors on trigger, open menu, sibling and root. If a change escapes the preview, remove only your override and retest. A dark ancestor can still match a light preview.

A preset supplies defaults. An ordinary nested scope can still inherit a brand. Use `isolated` for an independent preview. Disabled animation and transition still win.

## Example

The inner region must stay independent of a dark blue parent.

```tsx
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

export function Preview() {
  return (
    <ThemeScopeProvider brand="blue" mode="dark" theme="studio">
      <ThemeScopeProvider isolated>Independent preview</ThemeScopeProvider>
    </ThemeScopeProvider>
  );
}
```

Expect Platform, light mode and no `data-brand` inside. The parent stays dark and blue.

Check inheritance, portals and unaffected siblings.

Then run [the checks](../SKILL.md#verify).
