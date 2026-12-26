# PageForge

## When to read

Find which builder owns an edit, trace a draft save or compare a site preview with its published page.

| Editor | What it controls | Public import |
| --- | --- | --- |
| [Site Builder](src/editor/site-builder/index.ts) | Manage the site and its pages. Select a page to open Page Builder. | `@internal/pageforge/site-builder` |
| [Page Builder](src/editor/page-builder/index.ts) | Arrange rows and sections. Choose **Edit section** to open Section Builder. | `@internal/pageforge/page-builder` |
| [Section Builder](src/editor/section-builder/index.ts) | Edit the selected section’s content and appearance, then return to the page. | `@internal/pageforge/section-builder` |

Studio supplies authorized data and actions. [Saving a design](#follow-a-design-save) updates the private draft. Visitors see the last [published release](#save-a-design-and-publish-it).

[PageForge → Start here](http://127.0.0.1:6006/?path=/story/pageforge-start-here--start-here) · [Site Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--pages) · [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) · [Section Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--section-editor) · [Earlier mockups](../../../apps/storybook-app/src/stories/pageforge-mockups/README.md [Package guide and API lookup](CATALOG.md)

[Arrange sections](#arrange-sections-in-page-builder) · [Build a full-width hero](#build-a-full-width-hero) · [Where to make changes](#where-to-make-changes) · [File placement and naming](../../docs/conventions.md#pageforge)

## Section Builder reference

| If you need to… | Start here |
| --- | --- |
| Change a saved section or its controls | [Composition contract](docs/section-contract.md) covers the draft, fields, inheritance, validation and rendering. |
| Change a background or card | [Section surfaces](docs/section-surfaces.md) maps controls to saved values and preview behavior. |
| Compare a portfolio with its preview | [Portfolio presentation](docs/portfolio-presentation.md) explains page colors, layout defaults and Services breakpoints. |
| Locate a family or reproduce the inventory | [Family inventory](docs/section-builder-inventory.md) includes the source lists, native variants and verification commands. |
| Replace an old section or check a consumer | [Support and replacements](docs/section-support.md) separates editable examples from live integrations. |
| Check access or publish a page | [Release boundaries](../../docs/reference/pageforge-release-boundaries.md) covers the host routes, owner checks, revisions and public release. |

Use [shared UI](../../public-packages/ui/README.md) for reusable controls.

## How a page fits together

```mermaid
flowchart TD
    Site["Site · Olive Kitchen"] --> Home["Page · Home"]
    Site --> Other["Page · Menu"]
    Home --> Row["Layout row · 35 / 65"]
    Row --> Left["Column · 35%"]
    Row --> Right["Column · 65%"]
    Left --> Intro["Section · About"]
    Right --> Services["Section · Services"]
    Right --> FAQ["Section · FAQ"]
    Services --> Header["Header and cover"]
    Services --> Body["Body"]
    Services --> Footer["Footer and actions"]
    Body --> Group["Group · two cards"]
    Body --> Text["Block · text"]
    Group --> CardA["Block · Private dining"]
    Group --> CardB["Block · Events"]
    Preset["Services template"] -. editable copy .-> Services
    Entry["Published entry"] -. optional field .-> Text
    classDef container fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef content fill:#CCFBF1,stroke:#0D9488,color:#134E4A
    classDef source fill:#FEF3C7,stroke:#B45309,color:#78350F
    class Site,Home,Other,Row,Left,Right container
    class Intro,Services,FAQ,Group,CardA,CardB,Text content
    class Preset,Entry source
```

A **page** owns ordered rows. Each row has one or two columns, called slots. A placement gives a section its position, width, padding and visibility. Each section appears once per page. To use it twice, create an independent copy with new IDs.

A **section** owns the content. Its shell can have a background, header, cover and footer. The body holds blocks and up to two levels of groups. A group can arrange cards or images side by side. A block is one editable item, such as a service card, text, a gallery or an FAQ. A section cannot contain another section.

| When you choose… | What it means | Example |
| --- | --- | --- |
| A type | A built-in or custom label with a stable key and version | A portfolio page named Home |
| A template | A starting design that produces an editable copy | Services with two prefilled cards |
| A block | The content you can edit inside a section | Change only the Private dining card |
| A binding | A field read from an eligible entry, with authored text as fallback | Show the summary of a journal post |

Renaming a page leaves its type alone. Choosing a split layout changes its columns. Older documents can have no type. A custom type uses the same registered blocks and validation rules.

## Edit on the preview

Use the plus signs on a section in Page Builder to add a row above or below, or split a single column. Click a composed section such as Services to work with its blocks. A plus beside a block opens the block picker. A page row holds up to two columns and sections allow up to two levels of groups. Only available directions appear.

Drag the bottom edge to set a minimum height. Content can still grow. Drag the divider between two columns to adjust their widths, from 25% to 75%. Narrow previews stack the columns. With a divider focused, use the arrow keys or hold Shift for smaller steps. Escape cancels a drag.

The eye hides an item. Use Outline to restore it. The bin removes it. Choose **Done** to apply section changes together or **Cancel** to discard them. Choose **Save design** in Studio to keep the draft. The preview tools stay private.

In **Site Builder**, open any of the eight design categories to set defaults. The page cards preview your choices. **Save site settings** saves the draft. Pages, sections and blocks inherit each setting until they override it. Each setting shows its source. **Changed here** means the editor has a local choice. Use the reset arrow beside that setting to inherit it again while keeping other changes. Reset the whole theme to clear all local choices. Review and publish when you want visitors to see the changes.

**Catalog** lets you search the ten starters and preview the result. In Page Builder, use a plus on the canvas first to choose a position. In Section Builder, add the sample blocks to the current section without replacing its header or footer. Older fixed sections offer to add a new section below. Gallery and Mixed use images uploaded in Site Builder.

**Settings** edits the page or section. Open **Design** for the searchable theme picker, palette, font samples, spacing, surfaces, motion, effects and layout diagrams. The toolbar shortcuts open the same tabs. On phones, swipe the bottom toolbar for more options. Select a block and expand **Appearance** to override its defaults.

In **Site Builder**, use **Settings** for the site address, default color mode, homepage and navigation. The switches choose which pages appear in navigation. The arrows change their order. Choose **Save site settings** to apply those changes. **Pages** opens the selected page’s rename, duplicate and archive actions.

## Arrange sections in Page Builder

Open **Outline** to see the reading order. For example, to put FAQ below Services in the left column, open **Move section** beside FAQ and choose **Row 1 → Left column → At the end**. You can use Enter to open the menu and confirm a destination.

| To… | In Outline |
| --- | --- |
| Move a whole row | Use the row arrows. Both columns move together. |
| Place a section before another | Drag the move handle onto the other section, or choose **Before** and the section name in the move menu. Drop on a column label to append instead. |
| Make an independent copy | Choose **Duplicate section**. The copy appears immediately after the original. |
| Stack two columns | Open **Row options → Combine columns**. Choose which column's settings to keep, review the order, then choose **Apply layout** or **Cancel**. |

Combining always lists the left column first, then the right. Choosing **Right column** keeps its theme without changing that order. Hidden sections stay hidden. **Undo** restores both columns, including their widths and any pinned column. **Redo** reapplies the change.

Try [Arrange columns](http://localhost:6006/?path=/story/studio-pageforge-page-builder--arrange-columns) in Storybook. If someone else saves while you edit in Studio, compare the two drafts. **Use saved version** loads their draft. **Keep my changes for review** lets you check yours before you choose **Save design** again.

## Build a full-width hero

To stretch a background across the page while keeping the text easy to read, open **Page → Row layouts** and expand the first row.

1. Set **Row width** to **Full width**. Under the section name, set **Content width** to **Reading**.
2. Choose **Gradient** for **Row surface**. To show a photo through the gradient, select a **Background image** from the site library. Upload images in Site Builder first.
3. Set **Minimum height** to **Half screen** or **Full screen**. Longer content can still grow. Choose **Auto** to let the content set the height.
4. Adjust **Row spacing** between items and **Inner padding** inside each section. Choose **Inherit** on either setting to remove just that override. **None** sets the space to zero.

Under **Page**, choose **First section heading** for **Page heading** to use the first eligible title as the main heading. Page Builder skips sections hidden on any device and falls back to **Page title** if no title qualifies. **Site header** controls the space around the site name and navigation on this page. **Compact** uses less vertical space than **Standard**.

Try [Reading hero](http://localhost:6006/?path=/story/studio-pageforge-row-design--reading-hero) in Storybook. In Studio, check the phone preview, then choose **Save design**. Visitors see the change only after [publication](#editing-flow).

## Earlier canvas trials

In Storybook, open **PageForge → Trials**. Try [Page actions](http://localhost:6006/?path=/story/pageforge--page-actions) or [Section actions](http://localhost:6006/?path=/story/pageforge--section-actions).

```text
                       + above
           ╭────────────────────────────╮
           │             Hide   Delete  │
    + left │       Selected item        │ + right
           │                            │
           ╰────────────────────────────╯
                       + below
```

- Select the item on the canvas. A highlighted edge and corner markers show the selection. Only available actions appear. Drag a divider to resize neighboring cells.
- In Page Design, select Hero, choose the right plus, then FAQ. Undo removes the new column and its content together. In a split row, above and below insert into the selected column.
- In Section Design, an edge plus opens a neighboring cell. The size rules protect the content already on the canvas. Hide keeps the item available to restore. Delete can be undone.
- Open [Page Builder](http://localhost:6006/?path=/story/pageforge--page-builder) for a resumable draft. Choose **Edit section**, change a card and select **Done**. Refresh in the same browser and origin. Storybook keeps draft data in local storage and local images in IndexedDB. Design and action stories are demonstrations.

The [effect examples](http://localhost:6006/?path=/story/storybook-effects--default) inform selection feedback. Editing controls stay out of the reader.

## Which setting wins?

**Site → Page → Row → Column → Placement → Section → Group → Block.** Each level can override an individual setting. Clearing an override reveals the closest parent value. For example, a copper card in a blue site keeps the page font. Layout also has structural values such as column ratios and reading order.

| Category | Examples the draft can store                                           |
| -------- | ---------------------------------------------------------------------- |
| Theme    | Portfolio and interface presets, mode and gradient                     |
| Color    | Brand, icon and companion palettes                                     |
| Font     | Family, size, weight, tracking, line height and scale                  |
| Spacing  | Density, corners, row gap and placement padding                        |
| Surface  | Fill, borders, shadow, blur and opacity                                |
| Motion   | Animation, transition, easing and perspective                          |
| Effects  | Intensity, glow, materials, patterns and motion preferences            |
| Layout   | Container, minimum height, split ratio, pinned column and group layout |

A device preview changes how the draft is viewed. Explicit desktop, tablet or phone visibility changes what appears on that device. The host supplies the chosen device and the entries eligible for this page. Text and card bodies can use the title, summary or body of a post, product or property. Hidden content still goes through reference checks.

## What is connected today?

| Path | Available locally | Remaining work |
| --- | --- | --- |
| Storybook | Connected editors, selection tools, undo and local drafts. The [shared reader](http://localhost:6006/?path=/story/pageforge--shared-page-reader) loads a grouped draft from the editor model | Convert experimental split sheets and local photos before importing trial drafts |
| Studio design | Page and section editing, saved preview and visitor output share a reader | Importing trial layouts with more than two page columns |
| Private drafts | Owner checks, saved grouped pages and revision conflicts run in local PostgreSQL tests | Hosted rollout and template management |
| Published pages | Review, publish, restore and withdraw work with original and grouped releases in fixtures | Verify in the target environment |

### Save a design and publish it

With `PAGEFORGE_BUILDER=true` and the migrations installed, sign in to [Site Builder](http://localhost:3001/studio/sites).

```text
Site Builder                Page Builder               Section Builder
Create or open a site  →    Open a page           →    Edit a section
Manage pages           ←    Save design           ←    Done
Review publication          Preview the draft          Cancel discards edits
```

A site owns its pages and public address. A page contains sections. Creating a site from a template creates a private copy. The template picker always starts a new copy. To resume, choose **Your sites → Open site**.

| Pages selected at setup | Where you land |
| --- | --- |
| One, including [SaaS Minimal](http://localhost:3001/studio/sites/templates?starter=saas-minimal#apply-template) | Page Builder for the saved page. Select **Site Builder** to add another page. |
| Several | Site Builder with the homepage first. Select any page title to open Page Builder. |
| Blank site | Site Builder. Choose **Create page** to add your first page. |

## Where to make changes

Start in **PageForge** for the editing experience, **Studio** for the website and **lib** for stored data. The [placement guide](../../docs/conventions.md#pageforge) covers file names, imports and when to add a service.

| Folder                     | What it holds                                                   |
| -------------------------- | --------------------------------------------------------------- |
| [`editor`](src/editor)     | Screens an owner uses to edit                                   |
| [`renderer`](src/renderer) | Draws pages for the preview and for visitors                    |
| [`document`](src/document) | Rules for editing, undo, copy, import and export, without React |
| [`catalog`](src/catalog)   | Ready-made sections and site starters                           |

| What you want to do | Start here |
| --- | --- |
| Open an editor or connect a save button | [Studio routes and actions](../../apps/devstudio/src/app/(studio-internal)/studio/sites) → [Studio views](../../apps/devstudio/src/components/pageforge) → [PageForge editors](src/editor) |
| Handle sign-in, feature flags or URL generation | [Studio services](../../apps/devstudio/src/lib/pageforge) |
| Change who can load a draft or how it gets stored | [Lib services](../lib/src/services/pageforge) → [Private repositories](../lib/src/repositories/pageforge) → [Database migrations](../../apps/devstudio/supabase/migrations) |
| Upload a draft image, export a site or [request a proposal](../../apps/devstudio/src/app/api/studio/sites/assistant/route.ts) | [Owner API](../../apps/devstudio/src/app/api/studio/sites) |
| Recover or clear a browser draft | [Draft storage](src/document/drafts), exported from `@internal/pageforge/drafts` |
| Supply hero upload or the section library to an editor | [Host contexts](src/editor/portfolio/host), exported from `@internal/pageforge/portfolio/host` |
| Serve a published image or accept a visitor report | [Visitor API](../../apps/devstudio/src/app/api/pageforge) |

### Inside the editor

Both page editors use the same [preview controls](src/editor/shared/usePreviewControls.ts) and [draft guard](src/editor/page-builder/useDraftGuard.ts). The original editor works with placements and regions. The grouped editor works with rows, slots and section drafts. [PageDocument](src/renderer/PageDocument.tsx) renders both formats for the editor and public site.

| What you’re changing | Where it lives |
| --- | --- |
| Site settings, page cards, navigation, images, imports and release forms | [Site Builder](src/editor/site-builder) |
| Canvas, history and saving | [Page Builder](src/editor/page-builder/PageBuilder.tsx) and [canvas controls](src/editor/page-builder/CanvasControls.tsx) |
| Page inspector and outline | [Page panels](src/editor/page-builder/PagePanels.tsx) |
| Move, copy or combine sections | [Outline controls](src/editor/page-builder/GroupControls.tsx) and [group edits](src/document/pages/group-edits.ts) |
| Row backgrounds, spacing, widths and page headings | [Page and row controls](src/editor/page-builder/RowDesign.tsx), [draft schema](../types/src/page/pageforge/page-draft.ts) and [page renderer](src/renderer/PageDocument.tsx) |
| Section and block inspectors | [Section Builder](src/editor/section-builder/SectionBuilder.tsx), [block fields](src/editor/section-builder/BlockFields.tsx) and [block outline](src/editor/section-builder/BlockOutline.tsx) |
| Section catalog and imports | [Section catalog](src/editor/section-builder/SectionCatalog.tsx) and [import controls](src/editor/section-builder/SectionImport.tsx) |
| Drawer, site fields and design fields used across editors | [Shared editor controls](src/editor/shared) |
| Page rendering for owners and visitors | [Document and action adapters](src/renderer) supply [preview components](../../public-packages/ui/src/sections/preview) and [original layouts](../../public-packages/ui/src/sections/composition). |
| Original placement editor and draft hook | [Original documents](src/editor/page-builder/original) and [composition renderer](src/renderer/PageComposition.tsx) |
| Starter gallery and setup forms | [Template UI](src/editor/templates) uses [starter definitions](src/catalog/templates/templates.ts) |
| Document rules, edits, history, presets and layout | [Pages](src/document/pages), [sections](src/document/sections) and [templates](src/catalog/templates) |
| Portfolio and Editorial Portfolio starters, selected profile fields and section imports | [Portfolio](src/document/portfolio) |
| Draft cloning and site file transfers | [Transfer](src/document/transfer) |
| Generic controls such as Drawer, Select and Slider | [UI](../../public-packages/ui/src) |

The [page editor](src/document/pages/editor.ts) applies a batch of group edits to a copy and validates the whole draft before adding one history entry. Moves preserve placement and section IDs. Duplication assigns fresh IDs to the placement, section and nested content. An invalid target or a page limit violation leaves the original draft intact.

The [edit route](../../apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/pages/[pageId]/page.tsx) opens Page Builder for saved designs. Before the first grouped save, it can open the original editor with `?builder=original`. Both editors receive links and save actions from Studio. Only the modules under `src/editor` import React components.

### Portfolio

Portfolio is a PageForge feature. The [catalog](src/catalog/templates/portfolio-starters.ts) owns starters. The [portfolio folder](src/document/portfolio) maps profile data for rendering and converts selected profile content and legacy sections into site pages. The [portfolio adapters](src/editor/portfolio) resolve saved order, visibility, profile data and editor actions. The [UI portfolio components](../../public-packages/ui/src/portfolio) render the Engineer and standard layouts, profile sections and editor controls. [Section templates](../../public-packages/ui/src/sections) serve the catalog, live preview and published output through the same renderer.

The [portfolio editor](src/editor/portfolio/editor.ts) combines profile fields, draft recovery, session history and inline editing. Studio loads the [private preview](src/editor/portfolio/preview), language and visibility settings, publication controls, CV versions and revision history through separate PageForge exports. The [Job Hunter dashboard](src/editor/portfolio/jobs) receives data and actions from Studio.

| What stays in Studio | Where it lives |
| --- | --- |
| Public routes, visitor chat access and the renderer for saved registered sections | [Portfolio views](../../apps/devstudio/src/components/pageforge/portfolios/public) and [chat access](../../apps/devstudio/src/lib/assistant/visitor-chat). [Assistant](../assistant/README.md) owns the chat screens. |
| Profile access, branding, metadata and resource loading | [Portfolio services](../../apps/devstudio/src/lib/pageforge/portfolios/public) |
| Profile editor integration, authorization, saves and revision checks | [Profile edit route](../../apps/devstudio/src/app/(studio)/[username]/edit) and [profile services](../../apps/devstudio/src/lib/pageforge/portfolios) |
| Managed portfolios, example pages and CV download routes | [Studio portfolios](../../apps/devstudio/src/app/(studio-internal)/studio/portfolios) and [public portfolios](../../apps/devstudio/src/app/(platform)/portfolios) |

### Follow a design save

1. [Page Builder](src/editor/page-builder/PageBuilder.tsx) calls the save callback supplied by Studio. The [Studio view](../../apps/devstudio/src/components/pageforge/page-builder/DesignBuilder.tsx) supplies the links for this site and page.
2. The [Server Action](../../apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/pages/[pageId]/actions.ts) delegates to [save-design.ts](../../apps/devstudio/src/lib/pageforge/page-builder/save-design.ts), which calls [`requirePageForgeBuilder`](../../apps/devstudio/src/lib/pageforge/access/builder-access.ts) and checks the submitted design against available pages and images.
3. The [draft service](../lib/src/services/pageforge/drafts.ts) opens the confirmed owner's draft workspace. Its [repository](../lib/src/repositories/pageforge/drafts.ts) passes the base page revision and expected design revision to `pageforge_save_builder_record`.
4. Saving updates a private draft. [Visitor pages](../../apps/devstudio/src/components/pageforge/public-site) keep reading the [published release](../../apps/devstudio/src/lib/pageforge/public-site/public-release.ts) until the owner publishes again.

## Editing flow

1. [Site Builder](src/editor/site-builder) shows pages, navigation and site settings. Choose a blank site or a template. Click a page card to edit it. Use **Add** for new pages, **Pages** for page options and restores, **Settings** for site details and navigation, **Images** for media, and **More** for linked tools and export.
2. [Page Builder](src/editor/page-builder) opens that page directly. Choose **Add** or click a section in the preview. The fixed tools sit on the right on desktop and along the bottom on phones. Drawers open over the preview. Click outside or press Escape to close one. For an original draft, **Return to original editor** remains available until the first grouped save.
3. [Section Builder](src/editor/section-builder) edits the selected section. **Done** returns changes to the page. Selecting a different section also applies valid edits to the page draft. **Cancel** discards edits to the current section. Choose **Save design** before returning to **Site Builder**. Reopen the page to continue editing or choose **Preview** to inspect the saved version.

**Review & publish** opens the site review. **Publish reviewed draft** replaces the visitor version only after the review and image checks pass. If another editor saved changes, reload and review them first. Restoring an older release changes what visitors see and keeps the private draft. The [Studio story](http://localhost:6006/?path=/story/apps-mystudio-views-pageforge-page-builder--connected-design) simulates saving. Storybook experiments stay in the browser.

### Rollout and recovery

Deploy compatible readers first. After the list and gallery migration, install the builder records migration below followed by [grouped releases](../../apps/devstudio/supabase/migrations/20261214100000_pageforge_grouped_releases.sql) and the [empty group release guard](../../apps/devstudio/supabase/migrations/20261216100000_pageforge_prune_empty_release_groups.sql) in migration order before enabling writes. Publishing removes groups with no visible children and rejects links to them. Test a private save against an existing release before opening publishing. For rollback, pause writes and publishing with `private.pageforge_rollout.writes_enabled` and `publishing_enabled`. Keep both readers and the stored documents. Use **Restore release** with publishing enabled to return visitors to an earlier snapshot. Hosted rollout is pending.

The [builder record](../types/src/page/pageforge/builder.ts) has its own version 1 envelope. The [page](../types/src/page/pageforge/page-draft.ts) and [composed section](../types/src/page/pageforge/section-draft.ts) documents inside it use version 2. A grouped page can also display an original v1 section.

The [migration](../../apps/devstudio/supabase/migrations/20261214090000_pageforge_builder_records.sql) stores records in a private table keyed by site, kind and record ID. Use `getPageForgeDrafts()` from the [owner service](../lib/src/services/pageforge/drafts.ts). A new record starts with expected revision 0. Updates use the last read revision. Page drafts also require the source page revision. Reload on conflict. Widget IDs without a verified owner lookup are rejected.

## Coverage and next steps

The [Page Builder board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43031f7bdb568158b943000cc72b09b8) and [Section Builder board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb56813db715000ca2576752) track delivery. The [Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2135-843) defines visual examples. A ticket records planned implementation and does not imply design approval or production availability.

| Work | Tickets |
| --- | --- |
| Page structure and compatibility | [PFG-108](https://app.notion.com/p/43031f7bdb5681918c44e8d134e28871), [PFG-109](https://app.notion.com/p/43031f7bdb5681eea3d5d70da0b7b524) |
| Section moves and column merges, row design and page headings | [PFG-110](https://app.notion.com/p/43031f7bdb5681cd9b56d4707997bd67), [PFG-111](https://app.notion.com/p/43031f7bdb5681c78257e042de45ac7c) |
| Section structure, rendering and shared edits | [PFG-129](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-133](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870), [PFG-134](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995), [PFG-135](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c) |
| Page and section canvas actions | [PFG-113](https://app.notion.com/p/43031f7bdb5681ecbe01ee02b4033c7e), [PFG-137](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) |
| Custom types and reusable copies | [PFG-151](https://app.notion.com/p/43631f7bdb5681d292e0d8cfb37a9056), [PFG-123](https://app.notion.com/p/43031f7bdb568126a737e96d9841096f) |
| Inherited design, device overrides and data fields | [PFG-152](https://app.notion.com/p/43631f7bdb568166abb1e287e59a3437), [PFG-153](https://app.notion.com/p/43631f7bdb568119b4a9c753af1ab196), [PFG-154](https://app.notion.com/p/43631f7bdb5681349056d3824da856e8) |

All 17 template families have implementation tickets. Start with one complete Services example, then use the same authoring, rendering and release checks for each family.

| Family | Ticket | Family | Ticket |
| --- | --- | --- | --- |
| Services | [PFG-145](https://app.notion.com/p/43431f7bdb5681449653da28ac475409) | Help & Reference | [PFG-158](https://app.notion.com/p/43631f7bdb56811dbc20c60b642529b5) |
| Features | [PFG-146](https://app.notion.com/p/43431f7bdb568134a879ed437476d017) | Tasks & Productivity | [PFG-159](https://app.notion.com/p/43631f7bdb56813aaac0cbc8bbfcb47d) |
| Pricing & Plans | [PFG-147](https://app.notion.com/p/43431f7bdb56816f9cbeddf47a379ff5) | Commerce & Catalogs | [PFG-160](https://app.notion.com/p/43631f7bdb56814e9cccff970f80d4cb) |
| Identity & Text | [PFG-148](https://app.notion.com/p/43431f7bdb5681dfa41cf656f24893cc) | Events & Booking | [PFG-161](https://app.notion.com/p/43631f7bdb568135a9aacabfd9ebcbb7) |
| Portfolio & Resume | [PFG-149](https://app.notion.com/p/43431f7bdb568197a5e3c979d5ef10de) | Trust & Social Proof | [PFG-162](https://app.notion.com/p/43631f7bdb568134982efff02d276c06) |
| Education & Learning | [PFG-150](https://app.notion.com/p/43431f7bdb56817eac2cc31deebfea57) | Fitness & Nutrition | [PFG-163](https://app.notion.com/p/43631f7bdb56814382b6d36ecb2da689) |
| General Section Presets | [PFG-155](https://app.notion.com/p/43631f7bdb5681678746e145d5ffb7c5) | Jobs & Career | [PFG-164](https://app.notion.com/p/43631f7bdb5681c88c43ecd29d7f759d) |
| Media & Editorial | [PFG-156](https://app.notion.com/p/43631f7bdb5681cb8414e44532cfa6c3) | Assistant & Chat | [PFG-165](https://app.notion.com/p/43631f7bdb56816fbf42f41d2126d6aa) |
| Contact & Conversion | [PFG-157](https://app.notion.com/p/43631f7bdb5681c5b80dcfccde4a5481) | — | — |

## Verify locally

Follow the [page](../../docs/testing/manual-testing.md#pageforge-page-builder), [column and hero](../../docs/testing/manual-testing.md#pageforge-grouped-layout) and [section](../../docs/testing/manual-testing.md#pageforge-services-composition) checklists. Start `pnpm storybook` for the [Studio reader fixture](http://localhost:6006/?path=/story/studio-pageforge-page-document--bound-text). The database test uses disposable PostgreSQL with fictional accounts.

```sh
pnpm exec vitest run --project @internal/pageforge --project @internal/types packages/pageforge/src packages/types/src/page/pageforge
pnpm exec vitest run --project mystudio apps/devstudio/supabase/tests/pageforge-builder.test.ts apps/devstudio/src/components/pageforge apps/devstudio/src/lib/pageforge
```
