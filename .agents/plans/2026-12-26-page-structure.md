# Studio page structure plan

**Goal:** Moving around Studio no longer reloads the page. A site has one sidebar, a Trello card has its own URL, the assistant opens beside the current screen, and each area of the app has its own layout.

**Status:** Proposed. Nothing has been implemented or verified.

**Scope:** `apps/devstudio` routes and layouts, and the parts of `packages/pageforge`, `packages/trello`, `packages/assistant` and `public-packages/ui` they need. Left out: `apps/devportfolio`, database changes, new permissions, visitor-facing design, and the tabs inside the CV editor, Job Hunter and the page builder.

**Starting point:** Branch `feat/improve-components`, commit `7b211b8d3`, with about 80 uncommitted changes from other work. Another session was committing here while this plan was written. The code was read at `43323e8d8` plus those changes, and the checksums below still matched afterwards. The whole `app/(studio-internal)/` folder and most header and footer slot files are untracked. [Easy builder and AI](2026-12-24-easy-builder-and-ai.md) is in progress on the same site screens. Commit that work before starting (P0.1).

## Codebase findings

Paths are relative to the repository root. `STUDIO` means `apps/devstudio/src/app/(studio-internal)/studio`. Next.js facts come from the installed 16.5.3 docs in `apps/devstudio/node_modules/next/dist/docs/app`.

### Files read

| File and lines | What it does and what matters here | Used by |
| --- | --- | --- |
| `public-packages/ui/src/actions/button/Button.tsx:29` | A `Button` with `href` renders a plain `<a>` unless given `linkAs`. No app or internal package passes it, so every link reloads the page | P2.x |
| `public-packages/ui/src/navigation/link/Link.tsx` | Uses the Next.js link for local routes and `<a>` for external, hash and download links. Always adds text-link styles, so it cannot be a button's `linkAs` | P2.1 |
| `public-packages/ui/src/layout/studio/StudioPage.tsx` | Content column, `h1`, actions and the back link, which is a `Button` | P2.2 |
| `packages/pageforge/src/editor/page-builder/useDraftGuard.ts` | Warns about unsaved work through `beforeunload`, which fires only on a full page load | P2.x, P7.x |
| `apps/devstudio/src/components/pageforge/portfolios/editor/ProfileEditor.tsx:391-399` | The same `beforeunload` guard for the CV editor | P2.x, P6.x |
| `packages/assistant/src/studio/ui/StudioChat.tsx:31-98` | Holds its own profile snapshot and unsaved draft, with the same guard. Saving sends a revision | P6.x |
| `apps/devstudio/src/app/layout.tsx` | One root layout for every area. Works out theme, language, profile, structured data and companion from the `x-profile-path` header | P7.x |
| `apps/devstudio/src/components/layout/AppLayout.tsx:34-45` | After a client navigation it recalculates only mode and theme. Language, accent, portfolio theme and companion stay from the first URL | P2.x, P7.x |
| `apps/devstudio/src/proxy.ts` | Sets `x-profile-path`. Rewrites custom hosts to `/{handle}/…` | P1.x, P7.x |
| `STUDIO/layout.tsx` | Form styles, `--studio-masthead-height`, companion. Skips chat and preview by reading the header, which goes stale because layouts do not run again on client navigation | P2.3 |
| `apps/devstudio/src/components/studio/StudioRouteHeader.tsx` | Loads session, language and the open site's title for the header | P7.x |
| `STUDIO/sites/[siteId]/page.tsx` | Loads the site, pages, archived pages, usage, images and release review for one screen | P4.x |
| `packages/pageforge/src/editor/site-builder/SiteTools.tsx` | The dock. Theme panels and the settings form share one unsaved theme. Hashes open panels | P4.x |
| `STUDIO/sites/actions.ts:178-235` | Handle and settings actions. `theme` is a required form field. A missing `appearance` keeps the saved one | P4.x |
| `STUDIO/sites/[siteId]/collections/page.tsx` | Collection and entry come from the query string | P4.6 |
| `packages/trello/src/components/pages/TrelloBoardWorkspace.tsx:170-407` | Keeps the open card in state and shows it in a dialog. Comments load after opening | P5.x |
| `apps/devstudio/src/lib/boards/get-board-access.ts` | `openBoard` checks the admin and asks Trello for all boards on each call | P5.x |

### Contracts and excerpts

