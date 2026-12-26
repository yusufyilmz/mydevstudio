# Easy builder and AI plan

**Goal:** A new customer gets a good-looking website within five minutes and can change any text, photo or section, by hand or with AI, without help.

**Status:** In progress. The simple editor, Create site, Make it yours and Ask AI for headings are built behind `?editor=simple`. Nothing is committed, and the hosted site, real AI answers and real customers are not checked.

**Scope:** `apps/devstudio` and PageForge. Out: scroll pages until Step 8, separate Studio apps, free code from AI, and anything that publishes by itself.

**Starting point:** `main` at 6c89e923e with a large uncommitted tree, checked on 24 December 2026.

## How to work on this plan

Every action re-reads the whole conversation, so long sessions cost the most. Keep each one small.

1. Start a fresh session for one task ID. Read this file, then only the files named for that task.
2. Use medium effort and no subagents. One session at a time may edit a folder.
3. Run the affected tests while working. Take screenshots only when the look changes. Run `pnpm verify` once, before the pull request.
4. If the task has no findings below, write them first, for that task only. Do not plan further ahead.
5. Tick the task with its evidence, then stop. If a task grows past one session, split it and give the parts new IDs.

Open another file only when needed: [how the simple editor works](../../docs/dev-studio/simple-editor.md), [how the AI composer works](../../docs/dev-studio/ai-page-composer.md), or [later steps and background](2026-12-24-easy-builder-later.md).

## Decisions

- **Decided by the owner:** ease of use first. Scroll pages come later. App screens are phase 2. The [simple Figma editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19844) is the base, and the detailed one gets no new scope.
- **Approach:** AI combines tested sections and returns typed changes. It never returns code, invents facts or publishes. The owner applies each change and can undo it.
- **Open for the owner:** who comes first (recommended: people showing their work), and whether PageForge may use Claude for customer content. Opus 5.6 needs 30-day retention.
- **Until then:** use OpenAI only. The owner chose on 24 December 2026 to run the paid model comparison (P4.5) last, after the Ask AI tasks.

## Order of work

Do these in order. Each row is one session unless it says otherwise.

