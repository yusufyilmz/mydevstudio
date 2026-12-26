# Design Library style checks

The [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1174-1041) is the scope for these checks. Use [the extractor](figma-design-library.mjs) to read the current masters before editing a category. It outputs JavaScript for the connected Figma Plugin API. Node alone has no access to the open file.

For a read-only duplicate review, run `node public-packages/devtools/mystudio/design-library/audit-duplicate-components.cjs` to print the [audit script](audit-duplicate-components.cjs) for the connected Figma file. Compare the returned candidates with their actual roles and consumers using the [library organization steps](../../../../.agents/skills/design-review/references/library-organization.md#merge-or-move) before proposing a merge.

## Run a category check

From the repository root, choose the output you need.

```sh
# Counts by family
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs "Display & Media"
# Exact shadow and blur layers across a category
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --effects "Overlays"
# Full layer data across all families in a category
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --full "Display & Media"
# Full layer data for one family, optionally limited to a variant
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs "Display & Media" 950:18612 950:18613
```

1. Pass the emitted script to Figma's `use_figma` on file `KAr3jKpPrQdfRX4tJ2lR1O`. The default and current migration scope is page `1174:1041`. The optional `--page` flag takes a stable page ID. A missing target fails explicitly. Omit the category to inventory all masters, including icons. Run `--full` by category because a single detailed request for the entire page can time out. For large batches, filter the result inside the script before returning it to the client. A full page of raw layer data can exceed response limits. Narrow the category to a family or variant for unfiltered details.
2. Use `get_interaction_context` in detail mode for the corresponding board and any linked reference. Check the truncation flag. Inspect destination masters for actual changes to scale, position, color and effects. The starting frame alone can omit every hover style.
3. Match tokens and layout to existing ui primitives. Compare the browser's computed values against each relevant layer in the matching mode. Verify focus, hover, press, disabled, loading and reduced motion where applicable. Keep user events, consent and keyboard behavior intact.
4. Keep focused stories and add one `AllVariants` export per component story group. Run the relevant Storybook interaction tests and verify the resulting index.

## Look up one variable or frame

Use the [Plugin API](https://developers.figma.com/docs/plugins/api/figma-variables/) for current values. Run this read-only example in `use_figma` with the file key above. Substitute the binding and variant IDs from the layer under review. Return only the fields you need.

```js
const v = await figma.variables.getVariableByIdAsync("VariableID:3165:933");
const node = await figma.getNodeByIdAsync("118:371");
if (!v || !node || !("width" in node)) throw new Error("Missing variable or variant");
const c = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
return { id: v.id, name: v.name, web: v.codeSyntax.WEB,
  modes: c.modes.map(m => [m.name, v.valuesByMode[m.modeId]]),
  frame: [node.id, node.width, node.height] };
```

For aliases, use `v.resolveForConsumer(node)` on the actual consuming layer in the intended mode. Keep the alias IDs for comparison. If live access is unavailable, label the result as historical.

## Handoff and comparison

Run the following checks before the code handoff in the [design-to-code parity workflow](../../../../.agents/skills/design-implementation/workflows/compare-and-sync.md). Use the [migration register](../../../ui/docs/figma/ui-migration-register.csv) for identity and its linked Notion task for status.

```sh
node --test public-packages/devtools/mystudio/design-library/figma-design-library.test.mjs
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --page 1174:1041 --layers 0:8 Navigation 209:2521 209:2429
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --layers 8:8 Navigation 209:2521 209:2429
node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --layers 0:8 Layout 2609:44552 2609:44554
```

1. Read the canonical component set, variant and swapped masters. Use `get_design_context` and the matching screenshot for content. Execute the emitted JavaScript with `use_figma`. Use the same master IDs for each request. The zero-based window applies per variant. Advance by the returned layer count until the offset reaches `layerCount`. Counts cover the whole tree even for a partial window. Merge token and effect dictionaries by ID. Include hidden children and preserve parent links and order.
2. Keep the unrounded values, text runs, gradients, masks, transforms, constraints, variable aliases and mode IDs. Resolve current bindings with the [scoped lookup](#look-up-one-variable-or-frame). For mixed properties, inspect runs and per-corner or per-edge values. Confirm layout, clipping and fill or hug behavior at target widths. An omitted or unavailable field is unknown. A hidden layer is a possible state.
3. Compare `get_motion_context` recursively with `animations`, `manualKeyframeTracks`, `timelines` and `get_interaction_context`. Inspect each key for seconds, value, easing and optional cubic control points. Record native keys beyond the playback boundary separately. Card float ends at 3s in the raw track and 2s in the playback cohort. The loop uses the cohort. Leave spring parameters and shaders unassigned when the source provides none. Verify hover and press on destination variants.
4. Match theme, width, density and content in the [pilot stories](../../../../docs/testing/manual-testing.md#ui-design-library-pilot). Inspect computed styles including pseudo-elements, focus and disabled states. Pause browser animations with `getAnimations()` and set `currentTime` in milliseconds to check intermediate values. Repeat under reduced motion and keyboard and touch input. Record differing assets and measurements in the same family row.
5. Check the local template, supported props, remote `React` mapping, Storybook association and Dev Mode snippet independently. Verify the source and imports because older mappings also use `React`. Publication needs explicit authorization.

## Replay the pilot in Chromium

Start `pnpm storybook` in the workspace root. In another terminal run the [browser comparison](compare-design-library.mjs) with the local port. It uses the workspace Playwright installation.

```sh
node public-packages/devtools/mystudio/design-library/compare-design-library.mjs 6006
```

The script prints JSON and exits nonzero for a missing reference, render failure or mismatch. It checks 15 frames at Platform Light and Comfortable density, then seeks the Card and Background float animations to the native middle key and repeats with reduced motion. Frame tolerance is half a CSS pixel. Duration tolerance is half a millisecond. Use the actual DOM box because screenshot clipping can round both edges, include outer shadows or scale a wide design. Keep visual inspection of text, art, depth and motion between keys separate.

### Match the story to the reference

Read `viewport` as the browser width and `parentWidth` as the immediate parent's inner width. The runner removes the preview surface's responsive padding only while measuring geometry. It leaves the component and its own wrapper intact. Use the normal padded stories for [phone and keyboard checks](../../../../docs/testing/manual-testing.md#ui-design-library-pilot).

| Reference | Fixture to compare |
| --- | --- |
| [Compact Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-371) | Set both `variant` and `size` to `default`. This archived 70 × 32 control differs from the 46px Studio primary button. |
| Card, ContentTabs and Background | Supply a 308px content area for the fluid Card. Let ContentTabs and Background keep their own maximum widths. Read the rendered width, height and radius in each case. |
| [Cover](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=714-6418) | Compare owner and visitor separately at 992, 768 and 375px. Select `viewport=tablet` for the tablet visitor and [Mobile Visitor](http://localhost:6006/?path=/story/ui-displays-cover--mobile-visitor) for the phone. The regular Visitor story defaults to desktop. |

On 20 December, the local Chromium replay went from 138 to 149 matches against the same 12 December references. The 11 differences came from the selected variants and the space available inside Storybook. A temporary 1px reduction in the mobile visitor width failed only that check. This replay covers the stored sample. Live library approval and Code Connect remain separate.

The runner also compares six named Figma shadow styles under four strengths, two color modes and two scopes. It checks both the utility and direct CSS variable against each reference. The 96 elevation cases bring the total to 149 checks. To refresh `shadows` and `strengths`, use `figma.getLocalEffectStylesAsync()` for `shadow/xs` through `shadow/2xl`. Preserve the exact style IDs, RGBA, offset, radius and spread. Read `VariableID:1184:1049` and its collection for the four strength multipliers and mode IDs. Only the alpha scales. The unqualified Figma menu shadow is separate.

Keep only tested values in the [comparison script](compare-design-library.mjs). Add the live node ID, story, slot, browser width, expected width, height and radius to the frame list. Use `args` for variant choices reflected in the element's data attributes and `hostWidth` only for a documented parent constraint. For motion, verify the sampled key and playback duration separately. Check the browser against the newly extracted values before updating any acceptance status.

## Refresh the effects audit for this page

Run `pnpm check:ui-effects --figma-script --design-library` and pass the emitted JavaScript to `use_figma`. The page filter intersects mapped node IDs with component sets and masters on `1174:1041`. The result includes every scoped target, even one without effects. For those IDs only, replace the entries in the [effects snapshot](../../../../.config/ui-effects-figma-snapshot.json) with returned flags, removing a stale entry if a target is present without flags. Preserve other pages and the original baseline date. Update `designLibraryReadOn`. Stop on missing nodes or truncated output and narrow the read before changing the snapshot.

The December 12 read returned 156 targets, 95 with flags. The repeated scoped export matched all 156. Run `pnpm check:ui-effects` to see the repository-wide findings. It uses class-name matching and can flag nested artwork, wrapper components or delegated styles. Verify the actual layer and its owner before changing any style or exception.

## Inventory on 2026-12-12

The scan found 180 non-icon families containing 1,164 masters. A standalone component counts as one family and one master. Shadow, blur and gradient columns count layers under those masters, including hidden instance children. Hidden layers describe possible states and may never appear together. A layer can have multiple effects. Interaction counts come from a separate page traversal including examples and repeated instances. They do not measure implementation coverage.

| Category        | Families | Masters | Layers | Shadow | Blur | Gradient | Interactions |
| --------------- | -------: | ------: | -----: | -----: | ---: | -------: | -----------: |
| Typography      |        4 |      44 |    462 |      0 |    0 |        6 |            0 |
| Icons           |      876 |     876 |   4123 |      0 |    0 |        0 |            0 |
| Actions         |       16 |     274 |   2118 |      1 |   17 |       27 |           43 |
| Forms           |       18 |      85 |   1753 |      4 |    0 |        6 |           81 |
| Cards           |       24 |     131 |   2133 |      7 |   15 |       33 |           29 |
| Overlays        |       14 |      70 |   1301 |     44 |   22 |       57 |          162 |
| Feedback        |       12 |     106 |    680 |     18 |    0 |       39 |           12 |
| Layout          |       27 |     189 |   2554 |     22 |   54 |      146 |           45 |
| Navigation      |       37 |     103 |   2337 |     31 |    0 |       25 |          290 |
| Display & Media |        9 |      51 |    991 |     24 |    0 |       10 |            9 |
| Collections     |       19 |     111 |   4945 |    201 |    0 |       30 |          249 |

## Reference checks

- [Media](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=950-18610) uses the elevated card shadow in both states. The [reference preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1355-4663) changes the stroke to primary, scales the artwork to 106% and increases the arrow gap by 4px over 200ms with ease-out. Check [rest](http://localhost:6006/?path=/story/ui-displays-media--cover&globals=mode:dark), [hover](http://localhost:6006/?path=/story/ui-displays-media--cover-hover&globals=mode:dark) and [reduced motion](http://localhost:6006/?path=/story/ui-displays-media--cover-reduced-motion).
- [DatePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=240-4173) stays in Forms. [EventCalendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=801-16789) owns six layouts in Scheduling & Planning. Compare the [compact week](http://localhost:6006/?path=/story/ui-planning-event-calendar--weekly-overview&globals=mode:dark) with [week view](http://localhost:6006/?path=/story/ui-planning-event-calendar--week-view&globals=mode:dark). The schedule uses the existing EventCalendar implementation. The picker keeps DayPicker controls.
- Overlays share a 4px vertical shadow offset with 6px blur at 9% opacity for floating menus, popovers and the command dialog. Hover cards use a separate neutral shadow. Both drawer shadows must follow the opening edge.