- `ButtonLinkProps` (`button/types.ts:40-47`): `{ href: string; linkAs?: never } | { href: string | UrlObject; linkAs: ElementType }`.
- `openBoard(boardId)` returns `null`, `{ error, ok: false }` or `{ board, ok: true, service }`.
- `updateBoard(boardId, command)` checks board, card and list ownership, then calls `revalidatePath` for the list and the board. `readComments(boardId, cardId)` checks that the card belongs to the board.
- `requirePageForgeBuilder(path?)` answers 404 when the builder is off, sends signed-out people to login and returns the owner's drafts service.
- `collectionsPath(siteId, collection?, entry?, result?)` builds `?collection=&entry=&result=`.
- `saveSiteTheme(siteId, expected, proposed)` saves `appearance` with a stale check. It does not save the light, dark or system mode.

Next.js rules this plan depends on:

- Moving between two root layouts is always a full page load. A layout with no layout above it is a root layout (`file-conventions/layout.md:143-146`, `route-groups.md:30`).
- A slot that no longer matches keeps its content after a client navigation. After a refresh it renders `default.tsx` (`parallel-routes.md:120-121`).
- Popup slots need a catch-all page that returns `null` to close (`parallel-routes.md:505`).
- `(.)` counts URL segments, so slots and route groups are ignored (`intercepting-routes.md`).
- `onNavigate` can cancel a click on a link. It does not run for the browser's Back button.
- `loading.tsx` starts the response early. A later `notFound()` then answers 200 with `noindex`, and a later `redirect()` happens in the browser.

### Patterns to follow

- Loading state: `LoadingBoards` in `STUDIO/trello/page.tsx`, with `Skeleton`, `aria-busy` and hidden text.
- Links passed into shared UI: `linkAs` on `PageHeader`, `SidebarNavigationList` and `NavMain`.
- Layout and navigation tests: `apps/devstudio/src/components/layout/AppLayout.navigation.test.tsx` and `STUDIO/layout.test.tsx`.
- Browser tests: `apps/devstudio/uitests/e2e/home/page-chrome.spec.ts`, `studio/companion.spec.ts` and `studio/pageforge/blank-site.spec.ts`.

### Callers and side effects

- **Links.** `Button href` or `<a>`: devstudio 63 and 16, pageforge 43 and 4, trello 8, assistant 5 and 2. Found with a search for `<Button … href=` and `<a … href=`.
- **Full loads in code.** `ProfileMenuClient.tsx:63`, `PageLanguage.tsx:47`, `BillingControls.tsx:24`, `TranslatePage.tsx:36`, `JobsClient.tsx:217`, `HomeChatLauncher.tsx:29`, `GuidedCompanion.tsx:255`, `SiteDraftAssistant.tsx:41`. Only the companion changes in this plan.
- **Links to dock panels.** `api/studio/sites/[siteId]/assets/route.ts:29`, `sites/actions.ts:178,183,185,228,520,522` (tests at `actions.test.ts:186,291`), `SitesView.tsx:102` (test `:141`), `PageAudience.tsx:112` (test `:42`), `ReleaseReviewView.tsx:157,173` (test `:164`), `PageBuilder.tsx:27`, `SiteImages.tsx:74`, `SiteTools.tsx:103-113`, `blank-site.spec.ts:59,66`.
- **`collectionsPath`.** `collections/actions.ts:46,48,97,99`, `collections/page.tsx:39`, `CollectionsView.tsx:68,91,139,147`, `SitesView.tsx`, `ReleaseReviewView.tsx:252`.
- **Header and footer slots.** 25 files in `app/@header` (13) and `app/@footer` (12). Described in `docs/designs/page-layout.md`, `apps/devstudio/AGENTS.md:88`, `DESIGN.md:1003` and `.agents/skills/developing-page/`.
- **Docs that name route folders.** The README and docs of `packages/pageforge`, `packages/trello/README.md`, `docs/conventions.md`, `docs/testing.md`, `docs/testing/manual-testing.md`, `docs/dev-studio/{publication,fitness-reminders,simple-editor}.md`, `docs/reference/{pageforge-release-boundaries,shared-packages}.md`.

### Rules that apply