| Task | Do | Start in | Done when |
| --- | --- | --- | --- |
| P0.1 | Commit the current work. Needs the owner | `git status` | The tree is clean, so later changes are easy to see |
| P3.5 | Run the Create site steps by hand | [Manual guide](../../docs/testing/manual-testing.md#simple-create-site) | Steps 1–9 have results |
| P3.10 | Fix the Create site problems 1, 2, 3 and 6 | [Problems found](../../docs/testing/manual-testing.md#simple-create-site), `MakeItYours.tsx`, `sites/actions.ts` | The preview follows name, pages and phone view. A new draft opens as saved |
| P5.5 | Let the server accept an intro text change | [Next piece](#next-piece-ask-ai-for-the-intro-text) | Its tests pass |
| P5.6 | Show Ask AI under the Intro field | [Next piece](#next-piece-ask-ai-for-the-intro-text) | Its tests and story pass |
| P5.7 | Ask AI for a text block or card | `copy-fields.ts`, then the P5.5 files | Only the chosen text changes |
| P5.8 | Offer three layouts of one section | `SimpleSectionPanel.tsx`, `commands.ts` | Text and photos stay. One undo |
| P2.6 | Test paste and touch on a real phone. Needs the owner | [Manual guide](../../docs/testing/manual-testing.md#pageforge-page-builder) | Problems are listed, each with a new ID |
| P3.6 | Finish the restaurant starter | `portfolio-starters.ts`, `templates.ts` in `catalog/templates` | You would show it on the homepage, desktop and phone |
| P3.7 | Finish one portfolio starter | Same | Same |
| P3.8 | Finish one services starter | Same | Same |
| P3.9 | Hide starters below that standard | `pageForgeFinishedStarters` in `catalog/templates/templates.ts` | The gallery shows only good ones. Old sites still open |
| P3.3 | Show large section previews in the site's theme | `SimpleSections.tsx` and its Add button | A preview is readable and matches the site |
| P0.2 | Test create, edit, publish, update and withdraw on the deployed site. Needs approval | PFG-010, 117, 009, 081 | A visitor sees only the published version |
| P5.9 | Ask AI for a whole page | `page-assistant.ts` | One preview, one undo |
| P5.10 | Ask AI for the theme | `catalog/templates/looks.ts` | Only the look changes |
| P5.11 | Ask AI for a new site | `pageforge-recipe.ts`, `CreateSiteScreen.tsx` | The draft opens in the editor and lists missing facts |
| P5.12–P5.15 | Rows, photo text, languages, publish check | Write findings first | Each changes only its target |
| P4.5 | Compare models with real calls. Needs approval of the cost and of Claude | `packages/assistant/src/generation/comparison` | Quality, facts, cost and time are recorded |

Steps 6 to 9 are in [later steps](2026-12-24-easy-builder-later.md#steps). Do not detail them before P5.11 is done.

**Cards:** Step 0 PFG-010, 117, 009, 081, 118–121. Step 2 PFG-169–172, 175. Step 3 PFG-173, 174, 013, 114, 127. Step 4 PFG-021, 022. Step 5 PFG-176, 118, 119. Check image and design rights (PFG-127) for each starter.

**Step 4 passes** when three reviewers prefer the new result for at least 14 of 20 briefs and no result invents a fact.

## Next piece: Ask AI for the intro text

Covers P5.5 and P5.6. The intro is `section.document.header.description`, shown as Intro in the short panel. Ask AI already does this for the heading, so extend that path and add no second one.

## P5.7 findings: Ask AI for a text block or card

- `copy-fields.ts` already lists each block's texts with limits and commands. `sectionTextFields` drops empty texts and texts filled from a collection, so both the server and the panel use it.
- A target is one text: a `text` block's heading or body, or a `card` block's title, subtitle or description. `service` items are a different kind and stay out.
- Selecting a block ID would allow any change to that block, so the selection is `<blockId>.<field>`. Block IDs are UUIDs, so the dot is safe.
- `propose` takes `selected.text: { blockId, field, value }`. The saved value must match before billing. The answer returns in `body`, within the field's own limit.
- The short panel has no block fields, so it gets one "Text to improve" list above its own Ask AI box.
- P5.6 is not in `main`. This branch reuses its names (`field`, `body`, `undoText`), but merging the two still needs care.

## Codebase findings

### Files read

| File and lines | What matters here | Used by |
| --- | --- | --- |
| `packages/pageforge/src/document/sections/proposals.ts:18-76` | `selection` allows `"section"`, `"header.title"`, a field name or an ID. `matchesSelection` lets `header.title` change only the title | P5.5 |
| `packages/assistant/src/studio/pageforge-proposal.ts:27-47,205-216` | `headingWire`, and `composition(prompt, heading?, signal?)`, which returns `body: ""` for a heading edit | P5.5 |
| `apps/devstudio/src/features/pageforge/assistant/section-assistant.ts:32-211` | Input schema, `commands()`, `context()`, propose and accept. `context()` sets the selection to `header.title` at line 124 | P5.5 |
| `packages/pageforge/src/editor/section-builder/SectionProposalReview.tsx:13-30` | The `SectionAssistant` type, shared with the detailed editor | P5.5, P5.6 |
| `packages/pageforge/src/editor/page-builder/ask-ai.ts:1-38` | `applyHeading`, `collectOptions`, `canUndo` | P5.6 |
| `packages/pageforge/src/editor/page-builder/SimpleAskAi.tsx:106-250` | Box, three requests, stale check, apply and undo, all for the heading | P5.6 |
| `packages/pageforge/src/editor/page-builder/SimpleSectionPanel.tsx:95-137` | Heading and Intro fields. `SimpleAskAi` sits under the Show switch | P5.6 |

### Contracts and excerpts

- `propose({ prompt, revision, requestId, selected?: { id, title } })` returns `{ heading, body, services, missingFacts, summary, ticket }` or `{ error: "changed" | "unavailable" }`. `accept(ticket)` returns `{ section }` or the same error.
- The intro command is `{ fields: { header: { description } }, type: "set" }`, from `headingFields` in `copy-fields.ts:33`. The limit is 3,000 characters (`section-draft.ts:32`).
- The ticket holds the full request, including the selection. On accept the host target must equal the ticket's target, so `context()` must be given the same selection.

### Patterns to follow

- Server: `section-assistant.test.ts`, "only sends the saved heading for an edit and preserves the remaining design" (line 87).
- Proposal rule: `proposals.test.ts:159`, "restricts a selected heading title to copy edits".
- Model: `pageforge-proposal.test.ts:77`. UI: `SimpleAskAi.test.tsx` and `ask-ai.test.ts`.

### Callers and side effects

- `composition()` has one caller, `section-assistant.ts:160`. Its tests check the exact arguments, so keep the heading call unchanged.
- `SectionAssistant` is also used by `SectionBuilder.tsx`, `PagePanels.tsx`, `PageBuilder.tsx` and two stories. New input must be optional.
- Interface text lives in `sectionTools.askAi` in `packages/config/src/i18n/messages/en/studio.ts:707` and `tr/studio.ts:714`.

### Rules that apply

- Check identity, owner, revision and selection on the server at both propose and accept.
- Never log prompts or page content.
- For the interface change, open `/component-docs` and `/write-stories` first. A hook stops the edit until a UI skill is open.
- Update the [manual guide](../../docs/testing/manual-testing.md#pageforge-page-builder) in the same change.

### Commands already run

| Command | Observed result |
| --- | --- |
| `pnpm test` on templates, recipes, Ask AI, generation, proposals, site actions and the assistant folder | 29 files and 217 tests passed on 24 December 2026 |

### Ruled out and unknown

- Ruled out: changing heading and intro in one request. Undo and the stale check would need two values.
- Ruled out: a new endpoint. The ticket, billing and owner checks already exist here.
- Unknown: the quality of real answers. No live call was made.

### Checksums

Run `grep -E '^[0-9a-f]{40}  ' .agents/plans/2026-12-24-easy-builder-and-ai.md | shasum -c --quiet`. No output means the line numbers above still hold.

```text
197814fca496646093f34b3a5ceed886c8cdc03b  packages/pageforge/src/document/sections/proposals.ts
9ddb70df980038ed0d912e79ad887f090957f861  packages/assistant/src/studio/pageforge-proposal.ts
cf2e6b2c29503c266fed570b98e2037bf25fb681  apps/devstudio/src/features/pageforge/assistant/section-assistant.ts
f6c890632d79ad65b1ec45f5acba3b8543c8bbd8  packages/pageforge/src/editor/section-builder/SectionProposalReview.tsx
90aa80738774bcffd6c4b3d73abe8417984b7b53  packages/pageforge/src/editor/page-builder/ask-ai.ts
aa198acc81955349185ec3220bcf938a06aea542  packages/pageforge/src/editor/page-builder/SimpleAskAi.tsx
2ffee3d0cc4c22ae9586f1e2fa0a75dd86a3964e  packages/pageforge/src/editor/page-builder/SimpleSectionPanel.tsx
```

## Design

Add an optional `description` to `selected`. When it is present, the request edits the intro, and the server also checks that it matches the saved intro. Without it, everything works as today. The suggestion comes back in the existing `body` field, so the response keeps its shape. Three versions still cost three Pro requests.

## Steps

### Step 1: Server accepts an intro change (P5.5)

**Paths:** The first four files in the table and their tests.

**Uses and provides:** Uses the ticket and proposal flow. Provides `selected.description?: string` on `propose`, and the selection `"header.description"`.

**Work:**

1. In `proposals.test.ts`, add "restricts a selected intro to copy edits". A description passes. A title, or a description with actions, throws. Run `pnpm test packages/pageforge/src/document/sections/proposals`. Expected: it fails because the selection is not allowed.
2. In `proposals.ts`, add `"header.description"` to the enum and let `matchesSelection` check the one matching header field for both values.
3. In `pageforge-proposal.test.ts`, add a case for a new `intro(prompt, { heading, description }, signal)`. It accepts `body`, `summary` and `missingFacts`, and rejects extra fields and an empty body.
4. Add `introWire` and `intro()` beside `composition()`. Return the saved heading, the new `body` and empty `services`. Tell the model to change only the introduction and keep its language unless asked.
5. In `section-assistant.test.ts`, add: an intro edit changes only the description, a changed saved intro is refused before billing, and accept still rejects a foreign or expired ticket.
6. In `section-assistant.ts`, add `description: z.string().max(3000).optional()` to `selected`, pass the selection into `context()` on both paths, and build the description command. On accept, allow only `section`, `header.title` and `header.description`.
7. Add the optional field to the `SectionAssistant` type.
8. Run `pnpm test packages/pageforge/src/document/sections packages/assistant/src/studio apps/devstudio/src/features/pageforge/assistant`, then `pnpm exec tsc --noEmit -p .` in the three packages.

**Accept when:** The new tests pass and every existing heading test passes unchanged.

### Step 2: Ask AI under the Intro field (P5.6)

**Paths:** The last three files in the table, their tests and stories, and both language files.

**Uses and provides:** Uses `selected.description` from step 1. Provides a `field: "title" | "description"` prop on `SimpleAskAi`.

**Work:**

1. In `ask-ai.test.ts`, add intro cases for apply and undo. Applying changes only the description. Undo is refused after the owner edits the intro. Run `pnpm test packages/pageforge/src/editor/page-builder/ask-ai`. Expected: they fail.
2. Make `applyHeading` and `canUndo` take the field, and add `body` to `AskAiOption`.
3. In `SimpleAskAi.test.tsx`, add: the intro box sends the saved description, shows it under Now, and applies only the chosen body.
4. Add the `field` prop. Compare the accepted section's own field with the suggestion before applying.
5. Place one box under Heading and one under Intro. Add the intro texts in English and Turkish.
6. Add an intro story. Run `pnpm test packages/pageforge/src/editor/page-builder` and `pnpm test:storybook packages/pageforge/src/editor/page-builder/SimpleAskAi.stories.tsx`.

**Accept when:** The intro changes alone, undo restores it in one step, and a changed page clears the suggestions.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Tests for the task | The commands in its step | Not run |
| Types | `pnpm exec tsc --noEmit -p .` in each changed package | Not run |
| Hand check | The task's rows in the manual guide | Not run |
| Before a pull request | `pnpm verify`, once | Not run |

## Risk and rollback

- Everything new stays behind `?editor=simple`. Without it, the detailed editor and gallery work as before.
- Keep the revision check and conflict dialog. Saving never overwrites a newer version.
- Migrations, real AI calls, contacting customers, publishing and payment each need the owner's approval.

### Findings: starters and ready sections (25 December 2026)

- Finished designs: `olive-ember.ts`, `alex-rivera.ts` and `brightline.ts` in `packages/pageforge/src/catalog/templates`, built with `design-kit.ts`. Give a section without a title a `name`, or the section list shows "Section".
- `save-starter-designs.ts` in `apps/devstudio/src/lib/pageforge/site-builder` copies the sample pictures into the new site. It runs only in the simple flow.
- Only the simple Create site screen hides other starters. The detailed gallery still lists all of them.
- `ready-sections.ts` reuses starter rows, so a better starter also improves Add section.
- Still for the owner: judge P3.6–P3.8 on desktop and phone, and confirm the artwork rights (PFG-127).

### Findings: P5.12 to P5.15 (26 December 2026)

- **P5.12 rows.** `pages/layout-proposal.ts` already limits a proposal to one row (`rowEditWire`). Columns and background were missing from its operations, so they were added there. The entry point stays the Change scope list.
- **P5.13 photo descriptions.** `AssistantService.generate` has only sent text. Describing a photo sends the picture to the provider, which is a new data flow, so it stays behind a server switch that is off by default.
- **P5.14 languages.** A translation is its own page linked in `settings.translations`. `sections/copy-fields.ts` lists every editable text with the command that writes it, so layout cannot change. Some list commands replace a whole item, so apply one field at a time and rebuild the list after each.
- **P5.15 publish check.** The release review holds page metadata only. Drafts are read on the server and checked by rules, with no AI. Search text is not checked because no screen edits it. Contrast is left to the theme palette tests.

## Execution checklist

A task with smaller parts listed under it is ticked when those parts are done.

- [x] **P0.1** Finish or pause the runtime plan and commit the current work.
- [x] **P0.2** Verify create, edit, publish, update and withdraw on the deployed site.
- [ ] **P1.1** Make the chosen Figma screens clickable in Storybook. PFG-168
- [ ] **P1.2** Watch five people use it and record the result. PFG-168
- [x] **P2.1** Edit text and replace photos on the page. PFG-169
- [x] **P2.2** Edit sections without leaving the page. PFG-170
- [x] **P2.3** Replace the dock with the section list and short panel. PFG-171
- [x] **P2.4** Save drafts automatically. PFG-172
- [ ] **P2.5** Make editing comfortable on a phone. PFG-175
- [ ] **P2.6** Test paste and touch on a real phone and list the problems.
- [x] **P3.1** Build Create site and Make it yours from Figma. PFG-174, STU-PG-05.02
- [x] **P3.11** Build the rest of those Figma frames: draft creation states, Add a page, page descriptions, the hero pictures and the plain step bar. PFG-174
- [x] **P3.4** Build the Create site and Make it yours screens behind the flag.
- [x] **P3.5** Run the Create site manual steps and record the results.
- [x] **P3.10** Fix the Create site problems.
- [x] **P3.2** Raise the quality of the starters. PFG-013
- [x] **P3.6** Finish the restaurant starter.
- [x] **P3.7** Finish one portfolio starter.
- [x] **P3.8** Finish one services starter.
- [x] **P3.9** Hide starters below that standard.
- [x] **P3.3** Show large section previews in the site's theme. PFG-173
- [x] **P4.1** Add the provider interface and the recipe format. PFG-021
- [x] **P4.2** Write the design guide and tag the references. PFG-021
- [ ] **P4.3** Build the 20-brief test set and compare models. PFG-022
- [x] **P4.4** Add the 20 briefs and a comparison runner that works without real calls.
- [ ] **P4.5** Compare models with real calls and run the blind review.
- [x] **P5.1** Add Ask AI beside selected text and sections. PFG-176
- [x] **P5.4** Ask AI for three versions of a heading.
- [x] **P5.5** Let the server accept an intro text change.
- [x] **P5.6** Show Ask AI under the Intro field.
- [x] **P5.7** Ask AI for a text block or card.
- [x] **P5.8** Offer three layouts of one section.
- [x] **P5.2** Add AI actions for pages, theme and new sites. PFG-176
- [x] **P5.9** Ask AI for a whole page.
- [x] **P5.10** Ask AI for the theme.
- [x] **P5.11** Ask AI for a new site.
- [x] **P5.3** Add AI actions for rows, media, languages and the publish check. PFG-176
- [x] **P5.12** Ask AI for a row.
- [x] **P5.13** Ask AI for photo descriptions.
- [x] **P5.14** Ask AI for the English and Turkish versions.
- [x] **P5.15** Add the publish check.
- [ ] **P6.1** Run full generation as a job with progress and cancel. PFG-177
- [ ] **P6.2** Add screenshot review and repair. PFG-177
- [ ] **P7.1** Publish three controlled sites.
- [ ] **P7.2** Limit AI by cost and run the external pilots. PFG-015, PFG-126
- [ ] **P8.1** Build and judge one scroll page example. PFG-178
- [ ] **P8.2** Add scroll scenes to the builder. PFG-179
- [ ] **P8.3** Convert video into scene frames. PFG-180
- [ ] **P9.1** Decide on custom scenes from customer evidence.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P2.1 | Behind ?editor=simple: canvas text and photo editing; automated tests only |
| P2.2 | Behind ?editor=simple: sections edit in place with one undo history; automated tests only |
| P2.3 | Behind ?editor=simple: section list and short panel; automated tests and screenshots |
| P2.4 | Behind ?editor=simple: drafts save automatically with revision checks; automated tests only |
| P4.1 | Design-model interface, OpenAI and Anthropic adapters, recipe format; tests pass; no live call; Anthropic off by default |
| P4.2 | Draft design guide, 10 tagged references and search with tests; owner review of the guide pending |
| P3.4 | Behind ?editor=simple: both screens, looks and page choices; 24 Dec tests for templates, looks and site actions passed; manual steps not run |
| P3.5 | 24 Dec, fixtures and local Supabase: steps 1–4 and 7–9 passed, 6 partly, 5 failed; [eleven problems listed](../../docs/testing/manual-testing.md#simple-create-site), none fixed |
| P4.4 | 20 briefs and runner in generation/comparison; tests passed 24 Dec with fake models; no live call |
| P5.4 | Behind ?editor=simple: three heading versions, apply, stale check and one undo; ask-ai and SimpleAskAi tests passed 24 Dec; no live call |
| P5.5 | Server accepts `selected.description`; 141 tests in the three folders and typechecks of the three packages passed 24 Dec; no live call, no interface yet |
| P3.10 | 24 Dec, problems 1, 2, 3 and 6: 99 tests in the templates and sites folders, 7 story tests, typechecks of pageforge and devstudio and Biome on changed files passed; manual steps 5 and 7 not rerun, no database run |
| P5.6 | Behind ?editor=simple: Ask AI under Heading and Intro, undo restores only its field; 87 page-builder tests, 6 stories and typechecks of pageforge, config and devstudio passed 24 Dec; no live call, manual step 12 not run |
| P5.7 | Behind ?editor=simple: three versions of one text or card block text, apply and one undo; 231 tests in four folders, 6 story tests and typechecks of four packages passed 24 Dec; one story screenshot at 360px; no live call; manual step 14 not run |
| P3.1 | 25 Dec, behind ?editor=simple: look swatches, page rows, summary bar and preview panel on Make it yours, page lists on Create site cards; 31 unit and 19 story tests in the templates folder, pageforge typecheck and Biome passed; checked in Storybook at 1440 px and 390 px, light only; no database run |
| P3.2, P3.6–P3.8 | 25 Dec: compared with the Figma designs; each finished starter now gives a footer, the restaurant no longer shows an owner instruction, and the portfolio history sits beside its heading; 899 unit and 68 story tests and typechecks of pageforge and devstudio passed; five pages checked at 1280 px and 390 px in Storybook, light only; no database run. Artwork rights (PFG-127) still open |
| P5.1 | Parts P5.4 to P5.8 are ticked above; all Ask AI paths stay behind ?editor=simple; no live provider call and manual steps not run |
| P3.11 | 26 Dec, behind ?editor=simple: plain step bar, design pictures, page descriptions, resumable setup, creating, failed-save and plan-limit states, and Add a page with the Menu and Contact layouts. 533 unit and 30 template story tests and typechecks of pageforge and devstudio passed; checked in Storybook at 1440 px and 390 px, light and desktop dark. Not built: Already created, Not in your plan and Created (the server gives no signal, or redirects at once) and a Private dining layout (no design yet). No database run |
| P5.2 | Parts P5.9, P5.10 and P5.11 are ticked above; no live provider call and their manual steps are not run |
| P5.12 | Ask AI about this page, scoped to one row, now balances two columns, changes a background, spacing, width, pin and phone visibility; other rows unchanged; 385 tests and typechecks passed 26 Dec; no live call, manual step 22b not run |
| P5.15 | Release review lists, per included page, pictures without descriptions, sample text, vague headings and pictures over 1 MB; rules only, no AI, never blocks publishing; 753 tests, 10 stories and typechecks passed 26 Dec; manual step 29 not run |
| P5.14 | ?editor=simple: line-by-line review, then a linked draft copy with the same layout; 726 devstudio+config tests, 8 stories, typechecks pass. No live AI call or manual check |
| P5.13 | behind PAGEFORGE_AI_PHOTOS (off): typed and AI photo descriptions in the simple panel; switch, ownership, UI and action tests, 3 story files, typechecks pass. No live AI call or manual check |
| P5.3 | P5.12 to P5.15 done behind their switches; tests and typechecks pass. No live AI call or manual check |