- `src/app` holds entry points only: read parameters, call a service, render a view ([conventions](../../docs/conventions.md#srcapp--routes-only)).
- Check access on the server at every entry point. A layout is never the only check, because it does not run again on client navigation.
- Keep existing URLs. Old hashes and query strings must still land in the right place.
- `@mystudio/ui` has no workspace dependencies. Hosts pass URLs and labels. A public change needs a changeset and new catalogs.
- Never call `notFound()` in a root layout.
- Stage, commit or publish only when asked.

### Commands already run

| Command | Observed result |
| --- | --- |
| `pnpm exec vitest run --project devstudio` for `components/layout`, `components/studio` and `STUDIO/layout.test.tsx` | 6 files, 16 tests passed |
| `pnpm exec vitest run --project @internal/trello` | 5 files, 12 tests passed |

No build, type check or browser test was run for this plan.

### Ruled out and unknown

Ruled out:

- **Changing `Button`'s default to the Next.js link.** It would change every app that installs the public package, and links into editors would lose their unsaved-work warning.
- **A shared "unsaved changes" blocker for links.** It cannot stop the Back button. Keeping editors on full page loads keeps the warning that already works.
- **A slot for the site sidebar, the collection list or the Trello card.** A layout already keeps these on screen, and a slot would add `default.tsx` and catch-all files.
- **Slots for tabs.** The CV editor tabs share one draft, Job Hunter loads everything once, and the builder docks are client state.

Unknown:

- **Unknown:** whether the chat popup can open when the full chat page sits under a different root layout. P1.2 settles it.
- **Unknown:** whether `[username]` can live in several groups with different root layouts beside `[[...path]]`, including on a custom host. P1.2 settles it.
- **Unknown:** whether `app/not-found.tsx` still works without `app/layout.tsx`. The docs offer `global-not-found.js`, which is experimental. P1.2 settles it.
- **Unknown:** whether `revalidatePath` on the board URL also refreshes a board loaded in a layout. P5.1 tests it.
- **Unknown:** whether an approved Figma frame exists for the site sidebar and chat panel. Check the Figma register before P4.1 and P6.1.
- **Unknown:** how the login page keeps `?next=` inside a popup. Its form was not read. Read it before P8.1.

### Checksums

```text
98c0d3ebb50e9e0c38dd4003523a13d03fa441ef  public-packages/ui/src/actions/button/Button.tsx
ca56ba3f368940ac8306d2a2e1a3946eae5d21b8  public-packages/ui/src/actions/button/types.ts
d860f3d92992617d35ea7220211f59093ec21796  public-packages/ui/src/navigation/link/Link.tsx
d1e2437039398df605de823dd8741abcf8eaf5bf  public-packages/ui/src/layout/studio/StudioPage.tsx
43e0509bfa739f68af6e7bf03efdf6bbb6c08927  packages/pageforge/src/editor/page-builder/useDraftGuard.ts
fa4b53adcff12475a42dbfa51ea06eb0b9c0b743  packages/pageforge/src/editor/site-builder/SiteBuilder.tsx
73a729808c6f0f5b82a028e93e6b283a490c4888  packages/pageforge/src/editor/site-builder/SiteEditor.tsx
bfc8f42003fa1bcf44950e6d43ed4087157473a8  packages/pageforge/src/editor/site-builder/SiteTools.tsx
f174576de4460225d06f06fd29a0d4b010470c73  packages/trello/src/components/pages/TrelloBoardWorkspace.tsx
4018f1d0136ecf0d72caf752f104929caaaf1785  packages/assistant/src/studio/ui/StudioChat.tsx
570c8070f85fae08a49de9a1d4a2ae55083c28b2  apps/devstudio/src/app/layout.tsx
0ccaf42c7ed06628315de7cd1e17f2e5665db1db  apps/devstudio/src/proxy.ts
7a3883ed9b669e350376bb71f400237f76a4a107  apps/devstudio/src/lib/site/site-paths.ts
2d8ff95c340ca34ba36478cf8020833b54b51e66  apps/devstudio/src/lib/site/get-presentation.ts
dda9b49dc84b5a12de2c832e34f4e08810c5da91  apps/devstudio/src/lib/pageforge/routes.ts
58dc2d664cea758e347a7b665a83f644a42991b1  apps/devstudio/src/lib/boards/get-board-access.ts
e00375820b14c04ec62a952008fff1f89ed4079c  apps/devstudio/src/components/layout/AppLayout.tsx
49c31bf0491c78a6933332bf0345fef9670d6dfc  apps/devstudio/src/components/studio/StudioRouteHeader.tsx
31329967f4d734b334260d479cbd14b36352518c  apps/devstudio/src/components/assistant/StudioRouteCompanion.tsx
5884fbecd8419ed55381fcc67edf3f4068af0db5  apps/devstudio/src/components/pageforge/site-builder/SitesView.tsx
e84b58ee3ade703507341ded0c7353d0a4ad6eca  apps/devstudio/src/components/pageforge/site-builder/CollectionsView.tsx
a8434c16322a58227e665609422e3601ab367d8e  apps/devstudio/src/components/pageforge/portfolios/editor/ProfileEditor.tsx
543e1c2aea0245e24286ecfcb5357ca54f5bb93a  apps/devstudio/src/app/(studio-internal)/studio/layout.tsx
e12bb1f7ab8ee83d6d9ed55b3127bc7d9f9a0a81  apps/devstudio/src/app/(studio-internal)/studio/chat/page.tsx
6e209b0c765c0a674e84e142e7cbfae51417a1af  apps/devstudio/src/app/(studio-internal)/studio/sites/actions.ts
cf78154644d025382a3d366f270f5ac1a606127d  apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/page.tsx
fdbbce31fe844cdb99bbb35cc7ad50d5e84e14cb  apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/settings/page.tsx
34db0a0540a5af9244f292d07f3c6da7bbe27f94  apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/theme-action.ts
caefaf2187afa70ba96b700d6b057eaa61303084  apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/collections/page.tsx
2e80cee631d71b0d7f42d2f056262f5f93310c89  apps/devstudio/src/app/(studio-internal)/studio/sites/[siteId]/collections/actions.ts
6c2b341126b2ad14eb0f08e0e8bdb0cafbe8f81b  apps/devstudio/src/app/(studio-internal)/studio/trello/page.tsx
ffc067b04d12b3816e841b1f091b77f97e251dcf  apps/devstudio/src/app/(studio-internal)/studio/trello/boards/[boardId]/page.tsx
0f38e8efe72cffacb625e81480ca2e93bee85882  apps/devstudio/src/app/(studio-internal)/studio/trello/boards/[boardId]/actions.ts
```

## Design

### The rule

What stays on screen is a layout. What changes is a folder with its own URL. A slot is only for a popup that opens over any page. That leaves two slots: `@chat` and `@auth`.

### Target folders

```text
app/
  (platform)/layout.tsx                platform header and footer
    @auth/(.)login                     login as a popup
    page, tr, login, auth/*
    [username]/access
  (public)/layout.tsx                  no Studio header
    [username]/[[...path]]             published sites and CVs
    portfolios/examples/[slug], portfolios/[id]
  (workspace)/layout.tsx               Studio header and footer
    @chat/(.)studio/chat               assistant beside the page
    [username]/review
    studio/loading.tsx
    studio/                            home, account, billing, calendar, fitness, jobs, portfolios
      trello/boards/[boardId]/
        layout.tsx                     the board
        page.tsx                       nothing extra
        cards/[cardId]/page.tsx        the card dialog
      sites/                           list, new, import, templates, assistant
        [siteId]/(manage)/
          layout.tsx                   the site sidebar
          page.tsx                     pages and the theme dock
          images, settings, languages, domains, release, apps, assistant
          pages/[pageId]/audience
          collections/
            layout.tsx                 the collection list
            [collection]/page.tsx
            [collection]/[entry]/page.tsx
  (editor)/layout.tsx                  Studio header, no footer
    [username]/edit
    studio/sites/[siteId]/pages/new
    studio/sites/[siteId]/pages/[pageId]
  (bare)/layout.tsx                    no header or footer
    studio/chat
    [username]/chat
    studio/sites/[siteId]/pages/[pageId]/preview
```

Steps 2 to 6 work under today's single root layout. Step 7 turns the groups into root layouts and removes the header and footer slots. If the proof in step 1 fails, step 7 is dropped and the other steps still stand.

### Which links stop reloading

| From and to | Link | Why |
| --- | --- | --- |
| Studio screen to Studio screen | Next.js link | Same layout, theme and language |
| Into or out of the CV editor, page editor and full chat | Plain `<a>` | A full load keeps the unsaved-work warning, also for Back |
| Studio to a public site or the homepage | Plain `<a>` until step 7 | The root layout would keep the old language and accent |
| Inside a published site | Plain `<a>` | Custom hosts and theme come from the first request |
| Downloads, `/api/…`, billing, sign-in and sign-out | Plain `<a>` | Not pages |

After step 7, crossing areas is a full load by itself, so a wrong `linkAs` can no longer skip the warning.

### Data and access

- Every page keeps its own access check and ID validation. Layouts load only what they draw. Wrap shared reads such as `openBoard` in React `cache`, so a layout and page share one request.
- The site sidebar needs the site's title only. Images, usage and the release review load on the pages that show them.
- The sidebar keeps `?editor=simple` on its links. A layout cannot read the query string, so a small client component adds it.
- Theme panels stay in the dock on the site's main page because they share one unsaved theme.

### Differences from the earlier sketch

- The sidebar, collection list and Trello card are layouts, not slots.
- There is no link blocker. Editors keep full page loads.
- Editors with a Studio header and full-screen pages are two groups, because only one of them has a header.

### Decisions

The owner agreed all five on 26 December 2026.

| ID | Question | Decision |
| --- | --- | --- |
| D1 | Should Studio pages accept a 200 answer for a missing page once they have loading screens? | Yes. They are private and `noindex`. Never add `loading.tsx` to `(public)` |
| D2 | Should `StudioPage`'s back link use client navigation for every app that installs the UI package? | Yes. `Link` already does |
| D3 | Should site settings move out of the dock? | Yes, but last in step 4, because the theme needs its own save first |
| D4 | What happens to unsaved chat edits when the panel closes? | Keep them in memory while Studio stays open, and ask before closing |
| D5 | Does the header still need the open site's link? | No, once the sidebar shows the site |

## Steps

### Step 1: Prove the risky parts

**Paths:** A throwaway Next.js app outside the repository, using the same Next.js version. No repository files.

**Uses and provides:** Answers the first three unknowns. Steps 6 and 7 depend on them.

**Work:**

1. Build two root layouts, `(a)` and `(b)`, each with its own header. Put `studio/page` and `@chat/(.)studio/chat` in `(a)` and `studio/chat` in `(b)`.
2. Add `[username]/edit` to `(a)` and `[username]/[[...path]]` to `(b)`, and a proxy that rewrites another host to `/{handle}`.
3. Run `next build` and `next start`. Record: the popup opens over the page, a refresh shows the full chat, `/x/edit` and `/x/about` reach the right group, the rewritten host works, and unknown URLs show a 404 page.
4. Write each result into **Ruled out and unknown**, with the exact error where something fails.

**Accept when:** Each of the three questions has a yes or no seen in a production build.

### Step 2: Studio links stop reloading

**Paths:** Add `public-packages/ui/src/navigation/link/RouterLink.tsx` with a test, and a changeset. Change `Link.tsx`, `link/index.ts`, `StudioPage.tsx`, `STUDIO/layout.tsx` and its test, and the Studio links listed above. Move `STUDIO/chat` and the page `preview` into `app/(studio-bare)/studio/…`.

**Uses and provides:** Provides `RouterLink`, an unstyled link taking `ComponentProps<"a">`, `prefetch`, `replace` and `scroll`. It renders `<a>` for external, hash, download, `target="_blank"` and `/api/` destinations.

**Work:**

1. Write `RouterLink.test.tsx`: a local route uses the Next.js link, and each native case renders `<a>`. Run `pnpm exec vitest run --project @mystudio/ui public-packages/ui/src/navigation/link`. Expected: fails, `RouterLink` is missing.
2. Move the native check from `Link.tsx` into `RouterLink` and use it in `Link`. Expected: old and new link tests pass.
3. Give `StudioPage`'s back link `linkAs={RouterLink}` (D2).
4. Move chat and preview into a plain route group with no Studio layout. Update both header and footer slot folders to match. Delete the path check from `STUDIO/layout.tsx`. Its test must show that the layout always renders the wrapper.
5. Pass `linkAs={RouterLink}` in `StudioHome`, `StudioHeader`, `SitesView`, `CollectionsView`, `SiteLanguages`, `ReleaseReviewView`, `DomainView`, `PageAudience`, `SiteAssistant`, the portfolios list, calendar, fitness, the Trello pages, and in `SiteBuilder`, `SiteEditor` and `StarterGallery`. Leave the links that the table above keeps plain.
6. Add a browser test to `page-chrome.spec.ts`: set a value on `window`, go from Studio home to Account to Billing, and expect it to survive. Go to the page editor and expect it to be gone.
7. Add a browser test: edit a page, press Back, and expect the unsaved-work warning.
8. Run `pnpm generate:catalogs --package @mystudio/ui`, `pnpm verify` and the two browser files.

**Accept when:** Studio screens change without a reload, the header and theme stay correct, and every editor still warns before losing work.

### Step 3: Loading screens

**Paths:** Add `STUDIO/loading.tsx` and `apps/devstudio/src/components/studio/StudioLoading.tsx` with a story and test.

**Uses and provides:** Uses `Skeleton` and `StudioPage`. Provides `StudioLoading({ label, width })`.

**Work:**

1. Search `uitests/e2e` and the app tests for Studio routes that expect status 404 or 307. List them. Update those expectations to match D1.
2. Write the test: `StudioLoading` has `aria-busy`, a status role and translated hidden text. Expected: fails.
3. Build it, add English and Turkish text, and render it from `STUDIO/loading.tsx`.
4. Check a slow page in a production build. Links load ahead only there.

**Accept when:** Clicking a slow Studio page shows its outline at once, and no public page gained a `loading.tsx`.

### Step 4: One sidebar for a site

**Paths:** Add `STUDIO/sites/[siteId]/(manage)/layout.tsx`, `images/page.tsx`, `collections/layout.tsx`, `collections/[collection]/page.tsx`, `collections/[collection]/[entry]/page.tsx`, and `apps/devstudio/src/components/pageforge/site-builder/SiteSidebar.tsx` with a story and test. Change `routes.ts`, `SiteTools.tsx`, `SiteEditor.tsx`, `CollectionsView.tsx`, `settings/page.tsx`, `sites/actions.ts`, the assets route and the hash callers. Move the existing site pages into `(manage)`.

**Uses and provides:** Uses `RouterLink` and `SidebarNavigationList`. Provides `siteImagesPath(siteId)`, `siteSettingsPath(siteId)` and a path-based `collectionsPath` with the same arguments.

**Work:**

1. Check the Figma register for this screen. Without an approved frame, stop and ask for one.
2. Test `SiteSidebar`: it marks the open page, keeps `?editor=simple` and names each link. Expected: fails. Build it with `usePathname` and `useSearchParams`.
3. Add the layout. It validates the ID, reads the title through a cached helper and draws the sidebar inside `Suspense`. Keep `requirePageForgeBuilder()` in every page, and add a test that a page rejects another owner's site without the layout.
4. Move images to `/studio/sites/{id}/images`. Load `listAssets` there and not on the main page. Point the assets route, `changeImageApproval`, `ReleaseReviewView` and `PageBuilder` at the new URL.
5. Keep old links: when `SiteTools` sees `#images`, it replaces the URL with the images page and keeps the query. Update `blank-site.spec.ts:66`.
6. Split collections into paths. `collections/page.tsx` redirects `?collection=` and `?entry=` to the new URL. Saving returns to the same entry with `?result=saved`. A missing collection or entry still answers `notFound()`.
7. Settings (D3): first give the theme panels their own save that stores `appearance` and the mode together, with the stale check from `saveSiteTheme`. Then move title, language, home page, navigation, footer and public handle to `/settings`. That form no longer sends `theme` or `appearance`, so change `saveSiteSettings` to keep both saved values when they are missing. Redirect `#settings` and `#public-handle`.
8. Run the pageforge and devstudio tests, `pnpm verify`, and the `studio/pageforge` browser tests.

**Accept when:** Every site screen shows the same sidebar, moving between them keeps it in place, old hashes and collection links still work, and saving settings never changes an unsaved or newer theme.

### Step 5: A URL for each Trello card

**Paths:** Add `STUDIO/trello/boards/[boardId]/layout.tsx`, `cards/[cardId]/page.tsx`, `cards/[cardId]/loading.tsx`, and `packages/trello/src/components/pages/TrelloCardDialog.tsx` with a story and test. Change the board `page.tsx`, `actions.ts`, `get-board-access.ts` and `TrelloBoardWorkspace.tsx`.

**Uses and provides:** `TrelloCardDialog({ action, card, closeHref, comments, lists })`. `TrelloBoardWorkspace` gains `cardHref(cardId)` and drops `readComments`.

**Work:**

1. Move the board into the layout, and let `page.tsx` return `null`. Wrap `openBoard` in `cache`. Test that editing, moving and deleting a card refreshes the board. If it does not, call `revalidatePath(path, "layout")`.
2. Test the card page: it rejects a malformed ID, a closed card and a card from another board. Expected: fails. Reuse the checks in `readComments`.
3. Move the card form, move control, delete and comments from the workspace into `TrelloCardDialog`. Load comments on the server and keep "Reload comments". Board, list and new-card dialogs stay in state.
4. Opening a card uses a link. Closing goes back when the card was opened from the board, and otherwise replaces the URL with the board. Dragging must still work.
5. Return keyboard focus to the card after closing.
6. Run the Trello and devstudio tests and `pnpm verify`. Check with a test Trello board only when the owner allows it.

**Accept when:** A copied card link opens the board with that card, Back closes it, a refresh keeps it open, and a card from another board answers not found.

### Step 6: The assistant beside the page

**Paths:** Add `STUDIO/@chat/(.)chat/page.tsx`, `@chat/[...rest]/page.tsx`, `@chat/page.tsx`, `@chat/default.tsx` and `apps/devstudio/src/components/assistant/ChatPanel.tsx` with a story and test. Change `STUDIO/layout.tsx`, `StudioRouteCompanion.tsx`, `packages/assistant/src/companion/ui` and `StudioChat.tsx`.

**Uses and provides:** Uses `DockedDrawer` or `Dialog` from the UI package. One server loader shared by the panel and the full page, so both check access the same way.

**Work:**

1. Move the loading code of `chat/page.tsx` into a shared server component. Its access checks and `?from=` validation stay the same.
2. Test the panel: it opens over the current page, closes with Escape and the close button, and asks first when there are unsaved edits (D4). Expected: fails.
3. Keep the unsaved draft in a provider in the Studio layout, so Back does not lose it. Do not write it to browser storage or logs.
4. Open the panel from the companion with `RouterLink`. In the CV editor and page editor the companion keeps its plain link, because the chat and the CV editor save the same profile and would conflict.
5. Extend `companion.spec.ts`: open, refresh, Back, unsaved edits, and a phone-sized screen.

**Accept when:** The chat opens without leaving the page, a refresh shows the full chat, unsaved edits survive closing, and the panel never opens over the CV editor.

### Step 7: One layout per area

Start only if P1.2 passed.

**Paths:** Add `layout.tsx`, `error.tsx` and `not-found.tsx` to `(platform)`, `(public)`, `(workspace)`, `(editor)` and `(bare)`, and `apps/devstudio/src/components/layout/RootShell.tsx`. Remove `app/layout.tsx`, `app/@header`, `app/@footer`, and the re-exported layouts of `[username]/edit` and `review`. Change `site-paths.ts`, `get-presentation.ts` and the docs listed under side effects.

**Uses and provides:** `RootShell` holds what all areas share: fonts, global CSS, account preferences, providers and `AppLayout`. Each layout passes its header, footer, language and theme.

**Work:**

1. Record the current behavior first: for one URL per area, save status, `lang`, theme, header, footer and structured data in a browser test. Expected: passes on the old layout.
2. Extract `RootShell` from `app/layout.tsx` with no behavior change. Run the layout tests.
3. Move one area at a time: `(bare)`, `(editor)`, `(workspace)`, `(platform)`, then `(public)`. Move the matching slot content into the layout and delete those slot files. Run the test from item 1 after each.
4. `(public)` keeps reading `x-profile-path`, because it needs the full path and custom hosts. The other four stop using it for appearance. A missing profile still becomes `null` there, never `notFound()`.
5. Move `@chat` up to `(workspace)` and remove the open site's link from the header (D5).
6. Delete branches of `getRouteAppearance`, `isPlatformPath` and `AppLayout` that nothing uses.
7. Update the page layout design, `developing-page` skill, `AGENTS.md`, `DESIGN.md` and route links in docs. Run `pnpm check:links`, `pnpm check:docs`, `pnpm check:skills` and `pnpm check:agents`.
8. Run `pnpm verify`, `pnpm build` and all Studio browser tests.

**Accept when:** The test from item 1 gives the same results as before, the 25 slot files are gone, and a custom host shows the right site, language and 404 page.

### Step 8: Login as a popup

Lowest priority. After signing in, people go to `/studio` with a full load anyway.

**Paths:** Add `(platform)/@auth/(.)login/page.tsx`, `@auth/[...rest]/page.tsx`, `@auth/page.tsx` and `@auth/default.tsx`. Change `PlatformHeader.tsx` and the login page.

**Uses and provides:** The same login form for the popup and the page.

**Work:**

1. Read the login page and its tests. Write down how `?next=` and provider buttons work.
2. Test that the popup opens from the homepage, keeps `?next=`, and that `/login` still opens as a page.
3. Build it. Sign-in, password checks and redirects stay on the server and unchanged.

**Accept when:** Login opens over the homepage, the direct URL and redirects from private pages show the full page, and the login browser tests pass.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| UI package | `pnpm exec vitest run --project @mystudio/ui public-packages/ui/src/navigation/link` | Not run |
| Trello | `pnpm exec vitest run --project @internal/trello` | Not run |
| Page builder | `pnpm exec vitest run --project @internal/pageforge` | Not run |
| Studio | `pnpm exec vitest run --project devstudio` | Not run |
| Static, security and affected checks | `pnpm verify` | Not run |
| Production build | `pnpm build` | Not run |
| Browser flows | `pnpm --filter devstudio build:e2e`, then `pnpm test:e2e:devstudio`. CI skips this suite, so run it locally | Not run |
| Docs and links | `pnpm check:docs` and `pnpm check:links` | Not run |
| Manual check | New "Studio navigation" section in `docs/testing/manual-testing.md`: links, Back, refresh, unsaved work, phone width, keyboard, Turkish, custom host | Not run |

## Risk and rollback

- **Lost edits.** The biggest risk. A client-side link out of an editor skips the browser warning. Step 2 adds a browser test for this before any editor link can change.
- **Access.** Moving a check into a layout would skip it on later navigation. Each page keeps its own check, with a test.
- **Wrong theme or language.** Links between areas stay plain until step 7.
- **Overwritten theme.** Splitting settings from the theme changes what a save sends. P4.5 ships separately with tests for a stale and a missing theme.
- **Published sites.** Step 7 touches every public page and custom host. Ship it alone and check a preview deployment first.
- **Other work.** The easy builder changes the same files. Finish or pause it before step 4.
- **Rollback.** No step changes the database or saved data, so each step can be reverted by itself. Reverting step 4 or 5 breaks newly copied links to images, collections or cards.
- **Needs approval.** Commits, publishing the UI package, deployments, and any test against real Trello boards or hosted data.

## Execution checklist

- [ ] **P0.1** Commit the current uncommitted work and check that the easy builder is finished or paused. Needs the owner.
- [ ] **P0.2** Compare the checksums and read changed files again.
- [x] **P0.3** Agree decisions D1 to D5. Needs the owner.
- [ ] **P1.1** Build the throwaway app with several root layouts, the chat popup and the custom host.
- [ ] **P1.2** Record the result for the popup, `[username]` groups and the 404 page.
- [ ] **P2.1** Add `RouterLink` with tests and a changeset.
- [ ] **P2.2** Use it for the `StudioPage` back link.
- [ ] **P2.3** Move chat and preview out of the Studio layout and delete its path check.
- [ ] **P2.4** Change the Studio-to-Studio links and leave the listed ones plain.
- [ ] **P2.5** Add browser tests for no reload and for the unsaved-work warning.
- [ ] **P3.1** List the tests that expect a 404 or redirect status in Studio.
- [ ] **P3.2** Add `StudioLoading` and `studio/loading.tsx`.
- [ ] **P4.1** Confirm the sidebar's Figma frame.
- [ ] **P4.2** Add `SiteSidebar` and the `(manage)` layout.
- [ ] **P4.3** Test that every site page checks access without the layout.
- [ ] **P4.4** Give images a page and keep `#images` working.
- [ ] **P4.5** Give the theme panels their own save, then move settings and keep its hashes working.
- [ ] **P4.6** Give collections and entries paths and redirect the old query links.
- [ ] **P5.1** Move the board into a layout and test that changes refresh it.
- [ ] **P5.2** Add the card page with its ownership checks.
- [ ] **P5.3** Move the card dialog and comments, and check Back, refresh, focus and dragging.
- [ ] **P6.1** Confirm the chat panel's design.
- [ ] **P6.2** Share the chat loader and add the `@chat` panel.
- [ ] **P6.3** Keep unsaved chat edits and extend `companion.spec.ts`.
- [ ] **P7.1** Record today's behavior for one URL per area in a browser test.
- [ ] **P7.2** Extract `RootShell`.
- [ ] **P7.3** Move the five areas one at a time and delete the 25 slot files.
- [ ] **P7.4** Remove unused path checks and update docs and skills.
- [ ] **P7.5** Check a custom host on a preview deployment. Needs approval.
- [ ] **P8.1** Read the login page and add the popup.
- [ ] **P9.1** Update the manual guide and run the verification table.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P0.3 | Owner agreed the proposed answers to D1-D5 on 26 December 2026 |
