# Manual testing

> For a feature review, read the [shared prerequisites](#before-you-start) and its checklist below. The [section-read command](../README.md#current-studio-workflows) returns one complete checklist with its recorded evidence. Record manual and automated results separately.

## Contents

- [Visitor theme, mouse glow, account saving and notification bell](#shared-visitor-theme)
- [UI component families and section imports](#ui-component-families)
- [Mystudio shared UI migration](#mystudio-shared-ui-migration), including portfolio access, reviews, sign-in, theme switching, the UI foundation and standalone controls
- [UI typography](#ui-typography)
- [Design Library pilot, mobile Cover, sidebar focus, component styles, motion and scoped themes](#ui-design-library-pilot)
- [Storybook checks, artwork and grouped variant galleries](#ui-storybook-qa)
- [Shared foundation and component styles](#shared-foundation-and-component-styles)
- [UI Figma visual parity and custom shadows](#ui-figma-visual-parity)
- [UI theme scopes and motion](#ui-foundations)
- [UI actions, toggles, segmented controls and unified Button](#ui-actions)
- [UI cards](#ui-cards)
- [UI displays, SitePreview, Steps, Appearance navigation, palette tiles, surface shadows, Media, and carousel interaction](#ui-displays)
- [UI editors, appearance search, reset and orbit preview, sources, site previews and scoped effects](#ui-editors)
- [UI feedback, Toast, and loading states](#ui-feedback)
- [UI forms, interaction and motion](#ui-forms) · [Calendar](#calendar-picker-and-schedule)
- [UI overlays](#ui-overlays)
- [UI interactions, keyboard focus, feedback colors and mobile theme checks](#ui-interaction-and-theme-review)
- [Shared UI chat, stopping generation, compact conversation, welcome, guide and starters](#ui-chat)
- [UI socials and long activity titles on phones](#ui-socials)
- [UI layout and editor toolbar status icons](#ui-layout)
- [Surface effects, background motion, gradient headings and marquee](#ui-surface-effects)
- [UI icons](#ui-icons)
- [UI scroll process](#ui-scroll-process)
- [UI navigator](#ui-navigator)
- [Pointer depth, scroll unveil, counter, typed phrases, paper burst and glint headings](#ui-motion-effects)
- [UI scroll effects](#ui-scroll-effects)
- [Scheduling and planning](#ui-planning)
- [Scheduling, Board scrolling, selection, focus after moves, creation and comments, week selection and public events](#ui-planning-interaction-and-theme-review)
- [UI navigation, WizardStepper and sidebar controls](#ui-navigation)
- [Manual feature testing](#index)
- [Authentication, billing and assistant request limits](#request-limits)
- [Agent Companion, 60 px Studio launcher, neutral appearance, activity across tabs, guest chat, daily Free limits and reviewed Pro edits on saved designs](#agent-companion)
- [Portfolio feedback — task 20](#ai-feedback)
- [Saved private and published public AI knowledge](#ai-knowledge)
- [AI change review, apply and undo — task 17](#ai-review)
- [Focused writing alternatives — task 18](#ai-writing)
- [Interface themes, color mode, portfolio swatches, stored preferences and document shell](#appearance)
- [Draft pages, looks and appearance inspectors](#ui-customizers-review-checks)
- [Assistant chat, proposal review and companion guides](#assistant-package)
- [Assistant token budgeting](#assistant-token-budget)
- [Public policies and Google consent branding](#auth-policies)
- [Password submission, sign-in and workspace access](#authentication)
- [Layered backgrounds and spotlight](#background-layers)
- [Sandbox billing, plan refresh, assignment and allowances](#billing)
- [Built-in sections, item selection and order](#built-in-sections)
- [Workspace catalogs, lookup examples and check mode](#catalog-generation)
- [Import ChatGPT job research into Job Hunter](#chatgpt-job-import)
- [Fresh Next.js build and CI regression — task 04 support](#ci-build)
- [Companion feature guide and progress](#companion-feature-guide)
- [Completion checklist — task 06](#completion)
- [Curated profession presets — task 12](#curated-templates)
- [Custom section catalog and rich compositions](#custom-sections)
- [Consent and reviewed CV import](#cv-import)
- [PDF settings and ATS layouts — task 27](#cv-layouts)
- [Private CV versions — task 25](#cv-versions)
- [App deployment routing and free Actions — manual testing](#deployments)
- [Design system consistency](#design-system-consistency)
- [Design values in DESIGN.md](#design-values)
- [Design skills](#design-skills)
- [Figma release comparison](#figma-release-comparison)
- [Browser recovery, failed save and conflicts — task 08](#draft-recovery)
- [Studio editor header, appearance, sections and footer](#editor-presentation)
- [PageForge portfolio editor, layout and PDF settings](#editor-workspace)
- [Editor panels and revision loading](#ui-editors-review-checks)
- [Application environment modules — manual testing](#environment-modules)
- [Server-rendered fictional portfolios and images](#examples)
- [Featured engineer portfolio and hero variants](#featured-portfolio)
- [Fitness assistant](#fitness-assistants)
- [Fitness login and saved workspace compatibility](#fitness-login)
- [Fitness shared controls and notifications](#fitness-shared-ui)
- [Fitness task plans — manual testing](#fitness-task-plans)
- [My Fitness Studio workspaces and shared UI](#fitness-workspaces)
- [Google profile import and field review](#google-import)
- [Platform and Studio page layouts and header glow](#page-layouts)
- [Homepage (V12) with PageForge entry, examples, theme preview, deferred section library, gallery and FAQ](#home)
- [English and Turkish interface (homepage, login and custom routes)](#i18n)
- [Reviewed job-specific CV drafts — task 26](#job-cv)
- [Job Hunter manual testing](#job-hunter)
- [Independent website and CV languages](#language)
- [LinkedIn job-alert imports](#linkedin-job-alerts)
- [PageForge section catalog and live previews](#live-section-preview)
- [Local development setup and test login](#local-development)
- [Managed portfolio creation, layout and transfer](#managed-portfolios)
- [Published portfolio layouts and appearance in PageForge](#published-portfolio-layouts-in-pageforge)
- [Hero media, cinematic backgrounds, YouTube and curated social cards](#media)
- [My Calendar, task editing and Month, Week and Day drag-to-reschedule](#my-calendar)
- [Planning board and availability window](#ui-planning-review-checks)
- [Notifications and PWA — manual testing](#notifications)
- [MyDevPortfolio authoring and Studio compatibility](#mydevportfolio)
- [Guided portfolio onboarding](#onboarding)
- [Independent website/CV fields — task 28](#output-fields)
- [Mystudio full-page compositions](#page-compositions)
- [PageForge assistant requests and review](#pageforge-assistant)
- [PageForge starter gallery, single-page and multi-page setup](#pageforge-block-templates)
- [Simple editor: Create site and Make it yours (trial, ?editor=simple)](#simple-create-site)
- [PageForge Editorial Portfolio starter](#pageforge-editorial-portfolio)
- [PageForge site and page workflow, private drafts, layout, motion, languages, addresses and publication](#pageforge-site-page-builder)
- [PageForge Site Builder, Page Builder, save retries, layout and section visibility](#pageforge-builder)
- [Page Builder preview device and appearance](#ui-layout-review-checks)
- [PageForge collections, preview bindings and filtered redirects](#pageforge-collections)
- [PageForge custom domains](#pageforge-domains)
- [PageForge platform expansion decisions](#pageforge-expansion)
- [PageForge foundation, mobile composition, compatible previews and unreadable releases](#pageforge-foundation)
- [PageForge template pilot and rollout](#pageforge-pilot)
- [MyStudio Figma page parity](#mystudio-page-parity)
- [PageForge publication, hidden link targets, starter retries and images](#pageforge-release)
- [Studio routing, handle isolation, app pages and public site checks](#pageforge-studio-routing)
- [PageForge transfers, reviewed page changes, images, collections and archived pages](#pageforge-transfer)
- [Password-protected access — task 15](#password-access)
- [Platform palette, controls, status colors and Milky Way artwork](#platform-appearance)
- [Portfolio blocks and Sections settings](#portfolio-blocks)
- [Portfolio referral reviews](#portfolio-reviews)
- [Profile dropdown and embedded panel](#profile-menu)
- [Quick Links, Site Header, SearchBar and Profile Menu](#ui-navigation-review-checks)
- [Shared Link](#shared-link)
- [Separate draft save, review, publish and withdraw — task 07](#publication)
- [Agent skill validation and safe fixes](#skill-validation)
- [Generated agent instructions — manual testing](#agent-instructions)
- [Unified repository lookup — manual testing](#repository-lookup)
- [Staged checks, verification, CI and the PR health report](#repository-verification)
- [Private responsive preview — task 11](#responsive-preview)
- [Private saved revision history — task 10](#revision-history)
- [App route colocation — manual testing](#route-colocation)
- [Reviewed scheduled publication — task 16](#scheduled-publication)
- [Page section rail and hover previews](#section-navigation)
- [Services Section Library pilot](#section-library-services)
- [PageForge row moves, combining columns, full-width heroes, spacing, headings and release checks](#pageforge-grouped-layout)
- [PageForge live builders, Home and About isolation, draft recovery, collection layouts and bindings, device visibility, site theme inheritance, per-setting resets, section catalog, Select menus, non-modal drawers, preview cards, resizing, canvas actions and publishing](#pageforge-page-builder)
- [Section Builder, blank sections, page renames, undo limits, card anchors, timelines, role filters, chapters, portfolio navigation and 189 templates](#pageforge-section-authoring)
- [PageForge Section Builder, four saved presets, selection effects, local drafts and component customizers](#pageforge-services-composition)
- [Features Bento and Walkthrough](#section-library-features)
- [Section Library and PageForge examples](#section-library-layouts)
- [Private section templates and reviewed JSON import/export](#section-templates)
- [Published branding, metadata and private/missing responses](#seo)
- [Shared buttons](#shared-buttons)
- [Destructive buttons and compact CTA sizing](#ui-actions-review-checks)
- [Actions selection and CTA](#actions-selection-and-cta)
- [Shared environment validation](#shared-environment)
- [Shared public footer and saved portfolio links](#shared-footer)
- [CLI safety, Changesets verification, npm releases and workspace cleanup](#shared-tooling)
- [Shared UI review inventory](#shared-ui-inventory)
- [Banner tones, status labels and avatar fallback](#ui-feedback-review-checks)
- [Socials threads, composer and notification preferences](#ui-socials-review-checks)
- [Figma UI library reconciliation](#figma-ui-library-reconciliation)
- [Shared Typography and headings](#shared-typography-headings)
- [Forms library implementation](#forms-library-implementation)
- [Themed form error copy](#ui-forms-review-checks)
- [Shared UI review plan](#shared-ui-review-plan)
- [Shared UI styles](#shared-ui-styles)
- [Shared controls, Breadcrumb, Card types, tooltips and homepage motion](#shared-ui)
- [Cards disclosure and hover media](#ui-cards-review-checks)
- [Overlay sizing, names and return focus](#ui-overlays-review-checks)
- [CodeBlock overflow and FeatureMasonry](#ui-displays-review-checks)
- [Storybook section and Studio previews](#storybook-previews)
- [Fullscreen Studio chat and provider failure/streaming behavior](#studio-chat)
- [Chat composer rows, shimmer and message metadata](#ui-chat-review-checks)
- [Feature name — manual testing](#template)
- [Testimonial reviews](#testimonial-reviews)
- [Trello boards and creation feedback](#trello)
- [Shared UI replacements](#shared-ui-replacements)
- [Draft undo/redo and reorder focus — task 09](#undo-redo)
- [Public/unlisted discovery — partial task 15](#unlisted)
- [Retained username redirects — task 14](#username-redirects)
- [Full-page visitor chat, access and published sources — task 21](#visitor-chat)
- [Drag-and-drop portfolio layout](#visual-portfolio-order)

---

## index

**Manual feature testing**

Local tooling: [Local development, Turbopack, and test login](#local-development). OAuth: [Studio Google sign-in](#authentication).

Shared feature ownership: [Assistant, chat, companion and portfolio migration](#assistant-package).

Route structure: [App route colocation](#route-colocation).

See [workspace catalog generation and lookup](#catalog-generation) for local checks.

Workspace tooling includes [CLI safety, Changesets verification, npm releases and workspace cleanup](#shared-tooling), [Generated agent instructions](#agent-instructions), [Skill validation](#skill-validation), [Repository lookup](#repository-lookup) and [Repository verification commands and CI](#repository-verification).

Storybook tooling: [Storybook title rewriting](#storybook-title-rewriting).

This is the central manual acceptance-test catalog for work implemented in this project/chat. Each feature section records prerequisites, numbered steps, clickable URLs, route paths, expected results and a place to record actual evidence. The contents list links to every section.

### Before you start

- Use the PR preview that contains the feature and a disposable confirmed account with fictional content. Production-shaped links below are navigation examples, not evidence of deployment or instructions to edit a real portfolio. Replace their hostname with the matching preview; keep the route path.
- Create a second owner account and a signed-out browser for access checks. Managed flows additionally need an authorized test manager and eligible confirmed recipient. Never use production records to exercise conflicts, withdrawal, transfer or deletion.
- Apply required migrations only through the normal reviewed process in a disposable environment. Publication/history/private-CV/alias/unlisted features need their corresponding migrations. Prepared migrations have not been applied to production by this work. Consult each linked guide before testing.
- Optional live OpenAI/Redis/OAuth/Stripe checks need their documented test configuration. AI requests can consume allowance; payments must use Stripe test mode. Local Playwright fixtures simulate these providers and do not prove real-provider behavior.
- Test desktop and phone widths, keyboard focus, light/dark, selected fonts/accents, long/empty/error states and reduced motion where relevant. Use the same feature route for editor tabs; do not invent URLs for tabs.
- **Save changes / Save draft is private saving.** Review publication and Confirm publication are separate. Template-library and CV-version saves are also separate from canonical profile saving. Older deployed versions may differ; test the matching commit.
- For every run record environment URL, commit/PR, tester, date, account role, prerequisites, actual outcome and screenshot/trace or safe error evidence. Start as **Not run**, then use **Pass**, **Fail** or **Blocked** with a reason. Do not record credentials, tokens or real private portfolio content.
- All feature rows start **Not run**. Previously passing automated tests or GitHub CI do not turn these manual checklists into completed manual runs. Live deployment/provider verification stays separate.

For local fixture setup and commands, see [testing and verification](../testing.md). Local Storybook starts with `pnpm --filter storybook-app storybook` at [localhost:6006](http://localhost:6006/), path `/`.

Deployment tooling covers app routing, non-blocking Code Quality, and free Actions. [App deployment guide](#deployments)

### Feature guides

| Feature | Scope/status | Manual steps |
| --- | --- | --- |
| Authentication, billing and assistant limits | Local fixtures and optional sandbox providers | [Open guide](#request-limits) |
| Public policies and Google consent branding | Public English/Turkish policies and login/footer links; Google Cloud configuration pending | [Open guide](#auth-policies) |
| Design system typography and Figma reconciliation | Local code and native Figma evidence; runtime browser checks blocked | [Open guide](#design-system-consistency) |
| LinkedIn job-alert imports | Local follow-up; live email relay verification pending | [Open guide](#linkedin-job-alerts) |
| Profile menu | Signed-in workspace navigation, borderless rows and focus states | [Open guide](#profile-menu) |
| Shared environment validation | Centralized app and package configuration | [Open guide](#shared-environment) |
| Job Hunter | Saved searches and application updates use Server Actions. Discovery and delivery use the scheduler. | [Open guide](#job-hunter) |
| ChatGPT job-research import | Manual paste into Job Hunter with Server Actions for preview and confirmation | [Open guide](#chatgpt-job-import) |
| Trello boards | Optional administrator integration; live provider verification pending | [Open guide](#trello) |
| My Calendar | Private Studio tasks and shared Fitness views; live Google verification pending | [Open guide](#my-calendar) |
| V12 homepage: PageForge entry, hero artwork, example carousel, feature card reveals, theme preview and section explorer | Implemented locally; preview pending | [Open guide](#home) |
| English and Turkish interface (homepage, login, Studio account language) | Homepage and account language picker implemented | [Open guide](#i18n) |
| Server-rendered fictional portfolios and images | Includes carousel autoplay and the transition into Studio Assistant | [Open guide](#examples) |
| Published portfolio layouts and appearance | Saved color mode, system changes and visitor overrides | [Open guide](#published-portfolio-layouts-in-pageforge) |
| Curated profession presets — task 12 | Implemented | [Open guide](#curated-templates) |
| Appearance picker, portfolio swatches, fonts, tokens and stored preferences | Shared themes available locally. Check saved choices separately. | [Open guide](#appearance) |
| Winter and Royal Indigo | Check both modes, brand overrides, keyboard focus, feedback colors and mobile layout | [Open guide](#ui-interaction-and-theme-review) |
| Page section rail and hover previews | Implemented where the page has navigable sections | [Open guide](#section-navigation) |
| Shared controls, feedback, forms and layout | Implemented; flat Once-style surfaces; local Storybook required | [Open guide](#shared-ui) |
| Consolidated Media and carousel controls | Storybook fixtures for captions, video consent, slide position and autoplay | [Open guide](#ui-displays) |
| Consolidated Toast and feedback controls | Storybook fixtures for dismissal, selection and loading | [Open guide](#ui-feedback) |
| Background entrances | Storybook fixtures for theme and device motion preferences | [Open guide](#ui-surface-effects) |
| Forms library implementation | Local Storybook fixtures for the 20 approved masters | [Open guide](#forms-library-implementation) |
| Shared button variants, loading state and navigation presets | Storybook fixtures for native buttons, links and named actions | [Open guide](#shared-buttons) |
| Studio editor header, section hierarchy and footer | Implemented; verify at desktop and phone widths | [Open guide](#editor-presentation) |
| Shared public footer and portfolio editing | Homepage, portfolios and PageForge | [Open guide](#shared-footer) |
| Engineer portfolio and featured introduction | Section spacing, language cards, résumé preview, experience folders, and plain and framed heroes | [Open guide](#featured-portfolio) |
| Assistant companions | 60 px Studio launcher, saved sizes, guest guidance, account activity and reviewed edits to saved designs | [Open guide](#agent-companion) |
| Portfolio referral reviews | Owner-only moderation under the original portfolio username | [Guide](#portfolio-reviews) |
| Companion feature guides | Timed contextual tips, feature catalogs, and private completion progress | [Guide](#companion-feature-guide) |
| Full-page compositions and Storybook previews | Implemented for Mystudio screen families | [Open guide](#page-compositions) |
| PageForge draft contract and shared composition | Editor saves and conflict recovery through Server Actions | [Open guide](#pageforge-foundation) |
| PageForge site and page workflow | Create, customize, recover and publish a private site. Check access, motion backgrounds, presets, translations, AI proposals, imports and withdrawal. | [Open guide](#pageforge-site-page-builder) |
| PageForge private Site Builder and Page Builder | Optional configured workspace with saved owner previews | [Open guide](#pageforge-builder) |
| PageForge Studio routing and published languages | Site switching, title-only drafts, claims, translated URLs and collections | [Open guide](#pageforge-studio-routing) |
| PageForge releases, starter templates, and image approval | Optional configured private pilot with signed-out release routes | [Open guide](#pageforge-release) |
| PageForge starter pilot, limits, and rollout | Optional pilot with billing-backed allocation and operator controls | [Open guide](#pageforge-pilot) |
| MyStudio Figma page parity | Unavailable public pages and starter live preview | [Open guide](#mystudio-page-parity) |
| PageForge starter gallery, single-page and multi-page setup | Apply shared starters, clone and transfer drafts, edit lists and approve gallery images | [Open guide](#pageforge-block-templates) |
| Simple editor: Create site and Make it yours | Behind `?editor=simple` only: describe or pick a design, choose a look and pages, create a private draft, resume an unfinished setup, add a ready page | [Open guide](#simple-create-site) |
| PageForge collections | Owner authoring, release projections and public index and detail routes | [Open guide](#pageforge-collections) |
| PageForge import and export | Private site copies with saved designs, images and collections | [Open guide](#pageforge-transfer) |
| PageForge assistant | Metered proposal generation and explicit approval through a Server Action | [Open guide](#pageforge-assistant) |
| PageForge custom domains | Premium domain ownership, public routing and hosted fallback | [Open guide](#pageforge-domains) |
| PageForge platform expansion | Pilot evidence, cost scenarios and independent acceptance criteria for integrations | [Open guide](#pageforge-expansion) |
| Password submission, sign-in and workspace access | Implemented. Live OAuth requires provider configuration. | [Open guide](#authentication) |
| MyDevPortfolio authoring and Studio compatibility | Separate app with local fixtures and optional provider checks | [Open guide](#mydevportfolio) |
| Guided portfolio setup, CV import and section-by-section details | Implemented | [Open guide](#onboarding) |
| Completion checklist — task 06 | Implemented | [Open guide](#completion) |
| Draft undo/redo and reorder focus — task 09 | Implemented | [Open guide](#undo-redo) |
| Browser recovery, failed save and conflicts — task 08 | Implemented for the main editor | [Open guide](#draft-recovery) |
| Portfolio editor, collapsible sidebar and save status footer | Implemented locally; deployed verification pending | [Open guide](#editor-workspace) |
| Private responsive preview — task 11 | Implemented | [Open guide](#responsive-preview) |
| Drag-and-drop portfolio layout | Owner-only arrangement in the responsive draft preview | [Open guide](#visual-portfolio-order) |
| Built-in sections, item selection and order | Implemented | [Open guide](#built-in-sections) |
| Custom section catalog and rich compositions | Implemented | [Open guide](#custom-sections) |
| Storybook section and Studio previews | Implemented with fictional fixtures | [Open guide](#storybook-previews) |
| Shared UI styles, card layouts, hover previews and folders | Storybook checks for cards, tag effects, and folder peeks and reset | [Open guide](#shared-ui-styles) |
| Shared homepage and portfolio block styles, plus section editors | Local Storybook and fixture verification | [Open guide](#portfolio-blocks) |
| Shared live section previews | Home, managed creation and portfolio editor | [Open guide](#live-section-preview) |
| Services Section Library pilot | Local Stories and the shared section preview | [Open guide](#section-library-services) |
| PageForge group edits and full-width heroes | Move sections, preview a merge, undo and compare the saved draft with its release | [Open guide](#pageforge-grouped-layout) |
| PageForge Site Builder, Page Builder, Section Builder and publishing | Create a mixed page, refresh during section edits and check Done, Cancel, Undo, layout and themes on desktop and phone | [Open guide](#pageforge-page-builder) |
| Connected Section Builder | Start a blank section, edit and copy sections, review suggestions, rename saved pages, check unsaved changes, card anchors, role links, chapter controls and portfolio navigation | [Open guide](#pageforge-section-authoring) |
| PageForge Section Builder, selection effects, local drafts and component customizers | Compare editors, check fixed tool positions, dismiss drawers and switch directly between items, replace and crop photos, edit text, style cards, insert and resize sections | [Open guide](#pageforge-services-composition) |
| Features Bento and Walkthrough | Local Storybook and portfolio section editor | [Open guide](#section-library-features) |
| Section Library and PageForge examples | Local Storybook and portfolio section options | [Open guide](#section-library-layouts) |
| Private section templates and reviewed JSON import/export | Implemented; template storage must be migrated | [Open guide](#section-templates) |
| Independent website and CV languages | Implemented; authored text is not automatically translated | [Open guide](#language) |
| PDF settings and ATS layouts — task 27 | Implemented; ATS compatibility is not guaranteed | [Open guide](#cv-layouts) |
| Hero media, cinematic backgrounds, YouTube and curated social cards | Implemented; remote providers can be blocked | [Open guide](#media) |
| Consent and reviewed CV import | Optional configured integration | [Open guide](#cv-import) |
| Optional Google profile import | Optional configured integration | [Open guide](#google-import) |
| Saved private and published public AI knowledge | Implemented; inspection makes no model call | [Open guide](#ai-knowledge) |
| AI change review, apply and undo — task 17 | Optional configured integration | [Open guide](#ai-review) |
| Focused writing alternatives — task 18 | Optional configured integration | [Open guide](#ai-writing) |
| Portfolio feedback — task 20 | Optional configured integration | [Open guide](#ai-feedback) |
| Centered Studio and portfolio chat, provider failure and streaming | Implemented UI; provider access is optional | [Open guide](#studio-chat) |
| Fitness assistant, workouts and shopping | Optional provider and Redis setup | [Open guide](#fitness-assistants) |
| Assistant token budgeting and saved prompt composition | Implemented; hosted verification pending | [Open guide](#assistant-token-budget) |
| Full-page visitor chat, access and published sources — task 21 | Optional configured integration | [Open guide](#visitor-chat) |
| Sandbox billing, plan refresh, assignment and allowances | Sandbox integration; includes desktop and mobile appearance checks | [Open guide](#billing) |
| Managed temporary portfolios and transfer | Creation and transfer through Server Actions; administrator setup required | [Open guide](#managed-portfolios) |
| Private CV versions — task 25 | Implemented; private-CV-library migration required | [Open guide](#cv-versions) |
| Reviewed job-specific CV drafts — task 26 | Implemented; local keyword matching, no provider call | [Open guide](#job-cv) |
| Private saved revision history — task 10 | Implemented; history migration required; includes heading hierarchy check | [Open guide](#revision-history) |
| Independent website/CV fields — task 28 | Implemented; publication migration required for public payload checks | [Open guide](#output-fields) |
| Testimonial moderation in the profile editor | Original portfolio owner only; testimonial migration required | [Open guide](#testimonial-reviews) |
| Separate draft save, review, publish and withdraw — task 07 | Implemented; publication snapshot migration required | [Open guide](#publication) |
| Retained username redirects — task 14 | Implemented in PR #87 | [Open guide](#username-redirects) |
| Public/unlisted discovery — partial task 15 | Public/unlisted implemented in PR #87; protected flow locally verified, separate migration pending | [Open guide](#unlisted) |
| Published branding, metadata and private/missing responses | Implemented | [Open guide](#seo) |
| Fresh Next.js build and CI regression — task 04 support | Build fix shipped in PR #84; production verification is separate | [Open guide](#ci-build) |
| Agent skill validation | Check canonical skill files, previews, JSON and staged changes | [Open guide](#skill-validation) |
| Figma release comparison | Version selection, UI ownership, offline snapshots and failures | [Open guide](#figma-release-comparison) |
| Workspace catalogs | Package guidance, lookup examples and read-only checks | [Open guide](#catalog-generation) |
| Generated agent instructions | Preview, refresh and check the root guide and verify preservation of local rules | [Open guide](#agent-instructions) |
| Repository verification commands and CI | Staged checks, affected and full verification, CI and the advisory PR report. Hosted acceptance pending | [Open guide](#repository-verification) |
| Reviewed scheduled snapshots — task 16 | Implemented checkpoint; migration, worker credentials and recurring scheduler required; production unverified | [Open guide](#scheduled-publication) |

### Password access

[Password access guide](#password-access) covers owner review, password entry, signed visitor access, protected pages/CVs/generated images and revocation. Local database/API/unit and desktop/mobile flow checks passed. The separate password migration and hosted verification remain pending in PR #87.

### Work that must not be marked implemented

Password protection is not yet deployed; its separate migration remains pending in [PR #87](https://github.com/yusufyilmz/mystudio/pull/87). Unlisted content is accessible by link. Publication migrations and the native minute-level scheduler are now verified live, including successful cron runs; this does not prove a deployed user-created scheduled publication or password flow.

Other roadmap work without an implemented feature is not covered by a pretend test flow. Add a feature section and contents entry as each feature is implemented. See the [publication rules](../dev-studio/publication.md) for current behavior.

### Adding or changing a feature

Create or update its feature section and contents entry in this document in the same PR. Use [the guide template](#template). Include happy path, save/reload persistence, failure/retry/conflict and permission/public-private checks when applicable. Explain unavailable external setup and leave unexecuted results Not run. Link the section from the PR's per-feature test section.

### Fitness login compatibility

[Fitness login and saved workspace compatibility](#fitness-login): stored exercise/workout compatibility implemented; Google provider configuration and deployed acceptance remain pending.

[My Fitness Studio workspaces and shared UI](#fitness-workspaces) covers account isolation, the public demo, branding, and dashboard styling.

[Fitness task plans](#fitness-task-plans) covers the shared accent-gradient plan card, header actions, pagination, task drill-down, and desktop and mobile checks for Tasks.

[Fitness shared controls and notifications](#fitness-shared-ui) covers the task editor, weekly tabs, calendar, agenda button states, and reminder permission checks.

Environment configuration: [Application environment modules](#environment-modules).

---

## request-limits

**Authentication, billing and assistant limits**

Use the [shared prerequisites](#before-you-start) with disposable accounts, local Supabase, disposable counters, stubbed AI, Stripe and push delivery, and a published fictional portfolio. Run `pnpm dev:studio` locally. Use an isolated HTTPS preview for the cookie check. Never expose the local login shortcut through a tunnel.

Production and preview require Redis for request limits. Development and tests can use in-memory counters when both Redis settings are absent. On Vercel, the app uses a single validated `x-vercel-forwarded-for` address. Missing or invalid addresses and other hosts share a fallback bucket. People behind the same public address share client limits.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Login](http://localhost:3001/login) | `/login` | Enable the local shortcut with a disposable user and select **Continue as local test user**. | The development listener is bound to loopback. Only the test workspace opens. | Not run |
| 2 | [Login](http://localhost:3001/login) | `/login` | Sign in with a disposable password account on the HTTPS preview and reload. Inspect cookie attributes only. | The session persists and the auth cookies have the Secure attribute. | Not run |
| 3 | [Session](http://localhost:3001/api/auth/session) | `/api/auth/session` | With a stubbed sign-in provider, try the same test email six times within 15 minutes. Retry after expiry. | The sixth response matches invalid credentials and skips the provider. The next window allows a retry. The client cap is 20 per 15 minutes. | Not run |
| 4 | [Portfolio](http://localhost:3001/test-owner/access) | `/test-owner/access` | Use an incorrect fixture password up to the attempt limit, then retry after expiry. | The limit applies without issuing a grant. A correct password after expiry unlocks only this portfolio. | Not run |
| 5 | [Billing](http://localhost:3001/studio/billing) | `/studio/billing` | Use the checkout and portal controls on separate eligible fixtures. Repeat with the account limit reached. | At most one session starts at a time for an account. A throttled request returns 429 and makes no Stripe call. | Not run |
| 6 | [Pricing](http://localhost:3001/api/billing/pricing) | `/api/billing/pricing` | Refresh the price twice with different query strings on one server instance. | The same price is returned with one provider lookup during the five-minute cache window. | Not run |
| 7 | [Chat](http://localhost:3001/test-owner/chat) | `/test-owner/chat` | Start another conversation after reaching the test visitor limit. | Changing the conversation keeps the visitor limit in effect. A different address retains its own allowance. | Not run |
| 8 | [Studio chat](http://localhost:3001/studio/chat) | `/studio/chat` | Compare an exhausted Pro account, a rate-limited owner and an eligible owner requesting edits. | A refused reservation leaves the shared counter unchanged. A throttled owner keeps their Pro allowance. An eligible request produces a reviewable proposal. | Not run |
| 9 | [Studio chat](http://localhost:3001/studio/chat) | `/studio/chat` | Use a free fixture with ten failed attempts today and try another question. | The provider is skipped. Another free account can still ask a question. | Not run |
| 10 | [Editor](http://localhost:3001/test-owner/edit) | `/test-owner/edit` | Import a fictional CV with the account at its daily limit. | Extraction stops before calling the provider and the saved draft is unchanged. | Not run |
| 11 | [Fitness](http://localhost:3001/studio/fitness) | `/studio/fitness` | Enable notifications with a supported test subscription, then send a test notification. | The stub receives one request for the registered channel. Invalid channel paths are rejected before delivery. | Not run |

## simple-create-site

**Scope:** Trial screens behind `?editor=simple`. Without the parameter, `/studio/sites/new` and the template gallery stay as they are. Suggestions are a keyword match over the starter catalog; no AI or model call is made.

**Prerequisites:** A signed-in fixture builder at `http://localhost:3001` (`pnpm dev:studio` with local Supabase) or the Storybook stories listed below. Use fictional names only.

**Manual result:** Run on 24 December 2026 by Claude Code at `1a94455f7` with uncommitted header and footer edits from another session, at 1440 px and 390 px in Playwright Chromium. Run first against the Playwright fixtures, then steps 1–8 again against local Supabase (all 67 migrations) with disposable accounts. The second run used a temporary production build on port 3002 with `PAGEFORGE_BUILDER=true`, signed in through the dev server on 3001. Outcomes matched. Hosted site and real phone: **Not run**.

| Step | Route or story | Action | Expected | Result |
| --- | --- | --- | --- | --- |
| 1 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Open at 1440 px and 390 px. | A step indicator, the question, a describe box with Suggest a start and four chips, a blank-page form, six designs with real previews, and See all templates. No app pages block. | **Passed** at both widths. No horizontal scrolling. |
| 2 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Type “a menu for our restaurant” and press Suggest a start. Then type “zzzz” and press it again. | The first suggestion is Olive & Ember. The second shows “No design matches yet” and offers the blank page. | **Passed.** |
| 3 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Filter by Business, then Personal and creative, then All. | The buttons show their pressed state and the designs change with each filter. | **Passed.** |
| 4 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Enter “Seasonal menu” in the blank-page field and choose Create private draft. | The page editor opens with `?editor=simple` in the address and the draft is private. Retrying the same request does not create a second site. | **Passed.** A double click sent one request. Replaying it returned the same page and only one site existed. |
| 5 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Change the site name, choose Calm, switch Menu off and on, then choose Phone. | The preview updates its colours, device and pages. Home stays on and cannot be switched off. | **Failed.** Name, look, switches and locked Home respond. Problems 1–3. |
| 6 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Enter an unavailable handle such as `studio`, then a handle already in use. | The form keeps its values and shows the matching message. | **Partly passed.** Both keep the form values. The taken handle message is right, including for another account’s portfolio username. Problem 4. |
| 7 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Choose Create private draft with a valid handle. | The home page opens with `?editor=simple`. The chosen look is the site’s appearance. | **Passed.** Home opened with `?editor=simple` in the Calm colours. |
| 8 | [Gallery](http://localhost:3001/studio/sites/templates) | Open a design without the flag and choose Use. | The existing gallery and apply form appear with no look choice. | **Passed.** The apply form has no look choice. |
| 9 | [Storybook](http://localhost:6006/?path=/story/pageforge-src-editor-templates-createsitescreen--default) and [Make it yours](http://localhost:6006/?path=/story/pageforge-src-editor-templates-makeityours--default) | Open the stories and check the play results at 1440 px and 390 px. | Desktop and phone layouts fit without horizontal scrolling. | **Passed.** 9 story tests passed, and 9 stories had no horizontal scrolling at either width. |

**Finished starters.** Added on 25 December 2026. Create site now offers only Olive & Ember, Alex Rivera and Brightline Repairs. Step 1 above describes the earlier six designs.

| Step | Route or story | Action | Expected | Result |
| --- | --- | --- | --- | --- |
| 10 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Open the page and compare the designs. | Three designs with real previews: restaurant, portfolio and services. See all templates still lists every starter. | **Not run** |
| 11 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Create a private draft, open Home and Menu, then open the site's images. | Both pages look like the preview. The sample pictures are the site's own images and can be replaced. | **Not run** |
| 12 | [Starter designs](http://localhost:6006/?path=/story/pageforge-src-renderer-starterdesigns--restaurant-home) | Open the five stories at 1280 px and 390 px. | Every page looks finished and nothing scrolls sideways. | Screenshots checked on 25 December 2026. Not run by hand |
| 13 | [Sites](http://localhost:3001/studio/sites) | Open a site made from an older starter. | It opens and looks the same as before, apart from the shared style fixes. | **Not run** |

**Figma layout.** Changed on 25 December 2026. Make it yours now has look swatches, boxed page rows, a preview panel and a summary bar with Back and Create private draft.

| Step | Route or story | Action | Expected | Result |
| --- | --- | --- | --- | --- |
| 14 | [Make it yours](http://localhost:6006/?path=/story/pageforge-src-editor-templates-makeityours--default) | Open at 1440 px and 390 px. Choose a look, switch Menu off and change the site name. | The summary shows the name and page count. On a phone the bar sits between the form and the preview, with no sideways scroll. | Checked in Storybook on 25 December 2026, light mode only. |
| 15 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Compare the design cards. | Each card lists its pages, such as Home · Menu. | **Not run** in the app. Checked in Storybook. |
| 16 | [Starter designs](http://localhost:6006/?path=/story/pageforge-src-renderer-starterdesigns--services) | Scroll each of the five stories to the end, then create a draft from one and rename the site. | Each page ends in a footer with the address or hours and the page links. The footer shows the new site name. | Footers checked in Storybook on 25 December 2026. The rename in a saved draft is **Not run**. |

**Sample content warnings.** Added on 25 December 2026. Apply the local migrations first (`pnpm supabase:migrate:dev`). Page warnings cover only pages that are public in the review. The automated tests run the database rules on an in-memory Postgres; none of these steps ran against the local or hosted database.

| Step | Route | Action | Expected | Result |
| --- | --- | --- | --- | --- |
| 17 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Create a private draft. Make Home and Menu public, then open the publish review at `/studio/sites/{siteId}/release`. | The review warns about unedited starter content on Home and Menu, and about the sample footer. | **Not run** |
| 18 | `/studio/sites/{siteId}/pages/{pageId}?editor=simple` | Change the words of every section on Menu and one section on Home, save, then open the review again. | Menu leaves the warning. Home stays in it. | **Not run** |
| 19 | `/studio/sites/{siteId}` | Change the footer in Site settings and review. Then clear it and review again. | The footer warning is gone both times. | **Not run** |
| 20 | [Templates](http://localhost:3001/studio/sites/templates?starter=restaurant-menu) | Create a site without `?editor=simple` and open it. | The site has no footer, as its preview showed. | **Not run** |
| 21 | `/studio/sites/{siteId}/release` | Open the review of a site made in the simple editor before this change. | It opens. Its unedited finished pages get no warning, because no sample was recorded for them. | **Not run** |

### Remaining Figma frames

| Step | Where | Action | Expected | Result |
| --- | --- | --- | --- | --- |
| 22 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | Compare the top of the screen at 1440 px and 390 px, in English and Turkish. | A plain three-step bar without a card or step count. Small pictures of designs sit beside the heading on a wide screen and above the steps on a phone. | Checked in Storybook on 26 December 2026. **Not run** in the app. |
| 23 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Change the name, handle and look. Reload. Open Create site, choose Resume, then Start over. | The choices return with “Welcome back”. Create site offers “Pick up where you left off”. Start over clears both. | Component tests passed. **Not run** in the app. |
| 24 | [Make it yours](http://localhost:3001/studio/sites/templates?starter=restaurant-menu&editor=simple) | Let the session expire, press Create private draft and sign in again. | Sign-in returns to this screen with the choices kept. Creating then makes one site. | **Not run** |
| 25 | [Creating and failed states](http://localhost:6006/?path=/story/pageforge-src-editor-templates-makeityours--save-failed) | Open the Creating, Save failed and Plan limit stories. In the app, go offline and press Create private draft. | A progress card while creating. A failed save offers Try again and Back to choices; a limit offers See plan. | Stories passed. Offline in the app **Not run**. |
| 26 | `/studio/sites/{siteId}?editor=simple` | Choose New page, pick Menu, change the title and create it. Repeat with the same title. | The new private page opens in the simple editor with its design, pictures and the chosen title. The homepage and menu are unchanged. The repeat asks for another title and keeps the typed one. | **Not run** |
| 27 | `/studio/sites/{siteId}/pages/new?editor=simple` | Choose Start with a blank page and create it. | The page opens in the simple editor. | **Not run** |

### Problems found on 24 December 2026

Problems 1, 2, 3 and 6 are fixed in code under plan task P3.10; the rest are open. The fixes passed automated tests on 24 December 2026. The steps above were not rerun, so their results still describe the earlier build.

To check the fixes, rerun steps 5 and 7, then the blank page in step 4:

| Check | Expected result | Result |
| --- | --- | --- |
| Step 5: switch Menu off and on | The page leaves and returns to the preview's menu. | **Not run** |
| Step 5: choose Phone at 1440 px | The preview frame is at most 390 px wide and centred. | **Not run** |
| Step 5: change the site name | The preview header shows the new name. | **Not run** |
| Steps 4 and 7: open each new page | It shows “Saved draft” with no row layout notice. | **Not run** |

The simple editor now saves the first design when it creates the site, so these drafts open in Page design and not in the original editor.

1. _Fixed in code._ **Menu switch changes nothing in the preview.** The preview has no page navigation (step 5).
2. _Fixed in code._ **Phone preview is not phone shaped at 1440 px.** The frame keeps its width and the content is scaled up (step 5).
3. _Fixed in code._ **The preview does not use the site name.** Only the caption changes. The preview header says “Restaurant and QR Menu”, while the created draft's header shows the entered name (step 5).
4. **The reserved handle message does not fit.** `studio` gets “Enter a valid site handle using letters, numbers, and hyphens.” (step 6).
5. **“Your name is already on it”** appears above the sample name Olive & Ember. The test account had no name of its own.
6. _Fixed in code._ **A new draft opens with “Unsaved changes”** and a notice about the new row layout with “Return to original editor”.
7. **Sample previews look unfinished.** They show a “Home” heading, and Photo Gallery shows “Add an approved photo”.
8. **The step indicator is uneven on the gallery apply form.** “Private draft” sits outside it (step 8).
9. **The companion covers form controls** on Make it yours at 390 px.
10. **Console warning:** missing list `key` in `ThemeScopeProvider`, passed from `PageDocument`.
11. **The prerequisites are incomplete.** With `pnpm dev:studio` and local Supabase, Create site returned 404 until `PAGEFORGE_BUILDER=true` was set.

## agent-companion

**Agent Companion, builder notifications, guest chat, Free limits and Pro edits**

**Scope and status.** Mystudio and My Fitness Studio use animated characters to launch their existing assistant chats. Studio can show a draft save and Fitness can show a due activity reminder. An in-app reminder uses the workspace reminders setting. Device notifications still require browser permission.

**Prerequisites.** Run the local apps with Playwright fixtures and start Storybook on port 6006. Use disposable confirmed Free and Pro owners. For live Free replies, configure the editor model and Redis. For page changes, enable PageForge, apply the local migrations through `20261217100000_companion_activity_preferences.sql` and use a disposable private site. For a Fitness reminder, use an editable workspace with reminders enabled and an activity scheduled for the current minute in the workspace time zone.

| Step | Clickable URL | Route path | Action | Expected result | Actual result or evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio home](http://localhost:3100/) | `/` | Open the Studio companion signed out, then sign in and open it again. | Guests get public help and a sign-in link without a workspace or model request. Members open Studio chat. | Guest preview and member chat passed in desktop and mobile Chromium with fixtures. |
| 2 | [Profile editor](http://localhost:3100/desktop-ai-owner/edit) | `/desktop-ai-owner/edit` | Save a test draft. Dismiss the Studio update and open the AI assistant tab. | The save notice uses the editor result. Dismiss removes the bubble. The editor hides the companion on its AI assistant tab. | Passed with the fixture owner. Save and dismissal worked, and the AI assistant tab hid the launcher. |
| 3 | [Public portfolio](http://localhost:3100/yusufyilmz) | `/yusufyilmz` | Select Portfolio assistant. Send a fixture question, reload the chat, and return to the portfolio. | The visitor chat opens, keeps its existing tab-scoped history, and shows the companion again on return. | Passed locally on desktop and phone with a fixture chat response and reload. |
| 4 | [Fitness workspace](http://localhost:3200/?view=Tasks) | `/?view=Tasks` | Select Fitness assistant, then go back. Open a task editor. | The floating launcher opens the existing assistant view and stays hidden while the assistant or task editor is open. The assistant has an inline companion beside its prompt. | Passed locally on desktop and phone. The existing assistant flow worked, and a phone check confirmed the launcher hides in chat and reappears on return. |
| 5 | [Fitness Today](http://localhost:3200/?view=day) | `/?view=day` | Deny device notifications, then load an editable fixture with a due activity. Open View activity or dismiss the notice. Repeat with reminders disabled. | The app can show a due activity while browser notifications are denied. The link opens that activity. Disabling reminders clears the notice. | Passed with a fixed-time local fixture and denied browser permission. View activity opened Midday walk. Dismissal survived a chat round trip. Reminders off suppressed the notice. |
| 6 | [Fitness preview](http://localhost:3200/preview) | `/preview` | Open the read-only demo. | The companion and personal reminders are absent. | Passed in the local read-only preview. |
| 7 | [Companion Storybook](http://127.0.0.1:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--notification) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--notification` | Compare the Studio, Portfolio and Fitness Reminder stories. Dismiss the notice and use the launcher and Close chat. Enable reduced motion and reload. | Each character has a distinct idle motion, the reminder can be dismissed, and reduced motion holds the character still. | Passed in the Storybook browser at phone width. Verified all three motion styles, keyboard activation, dismissal and reduced motion. |
| 8 | [Companion motion](http://127.0.0.1:6006/?path=/story/ui-chat-agent-companion--scenarios) | `/?path=/story/ui-chat-agent-companion--scenarios` | Compare all three characters. Click Replay entrance, open a chat preview and repeat with reduced motion. | The launchers are transparent. Studio waves and Portfolio tilts over 3.6 seconds. Fitness bounces over 2.9 seconds. Replay restarts the entrance. Reduced motion holds the characters still. | Passed at phone width in Chromium and opened in the in-app browser. |
| 9 | [Local public portfolio](http://localhost:3100/yusufyilmz) | `/yusufyilmz` | In a fresh browser, drag Portfolio assistant from left to right and reload. Use Move companion to the left, then click the character. | It starts at the left, remembers the dock across reloads, and opens chat on click. Dragging does not open chat. | Passed in desktop and mobile Chromium, including a touch drag in Storybook. |
| 10 | [Animated reminder](http://127.0.0.1:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--notification) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--notification` | Open the Fitness Reminder story and compare it with Chat Bubble. Dismiss the notice. Repeat with reduced motion. | The reminder uses the small chat's shadowed bubble, enters near the character, and can still be dismissed. Reduced motion skips the entrance. | Passed in Chromium. Both stories used the same computed shadow. |
| 11 | [Form focus](http://localhost:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--form-focus) and [builder activity](http://localhost:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--builder-activity) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--form-focus` and `/?path=/story/assistant-src-companion-ui-guidedcompanion--builder-activity` | Tab from Site name to Create site and then Home. In the builder example, open the feature guide. | Notifications stay paused across the form. The builder keeps the unread dot and Review matches in the guide. | Both Storybook interactions passed in Chromium. |
| 12 | [Sites](http://localhost:3100/studio/sites) | `/studio/sites` | With a signed-in fixture owner at phone width, create a site. Choose Add, then Create a page with a custom URL. Open the guide and return to Studio. | The launcher clears the bottom toolbar and open panel. A job alert cannot intercept the first click. The guide keeps unread activity. | Site creation and the two-page flow passed desktop and mobile Chromium. Guide history passed in Storybook. Hosted check **Not run**. |
| Coverage | [Studio billing](http://localhost:3100/studio/billing) | `/studio/billing` | Open Billing, return to the editor, and then open Studio chat. | Billing and the editor show one companion each. Open chat uses the chat interface without an extra launcher. | Preview check pending. |

Return to the [manual testing index](#index).

### Chat reactions (local implementation; deployed verification pending)

Prerequisites: local fixture apps on ports 3100/3200, Storybook on 6006, and a fictional public portfolio / confirmed disposable owner. No provider calls are needed in Storybook. Existing launchers retain their saved floating dock. Reactions describe request activity, not access to private model reasoning.

| Step | URL | Route | Action | Expected | Actual/evidence |
| --- | --- | --- | --- | --- | --- |
| 11 | [Reactions](http://127.0.0.1:6006/?path=/story/ui-chat-agent-companion--six-reactions) | `/?path=/story/ui-chat-agent-companion--six-reactions` | Select idle, listening, thinking, writing, happy and error. Repeat with reduced motion. | All three characters have different poses; motion stops under reduced motion. | Passed local Chromium: all six reactions on three characters; reduced-motion computed animation is none. |
| 12 | [Studio chat preview](http://127.0.0.1:6006/?path=/story/assistant-src-studio-ui-studiochat--welcome) | `/?path=/story/assistant-src-studio-ui-studiochat--welcome` | Focus input, type, submit; repeat at 390px and in dark theme. | Companion sits to the left of input, listens on focus and celebrates the reply; send stays usable without overflow. | Passed local Storybook Chromium at 1440px and 390px: input focus, submit, adjacent position, no horizontal overflow and no browser errors. Screenshots: artifacts/companion-pr/chat-1440.png and chat-390.png. Dark theme not run. |
| 13 | [Public portfolio](http://localhost:3100/yusufyilmz) | `/yusufyilmz` | Open Portfolio assistant signed out; submit a delayed streaming fixture reply, stop, retry with an error, reset and go back. | One inline companion: thinking while waiting, writing during streamed text, happy after completion, concerned on error; reset/stop clears busy reaction. Floating launcher returns on portfolio. | Component coverage passed. Desktop/mobile portfolio fixture flow passed for chat launch, streamed response, reload, reset and return. Stop/error poses covered by component tests. |
| 14 | [Fitness assistant](http://localhost:3200/?view=Assistant) | `/?view=Assistant` | Use an editable fixture, choose Workout sets, type and submit a delayed fixture request, stop, then retry with a failure. | Fitness companion sits beside input, listens on focus, thinks while request is pending and shows concern on failure. Stop remains usable. Read-only preview has no personal assistant launcher. | Not run manually. |
| 15 | [Homepage](http://localhost:3100/) and [Studio](http://localhost:3100/studio) | `/` and `/studio` | Start with a fresh guest and a member with no saved size. Check the launcher on each page. As the guest, zoom in once, search for Companion in Theme settings, hide it, show it and reload. Switch between members with different saved sizes. | The launcher starts at 60 × 60 px. One zoom sets the launcher and Theme settings to 76 px. Appearance stays accessible while hidden. Reload and account changes preserve each saved size, color and position. | Desktop and mobile Chromium fixtures passed the 60 px default, 76 px zoom, hide, restore and reload. Two members retained their own 84 px and 100 px choices, colors and dock sides. |
| 16 | [Guest preview](http://localhost:3100/?chat=preview) | `/?chat=preview` | Ask where to change colors and follow the sign-in link. | Public tips explain Appearance. Sign-in is required for account data. | Public help passed in both Chromium fixtures. Sign-in handoff **Not run**. |
| 17 | [Member activity](http://localhost:3100/studio) | `/studio` | With a new notified Job Hunter match, dismiss the alert, reload and open the guide. Switch to a second account. | Review matches links to the first member’s jobs. Their alert is absent for the second member. | Desktop and mobile Chromium passed dismissal, review and account switching. The second account received its own unread match. Component tests rejected late deliveries. |
| 18 | [Free questions](http://localhost:3100/studio/chat) | `/studio/chat` | Ask 81 words, then send two valid questions. Try a third, a workspace change and a retry after a failed reply. | The counter shows 80 input words, 150 output words and the 00:00 UTC reset. Only two successful replies count. Workspace edits require Pro. | Desktop and mobile Chromium passed with simulated replies. An isolated Redis instance passed reservation, duplicate, expiry, failure and reset checks. Hosted provider **Not run**. |
| 19 | [Pro edits](http://localhost:3100/studio/chat) | `/studio/chat` | Try “Switch to light theme”. Cancel, resend, apply and reload. With a private site named alex, try “Add section alex/work titled Intro” and “Delete section alex/work #1”. | The preview names the change. Cancel writes nothing. Only explicit confirmation changes the private draft. | Desktop and mobile Chromium passed settings, page and section changes through server actions using private fixture data. Hosted writes **Not run**. |
| 20 | [Page review](http://localhost:3100/studio/chat) | `/studio/chat` | Preview “Delete page alex/work”. Rename the draft in a second tab before confirming. Try again after losing Pro or switching owners. | Stale or unauthorized changes fail. The page and its sections stay intact. | Local database tests rejected stale revisions and other owners. Action tests rejected expired access. |
| 21 | [Studio chat](http://localhost:3100/studio/chat) and [Sites](http://localhost:3100/studio/sites) | `/studio/chat` and `/studio/sites` | As a Pro owner, preview “Add section alex/home titled Intro” on an original page using your own site handle. In a second tab open that page and choose Add → Add FAQ → Done → Save design. Return to chat, click Apply change, resend the command, review and click Apply change again. Open the saved preview. | The first approval asks for a fresh review and leaves the command in the input. Only the fresh review adds Intro. The FAQ stays intact, Intro appears once and the original page revision stays unchanged. | Passed in desktop and mobile Chromium. Local database tests also verified conflicts and rollback. |
| 22 | [Activity feed](http://localhost:3001/api/companion-progress?events=1) | `/api/companion-progress?events=1` | Sign in as an owner with 31 new notified matches. Read the first page, mark one match as saved and request the next page with the returned cursor. Repeat with an invalid cursor. | The last match still appears. A malformed cursor returns 400. Only the current owner’s alerts appear. | Local service and handler tests passed. Hosted pagination **Not run**. |
| 23 | [Studio](http://localhost:3001/studio) | `/studio` | With the activity migration on a local database, retry a failed activity save with 100 read IDs and a theme change queued. Reopen Studio as another owner. | Activity and theme save separately. The second account cannot read the first account’s history. | Local retry, size limit and database policy tests passed. Hosted sync **Not run**. |
| 24 | [Studio](http://localhost:3001/studio) and [retry story](http://localhost:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--retry-and-history) | `/studio` and `/?path=/story/assistant-src-companion-ui-guidedcompanion--retry-and-history` | Use an owner with 31 notified new job matches. Open two tabs, switch focus, dismiss a match, open the feature guide and choose Show older activity. Select Snooze for one hour. Reload on a second device, select Resume notifications, then switch accounts. In the story choose Try again. | Only the active tab announces alerts. Recent activity retains dismissed matches and shows older records once. Dismissals and snooze follow the account. No other owner sees them. Retry skips expired and duplicate events. Dismissing an alert after loading four pages keeps older matches in history without repeating the alert. | Local component, storage, database policy and Chromium story tests passed. Two real devices **Not run**. |
| 25 | [Studio chat](http://localhost:3100/studio/chat) | `/studio/chat` | With a saved design on a secondary page, preview a numbered section heading change and delete, cancel once and then confirm. Rename the page and check the draft. Save another version between preview and confirmation. | Section numbers follow layout order. Only confirmed changes affect the draft. Hidden headers stay hidden and unrelated pinned columns stay in place. A new revision invalidates the old review and the site remains unpublished. | Desktop and mobile Chromium passed a secondary page update, addition, cancelled then confirmed deletion and rename after importing an image and a journal. Separate stale review checks passed. Local action tests covered hidden headers and pinned groups. Hosted checks **Not run**. |
| 26 | [Neutral host](http://localhost:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--neutral-host) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--neutral-host` | Open the story, wait for the report notification, select Switch account and open the feature guide. | The robot uses a generic name and has no product badge. The second account has no report or activity from the first account. | The Chromium story verified the account switch and unit tests confirmed the neutral launcher and separate preferences. Manual check **Not run**. |
| 27 | [Studio chat](http://localhost:3100/studio/chat) and [Studio](http://localhost:3100/studio) | `/studio/chat` and `/studio` | As a Pro owner send “Set companion color pink”, “Move companion left” and “Resize companion 100”. Review and apply each. Open Studio and reload. Switch to a second owner and set indigo, right and 84. Return to the first owner. | Each owner sees their own color, size and dock after navigation and reload. | Passed on desktop and mobile Chromium with disposable accounts. |
| 28 | [Burst during chat](http://localhost:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--burst-during-chat) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--burst-during-chat` | Replay the interaction. Watch the unread dot during chat, close chat, then follow the simulated tab change. Open the guide after dismissal. | The urgent match appears first and expires while away. Only one copy of the other match remains in history. | The Chromium interaction and accessibility check passed. |
| 29 | [Free chat](http://localhost:3100/studio/chat) | `/studio/chat` | As a Free member, send the last question just before 00:00 UTC. Delay its response until the next day. Keep the tab open across another reset. | The reply appears without using the new day's allowance. A late limit denial restores the question. The next reset still runs if the count stayed the same. | Component tests passed with simulated time for both responses and consecutive resets. Live overnight check **Not run**. |

For a repeatable quota check, start Docker and run `TEST_COMPANION_REDIS=1 pnpm exec vitest run --project @internal/lib packages/lib/src/services/rate-limiter/free-chat.test.ts`. The suite starts a disposable `redis:7-alpine` container with networking disabled. It exercises the production quota script with fictional accounts, including retries, simultaneous questions, expired reservations, UTC rollover and the service cap. The default unit suite runs without Docker.

Local Chromium checks passed for all 20 desktop and mobile Companion and Studio chat cases. All 27 targeted Storybook interactions passed with no accessibility violations. Earlier checks at 1440px and 390px verified the six reactions and reduced motion. Hosted providers and deployment remain unverified.

---

## ai-feedback

**Portfolio feedback — task 20**

**Scope/status:** Optional configured integration.

**Prerequisites:** Use sparse fictional content and an entitled test account or fixtures.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Choose the feedback task and Generate proposal. | A Portfolio feedback review explains relevant gaps or suggestions without inventing qualifications. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Reject all proposed changes and follow an Edit summary or equivalent field action. | Navigation reaches the intended field and leaves its content unchanged. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Apply only a freshly reviewed valid change if desired; inspect save/publication state. | Review, apply, save and publish remain distinct actions. | Not run |

### Related evidence and detail

- [e2e/edit/assistant-tools.spec.ts](../../apps/devstudio/uitests/e2e/edit/assistant-tools.spec.ts)

Return to the [manual testing index](#index).

---

## ai-knowledge

**Saved private and published public AI knowledge**

**Scope/status:** Implemented; inspection makes no model call.

**Prerequisites:** Use different private draft and published titles plus a private project.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open AI profile and inspect public knowledge. | It uses the last published permitted snapshot, not later private saved edits. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select Show private owner knowledge. | The authorized inspector shows the saved private document; it is not exposed to visitors. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/api/profile?knowledge=1) | `/api/profile?knowledge=1` | Open this endpoint signed in, then signed out and from another disposable account. | Only the session workspace is returned; signed-out reads fail and a forged profileId cannot select another account. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save a new private title and reload the AI inspector before publishing. | Private knowledge advances; public knowledge remains at its published revision or remains unavailable for a private portfolio. | Not run |

### Related evidence and detail

- [e2e/edit/ai-foundation.spec.ts](../../apps/devstudio/uitests/e2e/edit/ai-foundation.spec.ts)

Return to the [manual testing index](#index).

---

## ai-review

**AI change review, apply and undo — task 17**

**Scope/status:** Optional configured integration.

**Prerequisites:** Use an assigned Pro test account with remaining allowance; use fixtures to avoid live provider costs.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open AI assistant and generate a bounded fictional edit. | A before/after proposal appears; no draft/server/public mutation occurs just from generation. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Accept/reject individual fields, reject all once, then accept a fresh subset and Apply selected changes to draft. | Only explicitly accepted validated fields are applied; rejected fields remain unchanged. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Use Undo AI changes; then try an invalid or stale proposal through the fixture case. | Undo restores the prior draft; stale/malformed changes are refused safely. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Apply a fresh proposal and Save changes; inspect the public URL before publication. | Saving remains private; only a separate reviewed publication changes public content. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Before accepting anything, inspect **Current value**, **Suggested value** and **Compare before and after**. | No field starts accepted and Apply is disabled. Values shortened in the summary remain available in full. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select **Accept all proposed changes**, then **Reject all proposed changes**. | The accepted count updates. Rejecting all disables Apply and changes no fields. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | With a proposal open, use **Undo draft change** to alter its baseline. | A stale-proposal warning appears and Apply is disabled until a new proposal is generated. | Not run |

Run the matching automated checks:

```sh
pnpm exec vitest run --project @internal/assistant --project @internal/types packages/assistant/src/studio/ui/AiAssistantEditor.test.tsx packages/types/src/profile/ai-edit/ai-edit.test.ts
```

### Related evidence and detail

- [e2e/edit/ai-editor.spec.ts](../../apps/devstudio/uitests/e2e/edit/ai-editor.spec.ts)

Return to the [manual testing index](#index).

---

## ai-writing

**Focused writing alternatives — task 18**

**Scope/status:** Optional configured integration.

**Prerequisites:** Use a fictional summary and an entitled test account or provider fixtures.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Choose writing under What do you want help with, then choose Writing tone and Writing length. Generate proposal. | Alternatives match the selected task and remain proposals. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Review alternatives and select only summary before Apply selected changes to draft. | The chosen existing field changes; no automatic save or publication occurs. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Undo the result and retry without allowance/configuration using fixtures. | Draft recovery is clear; unavailable generation does not invent a successful result or bypass quota controls. | Not run |

### Related evidence and detail

- [e2e/edit/assistant-tools.spec.ts](../../apps/devstudio/uitests/e2e/edit/assistant-tools.spec.ts)

Return to the [manual testing index](#index).

---

## ui-customizers-review-checks

### Draft pages, looks and appearance inspectors

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/pageforge-portfolio-editor-workspace--profile) at `/?path=/story/pageforge-portfolio-editor-workspace--profile`. Select an editable draft by keyboard and inspect the published row. **Expected:** The draft becomes selected and published-only state stays distinct. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-editors-look-picker--warm) at `/?path=/story/ui-editors-look-picker--warm`. Select a different enabled look and compare the selected state. **Expected:** The chosen look receives the selection and its preview remains visible. **Manual result:** **Not run**.
3. [Open the fixture](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--scoped-editor) at `/?path=/story/ui-editors-appearance-appearance-options--scoped-editor`. Select a visual color mode and palette and open the select fields. **Expected:** The selected mode and palette carry over to the fields. The visual selection callbacks run once each. **Manual result:** **Not run**.
4. [Open the fixture](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--effects) at `/?path=/story/ui-editors-appearance-appearance-options--effects`. Keep the Storybook page in Light, select Dark in the inspector and read the outline button before hovering. **Expected:** The preview changes its background and inherited text together. The surrounding page stays Light. **Manual result:** **Not run**.

## shared visitor theme

**Turkish theme panel, mouse glow, account theme saving and the notification bell**

**Scope/status:** Implemented in `@mystudio/ui`. Studio uses the theme provider and Turkish text.

**Prerequisites** — Studio on port 3001 (`pnpm dev:studio`), a fresh signed-out browser with a mouse, a disposable account for the signed-in steps, and Storybook (`pnpm storybook`) for the notification bell.

**Manual result:** Not run. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Sign-in](http://localhost:3001/login?lang=tr) | `/login` | Open Appearance controls, then Theme settings. Search "köşeler". | The dialog, categories, settings, options and buttons are Turkish and the search finds Corners. | Not run |
| 2 | [Sign-in](http://localhost:3001/login?lang=en) | `/login` | Open the same panel. | The text is English. | Not run |
| 3 | [Home](http://localhost:3001/) | `/` | Move the mouse. In Effects, Motion accessibility, turn Allow pointer effects off, then on. | The glow follows the pointer, disappears at once when off and returns when on. | Not run |
| 4 | [Home](http://localhost:3001/) | `/` | Turn on the system's reduced motion setting and move the mouse. | No glow, whatever the panel says. | Not run |
| 5 | [Home](http://localhost:3001/) | `/` | Change the mode and a font, open a second tab, change them there. Reload. | Both tabs match and the page does not flash another theme. | Not run |
| 6 | [Studio](http://localhost:3001/studio) | `/studio` | Sign in, change the theme, reload, then sign out. | The account theme saves. Sign-out restores the choices made as a guest. | Not run |
| 7 | [Studio](http://localhost:3001/studio) | `/studio` | Signed in, go offline and change the theme. Go online and return to the tab. | A message says preferences could not sync, then clears after the retry. | Not run |
| 8 | [Storybook](http://localhost:6006/?path=/docs/ui-socials-notifications--docs) | Storybook | Open the bell stories with Turkish copy, links and the offline notice. | Text is Turkish, items and "See all" are links, and the notice is announced. | Not run |

## appearance

**Interface themes, color mode, portfolio swatches and stored preferences**

**Scope/status:** Implemented.

**Prerequisites** — Test desktop hover, keyboard focus and mobile tap. For the local checks, use the Studio fixture server on port 3100 in a fresh signed-out browser.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Hover, focus or tap Appearance controls; activate Theme settings. | One launcher exposes mode/settings actions and opens a visual picker. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/) | `/` | Inspect every preference group and selectable tile, including all accents/themes and Page default. | Options are visible as selectable previews; none are hidden behind More preferences or text-only dropdowns. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/) | `/` | Choose Editorial Serif, Monospace, Noto Sans Thai, Sarabun and Geist Sans in turn. Under Size, choose Scale 120, then Small. Change spacing, accent, corners and border. | Page text and controls use the selected font. Text grows at 120 and shrinks at Small. Headings remain distinct and focus stays visible. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/) | `/` | Sign in with a disposable account, change the theme, navigate to another page and reload. | The saved mode and palette appear on the first render and stay selected after navigation. | User confirmed the reported behavior was fixed. Repeat the full manual check on each target viewport. |
| 5 | [Open](https://mydevstudio.vercel.app/) | `/` | Select Dark, then Winter and Royal Indigo in turn. Reload after each. Use the single Reset appearance action beside Search, reload and change the device color mode. | Both themes persist. Reset selects System and Page default. The page follows the device again. | Local [guest fixture](../../apps/devstudio/uitests/e2e/home/theme-preferences.spec.ts) passed on desktop and mobile Chromium. Hosted and signed-in checks **Not run**. |
| 6 | [Interface themes](http://localhost:6006/?path=/story/ui-theme-theme-scope--interface-themes) | `/?path=/story/ui-theme-theme-scope--interface-themes` | Compare all 18 themes in Light and Dark. Change the toolbar brand. | Each theme keeps its typography, spacing and surfaces while the primary color changes. | Local Chromium rendered 36 samples. The original 32 kept their colors and dimensions. [Scoped checks](#ui-interaction-and-theme-review) passed for Violet and Copper. Toolbar change **Not run**. |
| 7 | [Home](https://mydevstudio.vercel.app/) | `/` | Choose Studio under Interface theme, select a palette, switch mode and reload. Reset appearance. | The theme and mode persist independently. Reset restores Platform and System and removes palette and spacing overrides. | Local guest fixture passed on both Chromium projects. Hosted check **Not run**. |
| 8 | [Orbit](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--orbit) | Storybook with local storage enabled | Choose Paper, Dark and Comfortable spacing. Reload, select Graphite, then Bloom. Reset appearance and reload. | Paper and the spacing edit persist. Graphite uses compact spacing and monospace with Dark retained. Bloom uses rounded corners and a pink companion accent. Reset restores page defaults and system mode. | Verified locally on port 6015. Paper and Graphite used 24px and 16px of preview padding respectively. Also checked Bloom in Light and reset after reload. |
| 9 | [Home](http://localhost:3100/) | `/` | Open Theme settings. Choose Studio, Pink under Brand palette, Gloom under Portfolio preset, Spacious spacing and Pill corners. Reload, switch modes and reset appearance. | The spacing and corners survive a reload. Spacing stays selected after the mode switch. Reset restores the default cyan accent and clears Gloom. | Passed locally in desktop and mobile Chromium. |
| 10 | [Maya Chen’s portfolio](http://localhost:3100/portfolios/examples/maya-chen) | `/portfolios/examples/maya-chen` | Open Appearance controls and Theme settings. In Light and then Dark, select each color under Brand palette. | Each swatch matches the accent it applies. The selected color is checked and the Paper template stays active. | Passed locally in desktop and mobile Chromium. |
| 11 | [Home](http://localhost:3100/) | `/` | In Light and then Dark, choose each portfolio theme in the homepage theme section, choose several accents, then reload. Check the sample previews and their swatches. | Each preview and swatch shows its own theme colors, corner size and title font. The page keeps the chosen theme after reload without a color flash. | Not run |
| 12 | [Setters](http://localhost:6006/?path=/story/ui-theme-provider-theme-provider--setters) | `/?path=/story/ui-theme-provider-theme-provider--setters` | Choose Ink theme, Mono font and Pill corners one at a time, reload, then choose Reset appearance. | Each choice adds to the earlier ones and changes the page at once. All three survive the reload. Reset lists nothing chosen. | Not run |

### Document shell

Start the local Studio app with fixture data or run Storybook on port 6006.

| Page | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Homepage](http://localhost:3001/) and [sample portfolio](http://localhost:3001/portfolios/examples/maya-chen) | With fresh browser storage, open the sample from the homepage in the same tab, then go back. Open a second tab, switch theme mode in the portfolio, and reload. | Platform palette attributes clear on the portfolio and return on the homepage. The saved mode updates in the second tab and persists after reload. | Both flows passed in desktop and mobile Chromium using the local fixture build. |
| [Page Shell](http://localhost:6006/?path=/story/ui-layout-page-shell--paper-dark) and [Page Layout](http://localhost:6006/?path=/story/ui-layout-page-shell-page-layout--default) | Open the dark shell story. Tab to the skip link in the Page Layout story and press Enter. | The shell renders the chosen palette. The skip link points to the page content. | Eight Storybook variants passed rendering and accessibility checks. Manual comparison: Not run. |

### Portfolio accent

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio Theme story](http://localhost:6006/?path=/story/pageforge-portfolio-appearance-appearance-editor--default) | `/` | Choose **Soft violet**. Switch from **Preview light** to **Preview dark** and use arrow keys to select another accent. | The color and selection are visible. Preview mode keeps the selected accent. | Local Storybook verified selection and preview-mode retention. Hosted manual check **Not run**. |

### Admin header regression

**Prerequisite:** Sign in with a disposable platform administrator account. These checks also cover the two reported `/studio/portfolios` screenshots.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 6 | [Open management](https://mydevstudio.vercel.app/studio/portfolios) | `/studio/portfolios` | Hover, focus or tap Appearance controls beside Manage portfolios. | Mode and settings actions open below the launcher, without covering the management link. All icons fit their buttons. | Not run |
| 7 | [Open management](https://mydevstudio.vercel.app/studio/portfolios) | `/studio/portfolios` | Open Theme settings; choose Font size 6xl, Spacing spacious and Theme violet. Close and reload. Repeat at a narrow mobile width and with browser zoom increased. | Preferences persist. The largest text setting uses a readable 24px root size rather than 60px. The settings dialog stays on screen. Header controls remain compact in CSS size, reflow when necessary and remain reachable; the page heading is visible. Browser zoom still enlarges the page as requested by the browser. | Not run |
| 8 | [Open management](https://mydevstudio.vercel.app/studio/portfolios) | `/studio/portfolios` | Open Theme settings and activate Reset appearance. Close the dialog; use My portfolio and the management link. | Defaults return and both navigation links still work. | Not run |

### Related evidence and detail

- [Admin layout browser regression](../../apps/devstudio/uitests/e2e/studio/portfolios/managed-portfolios.spec.ts)
- [e2e/home/theme-preferences.spec.ts](../../apps/devstudio/uitests/e2e/home/theme-preferences.spec.ts)
- [e2e/portfolio/themes.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/themes.spec.ts)

Return to the [manual testing index](#index).

---

## assistant-package

**Assistant chat, proposal review and companion guides**

The [Assistant package](../../packages/assistant/README.md) composes chat and guide controls from `@mystudio/ui`. Studio supplies authenticated actions, published sources and account controls. The companion service in `@internal/lib` stores progress for the signed-in user.

Use the Node and pnpm versions pinned by the workspace, fictional profiles and local fixtures. Stub provider calls. Leave real publications and accounts unchanged.

**Manual result:** Not run. Record build/commit, tester/date and evidence before marking a browser step complete. Follow the [shared setup rules](#before-you-start).

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio editor](http://localhost:3001/test-owner/edit) | `/test-owner/edit` | With a disposable owner, open the editor, change a draft field, use AI assistant review, then Save draft and reload. | Existing draft, revision/conflict, dirty-state and private-save behavior is retained; proposals do not publish automatically. | Not run |
| 2 | [Studio chat](http://localhost:3001/studio/chat) | `/studio/chat` | Open owner chat, request a stubbed proposal, inspect it and explicitly save. | Shared chat state and review UI load; owner authorization remains enforced by the app route. | Not run |
| 3 | [Visitor chat](http://localhost:3001/test-owner/chat) | `/test-owner/chat` | For a published fictional profile, send a stubbed question, stop streaming, retry and reset. Then try an unavailable/private profile. | Complete answers and published source links remain scoped to that profile; cancellation works and private/ineligible profiles remain unavailable. | Not run |
| 4 | [Fitness assistant](http://localhost:3002/?view=Assistant) | `/` (Assistant tab) | Sign in with a disposable account; request a stubbed plan, review changes, then try the explicit device notification action. | Authenticated transport is supplied by Fitness; drafts require review/save, and device notifications use the supplied notification client. | Not run |
| 5 | [Homepage](http://localhost:3001/) | `/` | As a signed-in fixture owner, pick a starter and submit it. | Studio chat opens with the prompt ready to edit. No proposal is sent automatically. | Not run |
| 6 | [Studio](http://localhost:3001/studio) | `/studio` | Move and resize the companion. Open its guide, mark a feature used, turn tips off and reload. | The controls remain usable, the position persists and the same owner sees the completed feature. | Not run |
| 7 | [Public CV](http://localhost:3001/test-owner/cv.pdf) | `/test-owner/cv.pdf` | For a separately published disposable CV, download the PDF; compare owner-only draft/version downloads. | PDF rendering and access/indexing headers retain separate public/private behavior; missing/private CVs do not fall back to other owners. | Not run |

### Automated checks

Run `pnpm typecheck`, `pnpm test`, `pnpm check:exports`, `pnpm build:devstudio` and `pnpm build:fitness`. Regression suites cover streaming chunks/interruption, injected device callbacks, companion progress transport, owner isolation, publication, quotas, private drafts and CV layouts. Fixtures and mocks do not establish provider or deployed verification. See [package exports and ownership](../../packages/assistant/CATALOG.md).

Local automated evidence on 2026-11-07 in the primary checkout: root/workspace type checking passed all 14 tasks; 664 unit tests passed across 190 files; both Studio and Fitness production builds passed. Package export validation passed. Regression tests include split streaming events, interrupted answers, app-supplied device notification callbacks and companion progress transport. These results do not mark the browser checklist above as manually verified and do not verify paid providers or deployed behavior.

A local browser smoke check of the built apps also passed: the fictional Studio example at `http://localhost:3161/p/examples/avery-morgan` rendered successfully, and the read-only Fitness preview at `http://localhost:3162/preview` opened its Week tab. Both returned HTTP 200 with no browser runtime errors or failed local requests. The temporary verification servers were stopped afterward. Signed-in/private mutation flows and paid providers were not exercised by this smoke check.

---

## assistant-token-budget

**Assistant token budgeting**

**Scope/status:** Implemented for the existing Studio Editor, Portfolio Chat, and CV Import provider requests. The additional assistant prompts are ready to copy from the [rollout](../dev-studio/assistant-rollout.md).

**Prerequisites:** Use a matching preview with a fictional published portfolio, a disposable owner account, and either a stub provider or explicitly configured preview credentials. Use a fictional CV. A live test can consume the configured provider and app allowance. Substitute the preview hostname and disposable username in the links.

**Manual result:** Hosted checks not run.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio chat](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Ask for a rewrite with a configured Studio agent. Review the proposed text. | The bundled rewrite instructions and external configuration both apply. The proposal is reviewable. | Provider fixture covers instruction composition. Hosted check not run. |
| 2 | [Studio chat](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Use a fictional draft over the local token budget and request feedback. Then retry with a smaller draft. | Oversized text yields the existing assistant error. The smaller request can return a proposal. | Provider fixture covers oversized rejection. Hosted check not run. |
| 3 | [Public portfolio](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Ask the portfolio assistant a question about a published project, then ask about a private project. | The answer uses published context and omits private facts. | Local model fixtures cover the public context boundary. Hosted check not run. |
| 4 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Import a fictional CV through the editor. | The existing review screen shows extracted fields. The tokenizer estimates prompt text while the upload follows file limits. | Provider fixture covers the attachment boundary. Hosted check not run. |

See the [provider tests](../../packages/assistant/src/generation/provider.test.ts) and [manual testing index](#index).

---

## auth-policies

**Public policies and Google consent branding**

**Scope/status:** Public Privacy Policy and Terms of Service pages, English/Turkish copy, homepage footer links and the login notice. Google Cloud branding remains an external configuration step. PageForge site/page creation and optional Google profile import are unchanged.

**Prerequisites:** Use a matching local/preview build and the [shared result rules](#before-you-start). Public policy reading requires no account. Provider checks require a disposable Google account, a configured Supabase Google provider and access to the matching Google Cloud OAuth project. Follow [Google sign-in setup](../dev-studio/google-login.md#consent-screen-branding-and-policy-links). Do not revoke a real user's access or expose credentials.

**Manual result:** Not run. Record environment, revision, tester, date and safe screenshots when executed. Local fixtures do not verify hosted Google branding or legal approval.

| Step | URL and route | Action | Expected result | Actual result/evidence |
| --- | --- | --- | --- | --- |
| 1 | [Privacy Policy](http://localhost:3001/auth/privacy), `/auth/privacy` | Open while signed out, then reload. | HTTP 200; platform theme and full privacy text, revision date and contact address. No login redirect or personal portfolio content. | Not run |
| 2 | [Terms of Service](http://localhost:3001/auth/terms), `/auth/terms` | Open directly while signed out. | Full terms with matching platform branding and working Privacy Policy link in the footer. | Not run |
| 3 | [Sign in](http://localhost:3001/login), `/login` | Review the Google identity notice; keyboard-focus and open both policy links. Repeat with Google unavailable. | Available Google login explains name, picture and email; both policy links remain available with email/password login. No additional checkbox or profile-import step is introduced. | Not run |
| 4 | [Home](http://localhost:3001/), `/` and [Turkish home](http://localhost:3001/tr), `/tr` | Open the footer policy links. Select Turkish in appearance/language controls and open the policies and login. | Footer links use the same policy URLs. Both policies and notices follow the interface locale. | Not run |
| 5 | [Privacy Policy](http://localhost:3001/auth/privacy), `/auth/privacy`; [Terms](http://localhost:3001/auth/terms), `/auth/terms`; [Sign in](http://localhost:3001/login), `/login` | Check desktop and phone widths, light, dark and one alternate palette. Compare chrome with the corresponding [live homepage](https://mydevstudio.vercel.app/). | Readable text, no horizontal overflow, visible keyboard focus and active semantic theme colors. | Not run |
| 6 | [Google Auth Platform Branding](https://console.cloud.google.com/auth/branding), `/auth/branding` | Select the OAuth client's project and configure the values in the setup guide after deployment. | App identifies itself as Mystudio and links to the reachable policy pages; required verification is completed separately. | Not run; Google Cloud configuration required |
| 7 | [Sign in](http://localhost:3001/login), `/login`; [Google Account connections](https://myaccount.google.com/connections), `/connections` | With a disposable account, complete first Google consent. If already authorized, revoke only its test connection first. Cancel once, retry, then sign out. | Google's screen shows the configured identity scopes and branding; successful login opens the same private workspace. Cancellation remains recoverable. Existing users are not forced to consent on every login. | Not run; real provider configuration required |
| 8 | [Sitemap](http://localhost:3001/sitemap.xml), `/sitemap.xml`; [Robots](http://localhost:3001/robots.txt), `/robots.txt` | Inspect public policy entries and crawl rules. | Both policy URLs appear in the sitemap and have explicit crawl allowances; other auth endpoints remain disallowed. | Not run |

### Automated evidence

Run on 5 December 2026 in the selected `mystudio` checkout. Component and fixture checks verify local presentation and routing only; they do not prove Google branding publication, provider consent or production availability.

| Check | Result | Evidence |
| --- | --- | --- |
| `pnpm exec vitest run --project @mystudio/ui --project mystudio --project @internal/config apps/devstudio/src/lib/site/get-site.test.ts public-packages/ui/src/forms/site-login packages/config/src/i18n/messages.test.ts` | Not run | Before the move, four files and 14 tests passed, including platform routing, policy links with and without Google, login behavior and locale catalog parity. |
| `pnpm typecheck` | Pass | Root TypeScript check and all 16 workspace typecheck tasks succeeded. |
| Targeted Biome check of affected TypeScript and story files | Pass | No diagnostics. |
| `pnpm check:links --no-external` | Pass | No broken Markdown links. |
| `pnpm check:docs` | Pass | - |
| Targeted Markdown formatting and lint using the repository rules with automatic fixes disabled | Pass | Changed documentation passes; the global markdownlint configuration enables automatic fixes and includes all Markdown files, so it cannot safely be used for a scoped check in this checkout. |
| `pnpm --filter storybook-app exec storybook tools test run` with the affected story files | Blocked | Sandbox rejects the browser test server: `listen EPERM` on `::1:23315`. Direct Vitest Storybook execution is blocked by the same restriction. |
| `pnpm --filter devstudio exec playwright test uitests/e2e/studio/login/policies.spec.ts --project desktop-chromium --project mobile-chromium` | Blocked | Fixture server cannot bind `127.0.0.1:3101` (`listen EPERM`). Screenshots and manual theme comparison remain Not run. |
| `pnpm --filter devstudio build:e2e` | Incomplete | Interrupted after remaining at the Turbopack compilation stage without further output; no successful build result. |
| Hosted policy URLs, Google branding and provider consent | Not run | Deployment and Google Cloud branding configuration are still required. |

---

## authentication

**Password submission, sign-in and workspace access**

**Scope/status:** Implemented; live OAuth needs provider configuration.

**Prerequisites:** Use two disposable confirmed accounts and a signed-out browser.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/studio) | `/studio` | Open signed out, then follow the sign-in flow. | Private content is not exposed before authentication. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/login) | `/login` | Sign in with the first test account; enter its editor through /studio. | The editor belongs to that account; a new workspace does not copy another person's content. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try the first account's editor from the second account and from the signed-out browser. | Access is denied or redirected safely; no draft or private download is exposed. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/missing-portfolio) | `/missing-portfolio` | Open an unknown username and a known private test username. | Both remain unavailable publicly; there is no fallback to the site owner's portfolio. | Not run |
| 5 | [Open Mystudio login](https://mydevstudio.vercel.app/login) | `/login` | Open the signed-out page on desktop. Repeat with reduced motion and at phone width. | On desktop the headline and the layered mountain artwork sit left of the sign-in card, with the artwork as wide as its column. The artwork fades in once on load. Reduced motion shows it at once. The public header and footer surround the page, and the header has no **Sign in** button. Grain covers the page, with soft rings and a folded plane behind the headline and a glow behind the card, and nothing scrolls sideways. The legal text is centred below the card and the Google button has its icon. On a phone only the header, card, legal text and footer show. | Not run |
| 6 | [Open a previous studio link](https://mydevstudio.vercel.app/admin/jobs) | `/admin/jobs` | While signed in, open a saved `/admin` address. | The browser lands on `/studio/jobs` and shows that account's Job Hunter. | Not run |
| 7 | [Sign in](https://mydevstudio.vercel.app/login) | `/login` | In a signed-out preview, disable JavaScript and reload. Inspect the form containing the **Password** field without entering any credentials. | The form has `method="post"` and `action="/api/auth/session"`. The endpoint expects JSON, so completing sign-in requires JavaScript. | Not run |
| 9 | [Sign in](https://mydevstudio.vercel.app/login) | `/login` | Enter `name@host` and any password, then select **Open studio →**. | A message under **Email** asks for a valid address. No request is sent. | Not run |
| 10 | [Sign in](https://mydevstudio.vercel.app/login) | `/login` | Enter a wrong password for a disposable account. Then block the session request in the network panel and retry. | An alert shows the server's message, then **Could not sign in.** The button becomes usable again. | Not run |
| 8 | [Sign in](https://mydevstudio.vercel.app/login) | `/login` | Re-enable JavaScript, reload and select **Open studio →** with a disposable confirmed account. In the network panel check only the request method, URL and content type. | The form sends a JSON POST to `/api/auth/session` with no credentials in the URL. The account opens its own workspace. | Not run |

### Related evidence and detail

- [e2e/studio/login/login.spec.ts](../../apps/devstudio/uitests/e2e/studio/login/login.spec.ts)
- [e2e/portfolio/missing.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/missing.spec.ts)

Return to the [manual testing index](#index).

---

## platform-appearance

Use a fresh browser session and a local published site fixture.

1. Open the homepage, login, and the Studio template library. Expect a dark navy canvas and cyan accent, with a radial glow and no Milky Way artwork by default.
2. Select Light, navigate to a published portfolio, then return to the homepage. Expect the explicit mode to persist. Clear the appearance preference, then repeat. Expect Platform dark to return only on the platform pages. Check a published site app and a draft preview for their existing appearance.
3. In Storybook under **UI / Layout / Background**, compare **Platform Gradient**, **Milky Way**, and **Milky Way Narrow**. The first has a glow. The last two also show three orbit rings and a dotted field. Check that the narrow story fits its frame.
4. Emulate reduced motion and reload the Milky Way story. Expect the same static artwork. Switch the palette preview to Light and verify that the foreground remains legible.
5. In Storybook, open [Input](http://127.0.0.1:6006/?path=/story/ui-forms-input--sizes&globals=theme:platform;brand:default) and [Feedback Variants](http://127.0.0.1:6006/?path=/story/ui-feedback-alert--all-variants&globals=theme:platform;brand:default) in Platform Light and Dark. Tab into the input and check the outline and focus ring. Switch Feedback to another palette and verify that success stays green and warning stays orange.

6. On [Maya Chen’s portfolio](http://localhost:3100/portfolios/examples/maya-chen) at `/portfolios/examples/maya-chen`, check **Brand palette** in both modes. Follow [appearance step 10](#appearance) for the controls, expected colors and results.

**Fixture browser evidence** — Chromium desktop and mobile verified the homepage and login default, the saved light preference, navigation to a portfolio example and back, and published app paths.

**Storybook evidence** — Chromium verified the dark and light canvases, radial glow, dot mask, three orbit rings, 360px viewport, and unchanged artwork with reduced motion. The Input, Feedback, Profile Menu and Checkbox also passed in Platform Light at 1280px and Dark at 390px. Feedback retained its status hues in Aurora. The Platform input outline measured at least 3.06:1 in Light and 3.66:1 in Dark against the four tested surfaces.

**Not run manually** — Signed-in template library and draft preview.

## background-layers

**Layered backgrounds and spotlight**

Open **Hero Effects** and **Hero Effects Light** under **UI / Layout / Background**. Verify that Waves draws three thin contours along the lower edge and that copy stays readable over all six effects. At 360px, the cards should fit in one column. Check normal and reduced motion. Mesh, Orbs and Spotlight fade in once with normal motion. All six effects stay still with reduced motion.

**Hero effects evidence** — Chromium verified all six effects in light and dark, Waves at 360px, and the expected motion in both modes.

Start the local Storybook app. Open [Layer Gallery](http://127.0.0.1:6006/?path=/story/ui-layout-background--layers) and check that gradients, dots, grids, and lines are visible in light, dark, and Copper themes. At phone width, all four examples should fit the viewport.

Open [Layered Spotlight](http://127.0.0.1:6006/?path=/story/ui-layout-background--layered-spotlight). Move the mouse across the panel and then outside it. The decoration should follow and then return to its original position. Repeat with reduced motion enabled and check that the mask stays fixed and the heading stays visible.

**Evidence:** Chromium verified the layer gallery and spotlight in light, dark, and Copper themes. It also verified the gallery at 360px and the stationary spotlight with reduced motion enabled.

Return to the [manual testing index](#index).

---

## billing

**Sandbox billing, plan refresh, assignment and allowances**

**Scope/status:** Sandbox integration; billing-reliability roadmap remains separate.

**Prerequisites:** Use Stripe test configuration only, signed test webhooks and two disposable accounts. Give one account a sandbox Pro plan and a private portfolio. Leave the other on Free.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Inspect Free/Pro status, configured test price, assignment and separate assistant allowances. | Status and readiness explain the actual account state without granting access from a checkout return URL. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Use test checkout/portal in a configured sandbox; return and Refresh status after the signed test webhook. | Verified server state determines access; refresh itself creates no payment/model request or usage attempt. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Select **Use Pro for my portfolio**, then **Refresh status** and reload. | **Remove Pro assignment** appears. Visitor chat stays off until you opt in. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Use fixtures for missing configuration, exhausted allowance and a failed portal/provider operation. | Safe errors and recovery actions appear; no quota or authorization bypass occurs. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Open Subscription settings at desktop and mobile widths. Use Appearance controls to switch between light and dark. | The settings panel, plan headings, and usage bars remain readable, with no horizontal scrolling. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Use the keyboard to select **Enable portfolio AI chat**, then refresh. | **Disable portfolio AI chat** appears. The private portfolio stays private. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Sign in as the other account and refresh the plan. | The Free plan appears without the first account’s assignment or usage. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` | Open the link signed out. | The login page opens without exposing any account details. | Not run |

### Related evidence and detail

- [e2e/studio/billing/billing.spec.ts](../../apps/devstudio/uitests/e2e/studio/billing/billing.spec.ts)
- [docs/features/stripe-billing.md](../dev-studio/stripe-billing.md)

Return to the [manual testing index](#index).

---

## built-in-sections

**Built-in sections, item selection and order**

**Scope/status:** Implemented.

**Prerequisites:** Use several fictional entries in every built-in collection.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Section display; change a built-in section's renderer and hide another section. | Only compatible renderers are selectable; the private preview reflects visibility. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select a subset of items, then select none and reset to defaults. | Subset, empty and default/all selections remain distinct; private projects never become public. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Reorder with pointer/touch, move buttons and keyboard; save and reload. | Order persists and focus remains usable; no automatic publication occurs. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/cv.pdf) | `/test-owner/cv.pdf` | After separate publication, compare the website and public CV settings. | Website section order/selection does not silently redefine independent CV inclusion/layout. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Turn off **All items, including future additions**, select one item, then hide and show the section. | Only the selected item appears. Hiding the section does not delete its content. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open **Preview your draft** at Mobile 375px, Tablet 768px and Desktop 1280px. Check light and dark mode, keyboard focus and reduced motion. | Unsaved content, order and selections remain. The page fits each width, and only intentional carousels scroll sideways. | Not run |

In the Projects content editor, confirm that Section visibility and layout starts open. Use Preview sections to switch between sections while the input fields above stay in place. Try Row and Column with Cards, Gallery, and List. Uncheck a project on its preview item, then restore it under Excluded items. Save, reload, and confirm the arrangement and inclusion choices persist. Check a narrow viewport and confirm that private projects stay out of the preview.

### Related evidence and detail

- [e2e/portfolio/section-settings.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/section-settings.spec.ts)
- [e2e/portfolio/section-order.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/section-order.spec.ts)

Return to the [manual testing index](#index).

---

## catalog-generation

**Workspace catalogs and lookup**

The [shared template](../../public-packages/devtools/generators/catalog/templates/template.hbs) gives each workspace a scoped lookup command, a link to its manifest and a table of its public exports. It keeps everything written outside the `BEGIN`/`END` blocks and validates workspace dependency references.

Use the Node version from [`.nvmrc`](../../.nvmrc), the pinned pnpm version and installed dependencies. Run commands from the repository root. The URL identifies the repository because these local checks have no HTTP route.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm generate:catalogs` twice, then `pnpm check:catalogs`. | The second run writes nothing and check mode passes. | Passed locally for all 14 workspaces. |
| 2 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm generate:catalogs --package=@mystudio/ui` and `pnpm check:catalogs --package=@mystudio/ui`. Open the [UI catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md). | The component index retains descriptions and links. The lookup command and manifest link replace the export, script and dependency tables. | Passed locally. |
| 3 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | In a disposable workspace, change a guide and run `pnpm check:catalogs --root=<fixture> --package=<name>`. Run the regeneration command it prints and check again. | Check mode reports the stale catalog without writing it. Regeneration clears the error. | Passed locally in a disposable package. |
| 4 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm --filter @mystudio/devtools exec vitest run catalog lookup checks/check-catalogs.test.ts cli-client.test.ts`. | Fixtures verify guide migration, read-only checks, validation, registry markers, symbol discovery and coverage hints. An export-only edit changes lookup results without making the catalog stale. | Passed locally in automated fixtures. |
| 5 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm --silent lookup Button --package @mystudio/ui --limit 2`. Repeat with `ButtonProps`. | Both resolve to `@mystudio/ui/button`. The component has a catalog reference. A type needs no individual catalog entry. | Passed locally. Lookup returned the UI catalog for `Button` and no catalog warning for `ButtonProps`. |

See [CLI usage](../../public-packages/devtools/README.md#generate-catalogs-for-every-workspace-package) for package selection and registry configuration.

### Automated evidence

Verified locally on 2026-12-13: all 26 catalogs passed check mode after generation. All 115 CLI tests and the CLI typecheck passed.

Verified locally on 2026-11-07: all 16 workspace catalogs passed `pnpm check:catalogs`; the UI compatibility check also passed. The full suite passed 677 tests across 191 files, including 13 generator tests. Root/workspace type checking passed all 14 tasks. Targeted code and guide lint checks passed. Fixture tests verify creation, read-only checks, idempotence, discovery/exclusions, static symbols, escaping, CLI failures and path safety.

---

## chatgpt-job-import

**Import ChatGPT job research into Job Hunter**

**Scope/status:** Local paste-and-review import. Automatic delivery is not available. Apply `apps/devstudio/supabase/migrations/20261121033000_chatgpt_job_import_reports.sql` on a disposable database before checking report history. Do not apply it to production from this change. Set `JOBS_CHATGPT_IMPORT=false` to hide the importer without deleting saved research.

**Prerequisites:** A confirmed disposable account, the Job Hunter tables, and the import-report migration. Redis is required on Preview and Production; without it those deployments refuse new imports. Local development without Redis still accepts a paste. Use fictional companies and public example URLs. Do not paste recruiter addresses, private email, or live candidate data.

**Manual result:** Not run. Record the preview URL, commit, tester, date and safe evidence when executing.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Job Hunter](http://localhost:3001/studio/jobs) | `/studio/jobs` | Sign in, open **Import ChatGPT research report**, paste a fictional `schemaVersion: 1` report with one public HTTPS job, and click **Preview report**. | The preview lists **ChatGPT research · unverified**, the original link, unknown or unverified salary, and does not add a Discover card yet. | Not run |
| 2 | [Confirm the import](http://localhost:3001/studio/jobs) | `/studio/jobs` | Click **Confirm import**, then reload Discover. | The role appears as unverified research with a local import time. It is unscored. No application is created and no browser alert is sent. | Not run |
| 3 | [Repeat the same report](http://localhost:3001/studio/jobs) | `/studio/jobs` | Preview and confirm the same URL again, including a tracking parameter such as `utm_source`. | The preview says **already imported**. Confirm adds no second card and no alert. Import history shows another row with zero new jobs. | Not run |
| 4 | [Reject a bad report](http://localhost:3001/studio/jobs) | `/studio/jobs` | Preview six jobs, a `javascript:` URL, and a report that adds `recruiterEmail`. | The request is rejected with a field path. The response does not echo the rejected address. Saved jobs stay unchanged. | Not run |
| 5 | [Check another account](http://localhost:3001/studio/jobs) | `/studio/jobs` | Sign in as a second confirmed account and open Job Hunter. Then sign out and open the same URL. | The second account does not see the first account's imports. A signed-out visitor is sent to login. | Not run |
| 6 | [Hide the importer](http://localhost:3001/studio/jobs) | `/studio/jobs` | Set `JOBS_CHATGPT_IMPORT=false`, restart the app, and reload Job Hunter. | The import form is gone. Previously imported cards remain. | Not run |

### Contract

ChatGPT's consumer scheduled tasks deliver a chat result. OpenAI's help center documents event triggers for Gmail, Slack and GitHub only, and personal data exports do not include scheduled-task output ([Scheduled tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)). The Agents API can schedule its own sessions ([Scheduled automations](https://developers.openai.com/api/docs/guides/agents-api/sessions/automations)), which is a different product and would require an API key. V1 does not call either one. The supported path is a person copying the JSON below.

Imported rows use the existing `job_listings` and `job_matches` tables. `source` is `chatgpt_research`, match `state` stays `new`, `score` stays null, and `notified_at` stays null until a later reviewed action. There is no staging table: pending review is the existing Discover state. A separate `job_import_reports` row records the title, summary, counts and time, including a report with zero jobs. The raw paste is not stored.

Identity is the signed-in user plus a hash of the canonical HTTPS URL. Tracking parameters (`utm_*`, `fbclid`, `gclid`, `mc_cid`, `mc_eid`) are removed and the remaining query parameters are sorted, so the same posting dedupes. Other parameters, including provider job ids, stay in the URL. Two different URLs at the same company stay two jobs. The report has no separate provider id field because the research payload does not supply one that is independent of the URL.

Preview and confirmation on the [Job Hunter page](http://localhost:3001/studio/jobs) submit a Server Action. The action accepts at most 20,000 characters and five jobs. With Redis configured, one account can import 20 reports an hour and the app accepts 500 a day. A Redis failure or a hosted deployment without Redis refuses the import. `JOBS_CHATGPT_IMPORT=false` hides the form and disables the action.

Validation errors name the field path and a short message. They do not return the rejected value. Unsupported fields, including recruiter contact fields, are rejected. The server does not fetch the supplied URL. Import does not score a CV, create an application, or send a push alert. Saving, dismissing, opening the external site, and preparing a CV remain the existing Job Hunter actions and happen only after review.

### User flow

1. Sign into Mystudio and visit `/studio/jobs`.
2. Open **Import ChatGPT research report**.
3. Paste a JSON report with the exact format below. It must contain no more than five jobs. An empty `jobs` array is allowed.
4. Select **Preview report** to validate the JSON without changing saved data. Review the reported candidates, duplicate indicators and unknown fields.
5. Select **Confirm import**. The page refreshes; review imported items in Discover before saving or applying.
6. The app marks these items as **unverified ChatGPT research**. Always independently check whether the position is active, location eligibility and salary.

```json
{
  "schemaVersion": 1,
  "report": {
    "generatedAt": "2026-11-19T19:00:00Z",
    "source": "chatgpt_automation",
    "automationTitle": "Birleşik Kariyer ve İş Fırsatları",
    "summary": "Bu kontrolde bir uygun ilan bulundu."
  },
  "jobs": [
    {
      "title": "Senior Frontend Engineer",
      "company": "Example Company",
      "originalUrl": "https://example.com/careers/frontend",
      "location": "Spain",
      "workModel": "remote",
      "spainEligible": null,
      "postedAt": null,
      "salaryMin": null,
      "salaryMax": null,
      "salaryCurrency": null,
      "matchReason": "React and TypeScript match the profile."
    }
  ]
}
```

The example is **fictional**. Do not import it as a genuine opportunity.

### Automation output instruction (after release approval)

Append to the existing ChatGPT `Birleşik Kariyer ve İş Fırsatları` task instructions:

> Continue reporting in Turkish on every run, even with zero matches. At the end of the report, include one fenced `json` block conforming to `schemaVersion: 1` with report metadata and at most five verified candidate links. Use `source: "chatgpt_automation"`, current ISO timestamp, the automation title and a concise summary. Include title, company and direct public HTTPS job URL for each candidate. Optional fields: location, workModel (remote/hybrid/onsite/unknown), spainEligible (true/false/null), postedAt (ISO timestamp or null), salaryMin/salaryMax (numbers or null), salaryCurrency (three-letter code or null), matchReason, evidenceUrl (public HTTPS). Never invent unknown dates, eligibility, salary or evidence. Do not include recruiter email addresses, contact details or private email bodies. Return `jobs: []` when none qualify. Do not claim the JSON was sent to Mystudio; it must be copied and imported manually.

### Security and limitations

- The import action runs on `/studio/jobs` and requires a signed-in workspace.
- The `schemaVersion` and job fields are strictly validated; body size is limited to 20,000 characters.
- Only public HTTPS outbound job URLs are accepted; the server does **not** fetch supplied URLs.
- The server determines the account from authentication, never the JSON.
- URL tracking parameters are stripped for deduplication; two imports of the same job cannot create duplicate matches.
- Imported items remain unscored pending review, and no applications or push alerts are generated by the importer.
- Each confirmed report, including an empty one, adds a `job_import_reports` row with the title, summary and counts. Recruiter-message bodies are not stored.
- Source of record for roles remains the existing Job Hunter `job_listings` / `job_matches` tables.
- Run the unit, API route, Supabase RLS and desktop/mobile E2E suites in staging before rollout.

### Existing references

- [Job Hunter manual verification](#job-hunter)
- [LinkedIn alert forwarding](#linkedin-job-alerts)

---

## figma-release-comparison

Run the [read-only comparison](../../public-packages/devtools/README.md#figma-release-comparison) from the repository root with the pinned toolchain and dependencies. Only online checks require a Figma token in the shell. Use `file_content:read` for pinned versions and add `file_versions:read` for history.

1. In the [repository](https://github.com/yusufyilmz/mystudio) at `/yusufyilmz/mystudio`, run `pnpm --filter @mystudio/devtools exec vitest run figma/`. Expect the CLI to read a standalone client's design URL and family CSV, map Button to its source, ignore canvas moves and reject partial snapshots. The Code Connect tests use a stub. **Result** — **Not run** after the CLI refactor.
2. In [Mystudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio) at `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio`, open **Show version history**. Run `pnpm figma:diff` and compare the reported version IDs with the newest two **Components published** links. Expect a scoped list of changed masters with no writes. **Result** — The CLI reported a network error and exited 1 without a partial report. Live history selection **Not run**.
3. For [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-1103) at `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-1103`, run `pnpm figma:diff --from 2434742555191128593 --to 2434856679970465643 --node 118:1103`. Expect only the selected family, with zero changes if identical. **Result** — Blocked locally by network access to the Figma API. Live comparison **Not run**.

## design-values

Run from the [repository](https://github.com/yusufyilmz/mystudio) root with the Node and pnpm versions from [.nvmrc](../../.nvmrc) and `package.json`. No server is required.

| Step | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| 1 | Run `pnpm generate:design-md`, then `pnpm check:design`. | The second command reports that [DESIGN.md](../../DESIGN.md) is up to date. | Passed locally. |
| 2 | Change one value inside a marked block, then run `pnpm check:design`. Regenerate afterwards. | The check fails and regeneration restores the value. | Passed in CLI fixtures. |

See [usage](../../public-packages/devtools/README.md#designmd-values) and the [manual testing index](#index).

---

## design-skills

**Scope:** Repository skill routing, product evidence and category task planning for Mystudio and PageForge. This checklist does not certify Figma visuals, code migration or runtime behavior.

**Prerequisites:** Read [design review](../../.agents/skills/design-review/SKILL.md), [design implementation](../../.agents/skills/design-implementation/SKILL.md) and their evaluation cases ([review](../../.agents/skills/design-review/references/evaluation.md), [implementation](../../.agents/skills/design-implementation/references/evaluation.md)). Use a read-only source snapshot and the requested [Figma file](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio) when access is available.

1. Ask to review a Mystudio component without editing. Expect `design-review`, findings and verdicts, and no writes. **Not run**
2. Ask to build a component from a Figma link. Expect `design-implementation` and a filled property sheet. **Not run**
3. Run `pnpm check:skills`, `pnpm check:docs` and `pnpm check:links`. Record actual outcomes separately from scenario execution. Live Figma edits require their own authorized category task and rendered/structural evidence.

**Earlier results for the replaced Design Director skill (2026-12-09):** Skill frontmatter validation, `pnpm check:skills`, `pnpm check:docs`, `pnpm check:links`, `pnpm check` and `pnpm test` passed in the isolated checkout based on `9f812fff458e3c83326944ce87f57fe473a50705`. The runtime supplied Node 24.22.3 and pnpm 11.25.0 with engine warnings; the pinned Node 26/pnpm 12.26 environment remains a CI check. One independent planning dry run selected plan mode, separated source/native/runtime evidence, kept domain bindings app-owned and preserved read-only Mystudio review. Live Figma editing/render acceptance and application migration were not run.

## ci-build

**Fresh Next.js build and CI regression — task 04 support**

**Scope/status:** Build fix shipped in PR #84; production verification is separate.

**Prerequisites:** Use the linked PR and a local checkout if reproducing the build.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://github.com/yusufyilmz/mystudio/actions/runs/41690690659) | `/yusufyilmz/mystudio/actions/runs/41690690659` | Open Verify and inspect the parallel code-quality, unit, PGlite, Storybook and workspace-build gates. | The corrected run succeeds; the profile GET handler uses a required Request parameter. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/api/profile?knowledge=1) | `/api/profile?knowledge=1` | Open as the disposable owner, then signed out. | The owner receives its own saved/public knowledge view; signed-out access fails. | Not run |
| 3 | [Open](https://github.com/yusufyilmz/mystudio/actions) | `/yusufyilmz/mystudio/actions` | Inspect a PR run versus a push to main without triggering a production action. | PR verification does not deploy production; Studio and Fitness browser suites run on PRs and main in separate, non-blocking CI jobs. A manual browser workflow is also available. | Not run |

### Related evidence and detail

- [.github/workflows/ci.yml](../../.github/workflows/ci.yml)

Return to the [manual testing index](#index).

---

## companion-feature-guide

**Companion feature guide and progress**

**Scope and status.** Mystudio and My Fitness Studio show grouped product guides beside their companions. Signed-in progress is stored separately for each account. Studio waits two minutes before the first tip, spaces suggestions at least 15 minutes apart and limits them to two per session. Portfolio and Fitness guides use 18 seconds and 75 seconds respectively for the initial and repeat delays. Tips pause in hidden tabs, in the guide, and while a real notice takes priority. The same tip is shown at most once per browser per day. Visitors can browse their portfolio guide without account progress.

**Prerequisites.** Run the local apps with disposable accounts. Apply `20261106093700_companion_features.sql` to the disposable database or use Storybook’s simulated progress. The migration seeds 34 Studio and 24 Fitness features.

| Step | Clickable URL | Route path | Action | Expected result | Actual result or evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio guide](http://127.0.0.1:6006/?path=/story/assistant-src-companion-ui-guidedcompanion--guide) | `/?path=/story/assistant-src-companion-ui-guidedcompanion--guide` | Enable automatic tips and wait two minutes on an idle page, then open Feature guide. Expand the browser width or scroll the guide. | An introduction suggestion appears first. The guide lists all Studio features in groups. | The Studio timer and typing pause passed with a simulated clock. Full timed browser check **Not run**. |
| 2 | [Fitness guide](http://127.0.0.1:6006/?path=/story/ui-chat-feature-guide--default) | `/?path=/story/ui-chat-feature-guide--default` | Mark a feature as used. Reopen the guide and turn off automatic tips. | Progress updates and the completion stays checked. Automatic tips stop while the setting is off. | Passed with 24 entries, a simulated completion, and an opt-out that survived reload. |
| 3 | [Studio owner draft](http://localhost:3100/desktop-ai-owner/edit) | `/desktop-ai-owner/edit` | Clear Short introduction in the private fixture draft. Click Draft with Studio when the companion offers help. | The AI assistant composer opens with an editable prompt. Only the user's Send action submits it. | Passed with a signed-in fixture and all 34 features marked used. Opening the prompt sent no model request. |
| 4 | [Studio progress endpoint](http://localhost:3100/api/companion-progress) | `/api/companion-progress` | Mark a Studio feature as used with one account, then load the guide with another account. Retry marking the same feature. | Progress is scoped to the signed-in owner. Repeated completion is idempotent. | Passed in a disposable PostgreSQL database. A second account could neither see nor change the first account’s progress. Duplicate completion stayed a single row. |
| 5 | [Fitness workspace](http://localhost:3200/?view=day) | `/?view=day` | Open an editable fixture with a due activity while a tip would be eligible. Dismiss the real reminder. | The reminder takes priority, and a tip can only appear after the reminder clears. | Passed in the Fitness Reminder story. The first tip appeared only after dismissing the reminder. |

Return to the [manual testing index](#index).

---

## completion

**Completion checklist — task 06**

**Scope/status:** Implemented.

**Prerequisites:** Use a sparse disposable profile.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Expand Portfolio checklist and inspect incomplete items. | Missing content is explained and each relevant item links to an editor control. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Follow an incomplete item and add the requested fictional content. | The intended tab/field opens and checklist progress updates from the draft. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Remove the content again, then save or discard. | Progress reflects the current draft; the checklist does not silently save or publish. | Not run |

### Related evidence and detail

- [e2e/edit/editor-guidance.spec.ts](../../apps/devstudio/uitests/e2e/edit/editor-guidance.spec.ts)

Return to the [manual testing index](#index).

---

## curated-templates

**Curated profession presets — task 12**

**Scope/status:** Implemented.

**Prerequisites:** Use an owner with fictional content, hidden/private items and a custom section.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Layout and apply a different curated profession preset. | Portfolio layout, section presentations and order change in the draft. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Inspect existing text, private projects, hidden sections, custom sections, theme and PDF settings. | Authored facts and independent settings are retained; the preset does not copy fictional example facts. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Preview your draft, then save, reload and review publication separately. | Composition matches the preset; saving persists it without automatically replacing the public version. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | After explicitly publishing on the disposable account, compare galleries, carousels, timelines or tabs. | The selected composition works publicly with the same permitted content. | Not run |

### Related evidence and detail

- [e2e/edit/portfolio-types.spec.ts](../../apps/devstudio/uitests/e2e/edit/portfolio-types.spec.ts)
- [Layout, appearance and CV formats](../features.md#layout-appearance-and-language)

Return to the [manual testing index](#index).

---

## custom-sections

**Custom section catalog and rich compositions**

**Scope/status:** Implemented.

**Prerequisites:** Use a disposable profile and representative gallery, chart/stat, map, carousel, accordion and tab sections.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Custom sections; choose a Section starter, add a section and add fictional items. | The selected family exposes appropriate fields and a compatible presentation. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Duplicate a section, change the copy, bind another to profile content, and hide/remove a section. | Copies have independent identities; source bindings use permitted records; hidden/removed content disappears from preview. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Test carousel buttons, tab arrows, accordion summaries, map links and long/empty content. | Interactions are accessible and stable; no invented business numbers or live integrations are implied. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Save, review and explicitly publish the disposable profile; compare with preview. | Only published allowed content appears, with keyboard/touch behavior and no overflow. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Duplicate a section, edit the copy, then remove only the copy and confirm. | The original stays unchanged. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Test media sections with valid media, missing media and long descriptions. | Layouts stay usable and missing media shows readable text. Check embeds on the published disposable page if scripts are disabled in the draft preview. | Not run |

### Related evidence and detail

The homepage catalog preview uses a lookup for its illustrations. Its unit coverage verifies that every registered section has a nonempty preview, in addition to reveal, category and search behavior. This refactor preserves the rendered controls and layout; browser verification remains Not run.

- [e2e/edit/custom-sections.spec.ts](../../apps/devstudio/uitests/e2e/edit/custom-sections.spec.ts)
- [e2e/portfolio/section-library.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/section-library.spec.ts)

Return to the [manual testing index](#index).

---

## cv-import

**Consent and reviewed CV import**

**Scope/status:** Optional configured integration.

**Prerequisites:** Use a disposable owner, fictional PDF/DOCX/text under 3 MB and the documented provider/Redis setup. Paid attempts may be consumed.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Import CV and select a valid fictional file without consent. | Processing stays unavailable until the explicit provider consent is given. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Process after consent; review/edit extracted fields and uncheck a replacement group. | Provider results are inspectable and editable; unselected groups preserve existing content. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Cancel one review; process again and Apply reviewed details to draft. | Cancel changes nothing; apply changes only the draft and new projects remain private. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try an unsupported/oversized file and a provider failure using fixtures; retry appropriately. | Readable errors, retained draft and no invented successful import; save/publication remain separate. | Not run |

### Related evidence and detail

- [e2e/edit/cv-import.spec.ts](../../apps/devstudio/uitests/e2e/edit/cv-import.spec.ts)
- [e2e/home/cv-import.spec.ts](../../apps/devstudio/uitests/e2e/home/cv-import.spec.ts)

Return to the [manual testing index](#index).

---

## cv-layouts

**PDF settings and ATS layouts — task 27**

**Scope/status:** Implemented; ATS compatibility is not guaranteed.

**Prerequisites:** Use a long fictional career with Unicode names, links and several pages.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open PDF; choose ATS-friendly, then ATS-friendly compact and inspect page/text/inclusion options. | Both ATS layouts are available beside the existing layouts; settings remain independent of website layout. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save the draft and use Download my saved CV. | The PDF uses saved values and selected settings, not unsaved changes. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/cv.pdf) | `/test-owner/cv.pdf` | After separate publication, download the public CV and copy its text into a text editor. | Text is selectable in a sensible one-column reading order with headings, links and expected career entries. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Exclude a contact field or content group, save and compare private/public output at the proper publication stage. | Only the intended output choices change; no automatic replacement of the published CV occurs. | Not run |

### Related evidence and detail

- [Layout, appearance and CV formats](../features.md#layout-appearance-and-language)
- [e2e/edit/portfolio-types.spec.ts](../../apps/devstudio/uitests/e2e/edit/portfolio-types.spec.ts)

Return to the [manual testing index](#index).

### Source reorganization checks

CV imports and PDF rendering live in `packages/assistant/src/cv`. The portfolio settings adapter in `packages/pageforge/src/editor/portfolio/cv-settings-editor` supplies the controls in `public-packages/ui/src/cv`. DevHub owns the CV generator and its integration tests.

Run `pnpm --filter @internal/assistant typecheck`, `pnpm check:exports` and `pnpm exec vitest run --project @internal/assistant --project mystudio --project @mystudio/devtools packages/assistant/src/cv apps/devstudio/src/app/cv.pdf/route.test.ts public-packages/devtools/mystudio/generators/cv.test.ts`. Check the rendered PDF and editor interactions separately in the matching preview.

---

## cv-versions

**Private CV versions — task 25**

**Scope/status:** Implemented; private-CV-library migration required.

**Prerequisites:** Use fictional content and configured private library storage. This library has no browser recovery after leaving the screen.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open CV versions and Create fresh version from profile; edit its title, contact flags, layout, language and item selection. | Only that private version changes; its download stays unavailable until saved. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save CV versions, duplicate one and change the copy. | The original version and canonical portfolio retain their independent data. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Reload, select each saved version and Download saved version. | The selected saved content, contact choices, layout, language and order match the download. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Copy a saved version's download URL and open it signed out, then from a second disposable account. Save the library from two tabs. | No PDF is returned to other visitors. The stale save reports a conflict, keeps local edits on screen and publishes nothing. | Not run |

### Related evidence and detail

- [e2e/edit/cv-versions.spec.ts](../../apps/devstudio/uitests/e2e/edit/cv-versions.spec.ts)
- [Private CV version rules](../dev-studio/private-cv-versions.md)

Return to the [manual testing index](#index).

---

## deployments

**App deployment routing and free Actions — manual testing**

Use the [deployment setup](../deployments.md) for the current routing. Local selector results verify path rules. Hosted deployment acceptance needs a recorded run and smoke check.

| Check | Expected result |
| --- | --- |
| Review a PR changing only `apps/devstudio/`. | Select affected apps marks Studio selected. The PR does not deploy. |
| Review a PR changing only documentation or Storybook. | The workspace Verify job runs. Studio is skipped for deployment. |
| Review a shared-package change after an eligible main push. | Studio deploys after Verify succeeds. |
| After a selected Studio release, open the homepage, an example and sign-in. | Each page loads on [Mystudio](https://mydevstudio.vercel.app/). |
| Open `/android_icon_yusuf.png` and `/artwork/catalog/chair.svg` on a Studio preview built from this change. | The Vercel build succeeds and both URLs return images. **Not run** on Vercel. Local packaging preserved all 24 linked assets. |
| Inspect a main workflow dispatch with `studio` and compare the non-main gating. | Studio can deploy from main only. |

### Code Quality and Verify

Verify requires Unit tests and the combined Production and Storybook builds job. Code quality reports separately. Check the [CI workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/ci.yml) for the run's actual job results.

### Verification recorded on 2026-11-05

This record describes the earlier Studio and Fitness workflow.

- `pnpm check`: passed.
- `pnpm test`: 535 workspace tests and 45 Fitness tests passed (580 total).
- Actionlint 1.7.12: all three workflows passed schema/expression checks.
- Studio and Fitness production builds: passed locally.
- Existing Fitness production deployment remains READY at its existing domain; project configuration changes did not create a new release.
- The dated record did not verify the account-wide billing budget or first post-merge deployment.

### Repeatable local checks

Run the [local selection previews](../deployments.md#verification) for Studio-only, shared-package and documentation changes. Use actionlint to validate changes to GitHub workflow syntax.

---

## design-system-consistency

**Design system consistency**

Scope: shared section typography, StudioButton Figma typography, and existing radius/spacing mappings. Code is local; Figma edits are saved in the existing file. No production data is involved.

### Prerequisites

Use fictional Storybook fixtures. Run `pnpm --filter storybook-app storybook` on port 6006 with the repository Node/pnpm versions. Use the same viewport and toolbar appearance for comparisons. Figma requires access to the existing Mystudio file.

### Manual checks

1. Open [SectionHeading stories](http://localhost:6006/?path=/story/ui-sections-section-heading--examples), route `/?path=/story/ui-sections-section-heading--examples`. Select Standard, Display Small, Display, and Display Large at 1440px. Expected title sizes: 42, 52, 60, and 64px; heading levels remain semantic. At 375px, check wrapping and the responsive minimums. Actual: **Not run**; Storybook cannot listen on a network port in this session. The source fixtures and focused unit tests are available.
2. Open [Section spacing contract](http://localhost:6006/?path=/story/ui-sections-section--responsive-review), route `/?path=/story/ui-sections-section--responsive-review`. Check Light, Dark and Cyan; Compact/Spacious; Square/Pill; and a non-Studio portfolio display font. Expected: semantic colors and font overrides remain effective; standard headings never exceed 42px. Actual: **Not run**; local server blocked. Do not treat Figma screenshots as runtime verification.
3. Open [Figma StudioButton](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-1103), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=118-1103`. Inspect all 30 variants and the Hero split/cover, canonical Project card and overview actions. Expected: Geist, linked styles/font/size variables, original IDs and label overrides, no clipped actions. Actual: structural audit passes for all 30 labels and all file consumers; matched before/after screenshots inspected.
4. Open [Figma SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332`. Inspect the 3 levels × 4 visual variants. Expected: standard 42px; opt-in 52/60/64px; original standard component IDs retained. Actual: read-back and wrapper screenshot verified; responsive clamps are implemented in React, not simulated by resizing these fixed desktop Figma specimens.
5. Open [type role specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=416-325), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=416-325`. Inspect Type Small/Base/Large and Radius/Spacing token definitions. Expected: body 13.125/15/16.875px; item 16.625/19/21.375px; full radius 9999 in every mode; fixed spacing 40 in every density. Actual: variable values and bindings read back; manual mode switching **Not run**.
6. Open [legacy Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=344-15670), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=344-15670`. Inspect set `344:16607` before considering archival. Expected: retain while dependencies exist. Actual: all 11 file pages scanned; 15 instances still reference this set within its review boards. Neither container nor set was archived. External-file dependencies were not verified.

7. Open [Expressive button sizes](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-sizes). Check `sm`, `md`, `lg`, and `xl`. In the standard spacing mode, expect primary and subtle heights of 40, 46, 52 and 60 px and outline heights of 28, 32, 36 and 40 px. All twelve heights matched in the local styled preview. The XL samples matched in dark Cyan as well. Figma’s original 30 masters stayed at `md`, and five sampled instances retained their overrides.
8. Select the [Cyan card’s muted text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1178-1831) and open Stark Contrast. Expect at least 4.5:1 for normal text. Stark reported 6.37:1 after the repair.

### Automated and hosted evidence

The earlier focused heading, section-frame and StudioButton run passed 13 tests. This size change passed nine StudioButton unit tests. Preview deployment and provider behavior are **Not run**. Persistence, authorization and conflict tests are not applicable to these presentation-only changes.

---

## draft-recovery

**Browser recovery, failed save and conflicts — task 08**

**Scope/status:** Implemented for the main editor.

**Prerequisites:** Use two tabs in one disposable account. Recovery is local to this browser/session.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Edit without saving; wait for Recovery saved in this tab, reload and inspect Review recovered work. | The latest local draft is offered for review; no server save or publication occurred. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Choose Restore recovered draft, then simulate a failed save using the fixture test. Retry after clearing the failure. | Draft content survives the failure and can be saved explicitly. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save a newer revision in the second tab, then try saving the first tab's stale draft. | A conflict is shown instead of overwriting the newer save. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Compare/reconcile recovered work with the newer saved revision before retrying. | The UI does not silently replace newer work; public content remains unchanged. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Type a value and immediately reload or leave the editor, then return. | Pending work is written on exit and offered for recovery. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Reload the stale tab after the second tab saves, then choose **Discard recovery**. | Restore is disabled for the older record, which stays readable. Discarding removes only the recovery and keeps the newer saved content. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Block browser storage using the recovery unit test, then select **Retry recovery save** once storage works. | The failure stays visible until the retry succeeds. The editor does not claim that recovery was saved early. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Make an unsaved edit, sign out and confirm leaving. Also check expired and corrupt records using the unit tests. | Sign-out clears this tab's recovery. Records that are invalid or older than 24 hours are not restored. | Not run |

Run the matching automated checks:

```sh
pnpm exec vitest run --project @internal/pageforge packages/pageforge/src/editor/portfolio/recovery
```

### Related evidence and detail

- [e2e/edit/editor-workflow.spec.ts](../../apps/devstudio/uitests/e2e/edit/editor-workflow.spec.ts)

Return to the [manual testing index](#index).

---

## editor-presentation

**Studio editor header, sections and footer**

**Scope/status:** Implemented for the studio editor. The grouped site footer is shared with the Mystudio homepage.

**Prerequisites:** Use a disposable confirmed owner with a saved profile, or run the local Playwright fixtures. Use the [shared setup and result rules](#before-you-start). Replace `test-owner` with the disposable account's username.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Edit your portfolio](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Load the editor at desktop and phone widths. Use the skip link and inspect the Workspace, Examples and Help links. | The studio header identifies the workspace. The editor title, save action and revision status fit at both widths. | Local Chromium verified layout at 1440px and 390px. Hosted review pending. |
| 2 | [Import Google](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select Import Google. Read the privacy information, change categories and check the consent label. | The heading, explanation, checkbox choices and permission controls are distinct. Reading profile data requires explicit consent. | Desktop and mobile fixtures verified consent and applying details to an unsaved draft. Hosted review pending. |
| 3 | [Studio footer](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Scroll below Preview your draft and the draft action row. Follow Portfolio examples in the footer. | Draft actions appear before the site footer. The grouped Studio, Explore and Resources links reflow on mobile. Portfolio examples opens the homepage at the examples section. | Local Chromium verified link groups, the lower copyright line and the examples link at both widths. Hosted review pending. |
| 4 | [Homepage footer](https://mydevstudio.vercel.app/) | `/` | Open the footer while signed out. Follow Sign in and use the browser Back button. | The grouped footer shows the signed-out action. Sign in opens the login page. | Local homepage checks verified that Sign in opens the login page. Hosted review pending. |
| 5 | [Appearance](http://localhost:3001/test-owner/edit) | `/test-owner/edit` | Choose **Appearance**, set the default to Light, select Soft violet and choose Preview dark. Enable a video hero, then remove it. | Only the sample changes mode. Light remains selected. Video shows a poster field and removing the hero hides it. | Not run |

### Related verification

- [Google import and consent fixture](../../apps/devstudio/uitests/e2e/edit/google-import.spec.ts)
- [Editor save and recovery fixture](../../apps/devstudio/uitests/e2e/edit/editor-workflow.spec.ts)
- [Homepage browser checks](../../apps/devstudio/uitests/e2e/home/home.spec.ts)
- [Google import manual guide](#google-import)

Return to the [manual testing index](#index).

---

## ui-editors-review-checks

### Editor panels and revision loading

Run `pnpm storybook` on port 6006. Use the fictional portfolio data. No account is needed.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Catalog picker](http://localhost:6006/?path=/story/ui-editors-catalog-picker--mobile) | `/?path=/story/ui-editors-catalog-picker--mobile` | Inspect the list and selected example on a phone. | The active preview and search fit the available width. | Not run. |
| 2 | [Empty catalog](http://localhost:6006/?path=/story/ui-editors-catalog-picker--wide-empty) | `/?path=/story/ui-editors-catalog-picker--wide-empty` | Inspect the empty results. | The picker shows an empty state without a stale preview. | Not run. |
| 3 | [Section library](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog--browse) | `/?path=/story/pageforge-portfolio-section-catalog--browse` | Search for FAQ and open its preview. | The preview displays questions and answers. | Not run. |
| 4 | [Source picker](http://localhost:6006/?path=/story/ui-editors-source-picker--all-variants) | `/?path=/story/ui-editors-source-picker--all-variants` | Compare manual and linked content. | The selected source and available options are clear. | Not run. |
| 5 | [Layout picker](http://localhost:6006/?path=/story/ui-editors-layout-picker--compact) | `/?path=/story/ui-editors-layout-picker--compact` | Tab through the available layouts. | Keyboard focus stays visible in the compact view. | Not run. |

Check [revision history](http://localhost:6006/?path=/story/pageforge-portfolio-revision-history--loading) at `/?path=/story/pageforge-portfolio-revision-history--loading`. Open the loading history fixture and inspect it with the accessibility tree. **Expected:** Loading is announced and no false empty-history message appears. **Manual result:** **Not run**.

## editor-workspace

**Portfolio editor workspace — manual testing**

With `pnpm storybook` running, open the [PageForge portfolio workspace](http://localhost:6006/?path=/story/pageforge-portfolio-editor-workspace--profile). Choose Edit, change Professional title, click Done editing and select CV. The preview should show the unsaved title. At phone width, open the sidebar and choose a section. The panel should close and show the selected form. Manual result is **Not run**.

**Scope/status:** Local implementation keeps the “Edit your portfolio” studio heading. The default view is the private preview. Edit and section navigation open the selected form inline. Phone screens default to the Mobile preview and other screens to Desktop. Production deployment is not verified.

**Prerequisites:** Run the local fixture server and application using the Playwright configuration. Use the disposable desktop/mobile preview-owner and workspace-owner accounts; never use a production account for failure or conflict checks. Desktop width: 1440px; mobile: 390px; tablet: 1024px. See [shared setup and result rules](#before-you-start).

**Inline editor verification:** `pnpm check`, 695 unit tests, the Mystudio production build, and six desktop and mobile Chromium tests passed. Browser checks used local fixtures and covered compact sidebar navigation, mobile section selection, draft retention, save retry, and guided setup recovery. The manual walkthrough is pending.

**Previous lightbox integration verification — 7 November 2026:** Production build, `pnpm check` and all 632 unit tests passed, plus 28 focused component tests. The broad editor and managed-portfolio browser run passed 36 cases and skipped the existing duplicate mobile review test. Six stale-selector/storage-key failures passed after test updates; the mobile Google onboarding click still times out because layout content intercepts it. Device defaults, focus, draft retention, private saves, failure/retry, layouts and managed editing are covered with local fixtures. No deployment or live provider verification is claimed.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | At 1440px, click Collapse sidebar, select Publishing, and click Expand sidebar. | The sidebar starts at the top. Header and footer narrow with it. Publishing opens in the workspace. | Not run |
| 2 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Change Professional title; select Experience, expand an entry, then return to Profile. | Draft values remain; only the selected collection entry is expanded. No save or publish occurs from navigation. | Not run |
| 3 | [Mobile editor](http://localhost:3100/mobile-preview-owner/edit) | `/mobile-preview-owner/edit` | At 390px select an Editor section; use Back to preview, then Edit. | The picker includes grouped sections. The form and save actions fit the page. Back to preview displays the unsaved draft. | Not run |
| 4 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Select CV in the preview; change website/CV field visibility independently. | CV content uses CV-specific visibility; private projects and birthdate are excluded. Saved PDF download is clearly distinguished from unsaved content. | Not run |
| 5 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Choose Review & publish with an unsaved draft. | Publishing opens; Review publication stays disabled until Save changes succeeds. Saving alone does not publish. | Not run |
| 6 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Simulate one failed PUT; Save changes, retry, then reload. | Failure retains edited fields. Retry persists the draft; reload shows the saved value. | Not run |
| 7 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Open Draft tools; test checklist, undo/redo; reload unsaved work. | Controls remain available; actionable recovery notice appears above the workspace; stale revisions still block saving. | Not run |
| 8 | [Public portfolio](http://localhost:3100/desktop-preview-owner) | `/desktop-preview-owner` | Visit while signed out, then open the owner editor using another disposable account. | Private public page stays unavailable; unauthorized owner edits stay blocked. | Not run |
| 9 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Open **Layout**, choose a composition, add and reorder footer links, then open **PDF** and change the page size and contact options. | Layout and footer edits stay in the draft. The PDF has independent settings and native select controls. | Not run |

For isolated controls, start `pnpm storybook` and open [Layout Editor](http://localhost:6006/?path=/story/studio-layout-editor-layouteditor--footer-links) or [PDF Settings](http://localhost:6006/?path=/story/studio-cv-settings-editor-cvsettingseditor--contact-hidden).

### Save status footer

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Open the editor, change the professional title, then click **Save changes**. | The status and revision sit flush against the bottom of the heading card. The status reflects the unsaved edit and the revision updates after saving. | Not run |
| 2 | [Mobile editor](http://localhost:3100/mobile-preview-owner/edit) | `/mobile-preview-owner/edit` | Open at 390px and check the bottom of the heading card. | The save status and revision fit in the footer without extra space inside the card. | Not run |

### Previous device preview and lightbox checks

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 9 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Open on desktop without touching the size controls. | Preview is visible; Desktop · 1280px is selected; edit fields are inside a closed lightbox. | Passed in local automated checks; screenshots reviewed |
| 10 | [Mobile editor](http://localhost:3100/mobile-preview-owner/edit) | `/mobile-preview-owner/edit` | Open on a phone without touching the size controls. | Preview is visible and Mobile · 375px is selected. | Passed in local automated checks; screenshots reviewed |
| 11 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Click Edit, change Professional title, close with Escape, then reopen Edit. | Lightbox traps keyboard focus; closing returns focus to Edit; preview updates; unsaved text survives closing and reopening. | Passed in local automated checks; screenshots reviewed |
| 12 | [Mobile editor](http://localhost:3100/mobile-preview-owner/edit) | `/mobile-preview-owner/edit` | Edit, use the section picker, then Save changes; simulate one failed request before retry. | Form remains scrollable; footer actions stay available. Save uses the existing form. A failure retains values and a successful retry saves privately. | Passed in local automated checks; screenshots reviewed |
| 13 | [Desktop editor](http://localhost:3100/desktop-preview-owner/edit) | `/desktop-preview-owner/edit` | Choose Tablet manually; open and close Edit or resize the browser. | The explicitly selected preview size is retained. | Passed in local automated checks; screenshots reviewed |

### Related evidence and detail

- [Figma design](https://www.figma.com/design/kUZPyqUNjpMnUpwFATHp45?node-id=3-223).
- [Sortable list keyboard and reorder tests](../../public-packages/ui/src/editors/sortable-list/SortableList.test.tsx).
- [Editor browser checks](../../apps/devstudio/uitests/e2e/edit/editor-workspace.spec.ts).
- [Existing recovery guide](#draft-recovery) and [publication guide](#publication).

The CV panel previews content and visibility. PDF layout and pagination continue to use the existing saved-CV download. No publication, ownership or database rules change in this feature.

- At [Edit portfolio](http://localhost:3001/test-owner/edit) (`/test-owner/edit`), scroll below the editor. Expect the editor actions at the bottom without a marketing footer overlapping the sidebar. Manual verification pending.

---

## environment-modules

**Application environment modules — manual testing**

**Scope/status:** Both apps use their typed env modules for runtime configuration. Shared packages and standalone seed scripts retain their own environment access. Import the app module using a relative path; the Studio alias currently covers only features.

**Prerequisites:** Node 24, pnpm 11 and installed dependencies. Copy each app’s `.env.example` to its own `.env.local`; use disposable credentials. Empty optional settings are treated as absent. Existing feature guards still enforce integration requirements. No production credentials are needed to validate schemas.

**Manual result:** Not run. Modules validate when app consumers import them. No explicit build-configuration import has been added.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio](http://localhost:3001/) | `/` | Import the Studio env module in a temporary local consumer and read an optional setting with no credentials configured. | Undefined optional value; no missing-credential validation error. | Not run |
| 2 | [Fitness](http://localhost:3002/) | `/` | Import the Fitness module in a temporary local consumer, set `APP_URL=invalid`, restart and then retry with `http://localhost:3002`. | Invalid URL fails validation; corrected URL passes. | Not run |
| 3 | [Studio](http://localhost:3001/) | `/` | In a temporary client consumer, attempt to read a server-only setting. Remove the temporary consumer afterward. | Access is rejected; secret value is not returned. | Not run |

Settings are strings, including flags and numeric limits, to preserve existing comparisons. No defaults replace existing feature-specific fallbacks. The modules do not load `.env.local` themselves; Next.js handles loading for app execution. Standalone scripts must load their environment explicitly.

---

## examples

**Server-rendered fictional portfolios and images**

**Scope/status:** Implemented.

**Prerequisites:** No account or database is needed for fictional examples.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Reload with browser JavaScript disabled, then inspect the example cards. | Example content and artwork are present in the server response; no client fetch is needed to discover them. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/p/examples/lena-park) | `/p/examples/lena-park` | Open the fictional portfolio, follow its sample CV download and return. | A complete example and PDF load; the page is clearly fictional and requests no indexing. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Try designer, retail, consultant, engineer, trainer and writer audiences. | Examples use different compositions and relevant images; layouts do not all repeat one vertical section stack. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/p/examples/lena-park) | `/p/examples/lena-park` | Block an example image request and reload. | Useful text and navigation remain readable; no unrelated content disappears. | Not run |
| Appearance | [Open the homepage](https://mydevstudio.vercel.app/) | `/` | Scroll to Your theme. Your character. and inspect the theme tiles and the Palette colors list. | Studio, Paper, Graphite, Bloom, Gloom, Ink, Dune and Harbor are theme tiles. Palette colors stay in a separate list. | Not run |
| Assistant backdrop | [Open Examples](https://mydevstudio.vercel.app/#examples) | `/#examples` | Scroll from the websites carousel into the Studio Assistant on desktop and mobile in light and dark mode. | The orbits and glow fade in at the section edge. The heading and prompt stay fully visible. | Not run |

### Related evidence and detail

- [e2e/examples/examples.spec.ts](../../apps/devstudio/uitests/e2e/examples/examples.spec.ts)
- [e2e/home/examples.spec.ts](../../apps/devstudio/uitests/e2e/home/examples.spec.ts)

Return to the [manual testing index](#index).

---

## featured-portfolio

**Featured engineer portfolio**

**Scope/status:** Published engineer portfolio layout and featured introduction, including the résumé and contact actions, experience folders, and language cards.

**Prerequisites:** Use the local Playwright fixture for the main portfolio and the Storybook engineer preview. Use the [shared setup and result rules](#before-you-start).

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Main portfolio](http://localhost:3100/yusufyilmz) | `/yusufyilmz` | Open at desktop and phone widths. Inspect Selected work and follow Explore my work. | The hero and work list sit side by side on desktop and stack on phones. The action scrolls to Projects. | Passed in Chromium at 1440px and 390px. The work link reached Projects and the layout fit the viewport. |
| 2 | [CV PDF](http://localhost:3100/yusufyilmz/cv.pdf) | `/yusufyilmz/cv.pdf` | Open Download CV from the hero. | The linked route serves the published PDF. | Passed in the local fixture. The hero linked the CV and the route returned HTTP 200 with application/pdf. |
| 3 | [Featured Storybook page](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--spotlight) | `/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--spotlight` | Compare light and dark. Enable reduced motion and refresh. | The wash follows the palette. Reduced motion displays the full backdrop immediately. | Passed in the light and dark Storybook previews. The local main portfolio backdrop had no animation with reduced motion. |
| 4 | [Standard Storybook page](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--published) | `/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--published` | Compare the standard Engineer preview. | The standard Engineer layout uses its existing hero. | Passed in Storybook. The existing orbit was present and the featured work panel was absent. |
| 5 | [Plain hero](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-layouts--engineer) | `/?path=/story/pageforge-portfolio-layouts--engineer` | Scroll to the top and inspect the introduction at desktop and phone widths. | The backdrop shows through the introduction with no outer border. Selected work retains its own border. | Passed in Chromium at 1100px in dark mode and 390px in light mode. |
| 6 | [Framed hero](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-layouts--engineer-framed) | `/?path=/story/pageforge-portfolio-layouts--engineer-framed` | Compare the same introduction at both widths. | A tinted panel with a rounded border surrounds the introduction and Selected work. | Passed in Chromium at 1100px in dark mode and 390px in light mode. |

On the main portfolio, also check that the intro and hero buttons have readable letter spacing and that the decorative backdrop stays behind the content at both viewport widths.

### Section layout

Open the fictional [Section Layout story](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--section-layout) at `/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--section-layout`.

| Action | Expected result | Evidence |
| --- | --- | --- |
| Compare adjacent sections and the footer at 1280px and 390px using comfortable spacing. | Sections and the footer have a 64px gap on desktop and a 48px gap at phone width. | Chromium measured a 64px gap in dark mode and a 48px gap in light mode. |
| Inspect the Languages section and the About Me actions at both widths. | Each card shows the language and its saved proficiency. The cards use three columns at 1280px and one at 390px. The centered résumé and contact controls fit without overflow and wrap on phones. | Passed in both Chromium layouts. |
| Select Harbor Library by click or keyboard. Compare the header surfaces with the Atlas project card. | The selected header moves together with the expanded details. Company names align left, dates align right, and inactive headers use the project card surface color. | A desktop click and mobile keyboard selection moved the header and opened the details. Header and project colors matched in both modes. |

### Résumé preview

On the [fixture portfolio](http://127.0.0.1:3100/yusufyilmz), open **View my Resume** in About Me. The link opens `/yusufyilmz/cv.pdf?view=1` in a new tab. Confirm that Chrome displays its PDF viewer. Use **Download CV** in the featured hero to compare the download at `/yusufyilmz/cv.pdf`.

The fixture link target, valid PDF bytes, and `inline` and `attachment` response headers were verified on the production build. Chrome viewer interaction was unavailable in the test environment.

Return to the [manual testing index](#index).

---

## fitness-assistants

**Fitness assistant**

**Scope/status:** The signed-in workspace header opens a full-page assistant at `/?view=Assistant`. AI modes generate drafts for review. Shopping lists use the existing weekly planner, and immediate notifications use the current device’s notification permission.

**Prerequisites:** Use the branch preview, a disposable owner with a fictional gym plan, workout, and meal ingredients. For AI modes use configured preview `OPENAI_API_KEY`, `REDIS_URL`, and `REDIS_TOKEN`. Set the preview's allowed app origin. Use stubs to avoid provider usage. Grant browser notification permission on the test device for the send step. The production links identify the routes after rollout. Substitute the preview hostname for review.

**Manual result:** Hosted verification pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Fitness Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Choose a plan, open **Fitness assistant**, select **Fitness Planner**, enter a fictional goal, and click **Send message**. | The proposal relates to the selected plan. Generating alone leaves tasks unchanged. | Local route and browser fixtures. |
| 2 | [Fitness Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Click **Review** for a suggestion. Edit its title or notes and click **Save task**. | Only the reviewed suggestion is saved under the selected plan. | Local browser fixture. |
| 3 | [Fitness Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Choose **Notification Coach**, select a workout, enter timezone or quiet-hour preferences, and generate. Click **Review schedule** and inspect the editor before saving. | The preview shows time, days and example copy. The editor pre-fills time and days. The preview itself sends no notification. | Local browser fixture. |
| 4 | [Fitness Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Generate after a second session changes the saved plan, or try after using the test attempt allowance. | The app asks for a reload or reports the limit. It makes no plan changes. | Local API fixtures cover stale revision and rate limits. |
| 5 | [Fitness Demo](https://myfitnessstudio.vercel.app/preview?view=Tasks) | `/preview?view=Tasks` | Open the signed-out demo. | The Fitness assistant control is absent and the API requires a confirmed account. | Local API rejection fixture. Hosted verification pending. |
| 6 | [Fitness Today](https://myfitnessstudio.vercel.app/?view=Today) | `/?view=Today` | Open **Fitness assistant** in the header and choose **Workout sets**. Select a gym plan and generate a draft. Review each exercise and choose **Add proposed sets**. | The reviewed workout, exercises and target repetitions appear under the gym plan. Actual reps and weight are empty. | Local desktop and mobile fixtures. |
| 7 | [Fitness Today](https://myfitnessstudio.vercel.app/?view=Today) | `/?view=Today` | Choose **Edit a task**, select a workout and request a title change. Click **Review task edit**, then save in the editor. | The proposed title is prefilled. Saving updates only the selected task. | Local desktop and mobile fixtures. |
| 8 | [Fitness Today](https://myfitnessstudio.vercel.app/?view=Today) | `/?view=Today` | Choose **Shopping list**. Review the active week’s groceries and click **Save weekly shopping list**. | Items use quantities from planned meals. Saving opens the Week shopping checklist. | Local desktop and mobile fixtures. |
| 9 | [Fitness Week](https://myfitnessstudio.vercel.app/?view=Week) | `/?view=Week` | Open **Fitness assistant**, choose **Send a notification**, enter a fictional message and click **Send to this device**. | The message appears on this device with granted permission. Otherwise the assistant explains the permission requirement. | Browser fixture covers the worker and permission result. Hosted device check pending. |
| 10 | [Fitness Assistant](https://myfitnessstudio.vercel.app/?view=Assistant) | `/?view=Assistant` | Open the Assistant directly. Check the centered prompt and starter actions. Send a fictional request with Enter, then choose **New chat**. | The reply appears in the page conversation. New chat restores the starter screen without changing saved data. | Desktop and mobile fixtures. |
| 11 | [Fitness Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Click **Fitness assistant** in the header, then use the browser’s Back action. | The assistant opens at its own URL. Back returns to Tasks. | Desktop and mobile fixtures. |

[Rollout and configuration](../dev-studio/assistant-rollout.md)

---

## fitness-login

**Fitness login and saved workspace compatibility**

**Scope/status:** PR #97 fixed workspace loading after the standalone-to-monorepo deployment move. Accepts stored exercise prescriptions, set history and postponed-workout details while keeping earlier basic records valid. No database migration or record rewrite is required. This does not enable Google OAuth or add standalone exercise editing features.

**Prerequisites:** A disposable confirmed Fitness owner, a different account and a signed-out browser. Use fictional exercise history and postponed workouts in a test database; never edit production records to create fixtures. Fitness currently uses its own Supabase project; Studio sessions on a different hostname do not establish a Fitness session.

**Observed configuration issue during PR #97:** Production Google authorization returned `Unsupported provider: provider is not enabled`. An administrator must enable Google with the appropriate OAuth client in [Fitness Auth providers](https://supabase.com/dashboard/project/dtqqopvrimmlmntnlegx/auth/providers). Configure Google's authorized redirect URI as `https://dtqqopvrimmlmntnlegx.supabase.co/auth/v1/callback`, and allow the Fitness application callback URL in Supabase. Do not change projects or copy another project's secrets to bypass this setup.

Use the production links below after deployment, or replace the origin with the actual HTTPS preview URL and configure its callback. Local Fitness runs at `http://localhost:3002`.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Login](https://yusuf-fitness-os.vercel.app/login) | `/login` | Open signed out; sign in with a disposable confirmed owner's email and password. | Redirects to the day view with a valid Fitness session. | Login page HTTP 200; real credential login not run. |
| 2 | [Google login](https://yusuf-fitness-os.vercel.app/login) | `/login` | Choose Google sign-in after enabling the provider; return through the callback. | Google consent completes and the app opens. | Blocked: live provider authorization returns HTTP 400, provider disabled. |
| 3 | [Callback](https://yusuf-fitness-os.vercel.app/auth/callback) | `/auth/callback` | Complete the Google flow in step 2, then reload the workspace. | Session survives reload; no workspace connection error. | Not run; requires configured provider and disposable account. |
| 4 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | Load a fixture containing standalone exercise details and a postponed workout. | Existing records load without a parsing error. | Local schema and SQL repository regression passed. Deployed acceptance not run. |
| 5 | [Workspace API](https://yusuf-fitness-os.vercel.app/api/state) | `/api/state` | Check the request status in browser Network without copying private payloads. | Configured workspace returns 200 after deployment. | Before PR #97: production HTTP 500. Signed-in acceptance not run. |
| 6 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | As fixture owner, edit an exercise title, save and reload; inspect the test database details. | Title changes; prescription, historical reps/weight/notes and postponed flag remain intact. Earlier basic records still load. | Local domain and SQL roundtrip regression passed; hosted/manual save not run. |
| 7 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | As a different account and signed out, attempt to save; as owner retry with a stale revision. | Existing write permissions and revision conflict protection remain enforced. No ownership change. | Existing repository isolation/conflict tests passed; hosted/manual checks not run. |

See [Private Fitness workspaces](#fitness-workspaces) for the new access model and two-account checks.

---

## fitness-shared-ui

**Fitness shared controls and notifications**

**Scope and prerequisites.** Use a confirmed disposable Fitness account with a fictional plan and meal. The public demo can verify navigation and read-only controls. These production links apply after the change is deployed. Use the branch preview origin for earlier testing. Background push requires the existing notification setup.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Reveal a plan and choose Edit. Tab through the editor, then press Escape. | The shared dialog focuses Title, keeps keyboard focus inside, and returns focus to Edit when dismissed. | Local desktop and mobile browser checks. Hosted check pending. |
| 2 | [Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | In the editor choose Archive, then Cancel. Reopen and confirm on a disposable task. | The shared confirmation leaves the task alone on Cancel. Confirm archives the task and subtasks while retaining saved instances. | Local cancellation check. Hosted archive pending. |
| 3 | [Tasks](https://myfitnessstudio.vercel.app/?view=Tasks) | `/?view=Tasks` | Edit a title and select Save task. Select Undo before the feedback closes. | Save feedback appears and Undo restores the prior value. | Local browser save and Undo fixture. Hosted check pending. |
| 4 | [Week](https://myfitnessstudio.vercel.app/preview?view=Week) | `/preview?view=Week` | Switch between Shopping checklist, Meals to prepare, and Choose ingredients using arrow keys and touch. | The selected tab and panel update. An empty week shows guidance and the demo cannot save. | Local keyboard and mobile fixtures. Hosted check pending. |
| 5 | [Calendar](https://myfitnessstudio.vercel.app/?view=Calendar) | `/?view=Calendar` | Choose a date and open or save its day plan. | The shared card shows the selected day's controls and preserves calendar behavior. | Hosted save pending. |
| 6 | [Today](https://myfitnessstudio.vercel.app/) | `/` | Open a date with no activities. | The shared empty state explains how to start a day. | Hosted check pending. |
| 7 | [Device notifications](https://myfitnessstudio.vercel.app/?view=More) | `/?view=More` | Enable open-app notifications and schedule a fictional reminder. Repeat with permission denied. | Delivery uses the shared notifications client after permission is granted. Denied permission produces no reminder. | Existing browser and worker fixtures. Live device check pending. |
| 8 | [Today preview](http://127.0.0.1:3002/preview?date=2026-11-06&view=day) | `/preview?date=2026-11-06&view=day` | Hover **Previous** and **Next** in light and dark mode. In an editable fixture, hover **Add task**, then open it. | Each enabled button lightens on hover and its label stays readable. The date buttons navigate, and **Add task** opens the editor. The preview keeps **Add task** disabled. | Local browser checks passed in both themes. Hosted check pending. |

See the [notification and PWA checklist](#notifications) for Web Push, Realtime, service worker and physical device checks.

---

## fitness-task-plans

**Fitness task plans — manual testing**

**Scope/status:** Implemented for the My Fitness Studio Tasks workspace. The plan selector, action icons, summary, task details, and pagination share one full-width card. Each drill-down shows the selected task and its immediate children.

**Prerequisites:** Use a matching preview or build and a disposable signed-in fitness account. Create at least two fictional plans. Include a workout with a superset, exercise and set in one plan. Use the linked production routes once the change ships, or substitute your preview hostname while keeping the exact path.

**Manual result:** Local desktop and mobile checks passed on November 6, 2026 using fictional fixtures. Hosted checks are pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Use **Choose plan** in the card header and **Next plan** / **Previous plan** at the bottom of the card. On a phone, also swipe the summary. | The shared accent-gradient card keeps the toolbar, active summary, task list, and paging together. The position and task list match the selected plan. | Local desktop and mobile browser coverage for the controls. Hosted check not run. |
| 2 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Focus the **Plans** carousel and press the left and right arrow keys. Open the workout, then its superset, exercise, and set. Click a parent in the task breadcrumb. | Each step shows only the current task and its direct children. Opening a task focuses its heading. The set shows its target reps. | Local browser coverage. Hosted check not run. |
| 3 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Open a workout and use the **Add subtask** icon in the card header. Save a fictional task. Return to the plan, use its pencil icon, save a title change, then choose **Undo**. | The new task appears under the workout. The carousel title updates after editing and returns to its original value after Undo. | Local save and Undo fixture. Hosted check not run. |
| 4 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Open the plan’s pencil icon, choose **Archive**, cancel, then dismiss the editor. Check the workspace in dark mode and at phone width. | The plan stays visible, focus returns to the pencil icon, and controls and labels fit the viewport. | Local archive-cancel, focus, dark and overflow checks. Hosted check not run. |
| 5 | [Open demo Tasks](https://myfitnessstudio.vercel.app/preview?view=Tasks) | `/preview?view=Tasks` | Open the signed-out demo and inspect **New task**, the pencil icon, and **Add subtask** in the card header. | The demo shows the plan and its task list in one card. Editing icons are disabled and a single plan needs no pager. | Local read-only demo check passed. Hosted check not run. |

The browser checks above are historical evidence from the standalone Fitness app. The retained task-plan rules are covered by [shared task service tests](../../packages/lib/src/services/task/task.test.ts).

---

## fitness-workspaces

**My Fitness Studio workspaces and shared UI**

**Scope/status.** Each confirmed account can use its own Fitness workspace. Existing accounts retain their records. Public preview uses fictional activities. The daily dashboard, settings, and loading and error states use shared UI components. The existing workspace schema supports this release.

**Prerequisites.** Use two confirmed disposable Fitness accounts and two browser profiles. Use fictional logs. For Google self-service signup, enable Google and new-user signup in the Fitness Supabase project and allow the deployment's callback URL. Email/password testing requires provisioned accounts. Set `APP_URL` to the tested origin. Local examples use port 3002. For deployed checks, replace the origin with the Fitness preview or production host.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Fitness workspace](http://localhost:3002/) | `/` | Open in a signed-out browser. | Redirects to sign-in. | Local browser fixture. Hosted check not run. |
| 2 | [Workspace API](http://localhost:3002/api/state) | `/api/state` | Open signed out, including with a different account ID in the query. | HTTP 401 with no workspace snapshot. | Local API tests. Hosted check not run. |
| 3 | [Sign in](http://localhost:3002/login) | `/login` | Sign in as account A, then repeat in a separate browser with account B. | Each sees only their own workspace. A new account starts with an empty routine and an editable meal plan. | Route and SQL isolation fixtures. Live credential flows not run. |
| 4 | [Daily dashboard](http://localhost:3002/) | `/` | In account A, click **250 ml water** and reload. Reload account B. | A sees the extra 0.25 L. B's data stays the same. | SQL saves and independent account reads tested locally. Manual hosted check not run. |
| 5 | [Workspace API](http://localhost:3002/api/state) | `/api/state` | Using disposable fixtures, submit account A's snapshot ID and revision with account B's session. Repeat a stale revision save under the correct session. | Both return HTTP 409. Neither overwrites records. | API precondition and SQL revision tests. Hosted check not run. |
| 6 | [Settings](http://localhost:3002/?view=More) | `/?view=More` | Select **Sign out**, then reopen the workspace. | Sign-in appears and private data is unavailable. | Browser auth and route fixtures. Hosted check not run. |
| 7 | [Public demo](http://localhost:3002/preview) | `/preview` | Open signed out. View **Daily progress**, **Hydration**, and **More**. Open Appearance controls and switch theme at phone and desktop sizes. | Fictional activities appear, writes stay disabled, and the demo makes no private workspace or notification requests. Both themes stay readable. | Local desktop and mobile browser coverage. Hosted check not run. |
| 8 | [Device settings](http://localhost:3002/?view=More) | `/?view=More` | With push configured, enable reminders for both accounts on separate devices and schedule fictional tasks for the same minute. | Each subscribed device receives its own reminder. | Local worker and SQL fixtures. Live provider and device check not run. |

See [the notification and PWA checklist](#notifications) for scheduler and device prerequisites and [saved workout compatibility](#fitness-login) for regression steps for existing records.

| Branding check | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 9 | [Public demo](http://localhost:3002/preview) | `/preview` | Open on desktop and inspect the sidebar and tab title. | Both show My Fitness Studio. | Hosted check not run. |
| 10 | [Sign in](http://localhost:3002/login) | `/login` | Open the sign-in screen and inspect the brand. | My Fitness Studio appears above the form. | Hosted check not run. |
| 11 | [Install manifest](http://localhost:3002/manifest.webmanifest) | `/manifest.webmanifest` | Check the full and short names, then install from the browser on a test device. | Full name is My Fitness Studio and short label is Fitness Studio. | Hosted install not run. |

### Branded address rollout

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 12 | [Existing state API](https://yusuf-fitness-os.vercel.app/api/state) | `/api/state` | After deploying the private workspace release, request the endpoint signed out. | HTTP 401 with no workspace snapshot before attaching the new host. | Hosted check pending. |
| 13 | [New sign-in page](https://myfitnessstudio.vercel.app/login) | `/login` | Open the new address and sign in with a disposable confirmed Fitness account. | The branded login opens on HTTPS and the account's private workspace loads. | Hosted check pending. |
| 14 | [New Auth callback](https://myfitnessstudio.vercel.app/auth/callback) | `/auth/callback` | Complete Google sign-in using the new domain once Google is configured. | Returns to the same hostname and loads the account's workspace. | Hosted check pending. |
| 15 | [New workspace](https://myfitnessstudio.vercel.app/) | `/` | Save a fictional water entry. Sign in as the same user at the old address and reload. | The save succeeds on the new host and the same record appears on both. | Local tests cover both configured origins. Hosted check pending. |
| 16 | [New state API](https://myfitnessstudio.vercel.app/api/state) | `/api/state` | Request signed out. Attempt a fixture write with an unrelated Origin. | The read returns 401 and the write returns 403. | Local API checks cover signed-out and cross-origin requests. Hosted check pending. |

---

## google-import

**Optional Google profile import**

**Scope/status:** Optional configured integration.

**Prerequisites:** Use a disposable confirmed account and configured Google People/OAuth test consent.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Import Google and choose profile categories. | Category consent is separate from sign-in; birthdate is off by default and mail/contacts are not requested. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Grant selected test permissions and review the returned values. | Only requested available categories appear; absent fields are not fabricated. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Cancel, then retry and apply selected reviewed fields to the draft. | Cancel leaves data unchanged; apply does not save/publish or change the login account. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Deny consent or remove a returned category using the fixture scenario. | Failure is readable and the original draft remains intact. | Not run |
| 5 | [Managed profile](http://localhost:3001/studio/portfolios) | `/studio/portfolios` | As an administrator, edit a managed test profile and open Import Google. | The editor explains that import is available only in the owner's workspace. No consent prompt opens. | Not run |

### Related evidence and detail

- [Consent, cancellation and draft tests](../../apps/devstudio/src/components/pageforge/portfolios/google-import/GoogleImportEditor.test.tsx)
- [e2e/edit/google-import.spec.ts](../../apps/devstudio/uitests/e2e/edit/google-import.spec.ts)

Return to the [manual testing index](#index).

---

## page-layouts

**Platform and Studio page layouts**

Use the local Mystudio fixture build in desktop and mobile Chromium. Start signed out, then use a fictional workspace owner. Hosted checks are **Not run**.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Home](http://localhost:3100/) | `/` | Open navigation on a phone. Choose Questions, then Light and Türkçe in the footer. | Six links are available. Questions scrolls to the FAQ. Turkish opens at `/tr` in light mode. | Passed locally in desktop and mobile Chromium. |
| 2 | [Turkish home](http://localhost:3100/tr) | `/tr` | Open the footer privacy link. | The legal page keeps Turkish and the brand links back to `/tr`. | Passed locally in desktop and mobile Chromium. |
| 3 | [Account](http://localhost:3100/studio/account) | `/studio/account` | Sign in as the fixture owner. Check the profile menu and footer, then visit the owner’s portfolio editor at `/[username]/edit`. | The workspace shows account controls and a footer. The editor keeps account and appearance controls without footer navigation. | Passed locally in desktop and mobile Chromium. |
| 4 | [Platform header](http://localhost:6006/?path=/story/app-page-shell-platform-header--visitor) and [Studio header](http://localhost:6006/?path=/story/app-page-shell-studio-header--with-sites) | `/` and `/studio/account` | Run `pnpm storybook`. Compare light and dark modes, select Pink, then set shadows to None. | The bottom edge and soft glow follow the brand and fade toward the corners. With shadows off, only the line remains. | Not run since the headers moved out of the old layouts. |
| 5 | [Home](http://localhost:3100/) | `/`, `/login`, `/auth/privacy`, `/portfolios/examples/maya-chen`, `/tr` | Move between these pages without reloading, then go back. | Each page has one `main`. The home, sign-in and legal pages show the public header and footer; the example portfolio shows none of MyStudio's. | Passed locally in desktop and mobile Chromium (`page-chrome.spec.ts`). |
| 6 | [Turkish home](http://localhost:3100/tr) | `/tr` | Press Tab, then Enter. Open `/portfolios/examples/maya-chen` and press Tab. | **İçeriğe geç** moves focus past the header. On the example portfolio the app's skip link is hidden and the portfolio's own link stays. | Passed locally in desktop and mobile Chromium (`page-chrome.spec.ts`). |
| 7 | [MyDevPortfolio home](http://localhost:3002/) | `/`, `/setup` | Run `pnpm dev:devportfolio`. Press Tab, then Enter on the home page. Open setup. | **Skip to content** passes the navigation. Setup shows no home navigation. | Not run by hand. Unit tests cover the one `main`, its order and the header slots. |
| 8 | [Studio account](http://localhost:3100/studio/account) | `/studio/account`, `/studio/chat`, `/studio`, `/[username]/edit` | Sign in as the fixture owner and move between these pages. | Account and Studio home show the Studio header and footer. Chat shows neither. The editor shows only the header. | Passed locally in desktop and mobile Chromium (`page-chrome.spec.ts`). |

Return to the [manual testing index](#index).

---

## home

**Homepage (V12) with PageForge entry, examples, theme preview, deferred section library, gallery and FAQ**

**Scope/status:** Implemented locally (PFG-025, PFG-043, PFG-044). Preview verification pending.

The December 19 split passed 36 focused tests, 20 Storybook interactions and 26 desktop and mobile fixture checks. All seven standalone control stories passed accessibility checks. Five homepage stories still reported contrast or duplicate landmark warnings.

**Prerequisites:** Use the matching PR preview with `PAGEFORGE_BUILDER=true`; sign out first. For steps marked "PageForge off", use a preview without the flag. Run `pnpm storybook` for the local component stories.

Use the [shared setup and result rules](#before-you-start). For app links replace `mystudio.vercel.app` with the matching preview; keep local URLs as written.

On 15 December 2026, the local Chromium fixture showed all seven shared sections at 1280 px in dark and emerald light mode and at 390 px in light mode. The page fit each viewport. The section picker and preview appeared side by side at desktop width.

**Local browser verification (4 December 2026, local dev server, PageForge off):** desktop 1440×900 in light, dark and a pink palette, and Turkish at 375×812, showed every section, no horizontal overflow and no page errors. Preview steps below are pending. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Inspect the page top to bottom at 1440, 768 and 375 px. | Order: hero, five website examples, composer, six feature cards, theme preview, section explorer, FAQ, closing CTA, footer. Folded-light hero (angled light planes, no aurora), framed previews and no horizontal overflow. | Local desktop and 375 px Turkish: as expected |
| 2 | [Open](https://mydevstudio.vercel.app/) | `/` | Signed out, activate **Create your website** in the hero. | Sign-in opens with `next=/studio/sites/new`; after sign-in the title form opens. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/) | `/` | Signed in as `test-owner`, inspect the hero actions. | **Create your website** and **Open your studio** are both visible; Open your studio reaches the owner's workspace. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Open each of the five website previews. Follow the caption link or the matching link in the dialog. | Portfolio opens `/portfolios/examples/maya-chen`; restaurant, shop and services open their starter in Studio templates; blog opens the template list. Each preview shows navigation, content and artwork. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Switch light/dark and one palette in the Appearance dialog. | The five miniature sites switch between their light and dark theme variants; captions and platform chrome follow the palette. | Local light, dark and pink: as expected |
| 6 | [Open](https://mydevstudio.vercel.app/#features) | `/#features` | Open each feature card by keyboard and pointer. | Each card has one visual cue, reveals details and shows its link where applicable. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/#themes) | `/#themes` | Switch Portfolio/CV, choose Paper and an accent, then scroll to the section explorer. | The whole preview changes theme and accent; the section explorer preview uses the same theme and accent. Nothing is saved. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/#section-library) | `/#section-library` | Choose Timeline and Gallery Grid, then switch layouts. | The preview keeps its content and changes layout; only supported layouts are offered. | Not run |
| 9 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Repeat steps 1 and 4 in Turkish at 375 px; use the English link. | Turkish labels wrap without overflow; the English switch opens `/`. | Local 375 px: labels wrap, no overflow |
| 10 | PageForge-off preview | `/` | Inspect the hero, header and examples. | No Create your website or PageForge links; Create your portfolio leads to sign-in; only the portfolio example is linked. | Not run |
| 11 | [Local homepage](http://localhost:3001/) | `/` and `/tr` | Reload and watch the hero at desktop and phone widths. Pause and play the headline. On desktop hover over each card, then move away. Repeat with reduced motion enabled. | The website cards artwork sits beside the copy on desktop and below the actions on tablet and phone, without covering text or scrolling sideways. The four cards (studio, portfolio, restaurant and shop) fade in once, then stand still on a dark floor shadow. They look hazier than the title, as if behind it. Only the hovered card lifts and clears, and it settles when the mouse leaves. The second title line types Your CV, Your Page and Your Assistant in that order, in Turkish on `/tr`, and stops while paused. Nothing moves with reduced motion. Tab navigation skips the artwork. | Chromium verified the still boards, hover lift and settling at 1440 px in dark, the layout at 1440 px in light and at 390 px, and reduced motion, in English. Chromium verified the headline fit at 1440, 1100, 768, 375 and 320 px and its pause control in English and Turkish. Tab navigation, and the artwork in Turkish and at tablet width: Not run. |
| 12 | [Local examples](http://localhost:3001/#examples) | `/#examples` | Inspect the example cards and open a preview. | The browser frames are at least 452 px tall on desktop and 384 px on phones. Captions and carousel controls remain visible, and the card opens a preview. | Chromium verified the frame heights and the Blog dialog at 1440, 768 and 375 px. |
| 13 | [Local feature cards](http://localhost:3001/#features) | `/#features` | Hover a feature card on desktop. Tab to its arrow and use Escape. On mobile, tap the arrow. | The right-aligned arrow points up at rest and down when expanded. The card reveals its details without instructional copy. Keyboard focus is visible and Escape closes the details. | Not run |
| 14 | [Local gallery](http://localhost:3001/#section-library) | `/#section-library` | Select a new accent, open the section gallery, scroll the preview, press ArrowRight and then Escape. | The embedded example uses the new accent. The dialog shows one section at a time, advances the counter and returns focus to the gallery button. | Local desktop and mobile Chromium verified accent changes, navigation and focus return. Manual scrolling not run. |
| 15 | [Homepage stories](http://localhost:6006/?path=/story/app-platform-home-home-page--visitor) | Storybook | Compare Visitor, Signed In, Turkish and Page Forge Unavailable with the [homepage sections](http://localhost:6006/?path=/story/ui-platform-home-section-home-sections--hero). | The sections match the app. Signed-in actions, localized labels and available starter links match each scenario. | All four page stories rendered in Chromium. The Visitor story verified accent sync. Manual comparison of all states not run. |
| 16 | [FAQ list](http://localhost:6006/?path=/story/ui-collections-faq-list--disclosure) | Storybook | Open the lot viewing question and press Escape. | The answer closes and the button retains focus. | Passed in local Chromium. |
| 17 | [Theme tiles](http://localhost:6006/?path=/story/ui-theme-theme-choices--tiles) and [swatches](http://localhost:6006/?path=/story/ui-theme-theme-choices--swatches) | Storybook | Choose Gallery and then Ink in the respective stories. | The selected option is checked and the caller receives its value. | Passed in local Chromium. |
| 18 | [Library picker](http://localhost:6006/?path=/story/ui-editors-library-picker--search) and [section settings](http://localhost:6006/?path=/story/pageforge-portfolio-section-editors-section-settings-editor--choose-section) | Storybook | Search for editions, select Books and clear the search. In section settings, select Experience. | The first preview shows the poetry collection. The second shows Experience settings without changing the saved profile. | Passed in local Chromium. |
| 19 | [Turkish homepage](http://localhost:3001/tr#section-library) | `/tr#section-library` | Search for a missing section. | The filter label and empty message are in Turkish. The active preview stays visible. | Passed in the local component test and the Turkish story in Chromium at 768 px. |
| 20 | [Local homepage](http://localhost:3001/) | `/` | Reload at the top with motion enabled, then scroll to the library. Repeat with reduced motion. | The heading appears immediately. The picker loads near the library, keeps the chosen accent and supports keyboard search. | Not run |
| 21 | [Local section library](http://localhost:3001/#section-library) | `/#section-library` | Open the direct link at phone width, then open and close the gallery. | The picker loads without another scroll and focus returns to the gallery button. | Not run |
| 22 | [Orbit hero](http://localhost:6006/?path=/story/ui-blocks-hero-block--orbit), [feature block](http://localhost:6006/?path=/story/ui-blocks-feature-block--default), [showcase](http://localhost:6006/?path=/story/ui-blocks-showcase-block--default), [theme demo](http://localhost:6006/?path=/story/ui-blocks-theme-demo-block--default) and [library](http://localhost:6006/?path=/story/ui-blocks-library-block--default) | Storybook | Open each shared homepage block on its own, in light and dark and at phone width. | Each block is fully styled without homepage styles, and its controls respond. | Automated only: on 23 December 2026 homepage screenshots matched the previous version. Manual review not run. |
| 23 | [Local homepage](http://localhost:3001/) and [assistant preview](http://localhost:3001/?chat=preview) | `/` and `/?chat=preview` | At the top, inspect behind the header. Look behind the assistant heading. Hover the theme demo panels and the section library ways to start. Scroll to the footer. | The hero glow runs behind the header. The assistant shows orbits, dots and a glow without a card border. Hovered panels get an accent border and tint. The footer has a top border and card color. | 24 December 2026, local Chromium: header, assistant and footer checked at 1440 and 375 px in dark, assistant in light; theme panel hover checked. Library hover: unit test only. |

### Related evidence and detail

- [Product direction skill](../../.agents/skills/repo-product-direction/SKILL.md) and the [UI catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md).
- [uitests/e2e/home/home.spec.ts](../../apps/devstudio/uitests/e2e/home/home.spec.ts) and [uitests/e2e/home/examples.spec.ts](../../apps/devstudio/uitests/e2e/home/examples.spec.ts) (updated for V12; not run in this change).

Return to the [manual testing index](#index).

---

## i18n

**English and Turkish interface (homepage, login and custom routes)**

**Scope/status:** Covers the bilingual homepage, login form, language switch and Studio account language picker. Some Studio screens, Fitness, emails and shared UI still have English copy. See the i18n plan.

**Prerequisites:** A preview with the change. A disposable confirmed account with fictional content for the signed-in steps. Browser language set to English, then Turkish, for the Accept-Language steps.

Use the [shared setup and result rules](#before-you-start). Replace `mystudio.vercel.app` with the matching preview; keep the route paths.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Signed out, with no language cookie. Read the header, hero and footer. | English copy. The `<html lang>` attribute is `en`. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Read the header, hero, features, pricing, FAQ and footer. | Turkish copy, with headings that fit on phone and desktop widths. `<html lang>` is `tr`. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Select the language switch in the header. | Navigates to `/` in English, and the cookie `mystudio-locale` is `en`. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/) | `/` | Select the language switch again. | Returns to `/tr`. Reloading keeps the choice from the `/` and `/tr` routes. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Visit `/tr` with the `accept-language: en` browser setting after clearing the cookie. | The route still wins: Turkish. | Not run |
| 6 | [Login](https://mydevstudio.vercel.app/login?error=failed) | `/login?error=failed` | Signed out, clear the language cookie, set the browser language to Turkish and open the page. Select **Şifreyi göster**. | The heading, Google error, fields, privacy link and submit action use Turkish. The password becomes visible. | Passed on local desktop and mobile Chromium. Hosted preview not run. |
| 7 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Signed in, switch to English, then sign out and sign back in. | The account preference `locale` is `en`; the next visit to a platform page is English. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/yusufyilmz) | `/yusufyilmz` | Open a public portfolio after choosing Turkish. | The portfolio keeps its own document language; the interface choice does not change it. | Not run |
| 9 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Try a username `tr` in account settings. | Rejected: usernames need at least three characters and `tr` is reserved for the homepage. | Not run |
| 10 | [Studio account](https://mydevstudio.vercel.app/studio/account) | `/studio/account` | Sign in to the preview with a disposable account. Tab to the interface-language picker, open it with the keyboard, choose the other language and save. Reload the page. | The picker has a visible label and both language options. After saving and reloading, the picker and account interface reflect the selected language. | **Manual: Not run.** The keyboard unit test, four Storybook browser tests and four desktop/mobile Playwright fixture tests passed. |
| 11 | [Default login](http://localhost:6006/?path=/story/ui-forms-site-login-sign-in-page--default) and [custom labels](http://localhost:6006/?path=/story/ui-forms-site-login-sign-in-page--custom-copy) | Storybook | Run `pnpm storybook` and compare the password field and policy links. | The second example uses Account password and Membership terms. The Email label keeps its English default. | Passed in local Chromium. |
| 12 | [Custom login](http://localhost:6006/?path=/story/ui-forms-site-login-sign-in-page--custom-copy) | Storybook | Run `pnpm storybook`. Inspect the back and policy links without submitting credentials. | Links use the host's paths. No Studio links appear. | Passed in local Chromium with a simulated sign-in and redirect to `/account/bids`. |

### Related evidence and detail

- [@internal/config/i18n tests](../../packages/config/src/i18n/locales.test.ts) cover precedence and invalid fallback; [format tests](../../packages/config/src/i18n/format.test.ts) cover placeholders, plurals and currency; [catalog test](../../packages/config/src/i18n/messages/index.test.ts) checks that English and Turkish keys and placeholders match.
- [Homepage tests](../../apps/devstudio/src/app/(platform)/tr/page.test.tsx) render `/tr` in Turkish.

Return to the [manual testing index](#index).

---

## job-cv

**Reviewed job-specific CV drafts — task 26**

**Scope/status:** Local keyword matching and optional AI interview preparation. Generating interview prep uses one Pro Studio Assistant attempt.

**Prerequisites:** Create a private source CV with fictional experience/projects first. For interview prep, use a disposable Pro owner with a configured preview provider and available Studio Assistant allowance.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Within CV versions, paste a job description and select Review matching evidence. | Transparent matches reference existing evidence; nothing is selected automatically. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select a subset and choose Create reviewed job version. | A separate version contains only selected existing evidence; no qualifications are invented. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try an unrelated description or instructions to publish/access another account. | No unsupported facts, publication or cross-account access occurs. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save versions and compare the source version, website and public CV. | The source and public outputs remain unchanged; matching words are not presented as proof of suitability. | Not run |
| 5 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | In CV versions, select up to ten matching evidence items and click **Draft interview prep**. | A private brief, gaps, and practice questions appear. Generating the brief does not save, publish or modify a CV. | Local route fixture. Hosted verification pending. |
| 6 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try interview prep with a test account whose allowance is exhausted. | The brief is unavailable and local CV matching still works. | Local allowance rejection fixture. Hosted verification pending. |

### Related evidence and detail

- [e2e/edit/cv-versions.spec.ts](../../apps/devstudio/uitests/e2e/edit/cv-versions.spec.ts)
- [Private CV version rules](../dev-studio/private-cv-versions.md)

Return to the [manual testing index](#index).

---

## job-hunter

**Job Hunter manual testing**

**Scope/status:** Local MVP. Verify the configured provider, scheduled worker and browser delivery in a disposable preview before rollout.

**Prerequisites:** Apply the Job Hunter migration to a disposable Supabase database. Use two confirmed test accounts and add a fictional CV with a few job-relevant achievements to the first account. Configure `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, and a `JOOBLE_COUNTRY_KEYS` JSON object with an authorized key for each tested country (for example, `{"gb":"…"}`). Adzuna commercial or ongoing use requires the appropriate provider agreement. Configure the app's existing OpenAI and rate-limit settings. For push, set `JOB_PUSH_SUBJECT`, `JOB_PUSH_PUBLIC_KEY`, and `JOB_PUSH_PRIVATE_KEY` and use a secure browser. For unattended discovery, configure a dedicated preview `CRON_SECRET` of at least 32 characters, then follow the Vault and Cron instructions in [job-hunter-cron.sql](../../apps/devstudio/supabase/setup/job-hunter-cron.sql). Enter secrets through the environment or Vault.

Use [shared setup and result rules](#before-you-start). Replace the sample hostname with the deployed preview or local app origin. Each external test scan consumes provider requests and can use the configured AI model.

**Manual result:** Not run against live providers or a deployed preview.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | In Settings, open **Create a saved search**, enter a job title and market, enable scheduled discovery, and click **Save search**. Create a second paused search. | Both searches appear after reload, with their own schedule, filters and threshold. | Not run |
| 2 | [View scan history](http://localhost:3000/studio/jobs) | `/studio/jobs` | Close the app, wait for Cron, then reopen Settings and inspect **Scan history**. | The enabled search records examined vacancies and new matches. The paused search has no run. | Not run |
| 3 | [Inspect matches](http://localhost:3000/studio/jobs) | `/studio/jobs` | In Discover, use the text filter, expand **Job details and CV match**, click **Save job**, then use **Dismiss** and **Restore** on another result. | Match reasons are shown. Saved and dismissed states persist. Repeated scans do not create duplicate matches. | Not run |
| 4 | [Review alerts](http://localhost:3000/studio/jobs) | `/studio/jobs` | Select **In-app alerts** in Discover. Then in Settings click **Enable on this device**, allow notifications, and wait for a new above-threshold match. Click **Disable on this device** and repeat. | The inbox works independently. A new match sends one browser alert to the opted-in device. Disabling the device leaves the inbox available. | Not run |
| 5 | [Prepare an application](http://localhost:3000/studio/jobs) | `/studio/jobs` | Click **Prepare with CV**. In Applications, expand **Review application draft**, edit the summary, click **Save draft edits**, and click **Download saved tailored CV PDF**. | The private draft contains editable copy. The PDF uses the saved summary. A profile revision change requires a fresh draft. | Not run |
| 6 | [Track an application](http://localhost:3000/studio/jobs) | `/studio/jobs` | Click **Open application site**. Return to Applications and change **Application status** to Applied. Reload and open the site again. | The original provider link opens, the tracker persists, and reopening preserves Applied. Submission takes place on the destination site. | Not run |
| 7 | [Verify private access](http://localhost:3000/studio/jobs) | `/studio/jobs` | Sign in as the second account. Open Job Hunter and try the first account's tailored PDF URL. Sign out and revisit the dashboard. | The second account sees its own data. The first account's tailored PDF is inaccessible. A signed-out visitor is sent to login. | Not run |
| 8 | [Exercise source failure](http://localhost:3000/studio/jobs) | `/studio/jobs` | Remove one provider key from the disposable environment, wait for an enabled search, and inspect **Scan history**. Restore the key and check the next scan. | The run identifies the unavailable provider. The other source can still contribute matches. | Not run |
| 9 | [Verify device registration](http://localhost:3001/studio/jobs?tab=settings) | `/studio/jobs?tab=settings` | With push configured, let the browser create a subscription while the server registration fails. Restore the service, reopen Settings, and retry Enable. Then switch to the second account in the same browser and revisit Settings. | Enable remains available after the failed registration. After a successful retry, only the registered account sees this device as subscribed. | Local unit coverage. Browser and hosted push delivery not run. |

### Automated verification

- [Desktop and mobile saved-search browser flow](../../apps/devstudio/uitests/e2e/studio/jobs/job-hunter.spec.ts)
- [ChatGPT research paste, preview and review](#chatgpt-job-import)

- [Provider normalization, filtering, and deduplication](../../packages/lib/src/services/jobs/discovery.test.ts)
- [Cancellable job operations route](../../apps/devstudio/src/app/api/jobs/route.test.ts)
- [Cron authentication and delivery route](../../apps/devstudio/src/app/api/cron/jobs/route.test.ts)
- [Database ownership, lease, application, and alert checks](../../apps/devstudio/supabase/tests/job-hunter.sql). Run with `psql -v ON_ERROR_STOP=1 -f apps/devstudio/supabase/tests/job-hunter.sql` against a disposable database with the migration applied.

Provider APIs offer market-specific coverage and abbreviated vacancy data. Location and title queries run against provider search. Filters that require specific evidence may exclude listings with missing metadata. Jooble update timestamps are displayed as updates. A posted-date filter requires an actual posting date.

On a cache miss the worker makes at most one Adzuna request per eligible scan, and it makes at most one Jooble request, subject to each configured daily budget. Defaults are 100 per day across Adzuna markets and 100 per Jooble market. Adjust `ADZUNA_DAILY_LIMIT` and `JOOBLE_DAILY_LIMIT` to match the authorized accounts. The worker scores up to five new or changed matches per scan. Discover displays the most recent 250 matches and keeps saved jobs available separately.

With Redis configured, identical Adzuna searches share normalized provider results across accounts before private filtering or CV matching. Entries expire after four hours by default, or 15 minutes for empty results. Set `ADZUNA_CACHE_TTL_SECONDS=0` to disable caching. Cache hits use no Adzuna quota. Set `ADZUNA_DAILY_LIMIT` to the daily budget for the credential in this environment.

Mystudio requires `REDIS_URL` (HTTPS REST endpoint) and `REDIS_TOKEN` on Vercel Preview and Production. Keep Vercel system environment variables enabled so the app can detect the deployment environment. Schema validation checks configuration before the app starts. Verify actual connectivity separately.

### Job Hunter actions

On [Job Hunter](http://localhost:3001/studio/jobs) at `/studio/jobs`, add a saved search, pause it, and reload. The search should stay paused. Saving searches, updating application status, and changing notification preferences use Server Actions. Job draft generation and AI review of LinkedIn imports use the cancellable HTTP route. Hosted manual check **Not run**.

---

## language

**Independent website and CV languages**

**Scope/status:** Implemented; authored text is not automatically translated.

**Prerequisites:** Use fictional authored prose and two different language selections.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Set Portfolio language and a different CV language in Language settings. | Each choice is held independently in the draft. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Preview, save and reload; download the private saved CV. | Website labels and PDF labels use their own choices; authored facts stay as entered. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | After separate publication, inspect website HTML language, dates and the public PDF Content-Language header. | The published outputs match their independent language settings. | Not run |

### Related evidence and detail

- [e2e/portfolio/languages.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/languages.spec.ts)
- [e2e/edit/portfolio-types.spec.ts](../../apps/devstudio/uitests/e2e/edit/portfolio-types.spec.ts)

Return to the [manual testing index](#index).

---

## linkedin-job-alerts

**LinkedIn job-alert imports**

**Scope/status:** Private forwarding addresses, review inbox, saving and CV matching. Hosted email delivery is pending relay configuration and verification.

**Prerequisites:** Apply the Job Hunter and LinkedIn alert migrations in staging. Sign in with a disposable confirmed account using the same email address as the LinkedIn account. Configure the relay below and use fictional CV details when testing.

### Configure forwarding

1. Point an inbound mail subdomain at your relay. Route recipients matching `alerts+<uuid>@<subdomain>` to the app. Preserve the SMTP envelope recipient, including its plus suffix.
2. Set `JOB_ALERT_DOMAIN` to the inbound subdomain and `JOB_ALERT_RELAY_SECRET` to a randomly generated secret of at least 32 characters in the app’s server environment. Configure the same secret in the relay.
3. Have the relay decode the MIME email, discard attachments, and post to `/api/jobs/linkedin` with `Authorization: Bearer <secret>` and the JSON below. Supply `verifiedSender` only from an authenticated sender or a forwarding account the relay has verified. A parsed From header or the original LinkedIn sender does not identify the forwarding account. Retry a 503 with backoff.
4. On LinkedIn, turn on the desired job alert and enable email. Forward an alert from the same email you use in Mystudio. Automatic forwarding depends on the email provider and relay. Some providers require an address confirmation, and some rules preserve LinkedIn as the original sender. Configure confirmation and verified account binding at the relay before enabling automatic forwarding.

```json
{
  "recipient": "alerts+4f98492f-e7f9-4e11-bcaa-b045e32d8240@jobs.example.test",
  "verifiedSender": "owner@example.test",
  "text": "Engineer: https://www.linkedin.com/jobs/view/123/",
  "html": ""
}
```

The relay sends the verified forwarding account address, which the app checks against the current confirmed Mystudio email. The app extracts direct LinkedIn job links and available anchor titles. It discards the email body after extraction. The original job URL opens in the user's browser. A reviewed job can be saved without a score when requirements, CV evidence, or AI service are unavailable.

### Manual checks

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | Open **LinkedIn alerts** and choose **Create forwarding address**. | A private forwarding address appears. | Not run |
| 2 | [Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | Forward the same alert twice and choose **Check for alerts**. | Each extracted LinkedIn job ID appears once. | Not run |
| 3 | [Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | Edit the listing fields, enter requirements and choose **Save and match**. | The job moves into Saved and shows a score when CV matching succeeds. | Not run |
| 4 | [Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | Sign in as a second account, forward to the first address from the second email, and inspect both accounts. | The second account sees its own inbox. The mismatched sender creates no pending job. | Not run |
| 5 | [Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | Choose **Disable forwarding** and deliver an alert to the old address. | No new import appears. Previously received jobs can still be reviewed. | Not run |

Automated coverage uses fictional relay requests and disposable PostgreSQL fixtures.

---

## live-section-preview

**PageForge section catalog and live previews**

**Scope and status** — Shared section examples on home, in managed creation, in guided setup, and in the portfolio editor.

**Prerequisites** — Use the local Studio fixture server on port 3100 and disposable fixture accounts. See [shared setup](#before-you-start). Use desktop and mobile widths and switch theme modes with Appearance controls.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Home](http://localhost:3100/#section-library) | `/` | Switch the picker to **Timeline** and **FAQ**. Scroll the thumbnail list and filter for **Languages**. Search for **Gallery Grid**, open a tile in the preview, then select **YouTube**. | The scrollable selector shows thumbnails and updates one live section. The gallery lightbox opens and the YouTube provider stays disabled. | Gallery Grid, Escape and disabled YouTube passed in desktop and mobile Chromium. Timeline, FAQ and Languages were not run in this check. |
| 2 | [Managed portfolios](http://localhost:3100/studio/portfolios) | `/studio/portfolios` | As a fixture manager, open **Create a portfolio**, open the **FAQ** catalog card, then press Escape and reopen. Import a fictional JSON profile and click **Create private portfolio**. | Browsing leaves the form alone. Escape closes the dialog and restores focus. Creation preserves imported data and creates a private record. | Desktop and mobile creation, import, and focus return passed. |
| 3 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | Open **Content / Custom sections → Browse section previews**. Open **Pricing**, select **Plan comparison**, and click **Add to portfolio**. Add a plan item, save, and reload. | The draft uses the selected layout and the saved portfolio displays the new plan in its comparison table. | Covered by the desktop and mobile section library browser test. |
| 4 | [Public portfolio](http://localhost:3100/library-designer) | `/library-designer` | Open **Load location map** and expand the FAQ. | The published portfolio allows its existing opt-in provider controls and disclosure behavior. | All 48 section headings, the map and FAQ passed on the Designer fixture in desktop and mobile Chromium. |
| 5 | [Guided setup](http://localhost:3100/desktop-workflow-owner/edit) | `/desktop-workflow-owner/edit` | From **Languages**, choose **Browse and add sections**. Open **FAQ**, pick **Questions on the left**, and click **Add to portfolio**. Review and save when ready. | The wizard fits the viewport. The FAQ is opened for editing with the chosen layout. Browsing and adding only change the local draft. | Covered by the desktop and mobile guided setup browser test. |
| 6 | [PageForge catalog](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog--browse) | `/?path=/story/pageforge-portfolio-section-catalog--browse` | Run Storybook on port 6006. Search for **FAQ**, open the preview, expand a question and close the preview. | Only the chosen example appears. Closing the preview returns focus to the FAQ button. | Passed in the Chromium Storybook interaction test. |
| 7 | [Public portfolio](http://localhost:3100/library-designer) | `/library-designer` | Open the table of contents, follow an anchor, then open a gallery image and press Escape. | The link scrolls to the saved section. The image closes and the public layout stays in place. | Not run |

### Block layouts

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Full-width Hero](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero-cover) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero-cover` | Inspect the Hero in Sand light on desktop and Sand dark at 320px. | The image fills the hero behind readable text and the CTA. | Passed in local Chrome at 320px dark and 1280px light. |
| 2 | [Centered FAQ](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq-stacked) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq-stacked` | Tab to the first question and press Enter. | The question opens below the centered heading. | Passed in local Chrome at 320px dark and 1280px light. |
| 3 | [Features Bento](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-bento) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-bento` | Inspect the desktop and 320px layouts. | The lead tile spans two columns on wide canvases and the tiles stack on mobile. | Passed in local Chrome at 320px dark and 1280px light. |
| 4 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | In **Custom sections**, add a Hero and set **Block layout** to **Centered introduction**. Preview, save, and export a configuration-only template. | The preview updates and the exported template retains the layout. | Unit tests passed profile and template round trips. Browser save flow for layout changes not run. |

For the follow-up layouts, [About](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--about-editorial), [Blog](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--blog-featured), [Careers](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--careers-openings), [Contact](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--contact-split), and [Pricing comparison](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--pricing-comparison) were checked at 320px and 1280px in Chrome. The Careers disclosures opened with Enter. The pricing comparison scrolled within its table using the arrow keys. Contact preview fields stayed disabled.

Return to the [manual testing index](#index).

---

## section-library-services

Run `pnpm storybook`. Check the Services examples in light and dark mode at desktop and phone widths.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Services](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services` | Resize the preview from desktop to phone. | Service items remain legible as the columns stack. | Not run. |
| 2 | [Editorial list](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-editorial) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-editorial` | Compare numbers, titles and descriptions. | Each number stays with its service at both widths. | Not run. |
| 3 | [Packages](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-packages) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-packages` | Compare the cards at 375px and 1440px. | Package details fit without clipping. | Not run. |
| 4 | [Service index](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-index) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--services-index` | Check order at both widths. | The same entries stay in order as the layout changes. | Not run. |

| 5 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | Switch a fixture Services section to Editorial list, save and reload. | Authored text and the selected layout persist. | Not run |

Return to the [manual testing index](#index).

---

## pageforge-grouped-layout

For new drafts, use **Page access** → **Public · Visible to visitors** → **Save visibility change** on each page intended for release, including the homepage. See the [PageForge site and page workflow](#pageforge-site-page-builder) for the current review steps.

**PFG-110 and PFG-111 · Local review.** Start with [Before you start](#before-you-start) and run `pnpm storybook`. The stories use fictional data. For the Studio journey, build the local fixtures with `pnpm --filter devstudio build:e2e`, then run `pnpm --filter devstudio exec playwright test studio/pageforge/grouped-layout.spec.ts --project=desktop-chromium --project=mobile-chromium`. Use the disposable PageForge owner, generated site and page IDs, and a unique handle. Never publish a real site for this check.

1. In [Arrange columns](http://localhost:6006/?path=/story/studio-pageforge-page-builder--arrange-columns) at `/?path=/story/studio-pageforge-page-builder--arrange-columns`, open Outline → Row options → Combine columns. Check the order, including hidden sections. Cancel should leave Undo disabled. Move Services to the end of the right column with Enter. Apply the combined layout, undo and redo. The original two columns should return on undo and the saved order and local padding should survive redo. **Result** — Passed in local Chromium with a simulated save.
2. In [Compare before retry](http://localhost:6006/?path=/story/studio-pageforge-page-builder--compare-before-retry) at `/?path=/story/studio-pageforge-page-builder--compare-before-retry`, save against an older revision. Compare the two versions and choose which one to keep. Keeping your edits should require an explicit second save. **Result** — Passed in local Chromium. The draft service tests also cover lost replies, stale undo and owner checks.
3. In [Reading hero](http://localhost:6006/?path=/story/studio-pageforge-row-design--reading-hero) at `/?path=/story/studio-pageforge-row-design--reading-hero`, open Page and set Page heading to First section heading. Choose Compact. In Row 1 choose Full width, Gradient, Garden sketch, Half screen and Reading. Change Row spacing from Tight to Inherit and save. Expect the row to drop its local spacing and keep the separate content width and padding. **Result** — Passed in local Chromium. The gradient retained the selected image and used translucent stops.
4. In [Inherited spacing](http://localhost:6006/?path=/story/studio-pageforge-page-document--inherited-spacing) at `/?path=/story/studio-pageforge-page-document--inherited-spacing`, compare compact and spacious settings. Only inherited gaps should change. Check [Narrow hero](http://localhost:6006/?path=/story/studio-pageforge-page-document--narrow-hero) at `/?path=/story/studio-pageforge-page-document--narrow-hero`. Long headings must wrap and controls must remain reachable. Check the dark section over a transparent surface and the inherited sibling. **Result** — Passed in local Chromium.
5. From [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, create a site and a Home page. At `/studio/sites/:siteId/pages/:pageId`, add Services, set the hero options from step 3, then use Add column to add FAQ. In Outline move FAQ, undo, combine the columns and save. Reload. The two sections should retain their IDs and original reading order in a single column. **Result** — Passed on desktop and phone in local Chromium. The desktop run also tested dragging.
6. From [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, open the saved page and visit `/studio/sites/:siteId/pages/:pageId/preview`. Confirm `/:handle` is unavailable before release. Use Review & publish → Publish reviewed draft on the fixture. Compare the preview and `/:handle` at 320, 390, 768 and 1440 px. Expect one main heading, a background touching both edges, readable text and no sideways scroll. **Result** — Passed at all four widths on both Chromium projects with fixture data.

Hosted checks and manual testing against a production account are **Not run**.

## pageforge-page-builder

For new drafts, use **Page access** → **Public · Visible to visitors** → **Save visibility change** on each page intended for release, including the homepage. See the [PageForge site and page workflow](#pageforge-site-page-builder) for the current review steps.

**Simple editor (trial).** Off by default. In Studio add `?editor=simple` to a page address. Automated checks passed locally on 24 December 2026; the manual steps below are **Not run**.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Type on the page](http://localhost:6006/?path=/story/studio-pageforge-page-builder--type-on-the-page) | `/?path=/story/studio-pageforge-page-builder--type-on-the-page` | Click a heading or card text, change it and press Enter. Choose Undo. | The text changes in place and one Undo restores it. | Not run |
| 2 | [Replace a photo](http://localhost:6006/?path=/story/studio-pageforge-page-builder--replace-a-photo) | `/?path=/story/studio-pageforge-page-builder--replace-a-photo` | Click the photo, choose another and then Undo. | The photo changes in place and one Undo restores it. | Not run |
| 3 | [Simple editor story](http://localhost:6006/?path=/story/studio-pageforge-page-builder--simple-editor-view) | `/?path=/story/studio-pageforge-page-builder--simple-editor-view` | Choose Edit on a section, change Heading, Layout and Show section. | The page follows at once. There is no Cancel or Done. | Not run |
| 4 | [Simple editor story](http://localhost:6006/?path=/story/studio-pageforge-page-builder--simple-editor-view) | `/?path=/story/studio-pageforge-page-builder--simple-editor-view` | Drag a section in the list, then select one and use its move buttons with the keyboard. | Order changes on the page and Undo restores it. | Not run |
| 5 | [Simple editor story](http://localhost:6006/?path=/story/studio-pageforge-page-builder--simple-editor-view) | `/?path=/story/studio-pageforge-page-builder--simple-editor-view` | Choose More options, then Simple view. Select a section, choose Add section and add one. Then Undo. | Every detailed tool is reachable. The new section appears below the selected one, opens in the short panel and one Undo removes it. | Not run |
| 5a | [Add section window](http://localhost:6006/?path=/story/pageforge-src-editor-page-builder-readysections--site-theme) | `/?path=/story/pageforge-src-editor-page-builder-readysections--site-theme` | Scroll the list at 1280 px and 390 px. Compare the Dark Theme and Without Photos stories. | Each preview is readable, shows its buttons and uses the site theme. Without photos, the photo rows are missing and a hint explains why. | Stories and screenshots checked on 25 December 2026. Not run by hand |
| 6 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | On an already saved design, change a heading and wait two seconds. | Saving… appears, then Saved draft. Reload keeps the change. | Not run |
| 7 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | On a page never saved in Page design, change a heading and wait. | Nothing saves until Save design is chosen. | Not run |
| 8 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | Go offline, change a heading and wait. Reconnect and change it again. | The failure is shown, the text stays, and the next change saves. | Not run |
| 9 | Same page in two tabs | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | Change the page in tab A, then in tab B. | Tab B shows the newer version dialog and overwrites nothing by itself. | Not run |
| 10 | Same page on a phone | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | Tap a text and a photo. Use Preview, Sections and Edit. | Boxes fit the screen, the page starts in Phone view and nothing scrolls sideways. | Not run |
| 11 | Same page | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | Paste formatted text into a text box. Press Escape. | Only plain text is pasted. Nothing changes and focus returns to the text. | Not run |
| 12 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | With Pro AI set up, on a saved section choose Ask AI about this intro, ask for a shorter one, use a version, then Undo. Ask again and edit the page before choosing. | Only the intro changes and Undo restores it in one step. A changed page clears the suggestions. | Not run |
| 12 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]` | Without `?editor=simple`, edit a section. | The detailed editor works as before. | Not run |
| 13 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | With AI access, open a section, ask for three versions, use one and then Undo. | Now and Suggested show side by side, only the heading changes and Undo restores it. Each click uses three AI requests. | Not run |
| 14 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | With AI access, open a section that has a text block or card. Choose a text under Text to improve, ask for three versions, use one and then Undo. | Only the chosen text changes and Undo restores only that text. Each click uses three AI requests. | Not run |
| 15 | [Block layouts story](http://localhost:6006/?path=/story/pageforge-src-editor-page-builder-simplesectionpanel--block-layouts) | `/?path=/story/pageforge-src-editor-page-builder-simplesectionpanel--block-layouts` | On a section with blocks choose Side by side, Grid and Stacked. On a section with only a heading choose Left, Centred and Right. Undo after each. | Only the arrangement changes. Text and photos stay and one Undo restores the earlier layout. No AI request is made. | Not run |
| 16 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]?editor=simple` | With Pro AI set up, on a saved page with two or more sections choose Ask AI about this page. Ask to move the last section to the top and add an FAQ. Show current, apply, then Undo. | The preview shows the new order and the FAQ with a sample-content warning and missing facts. One Undo restores the whole page. | Not run |
| 17 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]?editor=simple` | With Pro AI set up, open Theme in the site tools, describe a feeling and choose Suggest a look. Dismiss. Ask again, choose Use this look, then Undo look. | Now and the suggestion show side by side. Nothing is saved until Use this look. Only the site colour changes and Undo restores it. | Not run |
| 18 | Same site in two tabs | `/studio/sites/[siteId]?editor=simple` | Ask for a look in tab A, change the colour in tab B, then use the look in tab A. | Tab A says the look changed and saves nothing. | Not run |
| 19 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | `/studio/sites/new?editor=simple` | With Pro AI set up, describe a small business without an email or prices, choose Draft it with AI, then Create and open editor. Dismiss the list in the editor. | The pages and missing facts show first and nothing is created before the second button. The draft opens in the editor with Add these before publishing. No invented name, price or contact appears. | Not run |
| 20 | [Create site](http://localhost:3001/studio/sites/new?editor=simple) | `/studio/sites/new?editor=simple` | Draft, then change the description. Then try again with no room for another site. | The earlier review disappears. A full plan says so and spends no AI request. | Not run |

Not editable by clicking yet: tab titles, FAQ questions, header and body button labels, formatted text with several paragraphs, text filled from a collection, background images and video posters. Use the panel or More options. The photo list only offers images already uploaded to the site.

**Section Builder compatibility · 16 December 2026.** Local checks on the working tree at `4297d90a`. Run `pnpm storybook` for the fictional stories. For the disposable owner fixtures run `pnpm --filter devstudio build:e2e` and `pnpm test:e2e --workers=2 studio/pageforge`. The latter starts Studio on port 3100. Use the generated site and page IDs from the address bar. Hosted checks and full visual review are **Not run**.

1. Open [New site](http://localhost:3100/studio/sites/new) at `/studio/sites/new` as the Reservations fixture owner. Enter Reservations in Page title, select Create page → Add → Add FAQ → 1 · faq. Change the first Answer to “Please call us before noon.” Choose FAQ layout → Tabs, then Done → Save design. Reload `/studio/sites/:siteId/pages/:pageId` and open the same path with `/preview`. The edited answer should appear in both. Press ArrowRight on the first tab to select the second question. Passed on desktop and phone in Chromium.
2. Open [Gallery layouts](http://localhost:6006/?path=/story/studio-pageforge-page-builder--gallery-layouts) at `/?path=/story/studio-pageforge-page-builder--gallery-layouts`. Replay the interaction that chooses Add → Add gallery → 1 · gallery, enters “Field notes” in the first Caption, then picks Masonry and Cards under Gallery layout. Done → Save design should keep both image IDs in order, their alternative text and the caption. The canvas and simulated save passed in Chromium.
3. Open [Mixed collections](http://localhost:6006/?path=/story/studio-pageforge-page-document--mixed-collections) at `/?path=/story/studio-pageforge-page-document--mixed-collections`. Press ArrowRight from the first FAQ tab. Check that the second answer appears alongside Services, the masonry gallery and the original text section. In [Cards and carousel](http://localhost:6006/?path=/story/studio-pageforge-page-document--cards-and-carousel) at `/?path=/story/studio-pageforge-page-document--cards-and-carousel`, choose Next slide and check that Previous slide becomes available. Both saved layouts passed in Chromium. Open [Narrow collections](http://localhost:6006/?path=/story/studio-pageforge-page-document--narrow-collections) at `/?path=/story/studio-pageforge-page-document--narrow-collections`. In the 287px Bloom example, switch questions with the arrow keys. The full questions should wrap without horizontal scrolling. Local Chromium reproduced the overflow before the fix and passed afterward. Both saved layouts fit 375px, 768px and 1440px with reduced motion in light, dark and Bloom. All 18 local width and theme checks passed.
4. Open [Bound collection](http://localhost:6006/?path=/story/studio-pageforge-design-builder--bound-collection) at `/?path=/story/studio-pageforge-design-builder--bound-collection`. Select “Saturday lunch on the terrace”, choose Done, then Phone. The published summary should survive section focus and “Summer menu” should remain visible. In [Missing collection](http://localhost:6006/?path=/story/studio-pageforge-design-builder--missing-collection) at `/?path=/story/studio-pageforge-design-builder--missing-collection`, select “Check back soon”. Expect authored fallback text and no previous summary. Both stories passed. Reader tests exclude private entries, unrelated pages and full entry bodies. The editor cannot yet choose a new binding.
5. Open [Unsupported version](http://localhost:6006/?path=/story/studio-pageforge-draft-unavailable--unsupported-version) at `/?path=/story/studio-pageforge-draft-unavailable--unsupported-version` and [Turkish](http://localhost:6006/?path=/story/studio-pageforge-draft-unavailable--turkish) at `/?path=/story/studio-pageforge-draft-unavailable--turkish`. Check the localized recovery screen. With the future-version owner in [New site](http://localhost:3100/studio/sites/new) at `/studio/sites/new`, create a page, then try the resulting editor URL, `?builder=original` and `/preview`. Try again should reopen the safe screen and All sites should return to `/studio/sites`. No save or raw draft data should appear. Both stories and both browser sizes passed. Repository tests rejected overwriting the newer record.
6. From the [mixed example](http://localhost:6006/?path=/story/studio-pageforge-page-document--mixed-collections) at `/?path=/story/studio-pageforge-page-document--mixed-collections`, compare the saved order with the mixed fixtures in `packages/pageforge/src/document/sections/proposals.test.ts` and `apps/devstudio/supabase/tests/pageforge-builder.test.ts`. Run each with `pnpm exec vitest run --project` and the matching project (`@internal/pageforge` and `mystudio`). Check undo, redo, stale revision, a failed batch, another owner, blocked publication with unapproved images, anonymous release reads and rollback. Local tests passed. Object key order can change, item order cannot. The local database kept hidden assets private and preserved the newer draft on rollback.

**Device visibility.** Start Storybook and Studio with PageForge enabled. Use a disposable site with a grouped page.

1. Open [Responsive visibility](http://localhost:6006/?path=/story/studio-pageforge-page-document--responsive-visibility) at `/?path=/story/studio-pageforge-page-document--responsive-visibility`. Resize from 1280px to 390px and back. “Check back soon” disappears below 768px and comes back on wider screens. Local Chromium passed at 390, 767, 768 and 1280px.
2. In [Sites](http://localhost:3001/studio/sites) at `/studio/sites`, hide a section and one nested block on phone. Save, open the saved preview and publish the reviewed draft. Check both pages at phone and desktop widths. The hidden items and fully hidden row must leave no blank space. Explicit device and responsive renderer tests passed locally. Hosted check **Not run**.

**Current builders.** Run `pnpm storybook` and open [PageForge → Start here](http://127.0.0.1:6006/?path=/story/pageforge-start-here--start-here) at `/?path=/story/pageforge-start-here--start-here`. Choose Site Builder, click Home, open Outline and edit Opening hours. Done returns to Home. Check that the Section Builder shortcut opens a Services example with editable cards. Storybook uses sample data. Save and publish in Studio only. The Home → Opening hours → Done → Site Builder → Menu flow passed locally in Chromium.

**Earlier Storybook trials · 14 December 2026.** Start `pnpm storybook` on port 6006. Use the fictional Mira Sato site in Chromium. No account is needed. Page Builder and Blank Builder each save a separate draft in localStorage. Uploaded images stay in IndexedDB. Reopen the same Storybook address in the same browser profile. Use a fresh profile for the starting fixtures. Apply field edits before refreshing. Undo history starts over on refresh. No content is sent to Studio. See the [Page Builder plan](../../.agents/plans/2026-12-13-pageforge-page-builder.md) and [PFG-107](https://app.notion.com/p/43031f7bdb5681838063c04e7c39f811).

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Blank](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--blank-builder) | `/iframe.html?viewMode=story&id=pageforge--blank-builder` | Choose **Add first section** → Hero, then **Add** → Profile and work split and **Add** → Contact. Inspect Outline and Preview. Undo and redo the last insertion. | Contact occupies its own third group below the split. One undo removes Contact and redo restores it. | Passed in the Build From Blank story. |
| 2 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Drag the divider, press Escape during a drag, then resize and undo. Focus the divider and press Right. Open Profile, edit Heading, choose Back to page and undo. | Escape cancels. Keyboard resize changes 35/65 to 40/60. Text and layout share the page history. | Passed in Chromium. A pointer drag changed 35% to 45% and undo restored 35%. |
| 3 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Scroll the desktop canvas through Work to Contact. Repeat in Preview. Switch to Phone, 75%, Desktop and Fit. | Profile pins only within the split. A tall rail or phone uses normal flow. Inspection creates no edit. | Passed. Profile held at 20px while Work moved, then left the top before Contact. Phone measured 390×844, with Hero, Profile, Work and Contact in order. A 301px rail did not pin in a 216px viewport. |
| 4 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Drag Gallery from Add onto Hero and undo. On Phone, open Outline → Profile and move it to Group 2 · Right. Insert Gallery into the empty left column and undo twice. | The drop inserts before Hero. The named target accepts click insertion. Two undos remove Gallery and restore Profile before Work. | Native pointer drop and undo passed. Page Columns passed for the phone move and Gallery insertion. |
| 5 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Change the Profile heading, then choose About in the top bar. Enter Process, add a blank page, add Services and switch back to About. Undo. | The original draft retains its heading and independent undo history. Services stays on Process. | Passed in Page Switching. |
| 6 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Open Outline and close it. Choose Design → Theme → Dark, then Color → Copper under Brand palette. Undo twice. | The controls and canvas keep their positions. The site changes independently of the editor. | Passed with reduced motion at 320, 390, 768, 981 and 1440px. The drawer had no horizontal overflow. |
| 7 | [Desktop](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Open in a narrow pane. Switch to Phone, then Desktop. | Desktop and Fit start selected. Profile and Work share a row with a divider. Phone stacks the sections. Switching back restores the split and leaves Undo disabled. | Passed in Chromium at 320, 390, 530, 700, 768, 920 and 1440px. |
| 8 | [Phone](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder-phone) | `/iframe.html?viewMode=story&id=pageforge--page-builder-phone` | Open the phone story in a wide window. Open Outline, close it and switch to Desktop. Repeat in a narrow pane. | Phone stacks the sections. All four tools stay in a row at the bottom. Drawers open above them without moving the page. Desktop restores the side tools when the window is wider than 980px. | Passed in the Page Builder Phone story and Chromium at 320, 390, 768, 980, 981, 1024 and 1440px. |
| 9 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Select Page dark, then Page light. Open Outline, switch Profile off and on, select Group 2, choose Single and cancel. | Preview appearance leaves Undo disabled. Profile disappears and returns. Cancel keeps the split selected. | Passed in the [Page Panels story](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-panels). |
| 10 | [Desktop sidebars](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder-desktop) | `/iframe.html?viewMode=story&id=pageforge--page-builder-desktop` | Use a window wider than 980px. Open Sidebars in Page Builder or start with the linked example. Choose Design → Theme → Dark, Color → Copper and Font → Editorial Serif. Select Profile and choose Design → Color → Emerald. Choose Inherit page theme. | Profile alone turns Emerald, then returns to Copper. Work keeps the page palette. Switching to Phone returns the tools to the bottom. | Passed in the Page Builder Desktop story. |
| 11 | [Section layout](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-section-layout) | `/iframe.html?viewMode=story&id=pageforge--page-section-layout` | Choose Stack in the Services layout picker, then Undo. Select a service card and open Customize. | Undo restores Grid. The card editor offers seven style previews and its own theme. | Passed in the Page Section Layout story and local Chromium. |
| 12 | [Templates](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-templates) | `/iframe.html?viewMode=story&id=pageforge--page-templates` | Add Heading and Rich Text on a blank page. Inspect the Rich Text editor and the Add panel. | The inserted sections have editable sample copy. The links point to the reading column and Section Templates in Figma. | Passed in Page Templates. |
| 13 | [Page design](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-design) | `/iframe.html?viewMode=story&id=pageforge--page-design` | In Design, switch between the eight categories. Choose Spacing → Spacious and check Layout. Set Surface to Translucent and Effects to Expressive. Undo and redo. On a wide canvas compare Small and Large under Spacing → Container. | Switching categories creates no edits. Layout shows Roomy. Undo changes only the effect. The content width changes inside the same canvas. | Passed in Page Design and local Chromium. |
| 14 | [Section catalog](http://127.0.0.1:6006/?path=/story/ui-sections-live-section-preview-section-catalog--default&globals=brand:platform;mode:dark) | `/?path=/story/ui-sections-live-section-preview-section-catalog--default` | Select Gallery and try Featured. Enter a search with no results and clear it. Repeat in Narrow. | The selected example stays visible when the search is empty. The phone list sits above the preview. | Passed in the local catalog and Narrow story. |
| 15 | [Page catalog](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-catalog) | `/iframe.html?viewMode=story&id=pageforge--page-catalog` | On a blank page choose Add first section → Browse all. Select Services → Stack, add it and open its settings. Undo and browse again. | Stack carries into the draft. One undo removes the insertion. The next Services example starts on Grid. | Passed in Page Catalog. |
| 16 | [Gallery customizer](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-component-customizer) | `/iframe.html?viewMode=story&id=pageforge--page-component-customizer` | Open Gallery in Settings. Choose Customize → Carousel. Undo and redo. | The same images change layout in place. Undo restores Grid and redo restores Carousel. | Passed in Page Component Customizer. |
| 17 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Hover over Hero and click Edit section, or focus the shortcut and press Enter. Under Design select Dark, then Done. Use Undo. | Section Builder shows only Hero. Done returns to About. Work stays light. Undo restores Hero. | Passed in Chromium and Open Section Builder. |
| 18 | [Edit section from page](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--edit-section-from-page) | `/iframe.html?viewMode=story&id=pageforge--edit-section-from-page` | Choose Outline → Profile → Edit section. Click the heading, type a new name and press Enter. Choose Add → Card, then Done. Reopen, add text and cancel. Try Undo and Redo on the page. | The name and card stay together in the left column. Cancel discards only the second visit. One Undo restores the original section. | Passed in Edit Section From Page. Also checked heading edits and return at 320, 390, 768 and 1440px. |
| 19 | [Section layout from page](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--section-layout-from-page) | `/iframe.html?viewMode=story&id=pageforge--section-layout-from-page` | Select Gallery → Edit section. Replace an image, zoom to 105% and apply. Choose Outline → Add column, then Add → Card. Choose Done and reopen the same section. | The crop and internal column survive. Done without further edits adds no history. Undo restores the previous gallery. | Passed in Section Layout From Page. |
| 20 | [Return to page position](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--return-to-page-position) | `/iframe.html?viewMode=story&id=pageforge--return-to-page-position` | Jump to Contact, open Edit section, then choose Preview and Done. | The page restores the Contact selection, keyboard focus and scroll position. Undo stays disabled. | Passed in Return To Page Position. Also confirmed scroll position after editing the Contact heading. |
| 21 | [Design walkthrough](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3103-48918) | `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3103-48918` | Repeat the mixed-page walkthrough in Figma with pointer and keyboard. Record any step that needs explanation. | The owner can identify the selected scope, preview scale, column width, group gap and section padding. | Not run. Figma signoff and authenticated save, reload and publication remain separate. |
| 22 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Select Profile in Outline, choose **Edit section**, change the heading and press Enter. Refresh, choose **Cancel** and refresh again. Repeat with **Done**, switch to Phone and refresh. | The unfinished edit reopens in the section. Cancel restores the original. Done keeps the change on the page. | Passed in local Chromium. The first edit reverted to Mira Sato and the second stayed visible in Phone. |
| 23 | [Blank Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--blank-builder) | `/iframe.html?viewMode=story&id=pageforge--blank-builder` | Add Gallery, open **Edit section**, replace Seasonal lunch with a small test PNG, change the alt text and crop, then choose **Apply image**. Refresh before and after **Done**. | The uploaded photo and its crop survive both reloads. | Passed in local Chromium. The PNG decoded with the new alt text and 105% zoom both times. |
| 24 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Edit the Profile heading, add a Process page from **Pages · About**, add Services and refresh. Return to About. | Process reopens with Services and an empty undo history. About keeps its own edits. | Passed in local Chromium on both pages. |
| 25 | [Page Builder](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--page-builder) | `/iframe.html?viewMode=story&id=pageforge--page-builder` | Open the same draft twice, select Phone in the first tab and 75% in the second. Refresh the first. Simulate a full storage quota and retry saving after restoring space. | The stale tab warns before overwriting newer work. A failed save keeps the previous draft intact and the next edit retries. | Passed in Chromium for the two tabs and simulated quota warning. The local draft test also verified recovery after a failed write. |
| 26 | [Shared Page Reader](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--shared-page-reader) | `/iframe.html?viewMode=story&id=pageforge--shared-page-reader` | With local Storybook on port 6006, open the fictional Olive Kitchen example without signing in. Check the reading order of the sections and search for Come by for dinner. | The serialized v2 draft shows Olive Kitchen, Private dining, At our table, Before your visit and In the kitchen in placement order despite reversed storage order. The hidden Contact heading stays absent. | Passed in local Storybook. The PageForge tests also reject missing references and read legacy text. The editor model supplies the grouped draft. See step 32 for private storage. Hosted saves and visitor releases are **Not run** for v2. |
| 27 | [Grouped preview](http://127.0.0.1:6006/iframe.html?viewMode=story&id=studio-pageforge-page-document--grouped-preview) | `/iframe.html?viewMode=story&id=studio-pageforge-page-document--grouped-preview` | Run `pnpm storybook` for Studio views. Open the fictional Olive Kitchen preview with no account. | Private dining appears before Can we book a private room? even with sections stored in reverse order. | Passed locally in Chromium and Storybook. The mixed fixture also rejected an unavailable photo in the renderer test. |
| 28 | [Fixture sites](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]/preview` | Build with `pnpm --filter devstudio build:e2e`. Run `pnpm --filter devstudio exec playwright test blank-site.spec.ts --project desktop-chromium --project mobile-chromium`. Save Original hero as the fixture owner. Open the saved preview as that owner and as a second account. | The owner sees the saved heading. The second account gets 404. | Passed on desktop and phone with v1 fixtures. See step 33 for the grouped draft and release comparison. |
| 29 | [Divider](http://127.0.0.1:5186/src/stories/pageforge-mockups/divider.html) | `/src/stories/pageforge-mockups/divider.html` | Follow the [mockup index](../../apps/storybook-app/src/stories/pageforge-mockups/README.md) to start Vite. Add a column and undo. | The paper starts at 1 / 3 / 1. The new column appears and then disappears. | Passed in local Chromium. Existing Storybook links also passed after the move. |
| 30 | [Page actions](http://localhost:6006/?path=/story/pageforge--page-actions) | `/?path=/story/pageforge--page-actions` | Select Hero, press the right plus, switch to Outline and return to Add. Check that the normal layout choices return. Add FAQ to the right, undo, hide Hero, show it, delete and undo. Compare the selection in [Page Design](http://localhost:6006/?path=/story/pageforge--page-design). | The selection shows a glow and corner markers. A second column disables further horizontal additions. Hide can be reversed and delete can be undone. | Passed in local Storybook. Chromium checks covered a 1440 px window and a 390 px window. At 390 px, the action buttons measured 24–28 px in the fitted desktop and phone previews. |
| 31 | [Bound text](http://localhost:6006/?path=/story/studio-pageforge-page-document--bound-text) | `/?path=/story/studio-pageforge-page-document--bound-text` | Start `pnpm storybook`. Compare the fictional journal summary on desktop and phone using the device control. | Desktop shows Saturday lunch on the terrace. Phone hides this block. A missing entry selects the authored fallback. | Desktop playback passed. Automated renderer tests passed for phone and fallback. Manual device comparison **Not run**. |
| 32 | [Private builder storage](../../packages/pageforge/README.md#verify-locally) | `apps/devstudio/supabase/tests/pageforge-builder.test.ts` | Run `pnpm exec vitest run --project mystudio apps/devstudio/supabase/tests/pageforge-builder.test.ts`. This creates fictional users in a disposable database. | The owner can write all five record kinds. Stale, paused, anonymous and other-owner writes fail. Original page and release rows stay unchanged. | Passed in local PostgreSQL via PGlite. Hosted migration and publishing **Not run**. |
| 33 | [Studio sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]` | With PAGEFORGE_BUILDER=true and both builder migrations, use a fictional owner and published page. Click the page title in Site Builder, choose Add and Add services, enter Dinner reservations, Done and Save design. Reload and open the saved preview. Check another account and a guest. Choose Review & publish, Publish reviewed draft, then Restore release. | Only the owner sees the saved heading until publish. Another account receives 404 for the preview. Visitors see the heading after publish and the original after restore. | Passed in blank-site.spec.ts on desktop and phone using the fixture build in step 28. Both migrations applied to local Supabase. Anonymous access to draft RPCs is denied and signed-out Studio requests redirect to login. Hosted checks **Not run**. |
| 34 | [Connected design](http://localhost:6006/?path=/story/apps-mystudio-views-pageforge-page-builder--connected-design) | `/story/apps-mystudio-views-pageforge-page-builder--connected-design` | Run pnpm storybook and open the story. Toggle Phone and Desktop. Choose Add, Add services, edit the heading and select Done and Save design. Open Edit section and switch between Content and Design. | The page shows the edited heading. The story simulates saving without changing a real site. | Studio story and accessibility checks passed locally. |
| 35 | [Site Builder](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]` | Sign in as a fictional owner with PageForge enabled. Create a blank site, add Home and About, then select Home. Edit a section, choose Done, Save design and Back to Site Builder. Reopen Home. | The page opens directly in Page Builder. The section change survives, About stays separate and the site remains private until published. | Page links passed locally. Desktop and phone fixtures passed in blank-site.spec.ts. Hosted account test **Not run**. |
| 36 | [SaaS Minimal](http://localhost:3001/studio/sites/templates?starter=saas-minimal#apply-template) | `/studio/sites/templates?starter=saas-minimal` | With the same prerequisites, enter a unique site name and handle. Choose Create site and edit Home, then go back to Site Builder. Repeat with the Portfolio starter and both pages included. | Home opens directly in Page Builder for SaaS Minimal. Portfolio opens Site Builder with its homepage first. Neither site becomes public. | Local selection, retry and routing tests passed. Hosted checks **Not run**. |
| 37 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites/[siteId]` | As the owner, open a two-page site on desktop and phone. Click a thumbnail, edit a heading, save and return. Try Preview and Page options. | Home comes first. Each card shows its own saved draft. Clicking the image or title opens that page in Page Builder. Preview and options work separately. | Desktop and phone fixtures passed for saved headings and thumbnail clicks. Page options and Rename opened independently in Storybook. Hosted checks **Not run**. |
| 38 | [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) | `/studio/sites/[siteId]/pages/[pageId]` | Start Storybook or open a saved site as its owner in Studio. Open Add, Outline and Theme. Press Escape or click outside. Click a section and switch between Content and Font. Compare desktop and phone. | Both builders keep their tools on the right on desktop and at the bottom on phones. Opening a drawer keeps the preview width unchanged. | Desktop and phone Studio fixtures passed. Section switching, Cancel and Undo passed in local Storybook. Hosted checks **Not run**. |
| 39 | [Site Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--pages) | `/studio/sites/[siteId]` | Start Storybook or open a site as its owner. Type a site name in Settings, open page options on Menu, dismiss, then reopen Settings. Check Add, Pages, Images and More. | Page cards stay put. Menu opens its own actions, and the unsaved site name survives closing the drawer. The tools sit on the right or at the bottom on a phone. | Local Storybook and form tests passed. Hosted checks **Not run**. |
| 40 | [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) | `/studio/sites/[siteId]/pages/[pageId]` | Start Storybook. Add a column with a side plus. Choose FAQ and Done. Drag the divider and bottom edge, cancel a drag with Escape, hide a section, restore in Outline, then delete and undo. Open each appearance category. | Widths and minimum heights change without moving the toolbar. Escape restores the previous size. The eight drawers open individually. | Local Chromium and Storybook tests passed. |
| 41 | [Section Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--section-editor) | `/studio/sites/[siteId]/pages/[pageId]` | In Storybook click a card, resize the pair, add a block, hide it, show it from Outline and delete it. Try the bottom toolbar on a phone. In Studio with the fixtures from step 33, resize a block and row, choose Done, Save design, reopen and check Preview. | The chosen card opens directly. Sizes survive reopening. The saved preview has no editing controls. | Storybook actions and local desktop and phone Studio fixtures passed. Hosted checks **Not run**. |
| 42 | [Site Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--pages) | `/studio/sites/[siteId]` | Start Storybook. Open Settings, choose Dark, include Menu in navigation and move it up. Open Pages and select Menu, then return to Settings. In Studio save with a test site. | The selected mode and navigation order survive drawer changes. The form submits the selected values. | Local form and Storybook tests passed. Manual save on a hosted site **Not run**. |
| 43 | [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) | `/studio/sites/[siteId]/pages/[pageId]` | Open Theme. Pick Dark, Copper and Editorial Serif in Design. Switch to Settings and check the row diagrams. Open a section and inspect its block list and visibility switches. | The preview follows the selections. The toolbar and Design tabs stay in sync. Block settings open individually. | Local Chromium and Storybook tests passed. |
| 44 | [Site Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--pages) | `/studio/sites/[siteId]` | Start Storybook and choose Font → Editorial Serif. Check both page cards, then reset. In Studio with the fixtures from step 33 and the site appearance migration, save a site font, override one section’s weight, reopen the page, publish and restore. | All pages inherit the font. Section overrides survive. The published site changes only on publish or restore. | Local Storybook and Studio desktop and phone save and publication tests passed. Hosted checks **Not run**. |
| 45 | [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) | `/studio/sites/[siteId]/pages/[pageId]` | Start Storybook. Choose a side plus, open Catalog, select Services and add the section. In Section Builder search for Profile, add its blocks and edit the name. Choose Done. On a starter text section use Catalog to add FAQ below and cancel. | Services lands in the chosen column. Profile stays inside Services. Cancel removes only the added FAQ. | Local Storybook interactions and desktop and phone insertion passed. Hosted checks **Not run**. |
| 46 | [Page and section theme overrides](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--theme-inheritance) | `/studio/sites/[siteId]/pages/[pageId]` | Start Storybook. In Page Builder select Editorial Serif and Semibold. Reset just the font and check the weight. Restore Editorial Serif, edit Opening hours, select Monospace and reset the section font. Check the same flow on a phone in Studio using the site font from step 44. | Each setting shows its source. Reset clears just the local choice, selects the inherited value and becomes disabled. Semibold stays selected. | Local Storybook and Studio desktop and phone tests passed. Changing the parent after reset also passed in dark mode. Hosted checks **Not run**. |
| 47 | [Shared drawer](http://127.0.0.1:6006/?path=/story/ui-overlays-drawer-docked-drawer--default) and [Page Builder](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--page-editor) | `/studio/sites/[siteId]/pages/[pageId]` | Start Storybook. Open Options and press Escape. Reopen Options and click Select preview. In Page Builder open Theme and click Opening hours. | Escape restores toolbar focus. One click closes the drawer and selects the preview target. The editor switches without changing the canvas width. | Local Chromium passed the drawer interaction and opened Opening hours from Theme at the same canvas width. Hosted checks **Not run**. |
| 48 | [Site Builder menus](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-pageforge-site-builder--pages) and [optional selection](http://127.0.0.1:6006/?path=/story/ui-forms-select--form-field) | `/studio/sites/[siteId]` | Start Storybook. Open Settings and switch the homepage from Home to Menu. In the field example choose Projects and then All tags. | Settings stays open and the form contains the Menu page ID. All tags submits an empty filter. | Passed in local Chromium and Storybook. |
| 49 | [Fixture sites](http://localhost:3100/studio/sites) | `/studio/sites` → `/studio/sites/[siteId]/pages/[pageId]` | Build with `pnpm --filter devstudio build:e2e`. Run the blank site case in `blank-site.spec.ts` with the owner, second account and guest. Add a Hero to Home and Text in the About aside. Save, reopen both with Enter and publish. Save a private edit, try a stale save, publish the reviewed design, restore and withdraw. | Each page retains its own heading. The second account cannot read the preview. The guest sees only the approved release at `/[handle]` and `/[handle]/about`, then two 404s. The legacy portfolio and PDF remain readable. | Passed on desktop and mobile Chromium. The saved preview kept the winning edit. Both reports include editor and released Home screenshots. Checked the portfolio heading, PDF response type and file signature. Hosted access and the wider visual baseline are **Not run**. |

For repeated starter tests after a local database reset, run `docker exec supabase_db_devhub-showcase psql -U postgres -c "update private.pageforge_capacity_policy set sites=10000, pages=50 returning plan,sites,pages"`. This affects only the local Studio container. Keep default quotas for capacity tests.

Return to the [manual testing index](#index).

---

## pageforge-section-authoring

**Blank sections · 20 December 2026**

On the disposable [site and page fixture](#pageforge-site-page-builder), open a blank page. Keep one fixture without images. Substitute the current site and page IDs. Run `pnpm storybook` for the separate interaction example.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Blank section](http://localhost:6006/?path=/story/studio-pageforge-page-builder--blank-section) | `/?path=/story/studio-pageforge-page-builder--blank-section` | Reset the story. Choose **Add** → **Add blank section**. Check **Add media block**. Try **Add video** with a title and an unsupported URL. | The existing section tools open directly on the block picker. No image can be added without an available asset. Video needs a valid YouTube ID. | **Not run** |
| 2 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Choose **Add** → **Add blank section** → **Add text block**. Enter Open daily in **Body**. **Duplicate block**, change the copy, **Move block up**, then **Delete block** and **Done**. | The original text remains. Focus returns to that section’s **Edit section** button on the same page. One page undo removes the insertion. | DOM checks passed for block operations and keyboard focus. Browser check **Not run**. |
| 3 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Redo if needed. **Save design**, reload and press Enter on **Edit section**. Choose **1 · Text**. Return with **Cancel**, start a second blank section and cancel it. | The saved block reopens with its original body. Cancel removes the uncommitted addition and leaves the saved section untouched. | **Not run** |

**Connected Section Builder · 19 December 2026**

Run `pnpm storybook` for the fictional, in-memory examples. For the Studio cases, run `pnpm --filter devstudio build:e2e` and `pnpm --filter devstudio exec playwright test studio/pageforge --project=desktop-chromium --project=mobile-chromium --workers=2`. These tests use disposable local owners, a separate visitor, a fixture database and a generated image. Only the fixture publishes. Keep real sites, customer data and provider credentials out of these checks.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Edit service blocks](http://localhost:6006/?path=/story/studio-pageforge-page-builder--edit-service-blocks) | `/?path=/story/studio-pageforge-page-builder--edit-service-blocks` | Choose Add → Add services → 3 · Private dining, duplicate, undo, redo, move up and change Title. Choose Done, Undo, Redo and Save design. | Section edits stay together as one page change. The copy has a new identity and independent text. | Passed in Chromium. |
| 2 | [Move and restore](http://localhost:6006/?path=/story/studio-pageforge-page-builder--move-and-restore) | `/?path=/story/studio-pageforge-page-builder--move-and-restore` | Open Structure, choose the illustrated journal as Cover image and toggle Show cover twice. Open the text block, choose Group 1 under Move to and undo and redo. Save. | The original cover and the moved text both survive. Cancel on a fresh section restores the prior page. | The move, cover and separate cancellation stories passed. |
| 3 | [Copy a section](http://localhost:6006/?path=/story/studio-pageforge-page-builder--copy-section) | `/?path=/story/studio-pageforge-page-builder--copy-section` | Add FAQ, set an anchor, choose Done → Outline → Duplicate section. Edit the copy's first question and save. | Section, block, item and anchor identities differ. Editing the copy leaves the original unchanged. | Passed in Chromium with distinct landmark names. |
| 4 | [Background layers](http://localhost:6006/?path=/story/section-builder-surfacefields--background-layers) | `/?path=/story/section-builder-surfacefields--background-layers` | Open Section background → Custom gradient, choose linear, set Dots to Custom, change Opacity and reset. In the Card Motion story edit and clear Motion delay. | The named gradient clears when replaced. Independent settings survive single-field resets. | Passed in Chromium. Full historical visual comparison is **Not run**. |
| 5 | [Section catalog](http://localhost:6006/?path=/story/pageforge-shared-section-catalog--browse-services) | `/?path=/story/pageforge-shared-section-catalog--browse-services` | Choose Show more sections → Service carousel → Service layout → Tabs, then add. In Studio use Catalog → Find a section for a name from the [family register](../../packages/pageforge/docs/section-builder-inventory.md). Try both a whole section and blocks in an existing section. | The insertion has new IDs. Block insertion retains the host section's heading and theme. Public examples have editable copy only. | The original 187 entries passed 561 preview and Add blocks checks at 375, 768 and 1440 px. See the separate public role examples below. Comparing every historical variation is **Not run**. |
| 6 | [Reviewed section](http://localhost:6006/?path=/story/studio-pageforge-design-builder--reviewed-section) | `/?path=/story/studio-pageforge-design-builder--reviewed-section` | Choose Add → Draft a section with AI. Describe the section, generate and review. Choose Add section, Done and Undo. Repeat with Discard. | Review does not write to the page. One accepted proposal is reversible. | Local stories passed using simulated responses. Live AI is **Not run**. |
| 7 | [Reviewed heading](http://localhost:6006/?path=/story/studio-pageforge-design-builder--reviewed-heading) | `/?path=/story/studio-pageforge-design-builder--reviewed-heading` | Select the journal, choose Suggest a heading with AI, generate a suggestion, review and Apply changes. | Only the reviewed heading changes. Local body and media stay intact. | Passed with a simulated provider. Real requests require enabled premium AI, rate limiting and ticket signing. |
| 8 | [Owner fixture](http://localhost:3100/studio/sites/new) | `/studio/sites/new` → `/studio/sites/[siteId]/pages/[pageId]` | Run the concurrent edits case. Open one saved FAQ in two tabs, edit both headings, save the first and then the second. Compare and choose Keep my changes for review. Check preview before saving again. | The first save survives until a second explicit save. Use saved version is undoable. | Desktop and phone fixtures passed. Both choices and dismissal also passed in Storybook. |
| 9 | [Collection fixture](http://localhost:3100/studio/sites/new) | `/studio/sites/new` → `/studio/sites/[siteId]/pages/[pageId]/preview` | Run the saved card case. Add a card and set Title source and Body source to the published journal title and summary. Save, preview, unpublish the entry and refresh. | Only eligible entries appear. Authored fallback text replaces unavailable values. Private notes stay hidden. | Desktop and phone fixtures passed. Local SQL checks cover owner scope, wrong kind and anonymous projection. |
| 10 | [Two-page fixture](http://localhost:3100/studio/sites) | `/studio/sites` → `/studio/sites/[siteId]/pages/[pageId]` → `/[handle]` and `/[handle]/journal` | Run the four section presets case. On Home edit Services, its footer action and FAQ. On Journal edit Gallery and Mixed. Save, reload, preview and choose Review & publish → Publish reviewed draft. Save another private Home edit. | The two pages retain their own section IDs and copy. A visitor sees the last published Home and Journal without editing controls. | Passed on desktop and phone with reduced motion. Hosted publication is **Not run**. |
| 11 | [Layout-only transfer](http://localhost:3100/studio/sites) | `/studio/sites` | Add FAQ to a second page. Save, open More and download the configuration. Repeat with Include authored text checked and import the second file into a fresh private site. | Only the second file includes the authored question. The imported draft retains that question and stays private. | Both download modes and the private import passed in the desktop and phone fixtures. |
| 12 | [Card visibility](http://localhost:3100/studio/sites) | `/studio/sites` → `/[handle]` | Apply the release privacy change to a fresh fixture database. Hide a card body and description, save and publish the reviewed fixture. Compare the owner draft, signed-out release response and hidden image request. Withdraw a journal entry and publish again. | The owner keeps authored content. The visitor cannot obtain hidden details, images without visible references, or the withdrawn binding slug. | Local database tests passed for current and older snapshots. Hosted migration and verification are **Not run**. |
| 13 | [Workshop comparison](http://localhost:6006/?path=/story/pageforge-preview-pricing-comparison--workshop) | `/?path=/story/pageforge-preview-pricing-comparison--workshop` | Read the Follow-up call row and its three column headings. Use Tab to reach the table and offer links in the Phone story. Inspect the Sold out button in Tickets. | Each feature distinguishes included, excluded and unspecified values. Only the featured offer shimmers. Reduced motion stops the animation. Inactive buttons cannot take payment. | Local browser checks passed at normal width and in a 287px slot. Peak contrast assessment is **Not run**. |
| 14 | [Review queue](http://localhost:6006/?path=/story/ui-sections-review-section--pending-review-queue) | `/?path=/story/ui-sections-review-section--pending-review-queue` | With full history and a built Storybook, run the [variant comparison](../../packages/pageforge/docs/section-builder-inventory.md#compare-historical-options-and-stories). Find PendingReviewQueue and compare its matched story with ApprovePendingReview and RejectPendingReview. | The fixture keeps approve and reject separate. A matching name leaves historical approval open. | The index matched four historical exports. All 12 current Section and Review Section tests passed. Full visual equivalence is **Not run**. |
| 15 | [Heading and links](http://localhost:6006/?path=/story/section-builder-sectionbuilder--heading-and-links) | `/?path=/story/section-builder-sectionbuilder--heading-and-links` | Choose library-stat, set an accent, add quick links and a button group, then hide and restore actions. | Both action groups retain order, IDs and values. | Passed in Chromium. |
| 16 | [Group controls](http://localhost:6006/?path=/story/section-builder-sectionbuilder--group-and-restore) | `/?path=/story/section-builder-sectionbuilder--group-and-restore` | Group two blocks, choose Split, keep the columns on a phone, then ungroup. | Both blocks survive. Keep preserves the split while Stack makes one column. | Passed in Chromium. |
| 17 | [Card settings](http://localhost:6006/?path=/story/section-builder-surfacefields--card-presentation) | `/?path=/story/section-builder-surfacefields--card-presentation` | Switch card presentation and change the accent size. Compare the [surface options](../../packages/pageforge/docs/section-surfaces.md). | Card options and the authored body stay separate. | Passed in Chromium. |
| 18 | [Restore background](http://localhost:6006/?path=/story/section-builder-surfacefields--restore-background) | `/?path=/story/section-builder-surfacefields--restore-background` | Set a gradient, hide decoration and restore it. | Dimensions, opacity and position return. Cover is independent. | Passed in Chromium. |
| 19 | [Text and links](http://localhost:6006/?path=/story/section-builder-sectionbuilder--formatted-links) | `/?path=/story/section-builder-sectionbuilder--formatted-links` | Enable Markdown and choose Grid for the links. In Bind Formatted Text, connect a collection to a formatted block. | Only unbound authored text uses Markdown. Bound fallback stays plain when the source is missing. | Passed in Chromium. |
| 20 | [Inquiry recipient](http://localhost:6006/?path=/story/section-builder-sectionbuilder--public-inquiry-address) | `/?path=/story/section-builder-sectionbuilder--public-inquiry-address` | Set the public address to print, complete it with @example.test and clear it. | Invalid input shows a warning. A valid recipient survives serialization and clearing it disables the form. | Passed in Chromium. |
| 21 | [Inquiry preview](http://localhost:6006/?path=/story/studio-pageforge-page-document--owner-inquiry) | `/?path=/story/studio-pageforge-page-document--owner-inquiry` | Compare the owner with [Published Inquiry](http://localhost:6006/?path=/story/studio-pageforge-page-document--published-inquiry). Use fictional details only. | Only a configured public copy enables fields after hydration. The action opens the visitor’s own email draft. | Passed in Chromium for disabled and enabled fields. Launching an email app was **Not run**. |
| 22 | [Gallery layouts](http://localhost:6006/?path=/story/pageforge-editor-catalog-variations--artwork) | `/?path=/story/pageforge-editor-catalog-variations--artwork` | Compare mosaic, masonry, cards and carousel. Remove available assets from a catalog fixture. | Images have captions and alt text. Image-only choices require eligible images. | Passed in Chromium and catalog tests. |
| 23 | [Event schedule](http://localhost:6006/?path=/story/pageforge-editor-catalog-variations--schedule) | `/?path=/story/pageforge-editor-catalog-variations--schedule` | Focus Day 1 and press Right Arrow. Read the availability example. | Day 2 opens, Madrid is identified and there is no active booking. | Passed in Chromium. |
| 24 | [Portfolio layouts](http://localhost:6006/?path=/story/pageforge-editor-portfolio-presets--plans) | `/?path=/story/pageforge-editor-portfolio-presets--plans` | Inspect plan comparison, roles, skills and programs at phone, tablet and desktop widths. | The examples fit narrow slots and keep their reading order. | Responsive checks passed in light, dark and Bloom. Human design approval is pending. |
| 25 | [All templates](http://localhost:3100/studio/sites) | `/studio/sites` | Run the [local database tests](../../apps/devstudio/supabase/tests/pageforge-builder.test.ts) on disposable data. Copy each template, edit the heading, reorder where possible, save, reopen, review and publish. Try a duplicate ID and an invalid target. | Public and preview output agree, including approved images. Invalid writes fail before revision changes. | All 189 passed locally. Four hosted migrations were applied on 19 December. Hosted publication was **Not run**. |
| 26 | [Resource guide](http://localhost:6006/?path=/story/pageforge-editor-portfolio-presets--downloads) | `/?path=/story/pageforge-editor-portfolio-presets--downloads` | Open Download guide. Inspect Availability, then compare [Linked resource](http://localhost:6006/?path=/story/pageforge-editor-portfolio-presets--linked-resource). Tab to the supplied action without following it. | Missing files have no link. Only supplied HTTPS actions are focusable. File metadata and availability are author-entered. | Local stories and CV route tests passed with simulated visitor permissions. Live file access was **Not run**. |
| 27 | [Editorial layouts](http://localhost:6006/?path=/story/pageforge-editor-editorial-layouts--project-facts) | `/?path=/story/pageforge-editor-editorial-layouts--project-facts` | Compare row and stack. Inspect Issue index and Collection showcase without images. Check Business, Creator and Musician links without following them. | Facts retain their labels and order. The showcase keeps all descriptions. Replace sample destinations before publication. | Local document checks passed. External navigation was **Not run**. |
| 28 | [Video hero](http://localhost:6006/?path=/story/pageforge-editor-motion-background--video) and [GIF hero](http://localhost:6006/?path=/story/pageforge-editor-motion-background--animated-image) | `/?path=/story/pageforge-editor-motion-background--video` | With motion enabled, play and pause each backdrop, then switch to reduced motion during playback. In Studio select a poster from approved site images. | The still displays before play. Both animations stop when motion is reduced. Disabled backgrounds grant no access to their posters. | Both formats passed in Chromium. A local database test denied the disabled poster on current and earlier releases. |
| 29 | [Countdown](http://localhost:6006/?path=/story/pageforge-editor-time-fields--edit-countdown) and [completion](http://localhost:6006/?path=/story/pageforge-editor-countdown--completed) | `/?path=/story/pageforge-editor-time-fields--edit-countdown` | Set a UTC target with seconds, switch the display zone, pause, resume and inspect a past date. Try an invalid calendar date or zone. | The instant stays fixed. The message replaces the clock at the deadline. Invalid edits stay local. | Editor, countdown and completion stories passed. The local database rejected invalid dates and zones. |
| 30 | [Milestones](http://localhost:6006/?path=/story/pageforge-editor-time-fields--move-current-marker) | `/?path=/story/pageforge-editor-time-fields--move-current-marker` | Mark a second timeline card as current, move it and clear the marker. | A single current step follows its card. Clearing the switch leaves all steps unmarked. | Editor and preview tests passed. Approval of the proposed visual emphasis remains open. |
| 31 | [Posts](http://localhost:6006/?path=/story/pageforge-editor-search-collection--filtered-index) and [property search](http://localhost:6006/?path=/story/pageforge-editor-search-collection--search-hero) | `/?path=/story/pageforge-editor-search-collection--search-hero` | Tab to a post category and press Space. In Search hero choose To rent, search and clear. Try an unmatched term and a hidden card. | Results include only visible saved cards. Clearing restores focus. Hidden fields cannot be found. | Chromium and local visibility tests passed, including Turkish and empty results. No external feed was queried. |
| 32 | [Shop](http://localhost:3100/studio/sites) and [host checkout](http://localhost:6006/?path=/story/pageforge-preview-basket-collection--host-checkout) | `/studio/sites` | Run the [shop fixture](../../apps/devstudio/uitests/e2e/studio/pageforge/section-layouts.spec.ts). Insert Countdown hero, Filtered shop grid and Basket and payment. Edit, save, reopen and publish locally. Select Table, enter lamp and clear. | The countdown and heading survive. Reset restores the lamp. The public payment action remains disabled. Only an injected host can request payment. | Desktop and phone passed. Host callbacks and pending state passed with fictional data. Live payment was **Not run**. |
| 33 | [Inline tasks](http://localhost:6006/?path=/story/pageforge-planning-daily-tasks--inline-edit) and [reminders](http://localhost:6006/?path=/story/pageforge-planning-reminders--schedule-settings) | `/?path=/story/pageforge-planning-daily-tasks--inline-edit` | Use the fictional host. Add and edit a task. Reject the first save in Save Failed and retry. Change a reminder to Weekdays and save. | Edits survive a failed save. Only the chosen row changes. Controls without handlers remain read-only. | Task and reminder stories passed in Chromium. Real notifications and account writes were **Not run**. |
| 34 | [Agenda](http://localhost:6006/?path=/story/pageforge-fitness-agenda--daily-schedule), [working set](http://localhost:6006/?path=/story/pageforge-fitness-workout--working-set) and [meal](http://localhost:6006/?path=/story/pageforge-fitness-meal--checklist) | `/?path=/story/pageforge-fitness-workout--working-set` | In the fictional host, clear a completed activity, edit a set, inspect rest and last set, then log and undo a meal. Repeat with read-only access. | Each action calls only its host. No private controls appear on the published sample. | Browser stories and permission tests passed. Live account synchronization was **Not run**. |
| 35 | [Undo limit](http://localhost:6006/?path=/story/studio-pageforge-page-builder--section-undo-limit), [full undo](http://localhost:6006/?path=/story/studio-pageforge-page-builder--undo-all-section-edits) and [old link](http://localhost:6006/?path=/story/pageforge-preview-composed-section--legacy-group-link) | `/studio/sites/[siteId]/pages/[pageId]` and `/[handle]` | In Storybook replay 51 FAQ header changes, 50 undos, Done and Save. Fully undo a separate edit. Open Details on the older sample. Run the [snapshot test](../../apps/devstudio/supabase/tests/pageforge-builder.test.ts) on disposable data. | The first change survives saving. A complete undo leaves no extra edit. The historical page and target load. A new release with that empty target is rejected. | Both undo stories, the link story and the local snapshot test passed. Hosted checks used synthetic data only. |
| 36 | [Narrow source picker](http://localhost:6006/?path=/story/ui-editors-source-picker--narrow-editor) and [fixture editor](http://localhost:3100/mobile-custom-owner/edit) | `/[username]/edit` | Choose Education in Storybook. Run the [custom section fixture](../../apps/devstudio/uitests/e2e/edit/custom-sections.spec.ts) with its signed-in phone owner. Add a section and link, tap Duplicate section, move the copy first, remove the original and publish locally. | The controls stay within the page. A tap works without scrolling sideways. Only the copy appears for visitors. | Chromium passed on desktop and phone. The 412 px phone no longer scrolls 56 px sideways. |
| 37 | [Shop](http://localhost:6006/?path=/story/pageforge-shared-section-import--shop-preview) and [event](http://localhost:6006/?path=/story/pageforge-shared-section-import--event-preview) | `/studio/sites/[siteId]/pages/[pageId]` | In a disposable owner's Page Builder choose Catalog → Import shop or event. Pick an example, replace the sample destinations with public test URLs, preview and add. Edit, save, reopen and publish to the fixture. Try a closed event. | Prices, filters, speakers and audience survive. Only approved images and reviewed actions appear. Closed registration has no button. | Passed in stories and the desktop and phone [import fixture](../../apps/devstudio/uitests/e2e/studio/pageforge/section-import.spec.ts). No order or booking sent. |
| 38 | [Tracker](http://localhost:3100/studio/jobs?tab=tracker) | `/studio/jobs?tab=tracker` | With the Jobs fixture save a match. Open the original application from Saved. Change its status to Applied, then Interview and reload. Check the closed role. | Counts move once, empty lanes stay visible and closed roles have no application action. | Passed with [fictional jobs](../../apps/devstudio/uitests/e2e/studio/jobs/job-hunter.spec.ts) and role stories. Live discovery and submission **Not run**. |
| 39 | [Boards](http://localhost:3001/studio/trello) and [restricted directory](http://localhost:6006/?path=/story/trello-src-components-pages-trelloboarddirectory--no-create-permission) | `/studio/trello` | Use a configured admin. Check links to an open board, the empty directory and a session without access. | Only an admin sees connected boards. The fixture without creation rights has no create action. | Route and directory tests passed. Trello returned the board list read-only. Provider writes **Not run**. |
| 40 | [Owner chat](http://localhost:3100/studio/chat) and [visitor test](../../apps/devstudio/uitests/e2e/portfolio/chat.spec.ts) | `/studio/chat` and `/[username]/chat` | In the chat fixtures interrupt a visitor response, retry and reload. As the assigned owner review a proposal and save. Check the exhausted allowance. | The visitor gets a single exchange with no owner instructions. Private changes require confirmation. A failed paid attempt refreshes availability before retry. | Desktop and phone fixtures and focused tests passed. Paid model requests **Not run**. |
| 41 | [Quick edits](http://localhost:3100/studio/calendar) and [rename](http://localhost:6006/?path=/story/app-calendar-day-tasks--rename) | `/studio/calendar` | With a confirmed fixture owner select a day. Open Quick edits, add, rename and complete a task. Refresh and check the agenda. | Only the owner's Studio tasks on this date can change. Edits preserve notes and time. A newer revision closes a stale rename. | Desktop and phone fixtures and revision tests passed. |
| 42 | [Fitness agenda](http://localhost:3001/studio/fitness) and [reminders](http://localhost:6006/?path=/story/app-fitness-fitness-workspace--reminder) | `/studio/fitness` | With a confirmed test owner and the task migrations, add a workout and log each set. Add a meal, tick an item, mark eaten, undo. Open Reminders, enable fitness reminders, set a water break and save. Try saving another tab's older copy. | A saved schedule survives reload. Conflicting writes preserve the draft. The bell lists due reminders and read state lasts for this visit. | [Three browser fixtures](../../apps/devstudio/uitests/e2e/studio/fitness.spec.ts), stories and server tests passed. The browser uses simulated responses. Hosted owner writes **Not run**. |
| 43 | [Notification consent](http://localhost:6006/?path=/story/app-fitness-fitness-push--consent) | `/studio/fitness` | In the story enable the device, send a simulated test, then disable it. Review [push setup](../dev-studio/fitness-reminders.md) before a device test. | Only an explicit click starts enrollment. A different owner cannot send to or disable the device. Disable before signing out on a shared device. | Consent and failure stories passed. Real delivery and scheduler **Not run**. |
| 44 | [Saved page rename](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]` → `/studio/sites/[siteId]/pages/[pageId]` | After step 10, choose Page options for Journal → Rename. Set the name to Field notes and slug to `field-notes`. Save, open Field notes and edit the last section. Check the original visitor link. | The name changes in both builders. The editor URL, section IDs, heading, footer and Home draft are unchanged. Only the original Journal URL is public until the next release. | Reproduced the old name in both browsers. Desktop and phone passed after the fix. |
| 45 | [Cancel an edit](http://localhost:6006/?path=/story/studio-pageforge-page-builder--cancel-section) | `/?path=/story/studio-pageforge-page-builder--cancel-section` | Start a new FAQ, add a question and try to reload. Stay on the page, then Cancel. Repeat with an existing section and choose Done and Save design. | The editor requests a browser warning while edits are unsaved. Cancel or successful save clears it. | The cancelable unload event passed in Chromium and component tests. Native browser dialog appearance was **Not run**. |
| 46 | [Timeline copies](http://localhost:6006/?path=/story/pageforge-preview-semantic-cards--first-visible-milestone) | `/?path=/story/pageforge-preview-semantic-cards--first-visible-milestone` | View the copied current milestone at desktop width, then switch to a phone width. | Discovery is current on desktop. On phone it hides and Prototype becomes current. The item order stays unchanged. | The phone and desktop regression and Chromium story passed. |
| 47 | [Role cards](http://localhost:6006/?path=/story/pageforge-editor-search-collection--public-role-cards), [index](http://localhost:6006/?path=/story/pageforge-editor-search-collection--public-role-index) and [destination](http://localhost:6006/?path=/story/section-builder-sectionbuilder--public-role-destination) | `/?path=/story/section-builder-sectionbuilder--public-role-destination` | Insert Public role cards or Public role index. Search and switch between All, Open roles and Closed. Edit Content designer → Links and actions → Destination. Replace `#posting` with an HTTPS address without credentials, turn on Enable action, then restore `#posting`. | The index omits summaries. Closed roles have no action. The open posting becomes a link only after approval. An invalid destination disables it again. | 16 Chromium stories, 34 focused tests and 18 layout checks passed. |
| 48 | [Chapter](http://localhost:6006/?path=/story/ui-collections-disclosure-item--chapter-open), [collection](http://localhost:6006/?path=/story/ui-collections-accordion--accordion-collection-chapters) and [numbered row](http://localhost:6006/?path=/story/ui-collections-disclosure-item--numbered) | `/?path=/story/ui-collections-disclosure-item--chapter-open` | Tab to each heading. Toggle it with Enter and Space. Compare the chapter and numbered rows at phone and desktop widths. | Focus stays visible. Chapters have a divider and unframed chevron. Numbered rows retain the frame. | 22 tests, 27 Chromium stories and 36 layout checks passed. |
| 49 | [Portfolio navigation](http://localhost:6006/?path=/story/apps-mystudio-views-published-portfolio-layout--designer) | `/?path=/story/apps-mystudio-views-published-portfolio-layout--designer` | Tab through the wordmark, Explore work and Download CV. Inspect the heading order, accessible names and contrast. | Links target `#main-content`, `#work` and `/alex-morgan/cv.pdf` in the fixture. The section labels identify their content. | All 93 portfolio stories passed the automated accessibility checks. |
| 50 | [Undo limit](http://localhost:6006/?path=/story/studio-pageforge-page-builder--section-undo-limit) | `/?path=/story/studio-pageforge-page-builder--section-undo-limit` | Save an FAQ, reopen it, toggle Show header 51 times and undo 50 times. Try to reload, stay on the page, then choose Done and Save design. | Undo is exhausted, but the first change remains. Leaving still requests a warning until save or cancel. | Chromium and component tests passed for the unload event. Native browser dialog appearance was **Not run**. |
| 51 | [Card anchors](http://localhost:6006/?path=/story/section-builder-sectionbuilder--card-anchor-destination) | `/?path=/story/section-builder-sectionbuilder--card-anchor-destination` | Open Office hours → Links and actions. Replace the URL with `#contact`. Turn the action off and back on. Repeat step 47 with the sample posting. | The ordinary card keeps its enabled state and the saved link targets `#contact`. The posting example still needs a valid HTTPS address and explicit activation. | Chromium and component tests passed. |

See the [migration register](../../packages/pageforge/docs/section-builder-inventory.md) for the distinction between editable examples and connected features. Site examples have no access to private Studio data. Checkout and registration use the reviewed destination. On 19 December 2026 the fitness, notification and Calendar prerequisites passed the disposable owner-isolation test and were applied on hosted Supabase. All 13 tables have row-level security. Full visual sign-off and live actions with outside providers remain open.

Return to the [manual testing index](#index).

---

## pageforge-services-composition

**Interactive layout playground** — Start `pnpm storybook` on port 6006. The fictional restaurant page uses the shared PageForge drafts. Editor and Simple Editor save independent drafts on this browser. Use a fresh browser profile for the starting layout. These checks use the initial [component size rules](../../packages/pageforge/src/document/sections/sizing.ts).

| Story and route | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Simple Editor](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--simple-editor) · `/iframe.html?viewMode=story&id=pageforge--simple-editor` | 1. Edit Olive Kitchen, press Enter, refresh, then reopen Page Builder. | Simple Editor restores its own heading. Page Builder retains its separate site. | Passed in local Chromium. |
| [Editor](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--editor) · `/?path=/story/pageforge--editor` | Select Event options. Try 70 / 30. Hide Row 2, open Preview and return to show it. Delete the Gallery column and undo. Choose Phone, then Desktop. | Hidden rows collapse in Preview and keep their content. Undo restores the column. Phone stacks columns and Desktop restores the split. | Passed in local Chromium and Storybook. |
| [Simple Editor](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--simple-editor) and [panel interactions](http://127.0.0.1:6006/?path=/story/pageforge--simple-editor-panels) | Compare with Editor. Open Outline, drag a divider, add a column and close the panel. Open Add, choose Sections and drop Services in the empty column. Drag a Text block over the area covered by Add. Select a card and close its settings. | Both start with the same page. Simple Editor starts with the page in focus. Only one panel opens at a time. The empty column accepts drops even after Outline closes. The popup clears the page during a drag and returns on drop or cancel. | Passed in local Chromium. |
| [Section catalog](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--section-catalog) · `/iframe.html?viewMode=story&id=pageforge--section-catalog` | Select Header → Add → Browse all. Search for Services. Press Escape, select Event options and browse again. Replace it with the FAQ section and undo. | Services previews in the small header slot with replacement disabled. Escape keeps the draft intact. Undo restores Event options. | Passed in Section Catalog. |
| [Card customizer](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--section-component-customizer) · `/iframe.html?viewMode=story&id=pageforge--section-component-customizer` | Open Section → Customize. Choose Catering in Component, select Italic and undo. | The drawer stays open when selecting a component. Only Catering changes. Undo restores its original font style. | Passed in Section Component Customizer and Chromium. |
| [Section design](http://127.0.0.1:6006/iframe.html?viewMode=story&id=pageforge--section-design) · `/iframe.html?viewMode=story&id=pageforge--section-design` | In Simple Editor, open Design → Section. Choose Theme → Paper, then Effects → Glow → 38px blur. Check Layout, choose Inherit page theme and undo. Reopen Design and choose Spacing → Container → Small. | Only Event options uses Paper. Layout shows Grid. Inheriting clears the local preset and effect together. Undo restores both. The smaller container keeps the row borders in place. | Passed in Section Design and local Chromium. |
| [Section actions](http://127.0.0.1:6006/?path=/story/pageforge--section-actions) · `/?path=/story/pageforge--section-actions` | Select the empty space around Event options, minimize the panel and drag the column border. Undo. Use each edge plus and undo after each insertion. Hide, restore, delete and undo. Switch to Phone. | The selected area has corner markers and a highlighted edge. Each plus opens Add for a new empty neighbor on that side. The original keeps its content. A narrow Services cell cannot split again horizontally. Hidden items can be shown again. The phone tools stay at the bottom. | Passed in local Storybook and Chromium. Dragging changed the first column from 60% to 65%. The selection controls were reachable at widths from 320 to 1440 px with the drawer minimized. |
| [Floating tools](http://127.0.0.1:6006/?path=/story/pageforge--floating-tools) | In Simple Editor, switch between Outline, Design, Section and Add. Watch all four icons, the page edges, heading and first gallery photo. Choose Sections, minimize Add and reopen it. Choose Design, then select a card in the canvas. Open Customize, press Escape and reopen Section. Try Phone in a wide window, then Desktop, Preview and a narrow screen. | Desktop keeps all four buttons at the upper right in a wide window. Each drawer slides in beside its buttons. The preview and its contents stay the same size and in place. Reopening the minimized drawer restores its tab. Escape returns focus to the button. Design starts at page scope. The four tools move to the bottom in Phone mode or on small screens and disappear in Preview. | Passed in Storybook and local Chromium. Checked the icons and preview at eight widths from 320 to 1920 px. |
| [Switch editors](http://127.0.0.1:6006/?path=/story/pageforge--switch-editors) | Open Outline and click the blank area above the preview. Open Add, choose Browse all, search and press Escape. Click the Gallery section, then a service card, another card and a photo. Try clicking text with Design open. | Clicking outside dismisses the drawer. Escape in the library closes only the library. One click opens the selected item’s editor. Text and image editors dismiss the previous drawer. | Passed in Storybook and local Chromium. |
| [Edit gallery image](http://127.0.0.1:6006/?path=/story/pageforge--edit-gallery-image) | In either editor, click Seasonal lunch. Choose a sample or a local JPG, PNG or WebP up to 10 MB. Zoom and drag the image. Change Caption and Alt text, then apply. Undo, redo, reset the crop and cancel. Check Preview. | Only that photo changes. One Undo restores the previous image, crop and text. Cancel discards pending changes. Preview shows the applied crop without controls. Files stay in the tab. | Passed in local Chromium, including a local PNG, both editors and a 390 px viewport. |
| [Invalid image](http://127.0.0.1:6006/?path=/story/pageforge--invalid-image) | Choose a damaged PNG, then choose a valid image. | An error disables Apply image until a valid file or sample replaces it. The original stays unchanged until applied. | Passed in local Chromium. |
| [Edit text](http://127.0.0.1:6006/?path=/story/pageforge--edit-text) | In Editor, hover or focus Private dining. Click the text, edit the title, choose Format and Title case, then apply with the checkmark. Undo. Edit the page heading with Enter. Try Escape. | The pencil reveals the editable field. Each applied edit takes one Undo. Escape discards the pending change. | Passed in local Chromium and Storybook. |
| [Text suggestions](http://127.0.0.1:6006/?path=/story/pageforge--text-suggestions) | Right-click a card description, type “this are  the the menu” and use Shift+Enter for another line. Choose Fix grammar, review the result and choose Use suggestion. Try Ask AI and Make inviting, then cancel. | Suggestions stay inside the text editor until applied. Cancel leaves the page and history intact. Grammar uses basic English rules and AI choices are local examples. | Passed in Storybook. Also checked the menu and cancel at 390 px in Chromium. |
| [Edit a service card](http://127.0.0.1:6006/?path=/story/pageforge--edit-service-card) | Click the space around the text inside Private dining. Edit its title, undo and redo. In Customize, choose Editorial Serif, Italic, Dark and Glass. Reset Font to Default, then reselect Editorial Serif. Select Catering and choose Add another card. Open Preview. | The font reset preserves Dark and Glass. Only the first card changes style. The new card joins the same group. Preview hides the editing controls. | Passed in local Chromium and Storybook. |
| [Insert content](http://127.0.0.1:6006/?path=/story/pageforge--insert-content) | Collapse and reopen the tray. Drop Gallery on Header, then Text on Gallery. Use Browse all to search for Grid, add it and undo. Drag Services from Sections onto Gallery. | Header rejects the oversized gallery. Text and Grid append to the existing section. A whole section replaces the target. Undo reverses one insertion. | Passed in local Chromium and Storybook. |
| [Editor interactions](http://127.0.0.1:6006/?path=/story/pageforge--editor-interactions) | Add a cover and choose 16:9 and Fit. Hide and show it. Set page and section fonts and modes in Design → Font and Design → Theme. Reset the layout and open the companion in Layout. Apply its sample suggestion and undo. | Cover settings survive hiding. Local styles affect only the selected section. The example changes the group gap from 24 to 32 on approval. Undo restores 24. It uses no AI service. | Passed in local Chromium and Storybook. |
| [Playground](http://127.0.0.1:6006/?path=/story/pageforge--playground) · `/?path=/story/pageforge--playground` | Select a cell, drag the middle border to 70/30 and undo. Try Escape during a drag. Add a row, choose FAQ, clear it, delete the cell and undo. | Only adjacent sizes change. Cancel restores the starting sizes. Undo restores one action. Clear keeps the slot and Delete removes it. | Passed in local Chromium. |
| [Blank page](http://127.0.0.1:6006/?path=/story/pageforge--blank-page) and [Add and resize](http://127.0.0.1:6006/?path=/story/pageforge--add-and-resize) | Choose Services, add a column, choose FAQ, use arrow keys on the divider, undo and redo. Change Heading, apply, preview and open a question. | Both sections render independently. The blank page keeps its last slot. The edited FAQ opens in Preview. | Passed in Storybook interaction tests. |
| [Size limits](http://127.0.0.1:6006/?path=/story/pageforge--size-limits) · `/?path=/story/pageforge--size-limits` | Select Header, grow its row to 1.5 units and choose Gallery. Shrink the row again or try to split it vertically. | At one unit Gallery shows the required space. At 1.5 units and at least 20% width it becomes available. Resizing stops at the limit and Add row stays disabled there. | Passed in local Chromium and Storybook tests. |
| [Drag and drop](http://127.0.0.1:6006/?path=/story/pageforge--drag-and-drop) · `/?path=/story/pageforge--drag-and-drop` | On a blank page drag Services into the slot. Add a column and drag the existing section across. Drop Gallery into the empty slot. Swap the two, undo, then try the Move button. On the example page drop Gallery onto the one-unit header. | Valid cells highlight. A new choice replaces the target. An existing section moves or swaps with its neighbor only if both fit. The small header stays intact. | Passed in local Chromium. |

**Section builder package** — Use the repository Node and pnpm versions. The [builder tests](../../packages/pageforge/src/document/sections/index.test.ts) use fictional data. They need no account, database or AI key. This stage has no editor route. The links below show the intended flow in Figma.

| Step | Reference and route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| 1 | [Add section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3092-25536) · local package | Run `pnpm --filter @internal/pageforge test`. Inspect the insertion and proposal cases. | Cancel leaves the page unchanged. Confirmation resolves the intended position. A stale page, wrong owner, unrelated target or unavailable resource fails without edits. | Passed locally with simulated host data. |
| 2 | [Event options](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3097-32545) · local package | Inspect the preset, command and history cases in the same run. | Edit Catering, change the layout and reload JSON. The other card, order and footer survive. Undo and redo retain IDs. | Passed locally. |
| 3 | [Section structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3352-36044) · local package | Run `pnpm exec vitest run --project @internal/types packages/types/src/page/pageforge`. | Old Services fixtures still load. The grouped reader accepts valid compositions and rejects invalid trees. | Passed locally. |
| 4 | [Row and column tests](../../packages/pageforge/src/document/sections/layout.test.ts) · local package | Run `pnpm --filter @internal/pageforge test src/document/sections/layout.test.ts`. | Dragging changes 1 / 3 / 1 to 1.5 / 2.5 / 1. Split the middle row and resize to 70 / 30. Selecting the first cell resolves the original placement. Add and delete affect the intended neighbors. Undo restores the prior state. | Passed locally. Studio controls remain **Not run**. |

**Gate A, four saved presets.** Run `pnpm exec vitest run --project mystudio apps/devstudio/supabase/tests/pageforge-builder.test.ts` from the root. The test creates a disposable database, two fictional owners and two approved images. The links below identify the corresponding Studio and visitor routes. The database test renders the saved content directly.

1. From [Sites](http://localhost:3100/studio/sites) at `/studio/sites/[siteId]/pages/[pageId]`, compare manual edits with the same commands from a reviewed mock proposal. Expect one reversible edit per preset. **Passed** for Event options in a stack with Office catering, Gallery cards with Garden supper, FAQ tabs with the twelve-guest answer and the mixed split with Meet our bakers, two images, Enquire and the footer.
2. From [Sites](http://localhost:3100/studio/sites) at `/studio/sites/[siteId]/pages/[pageId]/preview`, undo, redo, export and read each section, then save the page and reopen it. Expect stable identities and references. **Passed** for all four. A second owner saw no draft and could not write.
3. At [the fixture homepage](http://localhost:3100/olive-example) on `/olive-example`, compare anonymous reads before and after the reviewed publication. Expect no draft, then the approved content with inherited site brand and page font. **Passed** with identical owner and guest markup and both approved asset IDs. Final editor interaction, full visual review, live AI and hosted publication are **Not run**.

The test uses `createSectionPreset`, `applySectionCommands`, `reviewSectionProposal`, `acceptSectionProposal`, history, `serializeSection` and `readSection` from `@internal/pageforge/sections`, and `PageDocument` from `@internal/pageforge/renderer`. A section allows 250,000 bytes, two nested groups, 24 siblings, 48 nodes and 48 gallery images.

**Scope and prerequisites** — Run `pnpm storybook`. The PFG-129 fixture starts from a fictional PageForge v1 Services list. Its controls save and reload JSON in memory for the active story. Database and published-path acceptance belong to the downstream integration.

The [Figma section master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2540-1413) provides the outer layout and slots. The cover uses [MediaFigure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2572-3215). Accordion and Tabs can be placed inside SectionContent alongside CollectionGrid, Flex and ContentGroup.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Inherited theme](http://127.0.0.1:6006/?path=/story/storybook-services-composition--inherited-theme) | `/?path=/story/storybook-services-composition--inherited-theme` | Compare 390 and 1440 px, then change the theme from the toolbar. | The three service cards remain in source order. The grid stacks on the phone and uses three columns on desktop. | Local Chromium confirmed layout and source order. Manual toolbar switching was not run. |
| 2 | [Independent dark preview](http://127.0.0.1:6006/?path=/story/storybook-services-composition--independent-dark-preview) | `/?path=/story/storybook-services-composition--independent-dark-preview` | Open with the Storybook theme set to Light. | The section keeps its Sand Dark appearance and readable heading and card text. | Local Chromium confirmed the Sand Dark scope in a Light story. |
| 3 | [Save and reload](http://127.0.0.1:6006/?path=/story/storybook-services-composition--save-and-reload) | `/?path=/story/storybook-services-composition--save-and-reload` | Enable Masonry and Cover, select Save fixture, disable both controls, and select Reload saved fixture. | Masonry and the foreground image return, with the original service IDs and order. The image is between the heading and services. | The Storybook play test and local Chromium confirmed cover loading and restoration, service IDs and responsive Masonry columns. |
| 4 | [Composed section](http://127.0.0.1:6006/?path=/story/ui-sections-section--composed-section) | `/?path=/story/ui-sections-section--composed-section` | Compare 390 and 1440 px. Focus Services, press Right Arrow, focus Research and press Enter twice. | The grid stacks on the phone, Process becomes selected, Research opens and closes, and the footer stays below the body. | Local Chromium confirmed keyboard operation, slot order and responsive columns at 390, 768 and 1440 px. |

Return to the [manual testing index](#index).

---

## section-library-features

**Scope and prerequisites** — Run `pnpm storybook` and use the fictional section examples. For the editor check, use a local disposable portfolio owner fixture on port 3100.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Bento](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-bento) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-bento` | Select Platform Dark. Compare 1440, 768 and 375 px. | Wide places the lead tile beside the two supporting tiles. Tablet and phone stack the three cards in reading order. | Chromium confirmed columns, loaded 4:3 artwork and no horizontal overflow at all three widths. |
| 2 | [Walkthrough](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-walkthrough) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features-walkthrough` | Repeat at the three widths. Switch phone to White Light and tablet to Copper Dark. | The wide preview sits beside the list. At narrower widths it precedes the three feature rows. Each row keeps its own icon and title. | Chromium confirmed columns, artwork sizing, and overflow in the five checked width and theme combinations. |
| 3 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | Add or open Features in Custom sections. Select Walkthrough, change an item icon, save and reload. | The layout and icon persist. A section saved without a layout still opens with its original renderer. | The saved profile schema and shared section preview passed local tests. The browser save and reload flow was not run. |

Return to the [manual testing index](#index).

---

## section-library-layouts

Run `pnpm storybook` on port 6006. Open Section Library to browse 15 categories. Each family links to Figma. Families without a current example show **No linked story**. Use fictional content and compare 375px and 1440px widths. The preview blocks outgoing navigation.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Portfolio & Resume](http://localhost:6006/?path=/story/storybook-section-library--portfolio-and-resume) | `/?path=/story/storybook-section-library--portfolio-and-resume` | Open Experience, then return to the overview. | The live career example loads and the overview still lists Project facts. | Not run. |
| 2 | [Structure & Composition](http://localhost:6006/?path=/story/storybook-section-library--structure-and-composition) | `/?path=/story/storybook-section-library--structure-and-composition` | Open Pull quote essay, then Specimen board. | Each link opens its own PageForge layout with readable text. | Not run. |
| 3 | [Services & Pricing](http://localhost:6006/?path=/story/storybook-section-library--services-and-pricing) | `/?path=/story/storybook-section-library--services-and-pricing` | Compare Packages and Service index in both themes. | Both arrangements fit the canvas and preserve the section heading. | Not run. |
| 4 | [Contact form](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--contact-split) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--contact-split` | Resize the example to phone width. | Contact details and fields remain readable without horizontal scrolling. | Not run. |
| 5 | [Reviews](http://localhost:6006/?path=/story/ui-sections-review-section--pending-review-queue) | `/?path=/story/ui-sections-review-section--pending-review-queue` | Inspect the queue at phone width. | The review content and actions stay in the viewport. | Not run. |
| 6 | [Assistant & Chat](http://localhost:6006/?path=/story/storybook-section-library--assistant-and-chat) | `/?path=/story/storybook-section-library--assistant-and-chat` | Open Chat Welcome and Assistant Conversation. | The first link shows a new chat and the second opens the review flow. | Not run. |

Use the [portfolio editor](http://localhost:3100/desktop-library-owner/edit) at `/desktop-library-owner/edit` with a disposable owner. Duplicate a section, choose another layout, save and reload. Confirm the copy retains the chosen layout and the original stays unchanged. Manual result **Not run**.

Return to the [manual testing index](#index).

---

## local-development

**Local development setup and test login**

Scope: local development setup, test login, and Next.js build checks.

### Prerequisites

Use Node and pnpm versions from root package.json and install dependencies. Start Docker and run `pnpm supabase:start:full` from the repository root for authentication and Supabase Studio. `pnpm supabase:stop` and `pnpm supabase:restart` control the same stack. `pnpm supabase:status` prints the local URL and keys. `pnpm supabase:studio` opens Studio at <http://127.0.0.1:54323>. Use a confirmed disposable local Studio user and fictional content. Run `pnpm dev:setup --supabase` before the app environment file exists, add its credentials to the ignored app file, enable `LOCAL_TEST_LOGIN`, and start `pnpm --filter devstudio dev`. Never copy hosted credentials. Existing environment files require manual edits; the setup command preserves them.

### Steps

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Login](http://localhost:3001/login) | `/login` | Run setup twice, start the app and open login. | Second setup preserves file bytes; login loads on port 3001. | Not run in browser |
| 2 | [Local Studio](http://127.0.0.1:54323) | `/` | Create a confirmed disposable Auth user; configure its credentials in the ignored app file. | Credentials remain local; no service-role key is needed. | Not run |
| 3 | [Login](http://localhost:3001/login) | `/login` | Select Continue as local test user, then reload the resulting studio page. | Normal private workspace and session persist. | Not run |
| 4 | [Login](http://localhost:3001/login) | `/login` | Sign out, set an incorrect disposable password, restart and retry; restore password and retry. | Failure grants no access; corrected credentials permit login. | Not run |
| 5 | [Login](http://localhost:3001/login) | `/login` | Set LOCAL_TEST_LOGIN=false and restart; revisit signed out. | Shortcut is hidden. | Not run |
| 6 | [Login](http://localhost:3001/login) | `/login` | Repeat with a second disposable account and try the first account's editor URL. | Each user accesses only their own workspace. | Not run |

See [Google login](../dev-studio/google-login.md) for guard requirements. Setup does not apply pending migrations to an already running database; use the reviewed local migration workflow when needed. Missing CLI/Docker/stack must fail without creating an environment file. No browser or local database verification is claimed until recorded above.

### Studio logger and Turbopack

The development logger writes JSON at debug level by default and honors `LOG_LEVEL`. It writes directly to stdout without a transport worker.

Studio's `dev` and `build` commands use Turbopack through the Next.js default. If Studio was running with Webpack, stop it and restart with `pnpm --filter devstudio dev` on port 3001. If an old cache causes problems after switching, run `pnpm clean:cache` from the repository root while the server is stopped.

| URL | Route | Action | Expected result | Evidence |
| --- | --- | --- | --- | --- |
| [Portfolio fixture](http://127.0.0.1:3112/yusufyilmz) | `/yusufyilmz` | Open and reload the Playwright portfolio fixture with the dev server. | The route returns `200` on both requests. The first request includes compilation. | An isolated Turbopack dev server returned `200` in 28.2s on the first request and 0.39s on reload. The logger reported no worker error. |
| [CV PDF fixture](http://127.0.0.1:3112/yusufyilmz/cv.pdf) | `/yusufyilmz/cv.pdf` | Download the CV for the same fixture profile. | The response contains a valid PDF. | The Turbopack dev server returned `200` with a `%PDF-` signature. The dev probes used polling to work around restricted file watching. |
| Local build | - | Run `pnpm --filter devstudio build`. | Next.js selects Turbopack and completes static page generation. | Next.js 16.4.6 completed the production build with the fixture environment. |

### Studio Google sign-in

On [Login](http://localhost:3001/login) at `/login`, use a disposable account in an environment configured for Google OAuth. Select **Continue with Google**, finish sign-in, and check that Studio opens the account’s workspace. Repeat and cancel consent to check that the login error appears and the password form stays available. In an isolated environment without Supabase configuration, open the same page and check that the Google button and separator are hidden. The action and callback are covered by unit tests. Live provider verification **Not run**.

---

## Published portfolio layouts in PageForge

Start the local Studio server and Storybook. Compare the published layout and its editor preview at desktop and phone widths.

| Surface | Try | Expected |
| --- | --- | --- |
| [Engineer example](http://localhost:3001/portfolios/examples/samir-kaya) | Open the header menu on a phone, use a section link and open a project or experience card. | The original headings, section anchors, action links and disclosure controls work. |
| [Designer example](http://localhost:3001/portfolios/examples/luna-ortiz) and [Minimal example](http://localhost:3001/portfolios/examples/jamie-reed) | Follow Work and CV links and switch appearance. | Projects, profile contact details and footer retain the selected layout and use their existing URLs. |
| [PageForge portfolio layout stories](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-layouts--designer) | Open Designer and Engineer; tab through the controls and resize the canvas. | Current UI controls use the portfolio colors and work without Studio data. |

Compared the Engineer, Designer and Minimal example pages in Chromium at 1440 px and 390 px before and after the migration. Checked the page, header, cards and footer. The hosted manual check is **Not run**.

### Published portfolio appearance

The portfolio’s saved mode applies until the visitor chooses a mode. Unit tests cover the first render, hydration and navigating away and back. Hosted verification is **Not run**.

Run `pnpm --filter devstudio build:e2e`, then `pnpm --filter devstudio exec playwright test portfolio/themes.spec.ts --project=desktop-chromium --debug`. While Playwright is paused, open each fixture in a fresh signed-out browser session with no saved theme. Repeat at phone width.

| Step | URL | Route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Paper Designer](http://localhost:3100/paper-designer) | `/paper-designer` | Open with the device set to Light. Select **Appearance controls**, **Switch to light theme** and reload. | The portfolio starts dark, switches to light and keeps the Paper theme and light mode after reload. | Passed locally in desktop and mobile Chromium. |
| 2 | [Paper System](http://localhost:3100/paper-system) | `/paper-system` | Change the device from Light to Dark. Under **Appearance controls**, select **Switch to light theme**. Change the device to Light and back to Dark. | The portfolio follows the first device change, then stays light with the Paper theme after the visitor’s choice. | Passed locally in desktop and mobile Chromium. |

## managed-portfolios

**Managed portfolio creation, layout and transfer**

The Studio create and transfer forms use Server Actions. The actions validate submissions and check administrator access and the saved revision before transferring ownership.

**Scope/status:** Implemented; administrator setup required.

**Prerequisites:** Use an authorized test manager, a different manager, a confirmed recipient and fictional import JSON.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/studio/portfolios) | `/studio/portfolios` | At desktop and mobile widths, open Manage portfolios and create a private portfolio from fictional validated JSON. | The form and list fit the viewport. The portfolio starts private, belongs to the manager and has a usable private download. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/studio/portfolios/PROFILE_ID) | `/studio/portfolios/PROFILE_ID` | Edit/save, review publication and confirm it; then withdraw. | Saving, publication and withdrawal are separate; signed-out public access follows the published state. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/studio/portfolios/PROFILE_ID) | `/studio/portfolios/PROFILE_ID` | Try transfer to an unverified/missing recipient, an edited existing recipient, and then an eligible confirmed recipient. | Invalid transfers fail without replacing content; an eligible transfer respects revision checks. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/studio/portfolios/PROFILE_ID) | `/studio/portfolios/PROFILE_ID` | After transfer, retry as the former manager; also try the other manager. | Former/other manager access to editing, private PDF, history and publication is denied. | Not run |

In the creation dialog, open **Portfolio layout**, choose **Engineer**, then complete creation. Confirm the new private portfolio opens with the Engineer layout. [The isolated creation story](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-create-portfolio--create) uses a fixture callback. The automated creation, publication and transfer flow passed on desktop and mobile Chromium. The compact-header test also passed on both viewports. The profile button stayed 40 px wide at the largest font size. Manual check **Not run**.

With `pnpm storybook` running, open the [rejected transfer story](http://localhost:6006/?path=/story/studio-transfer-portfolio-transferportfolio--rejected). Rerun its interaction to verify that the error is announced and the submit button is available for another attempt. The story uses a fictional recipient and a mocked action. Manual check **Not run**.

### Related evidence and detail

- [e2e/studio/portfolios/managed-portfolios.spec.ts](../../apps/devstudio/uitests/e2e/studio/portfolios/managed-portfolios.spec.ts)

Return to the [manual testing index](#index).

---

## media

**Hero media, cinematic backgrounds, YouTube and curated social cards**

**Scope/status:** Implemented; remote providers can be blocked.

**Prerequisites:** Use approved public test media and fictional captions.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Configure a hero image/video with poster, overlay and playback settings; preview and save. | The media and readable text fit the chosen composition; failed media retains usable content. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | After separate publication, enable reduced motion and reload. | Automatic video motion pauses; the poster/text remain usable. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Open a YouTube section and activate its load control; block playback and follow the original link. | No embedded player loads before activation; the original link remains available during errors. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Inspect Instagram/Pinterest cards and change a media source. | Curated links open the original content; no automatic social feed/scripts are added and a new source requires fresh loading consent. | Not run |
| 5 | [Hero editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Under Custom sections, select Hero and choose **Cinematic background**. Set a video or GIF URL, still poster, position, and overlay. Preview, save, and reopen. | The settings round-trip. The preview has centered copy and starts on the still image until you play the background. | Not run |
| 6 | [Cinematic Hero](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero-cinematic) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero-cinematic` | Check desktop, tablet, and phone widths. Tab to the playback button and use Enter to pause and resume. Repeat with the GIF story and with reduced motion enabled. | The media covers the panel and stays behind the copy and controls. Pausing a GIF removes the moving image. Reduced motion starts on the poster. | Passed in local Chromium at 1440px, 768px and 375px. Video failure also returned to the poster. |

### Related evidence and detail

- [e2e/edit/media-sections.spec.ts](../../apps/devstudio/uitests/e2e/edit/media-sections.spec.ts)
- [e2e/portfolio/media-sections.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/media-sections.spec.ts)

Return to the [manual testing index](#index).

---

## ui-planning-review-checks

### Planning board and availability window

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-planning-review--board-reorder) at `/?path=/story/ui-planning-review--board-reorder`. Compare loading and empty columns and Tab to the empty-state action, then press Enter. **Expected:** Loading and ready-empty content remain distinct. Keyboard activation reaches the column action. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-planning-review--availability-windows) at `/?path=/story/ui-planning-review--availability-windows`. Focus End time in Valid hours and enter 08:00. Correct it to 17:00 using the same input. **Expected:** Accessible error guidance appears and focus stays on the edited control. A valid range clears the error. **Manual result:** **Not run**.

## my-calendar

**My Calendar**

**Scope/status** · Studio uses the shared Planning calendar and agenda entries for private Studio tasks and an optional read-only Google Calendar and Google Tasks connection. Fitness uses the shared month, week and agenda views with its existing workout, diet and scheduling rules.

**Prerequisites** · Use the [shared setup and result rules](#before-you-start), a matching local or preview build, two confirmed disposable Studio accounts, and apply [the task migration](../../apps/devstudio/supabase/migrations/20261117090000_studio_calendar_tasks.sql) to a disposable database. Use a Google test account with a meeting, a recurring event, a multi-day event, and a dated task. Complete the Google configuration below for steps 5–7. Use the fictional Fitness [preview](https://myfitnessstudio.vercel.app/preview) for visual verification.

**Manual result** · Not run. Record the environment, commit, tester, date and safe evidence when executing the checklist.

### Google configuration

1. In [Google Cloud](https://console.cloud.google.com/apis/library), enable **Google Calendar API** and **Google Tasks API**.
2. Create an OAuth client of type **Web application**. If the consent screen is in testing, add the disposable Google account as a test user.
3. Under **Authorized redirect URIs**, add the full callback for the environment. For local Studio this is `http://localhost:3001/studio/calendar/google/callback`. For production use `https://mydevstudio.vercel.app/studio/calendar/google/callback` if that is the deployment’s canonical hostname. A previously registered `/admin/calendar/google/callback` still completes because Studio redirects it. Set `GOOGLE_CALENDAR_REDIRECT_URI` to the URI registered in Google Cloud. Reconnect Google so the browser cookie is stored for `/studio/calendar`.
4. Set `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `GOOGLE_CALENDAR_REDIRECT_URI`, and `GOOGLE_CALENDAR_SESSION_KEY` in the Studio server environment. The session key is a random 32-byte hex value. Keep it stable across instances of the same deployment.
5. Restart or redeploy Studio. Open the same hostname registered in the callback. The connection is bound to a Studio account and browser. Google Tasks appear by due date. Google’s Tasks API returns the date only.

See [Google’s web server OAuth guide](https://developers.google.com/identity/protocols/oauth2/web-server), [Calendar API scopes](https://developers.google.com/workspace/calendar/api/auth), and [Tasks API scopes](https://developers.google.com/workspace/tasks/auth).

### Checklist

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Studio](http://localhost:3001/) | `/` | Sign in and choose **My Calendar** from the profile menu. | The calendar shows the current month and the selected day’s agenda. | Not run |
| 2 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Select a date in Month view, choose **Add task for this day**, enter a title and time, and save. Reload, choose **Edit task**, and mark it completed. | The task survives reload and shows its saved time and completed status. | Not run |
| 3 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Create a second task, switch to **Week**, and drag the task to a different date and hour. Edit it and use **Delete task**. | The task moves to the chosen slot and disappears after deletion. | Not run |
| 4 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Open one task in two tabs, save from one tab, then save the older version. Open the calendar as a second Studio user and signed out. | The older save reports a conflict. The second account sees only its own tasks. Signed-out visitors go to sign-in. | Not run |
| 5 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Choose **Connect Google Calendar**, grant access, and switch between **Google Calendar** and **Google Tasks** in the **Show** selector. | Events and dated tasks appear in their views. Meetings follow the browser time zone, multi-day events appear on each day, and Google entries link out when Google provides a supported URL. | Not run |
| 6 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Decline the Google consent prompt, retry the connection, and choose **Disconnect Google**. | Declining gives a retry message. Disconnecting removes Google entries while retaining Studio tasks. | Not run |
| 7 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | Revoke access in the test Google Account, then choose **Refresh calendar**. | Studio reports the expired connection and offers **Reconnect Google**. Studio tasks remain available. | Not run |
| 8 | [Open Fitness preview](http://localhost:3002/preview) | `/preview` | Open **Calendar**, switch between **Month** and **Week**, and open a date or an activity. Test at desktop and phone widths. | The views remain usable at both widths and the existing Fitness agenda and activity details open. | Not run |
| 9 | [Open My Calendar](http://localhost:3001/studio/calendar) | `/studio/calendar` | With a disposable Studio task, open Edit using the keyboard and press Escape. Switch the source to Google Calendar and back to Studio tasks. Reopen Edit and delete the test task. | Escape restores focus to Edit. The filter hides and restores the task. After deletion, focus moves to Add task. | Not run |
| 10 | [Move Event in Month](http://localhost:6006/?path=/story/ui-planning-event-calendar--move-event-in-month) and [Move Event](http://localhost:6006/?path=/story/ui-planning-event-calendar--move-event) | Storybook on port 6006 | With `pnpm storybook` running, rerun the interactions in both stories. | Month passes the new date and preserves the time. Week passes the new date and hour. The Office holiday in the Month story stays fixed. | Not run |

### Automated evidence

- Desktop and mobile Chromium passed task creation, reload, editing, focus restoration, filtering, deletion and signed-out redirect checks. Desktop Chromium also passed dragging a task to a new hour. [Studio calendar browser workflow](../../apps/devstudio/uitests/e2e/calendar/my-calendar.spec.ts)

---

## notifications

**Notifications and PWA — manual testing**

**Scope/status:** Implemented reusable package and Fitness OS integration. Hosted acceptance requires configuration; live provider and physical iOS checks are not complete. No production migration or scheduler has been applied by this work.

**Prerequisites:** [Studio Web Push setup](../dev-studio/fitness-reminders.md), a disposable confirmed Fitness account, a different account, a signed-out browser and fictional tasks. Start Fitness OS locally on port 3002, or replace `http://localhost:3002` below with the actual HTTPS Fitness OS preview origin. The studio deployment is a different app: do not use its host for these routes. Apply the notification migration, enable Realtime, configure VAPID/CRON_SECRET and schedule the minute worker before hosted delivery checks. Use an iPhone/iPad with iOS/iPadOS 16.4+ for installation checks.

**Manual result:** Not run against a hosted provider or physical device. Local fixture evidence is listed separately below; it does not complete these steps.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Owner login](http://localhost:3002/login) | `/login` | Sign in as the confirmed Fitness account. Open More. | Device notification panel appears; no permission prompt on page load. | Not run; browser consent covered by unit fixtures. |
| 2 | [Notification settings](http://localhost:3002/?view=More) | `/?view=More` | Select Enable notifications on this device and grant browser permission. | Device becomes subscribed only after the server saves it. Reload preserves subscription. | Not run against a provider. |
| 3 | [Notification settings](http://localhost:3002/?view=More) | `/?view=More` | Select Send test notification, then click the delivered notification. | Visible Fitness OS notification opens settings on the same origin. A provider failure does not claim success. | Not run against a provider; worker and route fixtures cover failure/navigation. |
| 4 | [Notification settings](http://localhost:3002/?view=More) | `/?view=More` | Enable routine reminders and set lead minutes to zero. Save a pending meal/water/supplement/workout for the next few minutes; close the app. | Minute worker sends a generic reminder without sensitive task title or notes. Click opens the correct date/task. | Not run; requires scheduler, keys and a real subscribed device. |
| 5 | [Day view](http://localhost:3002/?view=day) | `/?view=day` | Complete or reschedule a due task before worker claim; repeat with global reminders off. | Old queued task reminder is not claimed; unrelated edits never overwrite another device's unsaved view. | SQL stale-revision tests passed; physical delivery not run. |
| 6 | [Workspace](http://localhost:3002/) | `/` | Open two owner sessions. Save in one, then disconnect/reconnect the other session. | Realtime status reflects connection; second session requests reload for newer revision without overwriting edits. Reconnect checks current server revision. | Adapter fixtures cover owner filter and reconnect resync; hosted WebSocket not run. |
| 7 | [Notification settings](http://localhost:3002/?view=More) | `/?view=More` | Disable this device; reload. Re-enable, revoke browser permission, and try enabling again. | Unsubscribe persists; denied permission shows an actionable error and no false subscription success. | Browser client/UI unit fixtures passed; real device not run. |
| 8 | [Notification settings](http://localhost:3002/?view=More) | `/?view=More` | Select Sign out; then sign in as a different account. Try device controls and protected API calls. | Current device is revoked/unsubscribed before logout; another account can register its own devices and cannot access the previous account’s subscription. | SQL RLS and route authorization fixtures passed; live auth/device not run. |
| 9 | [Public demo](http://localhost:3002/preview?view=More) | `/preview?view=More` | Open signed out and as another account. | Demo data is fictional and read-only. Device mutations are disabled. No permission prompt. | Desktop/mobile fixture browser checks passed; live role checks not run. |
| 10 | [Installable app](http://localhost:3002/) | `/` | On a supporting desktop/Android browser, use Install app when offered. On iOS use Share → Add to Home Screen, launch the installed app and enable notifications there. | Manifest has stable id/scope/icons; install prompt is user initiated; iOS browser explains installation before enabling. | Physical install not run; capability/install event unit fixtures passed. |
| 11 | [Workspace offline](http://localhost:3002/preview) | `/preview` | After worker activation, switch browser offline and navigate/reload. Inspect Cache Storage. Restore network and retry. | Public reconnect page only; cache contains offline fallback, no API/health data or private HTML. Online Retry returns to the app. | Desktop/mobile real worker and offline fallback checks passed. |
| 12 | [Worker endpoint](http://localhost:3002/api/cron/notifications) | `/api/cron/notifications` | Request without authorization, then use an approved test client with the server secret header. Never put the secret in a URL. | Unauthorized request is 403. Configured worker returns aggregate counts; missing setup returns safe 503. | API fixtures passed; hosted scheduler not run. |
| 13 | [Owner device API](http://localhost:3002/api/notifications) | `/api/notifications` | In disposable API tests, try another origin, oversized body, an arbitrary HTTPS endpoint and malformed keys. | Writes are rejected; endpoint destinations are restricted to trusted browser push providers. Private key and subscriptions never appear in GET output. | API and sender fixtures passed. |
| 14 | [Foreground permission](http://localhost:3002/?view=More) | `/?view=More` | With background keys unset, choose Allow open-app reminders, grant permission and enable routine reminders. | Open-app reminders can display without a push subscription; closing the app requires configured background delivery. | UI/client unit fixtures passed; physical display not run. |

### Local verification

- `pnpm check`: passed (format, lint, complexity, docs, exports and types).
- `pnpm test`: passed; final counts are recorded in the PR.
- Package, Fitness OS, Mystudio and Storybook production builds: passed.
- `pnpm exec playwright test --config playwright.fitness.config.ts`: four checks across desktop and mobile Chromium, using fictional local fixtures at [localhost:3200](http://localhost:3200/), path `/`.
- This browser environment returned denied notification permission despite an automation grant. The real worker correctly returned a failed-display acknowledgement; successful display/deduplication is covered with a simulated OS in worker unit tests. Actual visible OS delivery is **Not run**.
- To repeat browser checks, first build Fitness OS with the same fixture public Supabase URL/key used by `playwright.fitness.config.ts`, then run the command above. Its local server uses placeholder credentials and REST responses are intercepted; no live database or push provider is contacted.

### Related evidence

- Shared transport/worker/browser/sender tests: `public-packages/services/src/notifications/*.test.ts`.
- Reusable settings UI and stories: `public-packages/ui/src/forms/notification-preferences/`.
- Optional operator-run scheduler: `apps/devstudio/supabase/setup/fitness-notification-cron.sql`.
- Automated browser checks, configuration and execution results are recorded in the PR. These use local fictional data and do not contact a live push service.

---

## mydevportfolio

**MyDevPortfolio authoring and Studio compatibility**

The separate editor runs on port 3002. Studio keeps public URLs, managed portfolios, PageForge sites and its original editor on port 3001. The optional switch from Studio to the new app is rehearsed only in tests. No production rollout or Studio navigation change is part of this phase.

### Prerequisites

- Follow [Before you start](#before-you-start) and [MyDevPortfolio setup](../../apps/devportfolio/README.md#run-locally). Configure both apps against one disposable Supabase project. Run `pnpm dev:devportfolio` and `pnpm dev:studio` in separate terminals so you can stop just one process. Use the exact origins below.
- Prepare a confirmed account without a profile, a returning owner of `alex-demo` with website and CV snapshots, previous handle `alex-old`, distinct email and phone, two saved revisions, a cover image and a private project. Also prepare an unrelated account, a test manager and an anonymous browser. Reserve `alex-new` for the first account. Only use fictional data.
- Have a valid portfolio JSON file under 250,000 bytes and a malformed file. For site checks, publish a disposable `studio-demo` PageForge release with an About page and set Studio's `PAGEFORGE_BUILDER=true`. For optional password and scheduler checks, use [password access](#password-access) and [scheduled publication](#scheduled-publication) with local credentials only. Google needs a sandbox provider and an allowed [callback URL](http://127.0.0.1:3002/auth/callback).
- Run the main journey on desktop and at 390 px with reduced motion. On mobile, use **Expand sidebar** for editor sections. Use the English controls below after checking Turkish. Record browser, role, commit and safe evidence for each run.

**Manual result** — Not run. The local test environment blocked the fixture server from listening on port 3101. Record automated checks, browser observations, hosted previews and provider results separately.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Gallery](http://127.0.0.1:3002/) | `/` | Tab to **Create your portfolio**, then open **Download sample CV** and **Open portfolio**. | Focus stays visible. Maya Chen’s PDF and portfolio open without sign-in. | Not run |
| 2 | [Turkish homepage](http://127.0.0.1:3002/tr) | `/tr` | Use **Tema seç** for **Koyu**, **Açık** and **Kâğıt**. Reload and select **English** under **Dili değiştir**. | The theme survives reload. Labels switch language, the sample content stays intact and controls fit at phone width. | Not run |
| 3 | [Example](http://127.0.0.1:3002/examples/maya-chen) | `/examples/maya-chen` | Choose **All examples**, visit Avery Morgan and Alex Rivera, then return to Maya and choose **Use this layout**. | The samples have distinct projects. The signed-out flow reaches `/login?layout=designer`. | Not run |
| 4 | [New owner](http://127.0.0.1:3002/login?layout=designer) | `/login` | Submit incorrect **Email** and **Password** once, then retry with the new account using **Open my portfolio →**. | The failed attempt exposes no data. The retry reaches setup with the designer layout selected. | Not run |
| 5 | [Setup](http://127.0.0.1:3002/setup) | `/setup` | Choose **Import a portfolio JSON file** with malformed JSON. Retry with the valid file and choose **Cancel import**. | Invalid content is rejected, manual fields remain available and cancellation leaves the draft unchanged. | Not run |
| 6 | [Import review](http://127.0.0.1:3002/setup) | `/setup` | Reopen the file, select only **Projects** and choose **Apply selected details**. | Only reviewed projects enter the unsaved draft. Imported projects start private. | Not run |
| 7 | [First draft](http://127.0.0.1:3002/setup) | `/setup` | Leave **Full name** blank, then fill it, **Professional title** and **Username** with fictional details and `alex-new`. Choose **Save private draft**. | An incomplete draft cannot submit. Success opens `/alex-new/edit` with the selected layout and no placeholder username. | Not run |
| 8 | [Resume](http://127.0.0.1:3002/start) | `/start` | Reload, **Sign out**, then sign back in to the new account. | The same draft reopens without another setup or username prompt. | Not run |
| 9 | [Anonymous reader](http://127.0.0.1:3001/alex-new) | `/alex-new` | Open the new handle in a signed-out browser. | Studio returns 404 before explicit publication. | Not run |
| 10 | [Returning owner](http://127.0.0.1:3002/login) | `/login` | Use **Open my portfolio →** with the existing owner. In a separate provider run, cancel **Continue with Google**, then retry. | The existing account reaches `/alex-demo/edit`. Cancellation offers retry. No external return URL is honored. | Not run |
| 11 | [Editor](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | In **Profile**, enter a long **Professional title**, then use **Undo** and **Redo**. | The value reverses and returns. **Unsaved changes** appears and the toolbar stays usable. | Not run |
| 12 | [Design](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Change **Portfolio theme** in **Appearance**, reorder a populated section in **Section order** and clear **Show section** for another in **Section display**. | The website preview reflects the new theme, order and hidden section. Existing media remains attached. | Not run |
| 13 | [Outputs](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | In **Field visibility**, enable email only under **CV contact details** and phone only under **Website contact details**. In **PDF**, enable **Include email**. | The two selections stay independent. The private project stays excluded from visitor previews. | Not run |
| 14 | [Languages](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Choose different **Portfolio language** and **CV language** values in **Language settings**. Change **CV layout** and **Page size** in **PDF**. | Output labels follow their selected language. Authored copy and the website layout stay unchanged. | Not run |
| 15 | [Preview](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Select **Preview**, switch **Website** between **Desktop** and **Mobile**, then select **CV**. | The private previews show the corresponding contact fields. The CV content preview includes unsaved edits. | Not run |
| 16 | [Publication guard](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Choose **Review and publish** before saving, then **Save changes** and reload. | Review is initially blocked. **Saved privately** shows a newer revision and the edits persist after reload. | Not run |
| 17 | [Private PDF](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Open **PDF** and choose **Preview private PDF** and **Download private PDF**. | The saved PDF uses the chosen layout, language and email. It omits the excluded phone and private project. | Not run |
| 18 | [PDF retry](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Keep the private PDF link, change **Full name**, save and retry the old link. Reopen **PDF** and download again. | The stale link returns 409. A fresh download reflects the latest saved revision without publishing. | Not run |
| 19 | [CV versions](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | In **PDF**, choose **Create fresh version from profile**, **Save CV versions**, reload and select **Download saved version**. | The saved version has an independent private download. It leaves the canonical draft and visitor CV unchanged. | Not run |
| 20 | [Access check](http://127.0.0.1:3002/api/cv) | `/api/cv` | Open this route signed out, then open the copied private PDF and version links as an unrelated account. | Signed-out requests return 403. The other account receives no file belonging to the owner. | Not run |
| 21 | [Draft access](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Visit as the unrelated account, then retry with the owner’s session expired. | No fields from Alex’s draft are visible. A signed-out visitor must authenticate. | Not run |
| 22 | [Recovery](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | As the owner, edit a field, go offline and click **Save changes**. Reconnect and reload the same tab after recovery storage has updated. | The failed save does not advance the revision. **Review recovered work** lets the same owner inspect unsaved edits. | Not run |
| 23 | [Restore](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Choose **Restore recovered draft** and save. In **Revision history**, select a **Saved revision**, **Inspect revision**, then **Restore reviewed revision to draft**. | History restoration populates the draft without publishing. Save again only after inspecting the restored values. | Not run |
| 24 | [Concurrent editors](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Use **Open Studio tools** and authenticate independently. Save a newer revision in Studio, then try **Save changes** in the older MyDevPortfolio tab. | The stale save fails. Reload exposes the newer Studio revision. Old recovery cannot silently overwrite it. | Not run |
| 25 | [Public baseline](http://127.0.0.1:3001/alex-demo) | `/alex-demo` | As an anonymous visitor compare the original website, [public CV](http://127.0.0.1:3001/alex-demo/cv.pdf) and [chat](http://127.0.0.1:3001/alex-demo/chat) with the private edits. | Only the prior publication is visible. Chat is available only for eligible profiles. | Not run |
| 26 | [Review](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Reopen the latest draft. If stale recovery appears, inspect it and select **Discard recovery**. Choose **Review and publish**, **Copy link** and **Review publication**. Expand **Review website snapshot changes** and **Review public CV snapshot changes**. | The address points to Studio. Both comparisons identify the saved revision and independent output fields. | Not run |
| 27 | [Publish](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Choose **Confirm publication** after checking both outputs. Repeat on the new owner’s [first draft](http://127.0.0.1:3002/alex-new/edit). | **Open published portfolio ↗** opens the correct Studio handle. Both visitor outputs reflect the reviewed revision. | Not run |
| 28 | [Previous handle](http://127.0.0.1:3001/alex-old/cv.pdf) | `/alex-old/cv.pdf` | Check the final URL and repeat with [icon](http://127.0.0.1:3001/alex-old/icon.svg) and [share image](http://127.0.0.1:3001/alex-old/share.png). | Each redirects directly to the same suffix under `/alex-demo` on Studio. | Not run |
| 29 | [Discovery](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | In **Field visibility**, set **Portfolio discovery** to **Unlisted · accessible by link**, save and republish. Inspect the [sitemap](http://127.0.0.1:3001/sitemap.xml). | The link works, the profile requests no indexing and the public sitemap omits this handle. | Not run |
| 30 | [Schedule](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | With scheduling configured, select **Review publication**, enter **Publish date and time**, choose **Confirm scheduled publication**, then **Cancel scheduled publication**. | One reviewed revision appears and can be cancelled. With scheduling disabled, immediate publication is still available. | Not run |
| 31 | [Password](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Choose **Password · verified visitors only**, save, review, enter a **Publication password** and confirm. In a fresh browser use [the gate](http://127.0.0.1:3001/alex-demo/access), then republish as owner. | Locked CV and images return 404 until unlocked. Chat stays unavailable. Republish revokes the visitor’s old access. | Not run |
| 32 | [Fallback](http://127.0.0.1:3001/alex-demo/edit) | `/alex-demo/edit` | Stop only MyDevPortfolio. In Studio, authenticate as the owner, change **Full name** and choose **Save changes**. | The original editor saves without redirects. Visitors still see the previous publication and access rules. | Not run |
| 33 | [PageForge](http://127.0.0.1:3001/studio-demo/about) | `/studio-demo/about` | Open the [home page](http://127.0.0.1:3001/studio-demo), About, [legacy path](http://127.0.0.1:3001/s/studio-demo/about) and [missing page](http://127.0.0.1:3001/studio-demo/missing). Repeat after restarting Studio with `PAGEFORGE_BUILDER=false`. Revisit [the portfolio](http://127.0.0.1:3001/alex-demo). | With the builder on, valid pages resolve the same release. With it off, site-only paths return 404. Missing pages never expose a portfolio. The portfolio keeps its password gate. | Not run |
| 34 | [Management](http://127.0.0.1:3001/studio/portfolios) | `/studio/portfolios` | Try the list as an ordinary account, then as a manager. Open the owner’s [review URL](http://127.0.0.1:3001/alex-demo/review) without moderator rights. | Management remains restricted to assigned portfolios. The moderation queue stays private. | Not run |
| 35 | [Withdrawal](http://127.0.0.1:3002/alex-demo/edit) | `/alex-demo/edit` | Restart MyDevPortfolio and reopen the saved draft. Under **Publishing**, choose **Withdraw public website and CV**, cancel, then repeat and accept the confirmation. | Cancel preserves the publication. Confirmation removes access through both current and former names, including PDF and images. The owner can still edit the private draft. | Not run |
| 36 | [Home page](http://127.0.0.1:3002/) | `/`, `/tr` | Run `pnpm dev:devportfolio`. Watch the headline, then pause and play it. Change the theme style and accent under **Your theme**. Open a question and follow **Start your portfolio**. | The second headline line types through three phrases and pauses on request. Only the sample changes theme. The start link opens `/start`, with `?lang=tr` in Turkish. | Not run by hand. Unit and story tests pass. |

### Related evidence and detail

The [route contract](../reference/mydevportfolio.md) lists the expected redirects, permissions and public outputs. The [example tests](../../apps/devportfolio/uitests/home.spec.ts), [owner tests](../../apps/devportfolio/uitests/owner.spec.ts), [publication journey](../../apps/devportfolio/uitests/integration/publish.spec.ts) and [Studio compatibility tests](../../apps/devportfolio/uitests/compatibility) use fictional sessions and dedicated ports. Automated checks cannot establish manual, Google OAuth or deployed behavior. Record actual runs and remaining limitations in the PR.

---

## onboarding

**Guided portfolio onboarding**

### Scope and status

Setup runs in one modal. The first step chooses a work type and its starting layout. First-time owners and existing owners using **Start from scratch** can use the same flow.

### Prerequisites

Use disposable owner accounts in the matching preview. Use local fixtures for CV success, provider failures, and save retry. See the [shared setup and result rules](#before-you-start).

| Step | Clickable URL | Route | Action | Expected result | Manual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [New owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Choose a work type, then continue to CV import. | One choice sets the starting layout. The wizard stays in one modal. | Not run |
| 2 | [New owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Upload a disposable CV, review the extraction, and apply selected details. Repeat with a simulated failure. | Applied data appears in the relevant Details screens. A failed import leaves the draft intact and allows retry or skip. | Not run |
| 3 | [New owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Add a name and title. Continue to Work experience, skip to Projects, and go back. | Each section gets its own screen. Skipping preserves entries and the modal remains open on desktop and mobile. | Not run |
| 4 | [New owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | In Profile, choose **Help me write an introduction**. | The existing Studio AI form opens inside the modal with an editable prompt. Sending still requires the existing AI entitlement and user action. | Not run |
| 5 | [New owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open **Review draft**, switch between Website and CV, edit a section, and click **Save private draft**. | Review stays in the modal. A successful save opens the editor. The public site is unchanged until publication. | Not run |

In **Work experience**, enter an employer and role, then open **Section visibility and layout**. Switch display styles and check that the live preview shows your draft using each selected layout. In **Custom sections**, select a starter and a **Section layout**, preview it, then add the section. After saving the private draft, reopen the corresponding edit panels and verify the built-in layout and the custom section's type and layout. Check **Import CV** in setup and in the editor to verify the file picker, helper text, and consent control remain legible at narrow widths. | 6 | [Existing owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Make an unsaved edit, choose **Start from scratch**, and then **Cancel starting over**. | The previous draft returns without a save or publication request. | Not run |

- [Onboarding browser checks](../../apps/devstudio/uitests/e2e/edit/editor-workflow.spec.ts)
- [CV import browser checks](../../apps/devstudio/uitests/e2e/edit/cv-import.spec.ts)

---

## output-fields

**Independent website/CV fields — task 28**

**Scope/status:** Implemented; publication migration required for public payload checks.

**Prerequisites:** Use distinct fictional email/phone values and a private project; review repeated contact text separately.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | In Field visibility, exclude website email while leaving CV email enabled; exclude CV phone. | Choices stay independent and the older PDF contact toggles agree with CV settings. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Inspect the private website preview, save, and compare public output before publication. | Preview uses website exclusions; private saving does not change the existing public snapshot. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | After explicit publication, inspect rendered content, metadata and page data using browser developer tools. | Excluded structured website fields and private/hidden records are absent, not merely visually hidden. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/cv.pdf) | `/test-owner/cv.pdf` | Download the published CV, then change one private CV version's contact choices. | The public CV uses its own published field settings; editing one private version does not change it or the website. | Not run |

### Related evidence and detail

- [e2e/edit/revision-history.spec.ts](../../apps/devstudio/uitests/e2e/edit/revision-history.spec.ts)
- [e2e/edit/publication.spec.ts](../../apps/devstudio/uitests/e2e/edit/publication.spec.ts)

Return to the [manual testing index](#index).

---

## page-compositions

**Mystudio full-page compositions**

**Scope/status:** Mystudio shared page presentations and full-page Storybook previews.

**Prerequisites:** Run the local Storybook and use fictional page fixtures. For protected app routes use a disposable account or the local Playwright fixture. Use the [shared setup and result rules](#before-you-start).

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Home](http://127.0.0.1:6006/?path=/story/app-platform-home-home-page--visitor) | `/?path=/story/app-platform-home-home-page--visitor` | Scroll through the homepage, open a question and select Open sample portfolio. | The homepage sections run from the hero to the FAQ and the example link opens the portfolio preview. | Chromium verified FAQ expansion and navigation to the sample portfolio. |
| 2 | [Portfolio](http://127.0.0.1:6006/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--published) | `/?path=/story/apps-mystudio-views-porfolio-engineer-engineer-page--published` | Review the Engineer layout and follow a section link. | The section is visible and the link targets the correct heading. | Not run. |
| 3 | [Studio header](http://127.0.0.1:6006/?path=/story/app-page-shell-studio-header--with-sites) | `/?path=/story/app-page-shell-studio-header--with-sites` | Open the navigation on a narrow screen. | Workspace and Sites links appear, with the account tools and theme mode. | Not run. |
| 4 | [Billing](http://127.0.0.1:6006/?path=/story/storybook-billing-page--free-plan) | `/?path=/story/storybook-billing-page--free-plan` | Read the test price and account state. Choose Try Pro checkout. | The fixture shows the Free plan. Checkout returns a local error and keeps the preview open. | Chromium verified the test price, Free status and the local checkout error. |
| 5 | [Protected portfolio](http://127.0.0.1:6006/?path=/story/ui-forms-portfolio-password-gate--locked) | `/?path=/story/ui-forms-portfolio-password-gate--locked` | Enter a fictional password. Check the Sign In, Studio Assistant and Recovery groups on a narrow screen. | The fixtures show access feedback, both chat roles and recovery pages without opening an account or reaching a provider. | Chromium verified access feedback and visitor chat. All 18 stories fit 1280px light and 390px dark canvases. |

Production route checks use [the existing editor](#editor-presentation), [homepage](#home) and [example portfolio](#examples) guides.

Return to the [manual testing index](#index).

---

## pageforge-assistant

**PageForge assistant review**

Use [Sites](http://localhost:3001/studio/sites) with PageForge enabled. Real provider verification requires a disposable Pro owner with an assigned portfolio, a Studio Assistant allowance, and an isolated configuration for OpenAI, Redis and Supabase.

1. Open **Generate a site draft**, enter a fictional brief for two pages and request a proposal. Check the pages, missing facts and suggested content. Dismiss it and confirm the site list and public routes are unchanged.
2. Change the brief and generate a second proposal. Choose an available handle and apply. The homepage opens in the ordinary Page Builder. Check internal links, then edit and save a section. The hosted public URL returns 404 until you explicitly review and publish.
3. On a saved page, select a section and open **Revise selected section with AI**. Review the current and proposed text. Apply the proposal. Other sections, image references and menu or CTA destinations should remain intact. Existing public content changes only on publication.
4. Repeat while a second tab saves the target page. Applying the older proposal should return a revision conflict. Try canceling an in-flight request and retry after a provider error. The editor should retain the brief and surface the result.
5. Inspect the disposable billing ledger. Generation reserves a single Studio Assistant attempt per request ID. Repeated submission of that ID cannot reserve again. Applying or dismissing an existing proposal consumes no additional attempt. The shared allowance counts a reserved attempt after provider work begins, including a failed or canceled attempt.
6. Collect proposal elapsed milliseconds and reported input and output token counts. In the hosted pilot, calculate median and tail latency and compute provider cost from the actual model and its recorded rates. Inspect structured logs for outcomes without prompts, documents, credentials, provider payloads or proposal tokens.

**Transport check.** On the [PageForge assistant](http://localhost:3001/studio/sites/assistant) at `/studio/sites/assistant`, open the browser network panel, then use **Generate proposal** and **Apply reviewed proposal**. Expect generation to POST to `/api/studio/sites/assistant` and approval to submit a Server Action from the assistant page, then open the draft editor. The [route tests](../../apps/devstudio/src/app/api/studio/sites/assistant/route.test.ts) cover proposal responses, cancellation, invalid input, origin checks and access failures with a stubbed generator. Local HTTP checks passed with PageForge enabled. An empty JSON object returned 400 and a foreign origin returned 403. Hosted generation and approval **Not run**.

The mock service and DOM tests exercise validation, ownership, stale drafts, cancellation, failure and retry, metering, and explicit apply. The real provider latency, token cost and disposable hosted billing journey remain to be measured.

---

## pageforge-block-templates

**PageForge starter gallery, single-page and multi-page setup**

**Scope/status:** Implemented. Adds a `list` section kind (variants: features, pricing, testimonials, stats, FAQ, links, logos, steps) and a `gallery` section kind (grid, masonry, featured) whose images open in the lightbox. Includes thirteen block-based starters grouped by category, among them three link-in-bio versions and a photographer gallery.

**Prerequisites:** Preview built from this branch, with migration `apps/devstudio/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql` applied to the preview database. You also need a disposable owner account with PageForge builder access and one free site slot. Creating a site uses one slot of the site allowance. Uploading uses the image allowance. Use two or three fictional PNG or JPEG files under 2 MB.

Use [shared setup and result rules](#before-you-start). Replace the hostname/account placeholders.

**Manual result:** Not run. Record preview URL, commit/PR, tester/date, role and safe evidence when executing.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open templates](https://mydevstudio.vercel.app/studio/sites/templates) | `/studio/sites/templates` | Search for Agency under Business, clear the filters and choose Use this design. Open live preview, then return to setup. | Filters update the featured design. Preview and setup keep the chosen starter. | Local gallery search and links passed. Hosted flow **Not run**. |
| 2 | [SaaS Landing · Classic](https://mydevstudio.vercel.app/studio/sites/templates?starter=saas-landing) | `/studio/sites/templates?starter=saas-landing` | Choose Open live preview and scroll in light and dark appearance. | The preview shows the hero, logo row, feature cards with icons, stats band, testimonials, three pricing cards with "Most popular" on Team, the FAQ accordion and the CTA. | Not run |
| 3 | [Link in Bio · Creator](https://mydevstudio.vercel.app/studio/sites/templates?starter=links-creator) | `/studio/sites/templates?starter=links-creator` | View at 375 px width. | Full-width rounded link buttons for Instagram, TikTok, YouTube, OnlyFans, WhatsApp (highlighted), Telegram and the shop. A Photos page uses the gallery layout. | Not run |
| 4 | [Link in Bio · Creator](https://mydevstudio.vercel.app/studio/sites/templates?starter=links-creator) | `/studio/sites/templates?starter=links-creator` | Enter a site name and handle, keep both pages and create the site. | A draft opens with Links as the homepage and an editable list section. | Not run |
| 5 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Select the links list. Edit an item title and URL, add an item, move it up, change the variant to Features, then save and reload. | Edits persist after reload. An `http://` URL is rejected with a validation message, and nothing is saved. | Not run |
| 6 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Choose "List (features, pricing, links…)" in the section type picker and add it. | A three-item Highlights feature list is added and saves. | Not run |
| 7 | Published site | `/<handle>` | Publish the draft and open it signed out. | List sections render as in the preview. Link buttons open their HTTPS URLs. | Not run |
| 8 | [Photographer and Gallery](https://mydevstudio.vercel.app/studio/sites/templates?starter=photographer) | `/studio/sites/templates?starter=photographer` | Preview, then create the site. | The preview shows dashed placeholder tiles under "Selected work" and on the Portfolio page. | Not run |
| 9 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Select "Selected work". In **Gallery images**, upload two files with **Upload new photos**. Add one existing image with **Add from site images**, edit alt text and a caption, reorder, then apply and save. | The uploads appear with **Needs approval**. Unsaved edits on the page stay. The canvas shows the featured layout after you apply the changes. | Not run |
| 10 | Release review | `/studio/sites/<site>/release` | Try to publish before approving. Then choose **Approve for publishing** in the gallery editor and publish. | Publishing is blocked with "Approve or remove visible images before publishing" until approval, then succeeds. | Not run |
| 11 | Published site | `/<handle>` | Signed out, click a gallery photo. Use the arrow keys or buttons, then Escape. | The lightbox opens on the clicked photo with captions and N / M counter, and focus returns to the photo on close. An empty gallery shows no placeholder tiles. | Not run |
| 12 | Transfer | `/studio/sites/<site>` | Export the site with and without content. | List sections without content keep their item count with titles "Item 1…" and no links or descriptions. Galleries export with no images in both modes. | Not run |

### Local starter checks

Run `pnpm --filter devstudio build:e2e` and then `pnpm --filter devstudio exec playwright test studio/pageforge --project=desktop-chromium --project=mobile-chromium`. The tests use disposable local owners and simulate publication. The links below use the fixture server while it is running.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Portfolio](http://localhost:3100/studio/sites/templates?starter=portfolio) | `/studio/sites/templates?starter=portfolio` | Enter a site name and unique handle. Choose **Create site and manage pages**, **Review publication**, then **Publish reviewed draft** in the fixture. | The review warns about unedited starter content. A signed-out visitor sees Alex Rivera at `/{handle}`. | Passed on desktop and mobile Chromium, 13 December 2026. |
| 2 | [Trainer](http://localhost:3100/studio/sites/templates?starter=trainer) | `/studio/sites/templates?starter=trainer` | Repeat with another handle. Open the local site as a visitor and follow the main action with Enter. | Northline Training appears. The action opens the correct page in the new site and preserves the external link. | Passed on desktop and mobile Chromium, 13 December 2026. |

### Related evidence and detail

- Schema and limits: `packages/types/src/page/pageforge/schema.ts`; database checks, the gallery image approval gate and the public image allowlist: `apps/devstudio/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql`. The migration was checked against a disposable local Postgres 16 with stub tables. It has not been applied to a Supabase project.
- Gallery rendering and editing: `public-packages/ui/src/sections/composition/GalleryContent.tsx`, `packages/pageforge/src/editor/page-builder/original/GalleryImagesEditor.tsx`; editor uploads use `Accept: application/json` on `apps/devstudio/src/app/api/studio/sites/[siteId]/assets/route.ts`.
- Starters: `packages/pageforge/src/catalog/templates/block-templates.ts`, shared helpers in `starter-kit.ts`.
- Rendering and editing: `public-packages/ui/src/sections/composition/ListContent.tsx`, `list-editor.tsx`; stories in `block-starters.stories.tsx`.
- Automated: `packages/pageforge/src/catalog/templates/templates.test.ts`, `block-templates.test.ts`, `packages/pageforge/src/document/transfer/transfer.test.ts`, `pageforge.test.ts` (list and gallery sections), `list-content.test.tsx`, `gallery-content.test.tsx`, `gallery-images-editor.test.tsx`, assets `route.test.ts`.
- The AI assistant still proposes hero, text and CTA sections only.
- Brand logos are not bundled. Platform links use generic icons next to the platform name.

---

## pageforge-editorial-portfolio

The Editorial Portfolio starter includes Home, Work, a sample case study, About and Gallery by default. Writing is available as an optional sixth page. Each page is an editable draft built from the existing PageForge sections.

Use the [shared templates setup](#pageforge-block-templates), including the list and gallery migration. Open the links in the matching preview. Replace the sample handle and IDs with values from the fixture site.

Local Chromium verification covered free-plan creation, draft privacy, optional Writing, adding a standalone Work page, and navigating the published case study and gallery. Storybook verified the sticky aside at 768px and 1440px, its stacked order at 375px, and lightbox keyboard navigation with sample photos.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Editorial Portfolio](https://mydevstudio.vercel.app/studio/sites/templates?starter=editorial-portfolio) | `/studio/sites/templates?starter=editorial-portfolio` | Follow the case study CTA in the Work preview. Enter a site name and new handle, then create the site with Home selected as the homepage. | The preview jumps to Field Kit. Studio opens a private site with five editable pages by default, within the standard free limit. | Not run on hosted preview |
| 2 | [Fixture site in Studio](http://localhost:3100/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/<site>` | With a free page slot, choose **Editorial Portfolio → Work** under **Add a page from a template**, enter a new slug, then apply. | One private page is added with its own content and no links to pages excluded from the template selection. | Not run on hosted preview |
| 3 | [Fixture About page](http://localhost:3100/editorial-fixture/about) | `/<handle>/about` | Publish the fixture after review. As a signed-out visitor, scroll About at desktop width and check again at 375px. | The linked sidebar stays in view alongside the background and experience on desktop. It follows the main content on the phone. | Not run on hosted preview |
| 4 | [Fixture Gallery page](http://localhost:3100/editorial-fixture/gallery) | `/<handle>/gallery` | In Studio, add two images with alt text, approve them and publish. Open Gallery signed out, select a photo, then use the arrow keys and Escape. | The gallery opens the selected image in a lightbox, switches photos and returns focus to the selected tile on close. | Not run on hosted preview |

---

## ui-layout-review-checks

### Page Builder preview device and appearance

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/apps-mystudio-views-pageforge-page-builder--preview-device-and-appearance) at `/?path=/story/apps-mystudio-views-pageforge-page-builder--preview-device-and-appearance`. After story playback selects Phone and Dark, select Desktop, then Light. **Expected:** Desktop changes the device and keeps Dark. Light changes only the preview appearance. **Automated result:** The Phone and Dark playback passed. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/apps-mystudio-views-pageforge-page-builder--layout-and-sections) at `/?path=/story/apps-mystudio-views-pageforge-page-builder--layout-and-sections`. Observe the initial Light fixture, change the preview to Dark, then reset the story. In a disposable Studio draft repeat with stored System appearance and reopen the saved draft. Use [Studio](http://localhost:3001/studio) at `/studio` and open Page Builder for the disposable draft. **Expected:** The fixture resets to Light. A System draft initially follows the browser. The preview override leaves the stored site preference intact. **Manual result:** **Not run**.

## pageforge-site-page-builder

**Site and page workflow · 20 December 2026**

**Scope and status.** Start with a private homepage, customize a saved design and publish a reviewed subset of pages. Check what a visitor can read at each change. These steps cover the current workflow. Older browser results below describe earlier revisions. Manual browser, hosted Supabase and live AI provider checks for this workflow are **Not run**.

**Setup.** Follow [Before you start](#before-you-start). Run [local Studio](http://localhost:3001/studio) on port 3001 with `PAGEFORGE_BUILDER=true` and all current PageForge migrations on a disposable fixture. Use two confirmed owners in separate browser profiles, a signed-out window, fictional content, two distinct synthetic PNGs and an unused handle. For the optional AI steps use an enabled test assistant with a stubbed provider and available allowance. Use a separate fixture for quota and failure cases.

The links use example IDs. Substitute the current site, page and image IDs and the chosen handle throughout. Use English as the default site language. Repeat controls with the keyboard, long titles, reduced motion and a narrow phone viewport. Run public checks in the signed-out window with caching disabled.

### Create a private site and manage pages

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Studio](http://localhost:3001/studio) | `/studio` | Check **Your sites** with no sites and again after creating two. Follow **All sites**, **Account settings** and **Billing**. | The list belongs to the signed-in owner. Each site has its own actions and publication status. Account tools remain reachable. | **Not run** |
| 2 | [New site](http://localhost:3001/studio/sites/new) | `/studio/sites/new` | Start signed out and finish sign-in. Enter Home in **Page title**. Pick **Split** → **Choose sections** → **Contact** → **Hero**. Press Enter on **Move Hero up**, then **Back to layout** and **Create page**. Retry the same submission. | The selection survives going back. One private site opens on its homepage without requiring a public address. Reload and open **Outline** to see Hero on the left and Contact on the right. | **Not run** |
| 3 | [Sites](http://localhost:3001/studio/sites) | `/studio/sites` | In **Create a blank site**, enter a **Site name**, leave **Site handle** empty and choose **Create site**. Return to the first site. | The second site is private and independent. The first site retains its saved homepage. | **Not run** |
| 4 | [Studio starter](http://localhost:3001/studio/sites/templates?starter=studio-starter) | `/studio/sites/templates?starter=studio-starter` | Preview the starter and leave without applying. In a separate fixture select a subset, set its **Homepage** and create the site. Retry after a taken handle. | Preview creates nothing. A failed submission preserves the choices. A successful one creates editable private copies of only the selected pages. | **Not run** |
| 5 | [New page](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/new) | `/studio/sites/:siteId/pages/new` | On the first site, try **Cover** and **Cancel**. Return, enter About in **Page title**, set **Page path** to `/about` and create a **Simple page** with visible content. Repeat with the same path for Hakkında, then correct it to `/hakkinda`. | Cancel leaves the site unchanged. A collision preserves the form. Both saved pages have distinct editor URLs and start private. | **Not run** |
| 6 | [New page](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/new) | `/studio/sites/:siteId/pages/new` | Create Notes using **Split** → **Choose sections** → **Skip for now**. Create a separate **Blank page** for the optional assistant check. | The empty split retains two columns after reload. The blank page has no sample copy. | **Not run** |
| 7 | [Site Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Choose **Add** → **Add a page from a template**. Supply a **New page slug** and select **Apply page template**. | The new page opens in this site, with its own editable content and unchanged siblings. | **Not run** |
| 8 | [Site Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | From Home’s **Page options**, choose **Duplicate** → **Duplicate page**. Rename the copy, edit one heading, save and reopen the original. Archive and restore the copy. | The copy retains its layout. Its changes stay isolated. Archiving and restoring it leaves the homepage in place. | **Not run** |
| 9 | [Public address](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#public-handle) | `/studio/sites/:siteId` | Try `studio` and another owner’s handle in **Site handle**. Enter `fixture-studio` and choose **Save handle**. | Invalid or unavailable addresses produce feedback. Saving the available handle leaves the editor URL stable and the public site unavailable. | **Not run** |

### Customize a design and recover local work

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 10 | [Site Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Open **Compare site themes**. Choose **Riviera**, **Dark** and **Phone**. Switch to **Canopy** using the same Luna table lamp sample. **Cancel**, reopen, then **Apply to draft** and reload. | Cancel preserves the original theme. Applying saves only the chosen site theme. Color mode, brand and local overrides remain intact. | **Not run** |
| 11 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | On Home, open **Outline** and inspect the split. Change column widths with the keyboard and cancel a resize with Escape. Try **Pin left**, **Pin right** and **Unpin** under **Pinned column**. Save with the shorter column pinned. | A canceled resize restores the previous widths. Only the chosen column pins while scrolling its row on a wide screen. The default phone stack remains readable. | **Not run** |
| 12 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Under **Page**, adjust **Row spacing**, **Inner padding** and **Content width**. Set one option back to **Inherit**, then **Save design** and reload. | The saved row reflects its explicit choices. An inherited setting follows the parent without clearing neighboring overrides. | **Not run** |
| 13 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Toggle **Preview device** between **Desktop** and **Phone**. Change **Canvas zoom** between **Fit**, 75% and 100%. Change **Website appearance** between **Light** and **Dark**. | The canvas responds without creating content edits or undo steps. Controls remain reachable at small widths. | **Not run** |
| 14 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Use **Show on** to hide a nonessential section on **Phone** and a content group on **Tablet**. Check the preview widths. Choose **Show on all devices**, save and reload. | The chosen breakpoints change independently and reset correctly. Hidden content can still appear in the page source. Only page access controls visitor authorization. | **Not run** |
| 15 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open **Sections from a template**. Choose a **Template**, pick nonadjacent sections and set **Add to** to a column. Check **Selected sections**, then **Add selected sections**. Undo once and redo. | Sections appear in template order and inherit the destination theme. Undo removes the batch together. Unavailable images or missing link targets prevent an invalid insertion. | **Not run** |
| 16 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open **My presets**. Pick a section or group under **Page, section, group or block**, enter a **Preset name**, select **Keep section theme** and **Save preset**. On About choose **Insert**, edit the new copy and save. | The reusable preset is available within the same site. The original stays unchanged. Connected content retains its references. Another site cannot list this preset. | **Not run** |
| 17 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | On Home choose **Edit section**, change a heading and choose **Done**. Start another edit, refresh this tab before saving, then **Review recovered work** → **Resume editing**. Cancel the open section and **Save design**. | The first change remains on the page. Cancel removes only the unfinished edit. Reload after saving shows the accepted change without a recovery prompt. | **Not run** |
| 18 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Refresh with a fresh unsaved change and choose **Discard recovery**. Repeat with a second tab saving a newer revision. Review the conflict and try **Keep my changes for review** before saving again. | Discard returns to saved data. The newer draft remains intact until an explicit save. Recovery is scoped to the owner, tab and page for up to 24 hours or until sign-out. | **Not run** |
| 19 | [Saved preview](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002/preview) | `/studio/sites/:siteId/pages/:pageId/preview` | Use **Open saved preview** after saving. Make a further unsaved edit in the original tab and reload the preview. Use **Back to editor**. Try the preview URL as the second owner and signed out. | The preview identifies the saved revision, excludes unsaved edits and returns to the same page. Other viewers cannot read the draft. | **Not run** |

### Review assistant proposals on disposable pages

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 20 | [Site assistant](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/assistant) | `/studio/sites/:siteId/assistant` | Open **Site assistant** from the site tools. Select Home, then **Open page editor**. Repeat with an empty site and with the assistant disabled. | Only owned pages in the selected site appear. An empty site offers page creation. Manual editing remains available when AI is unavailable. | **Not run** |
| 21 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | On the blank page choose **Ask AI about this page**. Set **Change scope** to **Entire page** and request a split with Hero and Contact in **Describe the change**. Choose **Generate proposal**, **Show current**, **Show proposal** and **Discard proposal**. | The current and proposed layouts are distinguishable. Discarding leaves the saved draft and public site unchanged. | **Not run** |
| 22 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Generate again and choose **Apply to draft**. Inspect the result, undo, redo and **Save design**. Request a spacing change scoped to one **Row**. Use **Edit prompt** before generating again. | Applying is a reviewable editor change. Only saving persists it. The row-specific edit leaves other rows and authored content intact. | **Not run** |
| 22a | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | On a saved page set **Change scope** to **Entire page** and ask to move one row and add a missing section. Then choose one **Row** and ask the same. | For the page, rows move and a starter section is added with sample copy and listed missing facts. For one row, no row moves and nothing is added. Existing text is unchanged. | **Not run** |
| 22b | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Set **Change scope** to a two-column **Row** and ask for a wider left column with a muted background. Then ask to hide one of its sections on phones. | Only that row changes. The columns and background change, and the section is hidden only on phones. | **Not run** |
| 22c | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Set `PAGEFORGE_AI_PHOTOS=true` with premium AI configured and open a section with a photo. Type a **Photo description** and Undo. Choose **Describe with AI**, **Discard**, ask again, then **Use description**. Restart without the switch. | The panel says the photo goes to OpenAI. A suggestion changes nothing until used, in the language of the page, and one Undo removes it. Without the switch the field stays and the AI button is gone. | **Not run** |
| 23 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Change the saved revision in another tab before accepting a proposal. Repeat with an exhausted assistant allowance and an unavailable provider. | A stale proposal requires a new review. The failures give feedback and preserve manual edits without altering a live release. | **Not run** |

### Review publication, languages and visitor access

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 24 | [Site settings](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#settings) | `/studio/sites/:siteId` | Choose Home as **Homepage**. Leave About out of navigation and **Save site settings**. | The draft preserves the menu choice independently of page access. | **Not run** |
| 25 | [Images](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#images) | `/studio/sites/:siteId` | Upload two synthetic PNGs. Attach the first only to About and leave it pending. Approve the second and add it to Home. Save each page. | The owner can preview both attachments. A visitor cannot fetch the pending image. | **Not run** |
| 26 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Open **Review publication** before changing page access. Inspect **Pages in this release** and follow the access link for Home. | The homepage is private and publication is blocked. Other private pages are excluded. | **Not run** |
| 27 | [Page access](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002/audience) | `/studio/sites/:siteId/pages/:pageId/audience` | Compare **Live now** with **After publishing**. Choose **Public · Visible to visitors** → **Save visibility change** for Home, About and Hakkında. Leave every other page private. | The draft settings change. About remains unlisted and the site remains unpublished. A second owner cannot change page access. | **Not run** |
| 28 | [Site languages](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/languages) | `/studio/sites/:siteId/languages` | Select About as **Source page** and Hakkında as **Translated page**, then **Link translation**. Reload and try reusing the same page as both ends. | The valid pair is marked **Draft only**. Invalid pairings cannot replace it. | **Not run** |
| 29 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Inspect page paths, revisions, sample warnings and image blockers. Approve the fixture image in **Images**. Reopen review in two tabs, edit a page in one, then submit the earlier review. | The unapproved placement blocks publication. Stale review prompts another check without publishing the changed draft. | **Not run** |
| 30 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Check the latest revisions and select **Publish reviewed draft**. Copy the public links for About, its translation and the image. | Only the reviewed public pages are released. The current snapshot is identified as live and the translation is marked **Published**. | **Not run** |
| 31 | [About](http://localhost:3001/fixture-studio/about) | `/:handle/about` | Open the direct About link even though it is absent from the menu. Follow the published language link and return. | The unlisted page remains reachable by address. Only available translations are linked. | **Not run** |
| 32 | [Site languages](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/languages) | `/studio/sites/:siteId/languages` | Choose **Unlink** and reload. Check the live language link before linking the same pair again. | The draft identifies the pending removal while the live translation still works. Relinking restores the draft pair. | **Not run** |
| 32a | [Site languages](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/languages?editor=simple) | `/studio/sites/:siteId/languages?editor=simple` | With premium AI configured and a saved page that has no translation, choose **Translate About with AI** (the button names the page). Read each line, **Discard translation**, ask again, then **Create translated page**. Repeat with unsaved changes on the source page. | A from and to list shows before anything is created. Creating opens a copy with the same layout and translated text, linked as a draft-only pair; the source page is unchanged. Unsaved changes are refused with a message. Nothing is published. | **Not run** |
| 33 | [Page access](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002/audience) | `/studio/sites/:siteId/pages/:pageId/audience` | On About choose **Private · Owner preview only** → **Save visibility change**. Compare both statuses. Choose **Open page preview**, then revisit the live About link. | The owner retains saved preview access. Visitors still see the previous release until the next publication. | **Not run** |
| 34 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Save a button on Home linked to About. Check the blocker, then repair or remove the link, save and review again. Publish without About. | An excluded destination prevents publication. After repair, About and its translation are excluded together. The previous release is unchanged until publication succeeds. | **Not run** |
| 35 | [Turkish page](http://localhost:3001/fixture-studio/tr/about) | `/:handle/tr/about` | Open the previously released Turkish link and the original About link. Check any previous slug after a rename. | Both pages and their former aliases are unavailable. The live menu and language links omit them. | **Not run** |
| 36 | [Sitemap](http://localhost:3001/sitemap.xml) | `/sitemap.xml` | Reload the sitemap and search for the site handle. | Only active canonical public paths remain. No private page or excluded translation is advertised. | **Not run** |
| 37 | [Public image](http://localhost:3001/api/pageforge/media/fixture-studio/10000000-0000-4000-8000-000000000003) | `/api/pageforge/media/:handle/:assetId` | Request the previously copied image URL. As a control, check a different approved image used on Home. | The image used only by the removed page is unavailable. The still-published image remains available. | **Not run** |
| 38 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | In **Release history**, try **Restore release** for a version containing the newly private page. Change Home to private and return to review. | The older release cannot re-expose the private page. A private homepage blocks a new release until a public homepage is chosen. | **Not run** |
| 39 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Choose **Withdraw live site**. Reload review and open the saved preview again as the owner. | Withdrawal removes the active public release while keeping the owner’s private drafts and history. | **Not run** |
| 40 | [Live homepage](http://localhost:3001/fixture-studio) | `/:handle` | Visit the homepage, previously published links and image URLs again signed out. | No withdrawn page or image can be read. Other owners’ sites remain unaffected. | **Not run** |
| 29 | [Publication review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release) | `/studio/sites/:siteId/release` | Leave one picture without a description, one heading as Welcome and one example.com address, then open the review. Fix them and open it again. | Each note sits under its page and publishing stays possible. Fixed items disappear. | **Not run** |

### Upload a motion background and control playback

Use a disposable local workspace with FFmpeg and ffprobe on the server path, including H.264 decoding and encoding. Use a short fictional H.264 MP4 and an animated GIF. Each source must fit 2 MiB, 10 seconds and 1920 × 1080 pixels per frame. For these steps, restore public access to Home in the draft and use a separate signed-out window. The database checks below use synthetic bytes. Browser playback and hosted conversion are **Not run**.

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 41 | [Site media](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#images) | `/studio/sites/:siteId` | In **Images** select **Video or GIF**. Enter a **Video name**, choose **Video or GIF file** and **Upload video or GIF**. Try a malformed or oversized file. Simulate a lost response and choose **Try upload again** with the original input. | Invalid files leave the list unchanged. A retry creates one private asset. The muted video and PNG poster count together toward storage. Missing conversion tools produce an unavailable message. | PGlite passed for quota rollback, invalid files and replay conflicts. Browser **Not run**. |
| 42 | [Site media](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#images) | `/studio/sites/:siteId` | Play the pending clip, choose **Inspect poster** and check access from a second account. Verify that pending media has no playback choice in Page Builder. Choose **Approve video and poster**. | Only the owner can inspect the pending pair. Approval applies to both. Public access still requires a release that uses the asset. | PGlite passed for owner access and approval. Browser **Not run**. |
| 43 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | In **Page** select the pair under **Page background**. Try **Poster only**, then **Playback** → **Play on request**. Change **Crop**, **Focal point** and **Overlay**. Repeat in **Row 1** → **Background image**. **Save design**, reload and open the saved preview. | The page and row retain their separate settings. Playback starts only on request. Check both device widths and use reduced motion to verify the still poster. | **Not run** |
| 44 | [Live homepage](http://localhost:3001/fixture-studio) | `/:handle` | Publish Home with **Publish reviewed draft**. Use **Play background** and **Pause background**. Republish with only the poster, then with playback enabled again. Choose **Revoke approval**, reload both media URLs, and withdraw the site. | Only an explicit visible motion background grants the video URL with `?motion=1`. A section cover, hidden row or poster alone cannot grant it. Revocation and withdrawal remove public access to both files. | PGlite passed for release permissions, revocation and withdrawal. Playback **Not run**. |

For the next checks, use a separate published fixture with a public homepage, a two-column row and spare site capacity. Use a simulated verification result for domains. Leave real DNS records untouched.

### Reuse designs, reset overrides and review site changes

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 45 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | In **Catalog** → **My presets** choose a composition under **Page, section, group or block**. Enable **Save as a custom section type**, supply a **Preset name**, then **Create custom type**. **Insert** a copy, edit the source, choose **Type to update** → **Save new version**, then confirm **Archive**. | The latest version is available for new inserts. Older copies retain their own content. Archive removes the type from this site’s picker. A second owner cannot use it. | **Not run** |
| 46 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | In **Page** → **Row 1** → **Column theme**, change the first column’s color mode to dark. **Save design** and reopen. Choose **Reset Color mode to inherited value**, save and reload. | The source changes from **Column** to the inherited scope. A light site with no intermediate override shows **Light · Site**. The second column keeps its original settings. | **Not run** |
| 47 | [Page Builder](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Choose **Add** → **Add blank section** → **Add text block**. Change **Body**, **Duplicate block**, **Move block up**, **Delete block** and choose **Done**. Press Enter to reopen the section. | The same page keeps the section and focus. Reopening shows the surviving text. Follow the [blank section checks](#pageforge-section-authoring) for cancellation and rejected media. | DOM interaction passed. Browser **Not run**. |
| 48 | [Addresses](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/domains) | `/studio/sites/:siteId/domains` | Under **Your addresses** use **Copy address** and **Open**. Rename the handle, then check **Earlier addresses**. On a domain fixture choose **Claim domain**, **Verify domain** and **Detach domain**. | The primary address follows the active site. Earlier addresses resolve to it. An unverified domain stays pending and a detached domain stops routing. A site without a release shows **Not published**. | Browser and live DNS **Not run**. |
| 49 | [Collections](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/collections) | `/studio/sites/:siteId/collections` | Choose **New collection** → **Save collection**, then **New entry**. Set **Release status**, **Save entry** and publish the reviewed draft. Edit or withdraw the entry, save and use **Open live entry** before publishing again. | The list distinguishes draft changes and removals from the live version. Visitors see the earlier entry until publication. Excluded collections and unreleased entries have no public links. | **Not run** |
| 50 | [Import a site](http://localhost:3001/studio/sites/import) | `/studio/sites/import` | Under **PageForge file**, supply a fictional export in **JSON file** and choose **Review file**. Expand **Review content and links**. Check the warnings. Select **Copy the reviewed content into a new private draft** → **Create reviewed draft**. Retry a malformed file and a stale review. | Review alone creates nothing. A valid import makes an independent private site. Its copied images require approval. Invalid or stale input leaves the source and destination unchanged. | **Not run** |

### Reference pages and release evidence

Use the [browser prerequisites](../testing.md#browser-environment). Run the [sticky profile](../../apps/devstudio/uitests/e2e/studio/pageforge/grouped-layout.spec.ts) and [media portfolio and showroom](../../apps/devstudio/uitests/e2e/studio/pageforge/reference-pages.spec.ts) together.

```sh
pnpm --filter devstudio exec playwright test grouped-layout.spec.ts reference-pages.spec.ts --project=desktop-chromium --project=mobile-chromium
```

Open the HTML report and compare each saved preview with its anonymous release. **Published fixture** records the generated site and page IDs, handle, draft revisions and active release number for that run. Use the same page ID across save, reload and publication. Recreating the fixture generates new IDs.

| Page | How the draft starts | What to compare |
| --- | --- | --- |
| About | Choose Cover, add Hero and Profile, then place Work beside Profile and add Contact below. | The profile sticks beside Work, releases before Contact and stacks on narrow screens. A later unpin stays private. Compare 320, 390, 768 and 1440 px. The 720 × 400 reflow check simulates the available space at 200% zoom. Actual browser zoom still needs a manual check. |
| Media portfolio | Accept a deterministic proposal using the AI layout schema. Replace its hero through the section editor commands. | The revised heading remains visible. Reduced motion shows the still. After a failed video request the poster remains available. This fixture uses no live model. |
| Showroom | Start with a cover and a catalog grid. Save a customized section as Lights, read it back and insert an independent copy. | Both grids keep their products. Only Studio favourites uses the larger gap. |

The site owns navigation, the default theme, header and footer. A page may override its layout, theme and header presentation. Check the source and a sibling after changing a copy. Transfers create new destination IDs, remap internal links and require fresh media approval. They carry no publication permissions.

For repeatable fixture coverage see [starting layouts](../../apps/devstudio/uitests/e2e/studio/pageforge/starting-layout.spec.ts), [recovery and owner access](../../apps/devstudio/uitests/e2e/studio/pageforge/blank-site.spec.ts), [address conflicts](../../apps/devstudio/uitests/e2e/studio/pageforge/handle-paths.spec.ts) and [database publication checks](../../apps/devstudio/supabase/tests/pageforge-builder.test.ts).

---

## pageforge-builder

**PageForge Site Builder and Page Builder manual testing**

**Scope and status.** The private, flag-gated workspace creates blank sites and lets owners edit a saved draft. The editor uses Server Actions to save drafts and load the latest revision when reapplying local edits. The public release workflow is tracked separately.

**Prerequisites.** Apply all current PageForge migrations to disposable Supabase data, set `PAGEFORGE_BUILDER=true` in the Studio app, and run Studio on port 3001. Use two confirmed test accounts. Replace the sample IDs in the URLs with the IDs from the browser after creating a site and page.

**Manual result.** Hosted browser checks were not run. PGlite and DOM tests use fictional data.

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Sites](http://localhost:3001/studio/sites) | `/studio/sites` | Sign in, enter **Paper & Form** and **paper-and-form**, then choose **Create site**. Use **Create page** to make Home and About. | The blank site opens in settings. Its first page becomes Home. Each page has its own editor URL. | First-homepage assignment verified in PGlite. Hosted manual check **Not run**. |
| 2 | [Open the fixture site](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Change the theme and language, add and reorder navigation links, choose a homepage, and save. Rename About to Company and reload. | Settings persist, the navigation label and slug change, and the navigation order retains the same page ID. | Navigation identity after rename verified in PGlite. Hosted manual check **Not run**. |
| 3 | [Manage pages](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Duplicate a page with an unused slug, then try another duplicate with the same slug. Archive Home with no replacement, then select an eligible replacement and try again. | The copy uses new IDs. The repeated slug is rejected. Home requires an eligible replacement. The successful archive removes the old page from navigation and preserves history. | Duplicate IDs, uniqueness, archive guards and history verified in PGlite. Hosted manual check **Not run**. |
| 4 | [Edit a fixture page](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Add Hero, Text, and Call to action. Change content in the inspector and apply it. Use Tab and Enter on the movement buttons, duplicate a section, edit the copy, and save. Reload, then repeat with a different layout on About. | The editor restores focus after moves. The copy can be edited independently. Each page reloads its saved composition. | Focus recovery, outline ordering, copy editing and saving through the supplied action verified in the DOM. Hosted manual check **Not run**. |
| 5 | [Open saved owner preview](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002/preview) | `/studio/sites/:siteId/pages/:pageId/preview` | Open the saved preview as the owner and revisit it with a different account and signed out. Use **Phone** and **Desktop** in the editor to compare the canvas. | Only the owner can render the preview. It reflects the saved draft and is excluded from indexing. The canvas shows local edits with the same composition. | Phone control verified in the DOM. Hosted owner-preview check **Not run**. |
| 6 | [Exercise a two-tab conflict](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the same page in two tabs. Save in tab A, then try saving different changes in tab B. Review saved preview and choose **Reapply my edits** in tab B. Finally repeat with the network temporarily disconnected. | Conflict keeps tab B's edits visible. Reapply loads the latest revision for review before saving. Retry uses the same request ID after a network failure. | Both recovery paths verified in DOM request tests. Hosted manual check **Not run**. |
| 7 | [Edit a fixture page](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Select **Split**, move a section into Aside, then select **Cover**. Choose **Cancel** once, then **Move and switch**. Turn off **Show** for that section and save. Reload, turn it on again and save. | Cancel keeps Aside and restores focus. Confirmation moves the section to Main. Hiding it updates the canvas and keeps its content and placement in the draft. | Local Storybook and DOM checks verified layout selection, relocation confirmation and visibility. DOM tests checked the save request. Hosted manual check **Not run**. |
| 8 | [Open Sites](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]` | With a disposable owner, save a grouped design, drop the response and repeat **Save design** without editing. Run the first-save and later-save cases in `drafts.test.ts`. | Only an identical next revision with the same current source page is acknowledged. No extra write succeeds. | Passed with simulated responses, including an overlapping save and a reset theme. A dropped response on a hosted site is **Not run**. |
| 9 | [Open Sites](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]` | Move a section between columns, edit text, save in another tab, then try **Undo** from the older revision. Retry from the confirmed revision and redo. | Stale undo cannot overwrite the other tab. A current undo restores the entire change including placement, theme and visibility. | Passed with service fixtures. PGlite separately rejected stale writes and other owners and kept private images out of the public release. |

### Automated checks

- `pnpm exec vitest run --project mystudio --project @internal/lib apps/devstudio/src/components/pageforge apps/devstudio/src/lib/pageforge packages/lib/src/services/pageforge apps/devstudio/supabase/tests/pageforge-builder.test.ts`
- [Document, API and Storybook guide](#pageforge-foundation)

### Draft limits and system appearance

- Apply repeated edits to a long section until the editor asks you to save the current batch. Save the applied changes, then apply the text still in the inspector and save again.
- Set a site's theme to **System**. With the published page open signed out, switch the operating system between light and dark. The site follows the system preference. A site set to **Light** or **Dark** keeps that appearance.

---

## pageforge-collections

For new drafts, use **Page access** → **Public · Visible to visitors** → **Save visibility change** on each page intended for release, including the homepage. See the [PageForge site and page workflow](#pageforge-site-page-builder) for the current review steps.

**PageForge collections**

Run Studio on port 3001 with `PAGEFORGE_BUILDER=true`. Apply all current PageForge migrations to disposable Supabase data.

1. Open [Sites](http://localhost:3001/studio/sites), create a site with Home and About, then open **Collections**. Save a Posts collection with the slug `journal` and bind both pages to it.
2. Save a post with a title, summary, body, byline and tag. Set **Release status** to **Include in next release**. Add a second post with **Draft**. Before publication, the collection and both entry URLs return 404.
3. Review publication. Check the staged entry count and publish. Visit Home and About signed out. Both lists should show the first post with its summary and byline. Follow it to `/:handle/journal/:entry` and confirm the body and canonical URL. The draft entry returns 404.
4. Open `/:handle/journal`, filter by tag and confirm only matching posts appear. Add at least 13 staged entries and republish to exercise the next page. Embedded lists show up to six entries and link to the collection index.
5. Mark the first post **Withdraw on next release**. The old public snapshot still shows it. Publish and verify that it is gone from both lists and its detail URL is 404. Restoring the previous release restores its matching collection snapshot.
6. Repeat with a Products or Properties collection. Set a zero price and choose **Unavailable**. The list and detail should agree on price and availability. An empty list displays an empty state. Check list and detail on phone and desktop and follow links with the keyboard.
7. Try creating a collection at an authored slug, adding a page at the collection slug, and binding a page from another site. Each write should fail. Draft data is available only to the confirmed owner. Free allows up to 30 active entries per site and Premium up to 500. Both have a retained cap of 500 and a limit of 12 collections per site.

8. In [Sites](http://localhost:3001/studio/sites) at `/studio/sites`, check a saved page with a bound summary and an unbound second page. Only the first six published entries by slug may supply summaries to the bound page. Draft and withdrawn entries stay private. The owner projection test passed locally. Hosted check **Not run**.
9. Rename the disposable site handle after publishing 13 entries tagged `design`. Open [the former handle](http://localhost:3001/old-owner/journal?tag=design&page=2) at `/old-owner/journal?tag=design&page=2`. The current handle should keep the filter and page. Inspect the canonical URL and open a detail page. Both should omit the query. The redirect and metadata tests passed locally. Hosted check **Not run**.

PGlite exercises revision conflicts, isolation, publication, binding, filtering, withdrawal and route collisions. Hosted Supabase migration and mobile browser verification are separate.

---

## pageforge-domains

**PageForge custom domains**

Use a disposable Premium account and a domain or subdomain you control. Apply the PageForge migrations through `20261203090500` on a disposable Supabase project. Set `PAGEFORGE_BUILDER=true` and `PAGEFORGE_CUSTOM_DOMAINS=true` in the isolated Studio deployment. Configure the Vercel project ID, optional team ID, server-only Vercel access token and Supabase service credentials.

1. Publish a fictional site with an About page and one collection entry. Open **Custom domain** under site settings and claim its hostname. With the claim still unverified, the existing hosted PageForge URL should remain canonical.
2. Attach the hostname to the Vercel project and configure its DNS. Follow Vercel's verification and certificate status in the dashboard. Copy the PageForge TXT name and value into the same DNS zone. [Vercel domain setup](https://vercel.com/docs/domains/set-up-custom-domain) · [Vercel certificates](https://vercel.com/docs/domains/working-with-ssl)
3. Choose **Verify domain** after the HTTPS certificate is available. PageForge checks the TXT value, the target Vercel project and the DNS configuration. A verified host shows the released homepage at `/`, About at `/about`, and the collection entry at its two-segment path. The hosted URL remains available and both render the custom HTTPS canonical link.
4. Try a mismatched TXT value, a second site claiming the same hostname, a hostname configured as a Vercel redirect, and a private Studio route on the custom host. Only the released site and its own media and report routes should resolve under the custom host.
5. Remove the TXT record and recheck. An authoritative lack of a matching record expires verification. Temporary provider or DNS errors retain the existing verification until it expires. Verification lasts seven days from a successful check and an owner can renew it early. A pending claim can be reclaimed after one day. Premium loss falls back to hosted immediately.
6. Detach the domain. The hosted URL becomes canonical and the previously verified host temporarily redirects there while its Vercel attachment remains. Remove the Vercel attachment separately. Withdrawing the release removes both public surfaces.

PGlite covers ownership, private challenges, detachment and the hosted release lookup. Proxy tests cover host scoping and fallback. The hosted DNS and certificate journey requires a disposable configured domain.

---

## pageforge-expansion

**PageForge platform expansion decisions**

The first integration decision is deferred. The linked DevHub Showcase Supabase project did not contain the PageForge site, release-event or conversion tables when checked on December 3, 2026. The project observability request did not return usable route measurements. Local fixture results cover behavior and cannot establish demand, production latency, provider costs or willingness to pay.

| Candidate | Evidence needed | Owner and dependencies | Independently testable scope |
| --- | --- | --- | --- |
| Collaboration | Owners repeatedly try to share editing work, with examples of the roles they need | Studio ownership and access control, invitations and audit events | Invite a second editor to one site, change their role, revoke it and verify that public releases remain unaffected |
| Localization | Pilot owners request a second locale and publish variants often enough to maintain them | Studio builder and public routing, translated content and metadata | Publish two authored locales for a site, then test hreflang, fallbacks and locale withdrawal |
| Scheduled releases | Pilot owners miss launches or repeatedly time releases manually | Studio release service, trusted scheduling and retry logging | Schedule one release, replay a job and verify only one activation at the requested time |
| Analytics | Owners use existing traffic signals to make specific site changes | Site publishing and observability, consent requirements and a scoped analytics provider | Show aggregate page views for one site without exposing other tenants or visitor identities |
| Forms | Hosts report losing inquiries through existing external contact links | Studio privacy and abuse controls, delivery provider, retention and deletion | Deliver and delete a fictional inquiry, and confirm owner-only viewing, rate limits and replay behavior |
| Hosted rendering isolation | Public request volume, rendering cost or incidents affect Studio availability | Platform deployment, public release and asset projections, rollback and caches | Route a disposable site through the isolated renderer, roll it back and measure both paths on the same traffic sample |

### Evidence collection

Use one 28-day pilot window. Capture cohort size, date and environment for every metric. Compare repeat publication against the count of sites that published. Count failed and canceled generations separately, and associate costs with the provider model and version used that day. Keep raw hostnames, prompts, contact data and owner IDs out of the scorecard.

Run these read-only aggregates as an operator after the pilot starts.

```sql
select action, count(*) as events, count(distinct site_id) as sites
from private.pageforge_events
where occurred_at >= now() - interval '28 days'
group by action
order by action;

select coalesce(sum(conversions), 0) as conversions
from private.pageforge_daily_conversions
where day >= current_date - 27;

select count(*) as sites_with_media,
       percentile_cont(0.5) within group (order by bytes) as median_bytes,
       percentile_cont(0.95) within group (order by bytes) as p95_bytes
from (
  select asset.site_id, sum(octet_length(asset.rendition)) as bytes
  from private.pageforge_assets asset
  join public.sites site on site.id = asset.site_id
  where site.active_release_id is not null and site.archived_at is null
  group by asset.site_id
) retained;
```

Record request count, p50 and p95 latency, 5xx errors and outgoing bytes for hosted site pages and the media route. Supabase storage size measures retained renditions, and Vercel request data measures response transfer. Record input and output tokens from the PageForge proposal metrics and verify the associated provider billing. At the same time, tally owner requests and examples for each candidate in the table.

### Capacity and rollout

Use the recorded median and p95 to model routine and heavier usage per active site. Apply actual provider invoice rates to rendering, media storage, transfer and AI tokens. Include support time and the cost of the named dependency where relevant. Compare cost per site with realized subscription revenue and record the observation window, source, rate date and missing inputs. Existing plan capacity and pricing remain provisional until then.

When a candidate has evidence, record its decision, accountable owner, data retention, dependencies, one pilot acceptance test and rollback criteria. Enable it separately from the other candidates.

---

## pageforge-foundation

**PageForge foundation manual testing**

For the layout check alone, run `pnpm storybook` with the fictional fixtures. Open [Populated composition](http://localhost:6006/?path=/story/pageforge-original-page-composition--populated) and [Section background presets](http://localhost:6006/?path=/story/ui-sections-section-background--presets) at 320 and 375 px. Long text should wrap and preset cards should fit without sideways scrolling. Both passed in local Chromium on December 20, 2026.

**Scope and status.** The generic draft contract, owner-scoped persistence, revisioned draft actions and shared page composition support the [private builder](#pageforge-builder). Public releases are tracked separately.

**Prerequisites.** Set `PAGEFORGE_BUILDER=true` and apply the PageForge migrations to a disposable Supabase project. Use two confirmed fixture accounts and seed a site with Home and About for the first account. Start Mystudio on port 3001 and Storybook on port 6006. Replace the route IDs below with the disposable seed IDs. Keep the sign-in cookies in the browser.

**Manual result.** Hosted checks were not run. Automated evidence below uses disposable data.

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Home](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the editor as the owner and compare the canvas with **Open saved preview**. | The saved draft shows the expected placements and current revision. | Hosted manual check **Not run**. |
| 2 | [Save Home](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Add a Text section and choose **Save page**. Reload, then open a second tab to check a stale revision and choose **Reapply my edits**. | The save advances one revision. A stale save preserves local edits and reapply uses the latest saved revision. | Action and DOM tests cover conflicts and replay. Hosted manual check **Not run**. |
| 3 | [Check Home access](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the editor in another account and in a signed-out window. Revisit as the owner. | The other account receives 404 and the signed-out visitor is redirected to login. The owner draft is intact. | Action and PGlite isolation tests cover authorization. Hosted manual check **Not run**. |
| 4 | [Open the populated composition](http://localhost:6006/iframe.html?id=pageforge-original-page-composition--populated) | `/iframe.html?id=pageforge-original-page-composition--populated` | Inspect the page at 320 and 1440 pixels. Press Tab, activate **Skip to content**, then navigate the site links and CTA by keyboard. | There is one page heading. The Aside stacks at 320 pixels and is beside Main at 1440 pixels. The long word wraps. Skip focuses Main. | Storybook build and static markup test passed. |
| 5 | [Open the empty composition](http://localhost:6006/iframe.html?id=pageforge-original-page-composition--empty) | `/iframe.html?id=pageforge-original-page-composition--empty` | Open About with no placements. | The shell still renders. No blank section headings or links appear inside Main. | Storybook build passed. |
| 6 | [Change the layout](http://localhost:6006/iframe.html?id=pageforge-original-page-composition--layout-change) | `/iframe.html?id=pageforge-original-page-composition--layout-change` | In **Page layout**, choose **Flow**. Cancel once, then choose Flow and activate **Move and switch**. | Cancel restores Split Scroll. Confirmation moves Aside into Main, keeps section order and restores focus to the selector. | The layout operation unit test passed. |
| 7 | [Fixture sites](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]/preview` and `/[handle]` | Run `PageDocument.test.tsx` with serialized original layouts and a grouped page, then `public-release.test.ts` with an unsupported page or section version. | Eligible owner and guest markup matches after reload. An unreadable published route stops at 404 without displaying a portfolio or collection. A missing site can still serve a portfolio. | Passed locally with fixture content. The layout kept a neutral language or the valid home language. Service errors still surfaced. A hosted malformed release is **Not run**. |
| 8 | [Open Sites](http://localhost:3100/studio/sites) | `/studio/sites/[siteId]/pages/[pageId]` | Run `read-builder-page.test.ts` with a newer stored record and check save rejection in the draft tests. | The owner gets recovery instead of an empty editable page. Saving cannot replace unreadable data. | Passed with stubbed reads. The browser fixture also reopened Home, About and the saved FAQ. |

### Contract and automated checks

- Run `pnpm exec vitest run --project @internal/types --project @internal/lib --project @internal/pageforge packages/types/src/page/pageforge packages/lib/src/services/pageforge packages/pageforge/src` for the model, draft commands and composition. The strict v0 import shapes support settings without a theme, pages without SEO and text sections with a `text` field. Writes use v1. Other versions and unknown fields are rejected.
- Run `pnpm --filter storybook-app build-storybook` to compile the populated, 320-pixel, empty and layout change fixtures.

---

## pageforge-pilot

**PageForge template pilot and rollout**

**Prerequisites.** Run Studio on port 3001 with `PAGEFORGE_BUILDER=true`. Apply the PageForge migrations through `20261203090300` on disposable Supabase data. Use fictional content, one confirmed owner, a second owner and a signed-out visitor. A Free account can apply one whole-site starter, so use separate disposable accounts or a disposable Premium entitlement for multiple sites.

| Starter | Local URL | Action | Expected result | Evidence |
| --- | --- | --- | --- | --- |
| Blank | [Sites](http://localhost:3001/studio/sites) | Create Home and About, edit both, publish and withdraw. | Each public route follows the active release. Legacy portfolio and CV routes still resolve. | Covered by the existing blank workflow. |
| Portfolio | [Portfolio starter](http://localhost:3001/studio/sites/templates?starter=portfolio) | Preview, apply both pages, revise Projects and follow Contact in the published site. | Home and Contact have independent editable sections. Contact lands on the published page. | Disposable SQL tests cover template application and public projection. Hosted browser check **Not run**. |
| Product Launch | [Product Launch starter](http://localhost:3001/studio/sites/templates?starter=product-launch) | Preview, apply, switch Cover to Flow, edit Pricing and review the checkout link. | The same content survives layout changes. Replace the sample HTTPS destination before publishing. | Disposable SQL tests cover template application and public projection. Checkout provider check **Not run**. |
| Photo Gallery | [Photo Gallery starter](http://localhost:3001/studio/sites/templates?starter=photo-gallery) | Apply, upload and approve two fictional images, attach them to photo slots, add captions and alt text, publish, and use arrow keys and Escape in the lightbox. | Unfilled slots show editable sample copy. Approved images render in a responsive grid and support keyboard browsing. | Disposable SQL tests cover starter publication. Hosted image and keyboard journey **Not run**. |
| Restaurant | [Restaurant starter](http://localhost:3001/studio/sites/templates?starter=restaurant-menu) | Apply both pages, edit a menu item, then open the published Menu and print. Use its canonical `/:handle/menu` URL for a QR code and republish after an edit. | The same URL reflects the latest release. Zero prices show as zero, omitted prices show “Ask for price,” and print omits site chrome. | Disposable SQL tests cover template application and public projection. Physical QR scan **Not run**. |

### Local verification

The Studio and Storybook builds passed. An HTTP smoke test using disposable PGlite data previewed, applied, replayed and published all four starters, loaded each as a signed-out visitor, checked usage in site settings, and confirmed the legacy portfolio and CV routes. In Storybook at 360 pixels, Enter opened the selected photo, Right Arrow advanced it, and Escape restored focus. The menu showed zero and omitted prices as expected.

The 10 Playwright journeys were blocked at Chromium launch. The sandbox also prevented standalone PostgreSQL from starting, so the last-slot race across independent PostgreSQL sessions was **Not run**. PGlite covered idempotency, limits, Stripe entitlement replay and rollback behavior.

### Capacity and Stripe

Use [Sites](http://localhost:3001/studio/sites) to inspect site usage and the fixture's settings page at `/studio/sites/:siteId` for page and image usage. Free starts at one site, five active pages per site and 100 MB per account. Premium starts at three sites, 50 pages per site and 2 GB per account. Retained images count even while awaiting approval or after revocation. A failed request does not consume a slot. Archived pages stop counting, and restoring one requires capacity again.

Use [Plan and billing](http://localhost:3001/studio/billing) with an existing disposable Stripe test-mode setup. Upgrade, replay the test webhook, and then cancel or let entitlement expire. Verify limits from the Sites screen and a write at the limit. The existing Stripe webhook reconciles the provider subscription and uses its event ledger. PageForge treats expired, canceled and past-due access as Free, consistent with the existing entitlement model. Drafts and active releases remain accessible after a downgrade. The real Stripe test-mode journey was **Not run**.

### Pilot controls

Before inviting owners, validate the existing legacy route claims, publish two synthetic pages, and check signed-out access, mobile overflow, keyboard navigation, draft isolation and withdrawal. Confirm that no authored content or payment identifiers appear in the operational logs. Measure publication or quota errors before increasing the cohort.

- In the disposable database, set the single row in `private.pageforge_rollout` to `invited_only=true` and insert test account IDs into `private.pageforge_invites`. Verify that existing published pages stay reachable.
- Set `writes_enabled=false` to pause draft edits and allocations. Set `publishing_enabled=false` to pause new releases and restores independently. Withdrawal stays available. Re-enable publishing before restoring a known-good release.
- Open a synthetic public route and submit **Report this site**. Reports are grouped by site, release, category and day. Review `private.pageforge_reports` and the corresponding audit events using the operator role. Withdraw only the reviewed live release using `pageforge_operator_withdraw(site_id, expected_release)`.
- Review publish and withdrawal events in `private.pageforge_events`, quota messages in server logs, and aggregate conversions in `private.pageforge_daily_conversions`. Capture an owner trial for every starter and record median publish and first-page load time before expanding the pilot. Proposed pilot gates are all fixture owners completing create, edit and publish without help, zero observed privacy or broken-route incidents, and median publication under two seconds on a two-page site. Record image storage and egress cost per active site and keep it below the expected subscription margin before opening paid access. Hosted rollout rehearsal and cost measurements are **Not run**.

### Industry starters

Use one disposable account per starter. On the template page, keep both pages selected. Create the site, edit the CTA or the availability text, review publication, and open the resulting site signed out. At phone and desktop widths, focus the main link and press Enter. The second page keeps the sample external destination labeled. Replace it with the owner's verified booking, community or inquiry URL before real publication.

| Starter | Main visitor action | Second page check |
| --- | --- | --- |
| [Personal Trainer](http://localhost:3001/studio/sites/templates?starter=trainer) | Explore programs | Availability requires confirmation |
| [Fan Page](http://localhost:3001/studio/sites/templates?starter=fan-page) | Browse the archive | Written recap remains accessible when photos are missing |
| [Showroom](http://localhost:3001/studio/sites/templates?starter=showroom) | Browse the collection | Sold sample is labeled and the remaining action is an inquiry |
| [Emlakçı](http://localhost:3001/studio/sites/templates?starter=emlakci) | View properties | Let property has no active viewing |
| [Service and Event](http://localhost:3001/studio/sites/templates?starter=service-event) | See services | No confirmed dates are displayed |

The template unit tests checked the remapped visitor links. The disposable PGlite tests stored and published all five new starter fixtures. Hosted provider destinations are sample links.

---

## pageforge-release

For new drafts, use **Page access** → **Public · Visible to visitors** → **Save visibility change** on each page intended for release, including the homepage. See the [PageForge site and page workflow](#pageforge-site-page-builder) for the current review steps.

**PageForge publication, templates and images**

1. With the setup below, open [Sites](http://localhost:3001/studio/sites) at `/studio/sites`. Publish a grouped page. Link a button to a group, disable its last child and try publishing again. Publication must fail and the prior page must remain live. Restore the child or change the destination before retrying. The disposable database test rejected the missing destination and preserved the snapshot. Hosted check **Not run**.

**Scope and prerequisites.** Apply all current PageForge migrations to a disposable Supabase project. Enable `PAGEFORGE_BUILDER=true` in Studio. Use two confirmed test accounts and a separate signed-out browser context. Start with an unused site handle and fictional text and images.

**Earlier local results.** These checks predate private-by-default page access. The production build and a smoke run with the disposable PGlite transport passed. The run created a blank site and two pages through the Studio forms, saved and published both layouts, rejected stale edits and reviews, checked another owner's draft access, and exercised withdrawal and restoration. It also verified template subset application and sample warnings, image approval, the canonical redirect and sitemap, and both legacy portfolio and CV routes.

A browser check at 320 and 1440 pixels confirmed no horizontal overflow at the smaller width, two Split Scroll columns at the larger width, and keyboard focus on Main after activating **Skip to content**. The browser also loaded the approved hero image. The Playwright projects reached Chromium startup, which the local sandbox blocked. Hosted Supabase and storage verification was not run. Before enabling public routes on a hosted deployment, check the exact legacy username claim in [release boundaries](../reference/pageforge-release-boundaries.md).

| Feature | Local URL and route | Action | Expected result |
| --- | --- | --- | --- |
| Blank journey | [Sites](http://localhost:3001/studio/sites), `/studio/sites` | Create a blank site with handle `fixture-studio`. Create Home and About. Add a hero to Home. Add text to the Aside on About with Split Scroll. Use keyboard controls and the Phone canvas. Save each and reload. | Each draft retains its distinct layout, content and focus behavior. |
| Review | [Release review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release), `/studio/sites/:siteId/release` | Substitute the fixture site ID. Inspect exact draft revisions and publish. Open the same review in two tabs. Change one draft or publish in one tab, then submit the older review. | The reviewed release is live. The stale second submission preserves the active release. |
| Signed-out read | [Fixture Home](http://localhost:3001/fixture-studio), `/:handle`, and [fixture About](http://localhost:3001/fixture-studio/about), `/:handle/:slug` | Visit both URLs signed out. Save a private change to Home in the editor and reload the public site. Try an owner-only preview using the second account. | Public HTML and metadata retain the active snapshot. The second account cannot see the draft. |
| Withdraw or restore | [Release review](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/release), `/studio/sites/:siteId/release` | Withdraw the live site, revisit both public routes, then select an eligible previous release from history. | Both routes disappear on withdrawal and return with their historical content on restore. |
| Templates | [Studio starter](http://localhost:3001/studio/sites/templates), `/studio/sites/templates` | Preview and leave without applying. Return, select About only and choose it as Home. Apply, edit the copy and inspect the release review. Repeat with an unselected homepage or after reaching the site limit. | Preview writes nothing. Application makes independent editable drafts, flags unchanged sample copy and rejects invalid or above-limit attempts atomically. |
| Starter retry | [Studio starter](http://localhost:3001/studio/sites/templates?starter=studio-starter), `/studio/sites/templates?starter=studio-starter` | Select About only and choose it as Homepage. Submit with a handle already claimed by a second fixture owner. Repeat with the fixture owner at capacity and with a simulated save error. | Each failure has specific feedback. Title, starter version, selected pages, homepage and handle stay in the form. The URL contains only the starter selection. Correct the handle to retry. |
| Images | [Site settings](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001#images), `/studio/sites/:siteId` | Upload a synthetic PNG and a file over 2 MB. Attach the valid image to a Hero. Try publishing before and after approving the image. Revoke approval and revisit the release. | The oversized file is rejected. Draft media is owner-only. The approved rendition appears on the live page. Revocation denies the binary immediately while the hero keeps its image space. |
| Canonical and sitemap | [Sitemap](http://localhost:3001/sitemap.xml), `/sitemap.xml`, and [former About](http://localhost:3001/fixture-studio/about), `/:handle/:previousSlug` | Rename About and publish. Request the former URL and compare the canonical element with the sitemap. Withdraw the site. | The former slug redirects directly to the current page. Sitemap lists the canonical route once and removes it on withdrawal. |
| Legacy routes | [Portfolio](http://localhost:3001/yusufyilmz), `/:username`, and [CV](http://localhost:3001/yusufyilmz/cv.pdf), `/:username/cv.pdf` | On the fixture transport, visit both routes after withdrawing the generic site. | Both legacy routes still resolve independently of PageForge. |

### Local checks

- The local Chromium fixture confirmed that a duplicate handle and a full site quota keep the starter selection on desktop and mobile. Correcting the duplicate handle opened the new private draft. Action and form tests forced a save error and verified that the form stays available for retry.
- Run `pnpm --filter devstudio build` and `pnpm test:e2e:studio`. The PageForge browser test uses the same SQL migrations through a disposable PGlite fixture. No hosted provider calls are needed.
- See [pilot capacity and rollout](#pageforge-pilot) for Free and Premium limits, test-mode Stripe prerequisites and withdrawal operations.

---

## pageforge-studio-routing

For new drafts, use **Page access** → **Public · Visible to visitors** → **Save visibility change** on each page intended for release, including the homepage. See the [PageForge site and page workflow](#pageforge-site-page-builder) for the current review steps.

**Studio routing and public site checks**

Use the local PageForge fixture with a disposable signed-in owner, a second owner and a signed-out browser. Apply the PageForge migrations to the fixture database and enable PageForge for the test process.

| Journey | Steps | Expected result |
| --- | --- | --- |
| Studio | Open [Studio](http://localhost:3001/studio) as an owner with zero sites, then with two sites. Open each site and switch back through Sites. | Studio shows only owned sites, account and billing actions, and the portfolio and CV link when available. Site links use stable IDs. |
| First draft | Open [Create a site](http://localhost:3001/studio/sites/new) signed out, complete sign-in, and enter a page title. Double-submit or retry with the same request ID. Open the saved preview in the second account. | The one submission creates one private site and homepage. The original owner can edit and preview before choosing a public handle. The second account is denied. |
| Additional page | Open a site's **Create page** link, enter About, and submit. Retry with the same request ID, then create another page titled About. | The same request returns the same editor. The first page uses the available default slug. A second independent submission uses a different slug. |
| Claim and rename | Open **Public address** in the site settings. Try a reserved handle, then claim an available one. Publish and rename the handle. | The editor URL stays stable. The old public address redirects to the same released content at the new address. |
| App pages | From the [fixture site](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001), open **App pages** at `/studio/sites/:siteId/apps`. Try the URL as the second owner. | Tasks, Fitness, Calendar, Boards, Assistant and Jobs each show **Coming soon**. The second owner receives 404. Site publication leaves unrelated private app data in its original workspace. |
| Translation | Create About and Hakkında. In **Languages**, link About to Hakkında and publish. Remove the link from the draft and visit the released site again. | The default URL remains unprefixed. The published Turkish URL uses `/tr/about`, exposes the Turkish document language and reciprocal alternate links, and remains live until a new release. |
| Collections | Bind fixture listings to a Flow page, a Split Scroll page and a Gallery page. Publish and open each list and a released entry at desktop and phone widths. | Each list uses its intended layout and the same released detail URL. Article details use editorial presentation. Product and property details retain their projected summary and availability. |

1. From [Fixture sites](http://localhost:3100/studio/sites) at `/studio/sites`, run `handle-paths.spec.ts` with two disposable owners. Claim the same handle, a seeded portfolio name, its old alias and `studio`. Expect one winner for the free name and no reassignment of protected names. **Passed** in desktop and mobile Chromium. The browser fixture serializes transactions. Separately, two PostgreSQL 16 connections using the same 26 migrations produced a lock wait, one commit and one rejection with code `23505`.
2. From [Fixture sites](http://localhost:3100/studio/sites) at `/studio/sites/[siteId]`, open Home before claiming, publish Calendar as Jobs, then rename the site and edit the draft. Open the previous handle with `/studio` and both public paths as a guest. Expect the same editor ID, a single redirect to the published page, no draft title or draft path, and 404s after withdrawal. **Passed** on both devices, including stale review rejection and collection collisions. Installation of a real Calendar app and hosted checks are **Not run**.

The fixture-backed production build and Studio typecheck passed. A built-app HTTP run exercised the sign-in return destination, Studio home, first draft submission and replay, private editor, Turkish release route and language metadata, and the old handle redirect. Focused Vitest runs passed 64 unit tests and 27 PGlite tests.

The App pages fixture passed in desktop and mobile Chromium. The site owner saw all six status entries, the second owner received 404, and a signed-out request could not read the authored draft. Hosted OAuth and migration deployment are **Not run**.

---

## pageforge-transfer

**PageForge import and export**

Use [Sites](http://localhost:3001/studio/sites) with disposable accounts and a test portfolio. Enable PageForge and apply its migrations.

1. Make a portfolio website publication with fictional About and Projects content. Edit those fields privately without updating the publication. Open **Import a site**, choose **Review published portfolio**, and confirm that the review shows the publicly available versions. Portfolio email, phone, private projects, CV variants and reviews stay in the portfolio.
2. Select a private draft field and choose **Review selected draft fields**. Confirm that only the selected field contributes content. Edit it in the original workspace before applying and confirm the import asks for a fresh review.
3. Review the pages and imported text, provide an available site handle and confirm. Open the independent draft in the Page Builder. Check that its public route returns 404. Repeat using a site or page count over the plan limit and confirm that no new draft appears.
4. In Site Builder for a site without a saved builder design, choose **More** → **Download configuration**. Inspect the JSON for layouts, regions and internal navigation without authored copy, original slugs, asset IDs or external destinations. Confirm **Download with content** and inspect the authored text and links. When the site has referenced images or collections, expect a version 3 content file. Release history and image approvals stay on the original site.
5. Reimport the configuration and the content export as separate drafts. Follow the internal page links in the editor preview. Use an unsupported version or a file referencing a nonexistent page and confirm that review rejects it.
6. Preview a legacy PageForge JSON file with hero, main and sidebar sections. Verify that sidebar content maps to Aside and adapted blocks display as editable prose. Check the source portfolio, editor, chat and CV routes after import.
7. In [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, use a two-page fixture site without images or collections and the local migrations through `20261217110000_pageforge_resource_import.sql`. On the second page choose **Add** → **Add FAQ** → **Done** → **Save design**. Return to Site Builder and choose **More** → **Download configuration**. Reopen **More**, check **Include authored text, links, referenced images and all collections, including draft and withdrawn entries** and choose **Download with content**. Both files should use version 2. Only the confirmed download contains the FAQ copy. Desktop and mobile Chromium passed. Local route tests also verified HTTP 503 when the design lookup fails. Missing or stale originals return 409 without a download in both modes. Local route tests passed.
8. As a second owner open [Import a site](http://localhost:3100/studio/sites/import) at `/studio/sites/import`. Select the content JSON, choose **Review file**, expand **Review content and links**, supply an unused handle, check **Copy the reviewed content** and choose **Create reviewed draft**. Open the second page. Expect the saved FAQ in an independent private design. Repeat with the configuration file and expect placeholder copy. Version 2 files have no media or collection data. Desktop and mobile Chromium passed the content round trip. Local unit tests covered both formats, linked pages and grouped layouts. Local database tests verified rollback and duplicate submissions. Hosted import **Not run**.
9. Open [Review Draft](http://localhost:6006/?path=/story/pageforge-site-builder-review-draft--saved-design) at `/?path=/story/pageforge-site-builder-review-draft--saved-design`. Check the Opening hours URL and expand Review content and links. Expect plain text for the imported address and a visible FAQ. The local interaction and accessibility checks passed. In [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, try archiving a page linked by a hidden saved section. Remove the link and retry. Local SQL tests verified that only the second archive succeeds. Manual archive **Not run**.
10. From [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, use a saved design on a secondary page. Run `pnpm exec vitest run --project mystudio apps/devstudio/supabase/tests/pageforge-builder.test.ts` for the local database fixtures. Rename `about` to `team` with matching page and design revisions. Expect the new slug and aligned revisions. Archive a saved page without a slug. Expect the page to be archived and stale or foreign requests to fail. All nine local database tests passed. Hosted checks **Not run**.
11. At [Import a site](http://localhost:3100/studio/sites/import) on `/studio/sites/import`, choose **Review file** with a version 3 fixture containing a shared image and a journal. Try a missing image, an unknown entry and a duplicate page link. Each invalid file should be refused before any write. Local package tests passed. Browser **Not run**.
12. Apply `20261217110000_pageforge_resource_import.sql` locally. At [Import a site](http://localhost:3100/studio/sites/import) on `/studio/sites/import`, choose **Review file** with a valid version 3 fixture. Enter a free handle, check **Copy the reviewed content** and choose **Create reviewed draft**. Check the original and grouped pages in the private copy. Expect the same new image on both pages pending approval, the journal bound to the copied page and the original owner unable to read the copy. Retry the request. Expect one site. Corrupt the image or exceed plan limits and expect no new site. Local database and action tests passed for restoration, access, duplicate submissions and corrupt files. Desktop and mobile Chromium passed the private import. Hosted import **Not run**.

13. At [Sites](http://localhost:3100/studio/sites) on `/studio/sites`, open the fixture site with a saved design, a background image and a journal field. Choose **More** → **Download configuration**. Expect placeholders without uploads, entries or bindings. Reopen **More**, check **Include authored text, links, referenced images and all collections, including draft and withdrawn entries** and choose **Download with content**. Expect one copy per referenced image and all collections. Desktop and mobile Chromium passed the content download with a file over 1 MB. Route tests passed for configuration privacy, image reuse, revoked images, product and property fields and file limits.
14. As another Pro fixture owner at [Import a site](http://localhost:3100/studio/sites/import) on `/studio/sites/import`, choose the downloaded file and **Review file**. Check **Images awaiting approval**, expand **Travel journal**, confirm the linked page and entry status, enter a free handle and choose **Copy the reviewed content** → **Create reviewed draft**. Expect a private site with working image and entry references. The source owner cannot read the copy. Desktop and mobile Chromium passed.
15. Open [With Resources](http://localhost:6006/?path=/story/pageforge-site-builder-review-draft--with-resources) at `/?path=/story/pageforge-site-builder-review-draft--with-resources`. Expand **Travel journal**. Expect the draft and withdrawn statuses, linked page and plain text URLs. The local interaction and accessibility checks passed.

16. At [Studio chat](http://localhost:3100/studio/chat) on `/studio/chat`, use the imported handle and secondary page slug in `Update section handle/gallery #1 to Travel`, then `Add section handle/gallery titled Notes`. Choose **Apply change** for each. Send `Delete section handle/gallery #2` and choose **Cancel**. Repeat and choose **Confirm deletion**. Apply `Rename page handle/gallery to Travel log`. Check the image and journal references again. Expect both intact and the public page unavailable. Desktop and mobile Chromium passed.
17. In [Sites](http://localhost:3100/studio/sites) at `/studio/sites`, open a private site. Under **More** → **Collections**, link a journal with a draft entry to Gallery and Old gallery, then choose **Save collection**. On Old gallery choose **Archive** → **Archive page**. Under **More**, confirm the content export and choose **Download with content**. At [Import a site](http://localhost:3100/studio/sites/import) on `/studio/sites/import`, review and import the file. Expect the journal and draft entry linked only to Gallery. The original keeps its Old gallery link. Desktop and mobile Chromium passed with local fixtures. The route test also verified that a collection linked only to archived pages keeps its entries with no page links.

Site files are limited to 3.9 MB including encoded images. Legacy section files are limited to 500 KB. Content exports require owner confirmation. Only referenced images travel with the file. Imported images need fresh approval. Entry statuses are preserved and published entries can become visible when the new site is published.

---

## password-access

**Password-protected access — task 15**

**Scope/status:** In progress. Owner publication review, visitor verification, signed browser grants and protected page/CV/image reads are implemented. Local flow verification is underway; hosted migration and deployment verification remain pending. Keep the PR draft until the full privacy checks pass.

**Prerequisites:** Use a disposable database with the publication/alias/visibility/scheduling migrations. The password migration is `20261104094250_password_protected_publications.sql`; it has not been applied to production. Use fictional profile documents and passwords. Follow the [shared setup rules](#before-you-start).

**Manual result:** Hosted/manual steps not run. Desktop and mobile local browser flows passed for owner publication, locked resources, wrong/correct password, verified page/CV/generated images, and republishing invalidation. Automated local PGlite/crypto/API checks are separate evidence; they do not prove deployed password protection.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql/new) | `/dashboard/project/_/sql/new` | Select a disposable test project, apply prerequisites and the password migration, then publish a fictional protected fixture using its owner role and a valid test digest. | Website and CV snapshots exist together. No plaintext password is stored in their documents. | Not run |
| 2 | [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql/new) | `/dashboard/project/_/sql/new` | In that disposable database, read both snapshot tables as anonymous, unrelated authenticated and owner roles. Attempt direct reads of the password table and record RPC. | Anonymous/unrelated roles see no protected documents or password record; owner review remains available. | Not run |
| 3 | [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql/new) | `/dashboard/project/_/sql/new` | Test server-role reads with the current access version, after a republish, withdrawal or transfer, then retry the old version. Test the persistent attempt limiter. | Old grants cannot read new/revoked snapshots. Withdrawal/transfer removes password records. Ordinary app roles cannot invoke privileged reads or limiter RPCs. | Not run |

### One-time production migration fallback

The user approved the password migration, but the connector confirmation expired without executing. Open the [verified project SQL Editor](https://supabase.com/dashboard/project/quepwjalwkfzxyqhtyby/sql/new), path `/dashboard/project/quepwjalwkfzxyqhtyby/sql/new`, and run the complete [password setup script](../../apps/devstudio/supabase/rollout/password-setup.sql) once. It requires the existing publication prerequisites, records the migration version and reports access grants. It does not publish or change profile documents. Expected results: password storage ready `true`, anonymous password-record access `false`, ordinary-user privileged snapshot access `false`, server snapshot access `true`. Do not rerun the earlier publication setup bundle.

### Remaining verification before review

- Rotation, expiry, transfer, withdrawal, unknown/private names, anonymous Data API and direct URL browser tests.
- Separate public/unlisted/scheduling regressions and deployed configuration instructions.

Server grants use a key derived with a distinct signing domain from the server-only Supabase service credential. They bind one portfolio, its publication access version and a one-hour expiry. Database reads recheck the version atomically. Republish revokes earlier grants; transfer/withdrawal removes the current password record. No extra browser credential is stored in the profile document.

### Local evidence

- [Salted hashing and grant tampering/expiry tests](../../packages/lib/src/services/pageforge/portfolio/password.test.ts)

Return to the [manual testing index](#index).

### Visitor and owner flow

Use `desktop-protected-owner` (desktop) or `mobile-protected-owner` (mobile) on the local fixture server; replace the username and host with a disposable preview account for manual testing.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 4 | [Owner editor](http://localhost:3100/desktop-protected-owner/edit) | `/desktop-protected-owner/edit` | Save Password access in Field visibility. Select Review publication, enter a 12–128 character password, review both snapshots and confirm. | Website and CV publish together; the password is hashed on the server and does not appear in either document. | Not run |
| 5 | [Portfolio](http://localhost:3100/desktop-protected-owner) | `/desktop-protected-owner` | Open in a fresh signed-out browser. Check the page source and generated assets. | Generic password gate; no name, summary, private JSON-LD, CV or generated image is exposed. | Not run |
| 6 | [Password gate](http://localhost:3100/desktop-protected-owner/access) | `/desktop-protected-owner/access` | Try an incorrect password, then the correct one. | Generic denial followed by the portfolio. The HttpOnly, SameSite=Lax cookie expires in one hour; HTTPS production cookies are Secure. | Not run |
| 7 | [CV](http://localhost:3100/desktop-protected-owner/cv.pdf) | `/desktop-protected-owner/cv.pdf` | Open before and after unlocking; repeat for `/p/PROFILE_ID/cv.pdf`, `/USERNAME/icon.svg` and `/USERNAME/share.png`. | Locked resources return 404. Unlocked resources use the verified published snapshot and no-store caching. | Not run |
| 8 | [Owner editor](http://localhost:3100/desktop-protected-owner/edit) | `/desktop-protected-owner/edit` | Republish with a blank password, then retry the previous visitor session. Repeat after withdrawal and transfer in a disposable account. | Republishing keeps the current password but revokes old grants. Withdrawal/transfer removes password credentials; a new owner must set a new password. | Not run |
| 9 | [Password gate](http://localhost:3100/desktop-protected-owner/access) | `/desktop-protected-owner/access` | Submit incorrect passwords repeatedly. Replay the unlock request from another origin and with a malformed or oversized body. | Attempt limits, origin checks and size validation deny the requests. Responses contain no password hash or portfolio content. | Not run |

Protected mode currently supports immediate publication only. Scheduling controls and visitor chat are unavailable for protected portfolios. Existing pending jobs are cancelled by immediate publication. Publicly hosted or external image URLs remain accessible at their source; the page gate cannot revoke a third-party URL.

The limiter hashes the portfolio/address bucket and stores no plaintext IP. Forwarded addresses are best effort; an independent database-wide ceiling limits expensive password checks even when a caller varies headers. This ceiling can temporarily delay legitimate requests during abuse. Rotating the server service credential invalidates all browser grants. Do not expose that credential in client configuration.

---

## portfolio-blocks

**Portfolio blocks and Sections settings**

The Sections view lives in the authenticated portfolio editor. Dashboard is an addable custom section with owner-entered metrics. The newsletter links to the subscription page configured by the owner.

Use Storybook on port 6006 for the shared components and the app fixture server on ports 3100 and 3101 for the editor. Use the disposable `desktop-custom-owner` fixture account. See the [manual testing index](#before-you-start) for setup.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Owner Sections](http://localhost:3100/desktop-custom-owner/edit?tab=sections) | `/desktop-custom-owner/edit?tab=sections` | Click **Open section library**, select **Dashboard** in **Section starter**, and click **Add custom section**. | Dashboard opens with controls for metric values, descriptions, and dates. | Chromium verified against the local owner fixture. |
| 2 | [Owner Sections](http://localhost:3100/desktop-custom-owner/edit?tab=sections) | `/desktop-custom-owner/edit?tab=sections` | Add an item, enter **42** in **Metric value**, click **Save changes**, reload, and reopen the library. | The draft saves privately and the metric value persists. | Chromium verified the save message and value after reload. |
| 3 | [Dashboard preview](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--dashboard) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--dashboard` | Open the default story at 390px. | Metric cards and their supporting details fit the canvas. | Chromium verified the value and description with no horizontal overflow. |
| 4 | [Newsletter preview](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--newsletter) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--newsletter` | Inspect **Subscribe**. | The link points to the configured external signup page. | Chromium verified the fixture link destination. External signup was outside the fixture. |
| 5 | [Plans preview](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--plans) and [Pricing preview](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--pricing) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--plans`, `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--pricing` | Review the features, prices, and supplied package links. | Cards show the entered details, with links for packages that have a URL. | Chromium verified the features, price, and package link. |
| 6 | [Testimonials preview](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--testimonials) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--testimonials` | Compare the quote, card gaps, and attribution at 1150px and 390px. | Cards have a visible gap and author details have room. | Chromium verified 12–32px gaps across densities and one column on mobile. |
| 7 | [Home header](http://127.0.0.1:6006/?path=/story/ui-layout-header--default) | `/?path=/story/ui-layout-header--default` | At 390px, open **Open navigation**, locate **Plans**, then press Escape. | The menu offers the Plans anchor and closes with Escape. | Chromium verified the anchor and keyboard interaction. |
| 8 | [Sign-in preview](http://127.0.0.1:6006/?path=/story/ui-forms-site-login-login-panel--default) and [Sign-in error](http://127.0.0.1:6006/?path=/story/ui-forms-site-login-login-panel--with-error) | `/?path=/story/ui-forms-site-login-login-panel--default`, `/?path=/story/ui-forms-site-login-login-panel--with-error` | Enter a sample password, toggle **Show password** and **Hide password**, then inspect the error story on mobile. | Visibility switches without losing the value, and the error remains visible on mobile. | Chromium verified both states. Unit coverage exercises failure from the configured session endpoint. |
| 9 | [Owner Sections](http://localhost:3100/desktop-custom-owner/edit?tab=sections) | `/desktop-custom-owner/edit?tab=sections` | Open the URL in a signed-out window or with a different fixture owner. | Signed-out visitors go to sign-in and other owners receive a 404. | Chromium verified the signed-out redirect. The editor route unit suite verifies both cases. |

### Shared homepage and portfolio layouts

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Homepage Hero](http://127.0.0.1:6006/?path=/story/ui-platform-home-section-home-sections--hero) and [Portfolio Hero](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero) | `/?path=/story/ui-platform-home-section-home-sections--hero`, `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--hero` | Open both at 1150px and inspect their heading, links, and visual area. | The homepage shows its preview and example link. The authored Hero shows its own headline and image. | Chromium verified both render paths. |
| 2 | [Portfolio FAQ](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq) and [Portfolio CTA](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--cta) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq`, `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--cta` | At 390px expand **How long does a project take?** and inspect **Send a project brief**. | The answer appears, and the action points to the entered URL. | Chromium verified both interactions. Unit tests also cover the saved CTA List renderer. |
| 3 | [Narrow homepage header](http://127.0.0.1:6006/?path=/story/ui-layout-header--mobile) | `/?path=/story/ui-layout-header--mobile` | At a desktop viewport open **Open navigation** inside the narrow canvas and inspect **Plans**. | The header switches to its menu within the narrow canvas, and Plans points to the pricing section. | Chromium verified menu behavior and overflow. |
| 4 | [Portfolio How To](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--how-to) and [Quickstart](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--quickstart) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--how-to`, `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--quickstart` | Open the stories at 390px and inspect the first step. | Both show a numbered step. Quickstart also displays the command. | Chromium verified the first step and command in the mobile canvas. |
| 5 | [Published designer fixture](http://localhost:3100/library-designer) and [published engineer fixture](http://localhost:3100/library-engineer) | `/library-designer`, `/library-engineer` | Open the designer portfolio at 390px and the engineer portfolio at 1150px. Expand the FAQ and inspect the CTA. | The shared authored blocks render in both layouts without horizontal overflow. | Chromium verified both fixture portfolios. |

### Shared section style review

Run local Storybook on port 6006. Use the Sand palette for the first pass, then switch to Cyan to check the same controls against a second palette. Select 320px and desktop viewports. Story fixtures are sufficient for these checks.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [FAQ](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq` | Tab to the first question, press Enter, and hover it. | Focus is visible, the answer opens, and the disclosure still fits at 320px. | Passed in local Chrome. |
| 2 | [Gallery](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--gallery-grid) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--gallery-grid` | Open **View Atlas interface**, then press Escape. | The thumbnail fits its tile, the lightbox opens, and Escape closes it. | Passed in local Chrome. |
| 3 | [Sortable list](http://127.0.0.1:6006/?path=/story/ui-editors-sortable-list--ready) | `/?path=/story/ui-editors-sortable-list--ready` | Focus **Reorder Hero** and press Down. | **Services** becomes the first item, with its move-up button disabled. | Passed in local Chrome. |
| 4 | [Section library](http://localhost:6006/?path=/story/pageforge-portfolio-section-editors-custom-sections-editor--library) | `/?path=/story/pageforge-portfolio-section-editors-custom-sections-editor--library` | Browse the available sections. | The editor and library fit at phone width. | Not run. |
| 5 | [Loading button](http://localhost:6006/?path=/story/ui-actions-button--loading) | `/?path=/story/ui-actions-button--loading` | Inspect the loading state in dark mode. | The action is disabled and the indicator stays visible. | Not run. |

Return to the [manual testing index](#index).

---

## portfolio-reviews

**Portfolio referral reviews**

**Scope and status.** The original portfolio’s moderation queue lives at `/{username}/review`. Original portfolio referral records share the original queue. The route uses the original portfolio’s existing authorization.

**Prerequisites.** Use a disposable environment with an original portfolio owner and one pending referral. Use a separate signed-out session.

| Step | Clickable URL | Route path | Action | Expected result | Actual result or evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Reviews redirect](http://localhost:3100/reviews) | `/reviews` | Open as the confirmed original portfolio owner. | The link redirects to the current username’s review route. | Covered by the route test. |
| 2 | [Portfolio reviews](http://localhost:3100/yusufyilmz/review) | `/yusufyilmz/review` | Open as the owner, then repeat signed out. | The owner sees pending reviews. The signed-out session goes to login. | Covered with an owner fixture and a denied session in route tests. |
| 3 | [Another portfolio’s URL](http://localhost:3100/someone-else/review) | `/someone-else/review` | Open while signed in as the original owner. | The route returns 404 before loading reviews. | Covered by the route test. |

Return to the [manual testing index](#index).

---

## ui-navigation-review-checks

### Quick Links, Site Header, SearchBar and Profile Menu

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-navigation-quick-links--grid) at `/?path=/story/ui-navigation-quick-links--grid`. Resize from desktop to phone width and tab through the links. **Expected:** The grid reflows and every visible link gets focus in reading order. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-layout-header--all-variants) at `/?path=/story/ui-layout-header--all-variants`. Compare the wide and narrow headers and operate the available menu controls. **Expected:** The wordmark and navigation follow their fixture layout and stay operable. **Manual result:** **Not run**.
3. In [SearchBar](http://localhost:6006/?path=/story/ui-navigation-search-bar--idle), type a query, select Media and activate Clear. Expect the active filter announcement, then an empty input with All selected. Check [compact search](http://localhost:6006/?path=/story/ui-navigation-search-bar--compact) at 375 px for wrapping and result status. The automated reset check passed on 13 December 2026. **Manual result:** **Not run**.
4. [Open the fixture](http://localhost:6006/?path=/story/ui-navigation-profile-menu--all-variants) at `/?path=/story/ui-navigation-profile-menu--all-variants`. Open both menus and compare their identity rows. **Expected:** One row shows the fictional image and the other initials. Identity remains centered. **Manual result:** **Not run**.

## shared-link

Start Storybook with `pnpm storybook`. These stories use sample destinations and require no account.

| Page | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Inline link](http://localhost:6006/?path=/story/ui-src-navigation-link--default) | Tab to Open Studio in light and dark mode. | The link keeps its underline and shows a visible focus outline. | Storybook verified keyboard focus and the route href. Manual appearance review: Not run. |
| [External link](http://localhost:6006/?path=/story/ui-src-navigation-link--external) | Inspect the external arrow and open the documentation link. | The arrow is decorative and the destination opens in a separate tab. | Storybook verified the target and rel attributes. Manual navigation: Not run. |
| [Link variants](http://localhost:6006/?path=/story/ui-src-navigation-link--variants) | Compare inline and standalone styles. Follow Jump to details with Enter. | The link styles inherit text size, and the in-page link points to the details paragraph. | Storybook rendered the variants and passed the accessibility check. Manual navigation: Not run. |

## profile-menu

**Profile dropdown and embedded panel**

**Scope/status:** Signed-in account navigation in the Mystudio header.

**Prerequisites:** Use a local or preview deployment, a confirmed owner account, and a separate portfolio administrator account. Configure the LinkedIn email relay only if testing that menu link.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Home](http://localhost:3100/) | `/` | Open as a guest, then sign in and return to Home. | **Profile menu** appears beside **Appearance controls** after sign-in. | Desktop and mobile Chromium confirmed guest and signed-in visibility. |
| 2 | [Home](http://localhost:3100/) | `/` | Open **Profile menu** with Enter and choose **Job settings**. Reopen it and choose **Applications**. | Each destination opens the matching Job Hunter tab. | Passed in desktop and mobile Chromium with a local fixture owner. |
| 3 | [Job Hunter](http://localhost:3100/studio/jobs) | `/studio/jobs` | Open the menu as an owner, then repeat as a portfolio administrator. | Both accounts see profile, jobs, and billing links. The administrator also sees **Manage portfolios**. | Desktop and mobile Chromium confirmed the permission difference on Home and Manage portfolios. Repeat on Job Hunter **Not run**. |
| 4 | [Studio assistant](http://localhost:3100/studio/chat) | `/studio/chat` | Open **Profile menu**, choose **Sign out**, and confirm. | The session ends and the login page opens. | Not run |

[Browser test coverage](../../apps/devstudio/uitests/e2e/studio/jobs/job-hunter.spec.ts)

### Menu appearance

Run `pnpm storybook` for these fictional accounts. The sign-out action is a stub.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Dropdown](http://localhost:6006/?path=/story/ui-navigation-profile-menu--dropdown) | `/?path=/story/ui-navigation-profile-menu--dropdown` | Open **Profile menu** with Enter. Press Escape, reopen and choose **Sign out**. | The menu shows grouped links, returns focus on Escape and closes on sign-out. | Passed in local Chromium with light, dark and violet themes and the Storybook sign-out stub. |
| 2 | [Signing out](http://localhost:6006/?path=/story/ui-navigation-profile-menu--signing-out) | `/?path=/story/ui-navigation-profile-menu--signing-out` | Check **Signing out…** while the action is pending. | The action is disabled. | Passed in Storybook. |
| 3 | [Embedded panel](http://localhost:6006/?path=/story/ui-navigation-profile-menu--mobile-constrained) | `/?path=/story/ui-navigation-profile-menu--mobile-constrained` | Scroll the destinations in the open panel. | The account actions stay in place. | Passed in local Chromium. |
| 4 | [Desktop](http://localhost:6006/?path=/story/ui-navigation-profile-menu--desktop) and [Mobile](http://localhost:6006/?path=/story/ui-navigation-profile-menu--mobile) | Storybook | Inspect the links and sign-out row, hover a link and press Tab. | Rows have no border or shadow at rest. Group dividers, hover tint and keyboard focus remain visible. | Passed in local Chromium on light desktop and dark mobile. |

Open the signed-in menu with the pointer and keyboard. Check the profile avatar, heading, rounded gradient panel, inset dividers, and highlighted rows in light mode, dark mode and an alternate palette. On a short or narrow screen, scroll the destinations and check that **Sign out** stays visible.

On localhost, the light menu was compared with the deployed dark menu on 5 December 2026. Panel width, corner radius, row height, inset dividers, and the keyboard highlight were verified in Chromium. A fixture-backed run checked 1440, 768 and 375 px in light, dark and pink appearances.

### Editor layout checks

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 5 | [Portfolio editor](http://localhost:3100/desktop-workspace-owner/edit) | `/desktop-workspace-owner/edit` | In dark mode, open Experience, Projects, Education, Skills, Languages, Sections, Section display, Templates, PDF and CV versions. Repeat at a narrow width. | Rows and panels have readable padding and stay inside the workspace. PDF select values are fully visible. | Passed in desktop and mobile Chrome fixtures |
| 6 | [Portfolio editor](http://localhost:3100/desktop-workspace-owner/edit) | `/desktop-workspace-owner/edit` | Choose **Desktop · 1280px** in the draft preview, then narrow the browser. | The preview fits the workspace and still renders at the chosen layout width. | Passed in desktop and mobile Chrome fixtures |

- At [Studio home](http://localhost:3001/) (`/`), open **Profile menu** and choose **My portfolio**. Expect the signed-in owner’s portfolio URL. At phone width, the signed-in header shows the profile and navigation buttons. Manual verification pending.

---

## publication

**Separate draft save, review, publish and withdraw — task 07**

**Scope/status:** Implemented; publication snapshot migration required.

**Prerequisites:** Use a disposable migrated owner/manager and a signed-out browser.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Change name/content and Save changes. Compare the signed-out page and public CV. | Only the private saved draft advances; the previously published snapshots stay unchanged. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select Review publication and inspect both before/after snapshots; Confirm publication. | The reviewed saved revision publishes atomically; dirty drafts cannot be published. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | In a disposable environment, publish from an editor tab whose saved revision is out of date. Replay the publish request signed out and with a forged profile ID. | The request fails with a conflict, validation or authorization error. No public snapshot changes. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Select Withdraw public website and CV, then revisit both public URLs signed out. | Both public outputs become unavailable; private saved work/downloads remain available. | Not run |

### Related evidence and detail

- [e2e/edit/publication.spec.ts](../../apps/devstudio/uitests/e2e/edit/publication.spec.ts)
- [Publication rules](../dev-studio/publication.md#drafts-and-published-snapshots)

Return to the [manual testing index](#index).

---

## skill-validation

Run from the [repository](https://github.com/yusufyilmz/mystudio) root with the pinned Node and pnpm versions, installed dependencies and Git. This is a local CLI workflow with no application route or user account. Run write and failure cases only in disposable fixtures.

| Step | Repository path | Action | Expected result | Actual evidence |
| --- | --- | --- | --- | --- |
| 1 | [Checker](https://github.com/yusufyilmz/mystudio/tree/main/public-packages/devtools/checks) · `public-packages/devtools/checks/check-skills.ts` | Run `pnpm check:skills`. | Skills and agent-read documents are checked once, with a count of both and no network requests. | Passed locally on 2026-12-24: 20 skills, 145 documents, no findings. |
| 2 | [Scripts](https://github.com/yusufyilmz/mystudio/blob/main/package.json) · `package.json` | Run `pnpm --silent check:skills --audit --json` twice on an unchanged tree. | Both outputs are identical JSON with counts, findings and token estimates. | Not run |
| 3 | [Fixtures](https://github.com/yusufyilmz/mystudio/tree/main/public-packages/devtools/checks) · `public-packages/devtools/checks/check-skills.ts` | Run `pnpm --filter @mystudio/devtools test checks/check-skills skills/`. | Invalid entries fail. Preview and a second fix leave files unchanged. Dollar signs, comments, body and CRLF survive. | Passed locally in disposable fixtures. |
| 4 | [Change selection](https://github.com/yusufyilmz/mystudio/blob/main/public-packages/devtools/agents/skills/changes.ts) · `public-packages/devtools/agents/skills/changes.ts` | Run `pnpm --filter @mystudio/devtools test skills/changes`. | Invalid staged content and lost targets fail even with unrelated edits. A valid index passes with invalid unstaged content. | Passed locally in temporary Git repositories. |
| Documents | [Scope](https://github.com/yusufyilmz/mystudio/blob/main/public-packages/devtools/agents/skills/docs.ts) · `public-packages/devtools/agents/skills/docs.ts` | Run `pnpm --filter @mystudio/devtools test agents/skills/docs`. | Dead links, missing helpers, bad formatting and web links with `--external` fail in disposable fixtures. `--affected` checks only related documents. | Passed locally on 2026-12-24. |
| Install | [Installer](https://github.com/yusufyilmz/mystudio/blob/main/public-packages/devtools/agents/skills/install.ts) · `public-packages/devtools/agents/skills/install.ts` | In a disposable folder with a `package.json` and `DESIGN.md`, run `devtools skills install save-tokens`, then `devtools check skills`. Edit the installed entry and run the install again. | The skill and the skills it links to are copied and validate with no findings. The edited skill is kept, the command exits 1 and names `--force`. `references/host.md` is never replaced. | Passed in [fixture tests](../../public-packages/devtools/agents/skills/install.test.ts) on 2026-12-24. |

See the [CLI guide](../../public-packages/devtools/README.md#skills-and-checks) and [manual testing index](#index).

---

## agent-instructions

Run from the [repository](https://github.com/yusufyilmz/mystudio) root with Node from `.nvmrc`, the pinned pnpm version and installed dependencies. The output is [AGENTS.md](../../AGENTS.md). No server or credentials are required.

| Step | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| 1 | Run `pnpm --silent generate:agents-md --dry-run` and compare the preview with the [template](../../public-packages/devtools/agents/instructions/templates/template.hbs) and [rules](../../.agents/rules.yaml). | The ten sections show a nested workspace tree, task-based skill choices, conventions, PR guidance and package README links. No file changes. | Passed locally. |
| 2 | Run `pnpm generate:agents-md` twice, then `pnpm check:agents`. | The second run leaves the guide unchanged. The check passes and the Turbo and Storybook rules remain intact. | Passed locally. |
| 3 | Run `pnpm exec vitest run --project @mystudio/devtools public-packages/devtools/agents/instructions/cli.test.ts`. | Fixtures detect stale output, protect existing instructions and cover npm and pnpm projects. | Passed in [CLI tests](../../public-packages/devtools/agents/instructions/cli.test.ts). |
| 4 | Add a line outside the blocks in `AGENTS.md`, change a line inside one, then run `pnpm generate:agents-md`. | Your outside line stays and the block is restored. Remove your line afterwards. | Passed in CLI fixtures. |
| 5 | Change one end marker to end in `-->>`, then run `pnpm generate:agents-md`. Restore it afterwards. | The run stops with a marker error and the file is unchanged. | Passed in CLI fixtures. |

See [generator usage](../../public-packages/devtools/README.md#agent-instructions) and the [manual testing index](#index).

---

## repository-lookup

Run these local checks from the [repository](https://github.com/yusufyilmz/mystudio) root with Node from `.nvmrc`, the pinned pnpm version and installed dependencies. No web server or credentials are required.

| Step | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| 1 | Run `pnpm --silent lookup Button`. | One JSON document has counts for all seven sources, source locations and matching exports. | Passed locally. |
| 2 | Pass a result ID as the next query. Repeat the original query with `--limit 1` and then its `--cursor`. | A full record and distinct pages are available through the same command. | Passed in CLI fixtures. |
| 3 | Run `pnpm --filter @mystudio/devtools test:lookup`. | Fixture repositories cover missing sources, nested workspaces, symlinks, invalid queries and output budgets. | Passed locally in [CLI tests](../../public-packages/devtools/lookup/repository.test.ts). |
| 4 | Run `pnpm --silent lookup Button --pretty` in a terminal, then add `\| head -3`. | The terminal shows indented, colored JSON. Piped output is indented with no color codes. | Passed locally through a pseudo-terminal and a pipe. |

See [lookup usage](../../public-packages/devtools/README.md#token-bounded-repository-lookup) and the [manual testing index](#index).

---

## repository-verification

**PR preparation, repository verification and CI**

**Scope/status:** Verification commands, catalog generation, affected workspaces, maintenance audits, combined builds and the advisory PR report. Hosted acceptance is pending. The deployment requirements are unchanged.

**Prerequisites:** Use a disposable checkout/worktree of the commit under review with no unrelated edits. Run commands from the repository root using Node from `.nvmrc` (currently v26.13.1), pnpm from `package.json` (currently 12.30.1), and `pnpm install --frozen-lockfile`. Have the comparison base available locally for affected selection, Gitleaks on PATH, registry/network access for vulnerability checks and the documented non-production build environment. Install actionlint for workflow validation. Use GitHub Actions access to a disposable PR or the matching recorded run; never merge, dispatch a main-branch deployment or use production secrets for this checklist. Local CLI steps need no app HTTP route or test account; GitHub URLs and paths identify the source or workflow under review. Substitute the current PR number when checking a different branch.

**Command groups.** From the root, run `pnpm check --list`, `pnpm verify --list` and `pnpm check:health --list`. Match their tasks to [turbo.json](../../turbo.json). `verify` should show the repository checks, security, the secret scan, affected types and affected tests. Run `pnpm exec devtools --help` and `pnpm exec devtools check unused --help` to inspect categories and filters. Check that `--docs` searches for unlinked guides and `--files` reports unused source files. These previews must leave source files and the Git index unchanged.

**PR preparation.** Use a disposable checkout with the toolchain above. These checks do not publish a PR.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Add an unformatted TypeScript file, append a test marker to a generated catalog and run `pnpm pr:prepare` twice. Compare `git diff --cached` before and after. | Biome formats the file, the generator restores the catalog and the second run writes nothing. The index is unchanged. | Local fixture passed. One file formatted and one catalog refreshed. All 27 catalogs passed again on retry. |
| 2 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Leave edits uncommitted and run `pnpm pr:prepare --require-clean`. | Preparation exits nonzero before verification or push and asks for a review and commit. | Local fixture passed with exit code 1. |
| 3 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | With staged work and unrelated unstaged edits, run `pnpm precommit`. Inspect the staged diff and local edits. | Only staged files receive lint-staged fixes. The catalog check reads an isolated index snapshot. | Partial coverage. Snapshot check passed for 27 catalogs with unstaged edits and no staged files. Mixed staging remains **Not run**. |
| 4 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | In a disposable clone with its own bare remote, set `pr.base` to `origin/release` and `pr.verify` to a short script in `repo-cli.json`. Stage a package file and run `pnpm pr:commit-push`. | `precommit` runs first, then the configured script. The commit is named after the package and the branch is pushed to the disposable remote. | **Not run** by hand. [Fixture tests](../../public-packages/devtools/repository/pr/cli.test.ts) with stubbed Git and pnpm passed on 20 December 2026. |
| 5 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm exec devtools pr prepush test typecheck --base main --dry-run`. Repeat with a misspelled script name. | The preview lists `test:affected` and `typecheck:affected` without running them. The misspelled name is reported and nothing runs. | Passed locally on 20 December 2026. |

**Manual result:** **Not run**. Record the branch and exact commit, local toolchain or Actions run URL, tester/date, prerequisite availability, command exit codes and safe log evidence. Follow the [shared result rules](#before-you-start); record failures and blockers rather than marking unexecuted checks as passed. Browser, database, deployment and provider evidence remain separate.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | In a disposable checkout of the reviewed commit, run `pnpm lint` and then `pnpm check`. Compare `git status --short` before and after. | `lint` runs Biome on the working tree. The staged command uses the Git index and checks staged secrets. Use `pnpm verify` for repository checks and typechecking. Both commands report formatting issues without writing fixes. | **Not run** |
| 2 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm verify` after an uncommitted edit to an existing shared workspace source file in the disposable checkout. Inspect the selected Turbo tasks and repeat with a newly added workspace. Restore the fixture edits afterward. | It runs the repository and security checks, typechecks the root and affected workspaces, then runs affected tests. It runs no builds. If local or new files are omitted, record the selection as a failure and run `pnpm test` and `pnpm typecheck`. | **Not run** |
| 3 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm exec vitest run --project @mystudio/devtools public-packages/devtools/checks/check-verify.test.ts`. | Both modes preview their tasks, forward failures and stop at the first failed stage. The command starts from the beginning on retry, accepts `--fresh` and rejects unknown options. | Passed in a local fixture. |
| 4 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | With a passing static baseline in the disposable checkout, temporarily add a failing assertion (`expect(1).toBe(2)`) inside an existing unit test. Run `pnpm verify`. Remove only the fixture assertion and rerun `pnpm verify`. | The first run stops at the failed test step with a nonzero exit and does not report success. The retry starts at step 1. Turbo may reuse valid cached tasks. | **Not run** |
| 5 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm check:skills` in a terminal and `pnpm verify --fresh` with output redirected. Record the task view, phase names and exit status. Use `pnpm build:verify --dry=json` to inspect build dependencies. | The terminal shows Turbo's interactive task view. Redirected output streams logs. The legacy flag is accepted. Static checks, the dependency audit and the staged scan run in parallel. Verification ends after affected tests. The separate build preview shows both builds with shared prerequisites scheduled once. | **Local:** The interactive view listed both skill checks. The latest `pnpm verify` stopped at formatting issues in five UI and CLI files. The separate Mystudio run passed all 353 tests. |
| 6 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm check:ci`, `pnpm check:secrets` and `pnpm exec devtools check lint --strict`. Inspect the security and lint output. Do not stage real secrets. | `check:ci` runs full static checks and the high-severity dependency audit. `check:secrets` scans staged changes using Gitleaks. The strict lint retains the separate warning-as-error Biome and Markdown lint contract. Nonzero exits remain visible. | **Not run** |
| 7 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm check:health --audit` after resolving any baseline failures. | The audit runs package lint, duplication, root and workspace depcheck and unused-dependency checks in parallel. | **Local:** All five checks started. Root depcheck reported unused dependencies and returned exit 255. |
| 8 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | On a disposable checkout with current catalogs, temporarily edit a generated workspace `CATALOG.md` by appending a harmless test marker. Run `pnpm check:catalogs`, `pnpm build`, and `pnpm check:catalogs` again. Then run `pnpm generate:catalogs` followed by `pnpm check:catalogs`. | Both pre-generation catalog checks fail without rewriting the stale file, and the production build does not regenerate it. Explicit generation restores the expected catalog, after which check mode passes. Restore the fixture checkout afterward. | **Not run** |
| 9 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm build:affected` after a known workspace edit, `pnpm build:devstudio`, and `pnpm build:storybook`; compare `pnpm storybook:build`. | Affected builds select relevant tasks and dependencies; the Studio build targets Mystudio; both Storybook commands use the same static build path. Record selected tasks, output and any environment blockers. | **Not run** |
| 10 | [PR changes](https://github.com/yusufyilmz/mystudio/pull/235/files) | `/yusufyilmz/mystudio/pull/235/files` | Run `pnpm checks exports`, `pnpm checks catalogs` and their root equivalents. Run `pnpm check:docs` and `pnpm check:links`. | CLI checks delegate to the canonical root scripts and propagate failures. Documentation formatting, Markdown lint and internal links pass without modifying files. | **Not run** |
| 11 | [CI workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/ci.yml) | `/yusufyilmz/mystudio/actions/workflows/ci.yml` | Open the Actions run for a disposable draft PR containing these workflow changes. Inspect the jobs and PR comments. | Draft PRs run lint, typechecking and unit tests. The combined build, PR report, secret scan, browser and Verify jobs stay skipped. No deployment occurs. | **Not run** |
| 12 | [CI workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/ci.yml) | `/yusufyilmz/mystudio/actions/workflows/ci.yml` | Mark the disposable PR ready for review (do not merge). Inspect the new run and its step logs. | Code quality runs `pnpm check:ci` and Unit tests runs `pnpm test`. The combined build runs `pnpm build:verify` and builds shared dependencies once. Secret Scan checks commit history separately. | **Not run** |
| 13 | [PR health workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/pr-health.yml) | `/yusufyilmz/mystudio/actions/workflows/pr-health.yml` | On a same-repository PR, compare the run summary and comment. Rerun the workflow and check the comment again. | `pnpm check:health --pr` and `pnpm check:health --audit --pr` cover distinct checks. One comment shows both sections and links to the checked commit. The rerun updates that comment. Findings and incomplete checks remain visible without failing the workflow. | **Not run** |
| 14 | [PR checks](https://github.com/yusufyilmz/mystudio/pull/235/checks) | `/yusufyilmz/mystudio/pull/235/checks` | Inspect Verify, Code quality and Studio Playwright for the matching ready PR SHA. Compare a failed required job result with a successful one using an existing failed test run or a disposable PR fixture; do not trigger deployment. | Verify succeeds only when unit tests, production and Storybook all succeed. Code quality and Studio Playwright report separately under the unchanged deployment policy. No PR run deploys Studio. | **Not run** |
| 15 | [CI workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/ci.yml) | `/yusufyilmz/mystudio/actions/workflows/ci.yml` | Run `actionlint` from the repository root with the reviewed workflow files and inspect deployment conditions in `.github/workflows/ci.yml` without dispatching a main-branch run. | Workflow syntax and expressions validate; deployment remains restricted to eligible main-branch runs after Verify and affected-app selection. No deployment or production smoke test is implied. | **Not run** |
| 16 | [PR health workflow](https://github.com/yusufyilmz/mystudio/actions/workflows/pr-health.yml) | `/yusufyilmz/mystudio/actions/workflows/pr-health.yml` | Inspect an existing ready fork or Dependabot PR run. | The report appears in the run summary. The comment step is skipped and the checks run with read-only permissions. | **Not run** |

### Related evidence and detail

- [Command definitions](../../package.json) and [standard checks](../testing.md#standard-checks).
- [Verification runner](../../public-packages/devtools/checks/check-verify.ts), [Turbo task graph](../../turbo.json) and [regression tests](../../public-packages/devtools/checks/check-verify.test.ts).
- [CI / CD](../../.github/workflows/ci.yml), [PR health and quality](../../.github/workflows/pr-health.yml) and [deployment policy](../deployments.md).
- [Testing and verification](../testing.md) and [catalog generation](#catalog-generation).

Automated and hosted evidence: **Not run** in the documentation update. A passing GitHub Verify job is not evidence that the maintenance, manual, browser, database or production checks passed. Record the actual job conclusions separately.

Return to the [manual testing index](#index).

---

## responsive-preview

**Private responsive preview — task 11**

**Scope/status:** Implemented.

**Prerequisites:** Use a profile with public/private projects, hidden sections and long text.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Expand Preview your draft and choose Mobile, Tablet and Desktop. | The preview uses the requested 375/768/1280px canvas; wide canvases scroll inside the editor. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Change a title, layout, order and website field choices without saving. | The real renderers show the current permitted draft content; hidden sections/private projects stay excluded. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try external links, downloads and forms inside the preview. | External actions are disabled; previewing does not save, publish or expose a draft URL. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Close and reopen the preview; check it from another account's session. | The current draft returns locally; unauthorized users cannot access the owner editor/preview. | Not run |

### Related evidence and detail

- [e2e/edit/responsive-preview.spec.ts](../../apps/devstudio/uitests/e2e/edit/responsive-preview.spec.ts)

Return to the [manual testing index](#index).

---

## revision-history

**Private saved revision history — task 10**

**Scope/status:** Implemented; history migration required.

**Prerequisites:** Use an owner/manager with several saved fictional revisions, plus another account.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open Revision history, choose a listed revision and Inspect revision. | Timestamp and before/after data are reviewable; inspection does not mutate the draft. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Change the draft or saved revision after inspection, then try restoring the earlier review. | Stale restoration is blocked until inspection is repeated. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Inspect again and Restore reviewed revision to draft. | Earlier work enters the local draft only; there is no save or publication request. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Open the editor signed out and from another account. In a disposable migrated environment, request missing, expired and incompatible revisions. | Each account sees only its own workspace history, and unusable revisions fail safely. At most 20 entries are readable within the 90-day window. | Not run |
| 5 | [Open the Revision history story](http://localhost:6006/?path=/story/pageforge-portfolio-revision-history--default) | `/?path=/story/pageforge-portfolio-revision-history--default` | Compare Saved revision history with its description at desktop and phone widths, then toggle light and dark mode. | The title is larger and bolder than the body text and inherits the active theme colors. | Local Chromium: 32px desktop and 24px mobile heading, 16px body. White palette verified in both modes. |

### Related evidence and detail

- [e2e/edit/revision-history.spec.ts](../../apps/devstudio/uitests/e2e/edit/revision-history.spec.ts)
- [Revision history rules](../dev-studio/publication.md#revision-history)

Return to the [manual testing index](#index).

---

## route-colocation

**App route colocation — manual testing**

**Scope/status:** Home, reviews, portfolio, platform and chat feature folders are removed. Route files stay in `app/` as `page`, `route`, `layout`, and `actions`. Bindings live in `services/<domain>`, with tests beside them. Shared domain and UI logic remains in its owning package.

**Prerequisites:** Matching local/preview build, disposable confirmed owner and fictional profiles. Use test provider/database configuration only for signed-in mutations; public example rendering needs no real owner data. Existing authorization, origin checks, revision conflicts, publication/privacy boundaries and caching semantics must remain intact.

**Manual result:** Not run. Automated checks and local smoke evidence are recorded separately.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Homepage](http://localhost:3001/) | `/` | Open signed out, inspect create/example links, open an example and return. | Homepage composition, profile theme isolation and public links remain available after route colocation. | Not run |
| 2 | [Example](http://localhost:3001/p/examples/avery-morgan) | `/p/examples/avery-morgan` | Open the fictional example and its PDF link. | The correct example and CV render; no private owner fallback occurs. | Not run |
| 3 | [Editor](http://localhost:3001/test-owner/edit) | `/test-owner/edit` | With a disposable owner, save a draft, review pending testimonials and exercise a stale revision in fixtures. | Session/origin checks and revision conflict handling are retained; saves do not publish implicitly. | Not run |
| 4 | [Reviews](http://localhost:3001/test-owner/review) | `/test-owner/review` | Visit as the owner, a different owner and signed out. | Only the authorized portfolio queue is readable. Unauthorized visitors are rejected before data access. | Not run |
| 5 | [Visitor chat](http://localhost:3001/test-owner/chat) | `/test-owner/chat` | Use a published fictional profile and stubbed provider, then try a private/ineligible profile. | Environment-bound access, publication checks and quotas retain their behavior; private chat context is not exposed. | Not run |

Run `pnpm typecheck`, `pnpm test` and `pnpm build:devstudio`. The moved route/helper tests cover the bindings without live mutations. Browser and deployed verification remain distinct from unit/build results. The root site module is `services/site/get-site.ts`; profile/session helpers are in `services/pageforge/portfolio`, and shared publication bindings are in `services/publication`.

### Automated evidence

Verified locally on 2026-11-07: 677 unit tests passed across 191 files; all 14 workspace type-check tasks and the Studio production build passed. The review action retains an explicit server-action boundary. After the final public-import cleanup, the five homepage-binding tests also passed.

A Playwright smoke check against the local production build on port 3161 returned HTTP 200 for `/` and `/p/examples/avery-morgan`, with no browser runtime errors or failed local requests. The fictional profile name rendered. Homepage navigation passed at document readiness after an initial network-idle timeout. This does not verify the authenticated mutation checklist or deployed behavior. The temporary server was stopped.

---

## scheduled-publication

**Reviewed scheduled publication — task 16**

**Scope/status:** Implemented checkpoint in draft PR #86. Production rollout is tracked in the [rollout record](../evidence/2026-11-04-publication-rollout.md). Production execution is not verified. Password protection remains separate and unfinished.

**Prerequisites:** Disposable owner and manager accounts; apply the publication, alias, unlisted and `20261104090000_scheduled_publication.sql` migrations to a disposable database. Configure a recurring worker as described below. Use the [shared setup and result rules](#before-you-start) and replace `test-owner`, `PROFILE_ID` and the hostname with your test records and preview. Editor tabs use their parent editor route.

**Manual result:** Not run. Record environment, commit, tester/date and evidence per step. Local fixture browser checks simulate a due time; they do not prove a real hosted scheduler is running.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save a fictional draft. Select Review publication; inspect website and public CV changes. | Dirty or stale drafts cannot be scheduled; the reviewed revision is identified. | Not run |
| 2 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Enter a future publication date/time, check the displayed timezone and exact UTC instant, and select Confirm scheduled publication. | Both reviewed snapshots are frozen privately. A pending status appears; existing public content stays unchanged. | Not run |
| 3 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Change the name or title and save again without publishing. Reload. | The pending schedule still identifies the original revision. Later edits remain private. | Not run |
| 4 | [Worker endpoint](https://mydevstudio.vercel.app/api/cron/publications) | `/api/cron/publications` | After the due time, invoke the configured worker with the server-only authorization header. Invoke it again. Do not put credentials in a URL or screenshot. | First successful execution publishes once; repeats do not republish the job. No private document is returned. | Not run |
| 5 | [Published page](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Open signed out after execution; also download the named CV. | The scheduled reviewed revision appears, rather than the later draft. Both outputs update together. | Not run |
| 6 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Refresh schedule status, review again, schedule a new revision, then replace it with another time. Cancel the pending schedule. | Completed/cancelled status is visible. Only the latest pending schedule can execute; cancelling an old identifier cannot cancel its replacement. | Not run |
| 7 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Schedule again, then immediately publish or withdraw. Try an outdated editor revision. | Immediate publication/withdrawal cancels pending schedules; stale scheduling gets a conflict and requires fresh review. | Not run |
| 8 | [Managed editor](https://mydevstudio.vercel.app/studio/portfolios/PROFILE_ID) | `/studio/portfolios/PROFILE_ID` | Schedule a managed profile, transfer it, and retry as the former manager. In a disposable database also revoke administrator membership before execution. | Transfer cancels pending schedules. Former managers cannot view or change schedules. Revoked management access prevents execution. | Not run |
| 9 | [Worker endpoint](https://mydevstudio.vercel.app/api/cron/publications) | `/api/cron/publications` | Request signed out without a secret; test a forged secret. Simulate storage failure only in a disposable environment. | Unauthorized calls are denied. Storage failure is retryable; atomic rollback prevents a partial website/CV publication. | Not run |
| 10 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Refresh after a failed job. Correct the username/access issue, review the current draft, and create a replacement schedule. Test a nonexistent daylight-saving local time and inspect a repeated-hour UTC instant. | Failures show a safe recovery message. A new reviewed job is required. Invalid clock gaps cannot be silently shifted; the exact selected instant is visible. | Not run |

### Configuration and execution

The prepared migration depends on the publication snapshot function. It creates private schedule storage, owner/current-manager RPCs and a worker RPC restricted to `service_role`. It is not applied to production by this PR. Public and unlisted snapshots are supported; unsupported protected modes are rejected.

The app checks these settings before accepting new schedules; the native database worker itself does not send HTTP requests or store either key. Set **server-only** `SUPABASE_SERVICE_ROLE_KEY` and `CRON_SECRET` (a random value of at least 32 characters), alongside the existing public Supabase URL. Never prefix either secret with `NEXT_PUBLIC_`. Schedule creation fails closed when these settings are absent. Status/cancellation remain available to authorized owners. The service role is used only by the worker, never by editor requests.

The preferred setup is `20261104093457_enable_publication_cron.sql`, which enables Supabase Cron and runs `public.execute_portfolio_schedules()` every minute inside Postgres. It requires the scheduling migration first and stores no HTTP credentials in the cron command. The job is named `mystudio-publication-worker`; inspect its runs in the Supabase Cron dashboard. Ordinary app roles cannot read or manage the cron schema. See the official [Supabase Cron guide](https://supabase.com/docs/guides/cron).

As an alternative, configure an authenticated recurring `GET /api/cron/publications` using `Authorization: Bearer <CRON_SECRET>`. Vercel automatically sends this header to configured cron jobs. For a minute-level Vercel scheduler, add the following to the app's `vercel.json` during rollout after checking the plan supports this frequency, or configure an equivalent external scheduler:

```json
{
  "crons": [{ "path": "/api/cron/publications", "schedule": "* * * * *" }]
}
```

The repository cron migration must be applied to activate the native database worker. Do not enable both scheduler transports. Vercel Hobby permits daily jobs; use a plan supporting minute-level jobs or an external scheduler for timely publication. Frequency and timing limitations are documented in [Vercel usage and pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing). Secret authentication, concurrent/duplicate invocation behavior and retry limitations are documented in [Managing Cron Jobs](https://vercel.com/docs/cron-jobs/manage-cron-jobs).

Execution processes up to 50 due jobs per invocation, never before their due time. Jobs may run late if the scheduler is delayed, a profile is locked or the batch is full. Transaction failures return 503 and leave pending jobs safe to retry; the next recurring call retries them. The native job runs again the next minute; Vercel does not automatically retry a failed HTTP invocation. Per-job authorization, namespace or publication errors roll back both outputs and mark that job failed. Refresh status, correct the issue and review/create a new schedule. Cancellation/replacement/manual publication use the same profile lock as execution. A cancellation that loses to an already committed execution cannot undo that publication; inspect status and explicitly withdraw if needed.

Ownership/management changes cancel pending jobs, even if the old identity is later restored. Workers recheck the current manager membership. Completed, cancelled and failed snapshots expire after 90 days when the worker runs; the editor shows the latest ten records. Account deletion cascades to schedules. The scheduled username is part of the frozen snapshot, but an unpublished draft-only name is not reserved: a later conflicting claim causes a visible failed job rather than replacing another portfolio.

### Automated evidence

- [Worker authorization and safe failure checks](../../apps/devstudio/src/app/api/cron/publications/route.test.ts)
- [Desktop/mobile review, DST, draft preservation, execution and cancellation](../../apps/devstudio/uitests/e2e/edit/scheduled-publication.spec.ts)

Return to the [manual testing index](#index).

---

## section-navigation

**Page section rail and hover previews**

**Scope/status:** Implemented where the page has navigable sections.

**Prerequisites:** Use a long page on desktop and mobile.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Locate Page sections and hover or focus a marker. | A readable section label/preview appears and can be reached by keyboard. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/) | `/` | Activate a marker, then scroll through several sections. | Navigation jumps to that section and the active marker follows its location. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/) | `/` | Repeat with keyboard and reduced motion enabled. | Focus remains usable, motion preferences are respected and the rail does not cause horizontal overflow. | Not run |

### Related evidence and detail

- [e2e/home/section-navigator.spec.ts](../../apps/devstudio/uitests/e2e/home/section-navigator.spec.ts)

Return to the [manual testing index](#index).

---

## section-templates

**Private section templates and reviewed JSON import/export**

**Scope/status:** Implemented; template storage must be migrated.

**Prerequisites:** Use fictional content and keep a separate original export.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | In Templates, name a preset and select Save section template; reload the library. | The account-private template is retained independently of portfolio saving. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Export sections JSON with authored content unchecked, then explicitly include authored content/media/bindings and export again. | The configuration-only export excludes authored data; the explicit export includes the chosen content. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Review a saved preset or import valid section/PageForge JSON; inspect the review before Apply to draft. | Only the reviewed section changes enter the draft; no identity, ownership, username or publication change occurs. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Try malformed JSON and a replacement import, then cancel before applying. | Validation/cancellation preserves the existing draft; confirmed imports use fresh identities. | Not run |

### Related evidence and detail

- [e2e/edit/section-library.spec.ts](../../apps/devstudio/uitests/e2e/edit/section-library.spec.ts)

Return to the [manual testing index](#index).

---

## seo

**Published branding, metadata and private/missing responses**

**Scope/status:** Implemented.

**Prerequisites:** Set the disposable preview canonical origin correctly.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Inspect title, description, canonical link, Open Graph, locale and structured data. | They derive from permitted published identity and the platform URL, not an external personal website. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/icon.svg) | `/test-owner/icon.svg` | Open the icon and share.png; check name/initials, role, accent and the share image dimensions. | Branding matches the published profile; share image is 1200×630 and does not fetch arbitrary profile media. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/missing-portfolio/share.png) | `/missing-portfolio/share.png` | Repeat page/asset requests for private and missing usernames, including while signed in. | No private content or fallback person appears. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/sitemap.xml) | `/sitemap.xml` | Compare published, withdrawn and unlisted records; inspect robots.txt as well. | Only currently discoverable profiles are listed; crawler rules do not replace server authorization. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Compare the head of `/tr` with `/`, then open `/login`. | Each home language names itself as canonical and lists `en`, `tr` and `x-default`; `/login` claims no canonical URL; the sitemap holds both homes. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/llms.txt) | `/llms.txt` | Compare with the sitemap, including a withdrawn and an unlisted record. | Plain text listing the same public pages, sites and portfolios and nothing else. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/test-owner) | `/:handle`, `/:handle/:collection/:entry` | Validate a published site page, collection list and entry with the schema.org validator. | A website node plus a page, collection or post node; pages below home carry a breadcrumb trail. | Not run |

### Related evidence and detail

- [e2e/portfolio/seo.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/seo.spec.ts)
- [e2e/home/seo.spec.ts](../../apps/devstudio/uitests/e2e/home/seo.spec.ts)

Return to the [manual testing index](#index).

---

## ui-actions-review-checks

### Destructive buttons and compact CTA sizing

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-actions-button--variants) at `/?path=/story/ui-actions-button--variants`. Compare the destructive button in Light, Dark and Copper. **Expected:** The fill and label resolve from the active semantic theme, with readable contrast in the default Light and Dark examples. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-blocks-cta-block--compact) at `/?path=/story/ui-blocks-cta-block--compact`. Keep the compact CTA at 343 px and resize the outer viewport above and below 640 px. **Expected:** The standard compact CTA keeps 24 px padding at both widths and the action rail stays 293 px wide when the container is 343 px. **Manual result:** **Not run**.

## shared-buttons

**Shared buttons**

Run `pnpm --filter storybook-app storybook` from the repository root. Use the Storybook fixtures with no account or external service required.

`@mystudio/ui/button` provides the shared button and its named presets. Use `loading` for the pending label and spinner, `fullWidth` for the available width, and `colorScheme` with the default, outline, secondary or ghost variant. When a slotted action starts loading, the shared button renders a disabled pending control until the original child can be used again.

| Story | Action | Expected result | Manual evidence |
| --- | --- | --- | --- |
| [Button](http://127.0.0.1:6006/?path=/story/ui-actions-button--variants) | Focus the outline button, then open the Loading and Semantic And Full Width stories. | The outline has a visible keyboard focus ring. Loading shows an inactive control with a spinner. The danger action fills the fixture container. | Not run |
| [Action Button](http://127.0.0.1:6006/?path=/story/ui-actions-button--expressive-link) | Activate Link, then open Loading Link and attempt activation. | Link targets the fixture fragment. The pending link has no destination and does not activate. | Not run |
| [Loading button](http://localhost:6006/?path=/story/ui-actions-button--loading) | Try to activate the loading control. | The pending action cannot run twice. | Not run. |
| [Icon button](http://localhost:6006/?path=/story/ui-actions-button--icon-control) | Tab to the icon and inspect its accessible name. | The action has a name and a visible focus ring. | Not run. |

---

## shared-environment

**Shared environment validation**

**Scope/status:** Studio and shared consumers read settings from `@internal/config/env`. App entry points validate at load time. Mystudio requires Redis on Vercel Preview and Production. Fitness OS can run without Redis when its AI features are unused.

**Prerequisites:** A local workspace or Vercel preview, and disposable provider credentials when testing configured integrations. Keep actual values in ignored environment files or the deployment settings.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Mystudio home](http://localhost:3001/) | `/` | Start Mystudio locally with blank Redis values and open Home. | Home loads with the optional integration unavailable. | Not run |
| 2 | [Job Hunter](http://localhost:3001/studio/jobs) | `/studio/jobs` | Simulate a Preview build with `VERCEL_ENV=preview` and blank Redis values. | The build fails and names the missing Redis settings. | Not run |
| 3 | [Fitness OS](http://localhost:3002/) | `/` | Run Fitness OS with optional AI credentials unset. | The app loads and AI routes report unavailable when invoked. | Not run |

Browser code receives explicitly mapped public settings. Server credentials remain restricted by T3 Env. Storybook retains build-time overrides for its local public URLs. Schema validation checks configuration shape. A provider connection check verifies live access separately.

---

## shared-footer

**Shared public footer**

The homepage, published portfolios, and PageForge sites use the same footer. The platform homepage supplies its own link groups and localized text. Portfolio footer changes follow the draft and publish workflow. PageForge uses the footer text and navigation from Site settings.

| Step | Page | Action | Expected result |
| --- | --- | --- | --- |
| 1 | [Homepage](http://localhost:3001/) and [Turkish homepage](http://localhost:3001/tr) | Scroll to the footer at 1440, 768 and 375 px in light, dark and an alternate accent. Tab through the links. | Link groups, brand and copyright fit the width. The keyboard focus is visible. Turkish section links stay on the Turkish homepage. |
| 2 | [Portfolio](http://localhost:3001/yusufyilmz) | Inspect the footer at the same widths. Test the brand link and external links. | The footer displays the portfolio owner’s name, footer text and links. The Mystudio attribution sits in its own area. |
| 3 | Disposable portfolio owner’s editor | Open **Layout**, edit **Footer text**, add a link, and save the draft. Reload the editor and use Preview. Publish to the test portfolio when ready. | The draft retains the text and link. The public portfolio displays them after publishing. The CV is unaffected. |
| 4 | Disposable PageForge site | Open **Site settings**, enter footer text, and save. Preview a page and publish the site. | Preview and published pages share the saved text and site links. |

| Component preview | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [Saved portfolio footer](http://127.0.0.1:6006/?path=/story/ui-layout-footer--saved-portfolio) | Start Storybook, open the fictional portfolio example, and tab through the footer. Compare the layout with [desktop and mobile variants](http://127.0.0.1:6006/?path=/story/ui-layout-footer--all-variants). | Work points to the page section, Design notes opens in a new tab, GitHub is hidden, and the Mystudio invitation links to sign-in. Mobile keeps the settings above the copyright. | Six Storybook stories passed, including the saved link and invitation assertions. Mobile order passed in Vitest. Manual comparison: Not run. |

Return to the [manual testing index](#index).

---

## shared-tooling

**CLI safety, Changesets verification, npm releases and workspace cleanup**

This section covers the [development commands](../../public-packages/devtools/README.md) and [shared test tools](../../public-packages/devtools/testing/README.md), including cleanup of generated files.

### Prerequisites

Use repository Node/pnpm versions and run `pnpm install --frozen-lockfile`. Run commands at the repository root. Feature-specific tests remain colocated; shared fixtures and mocks live in `public-packages/devtools/testing`. Local checks need no account credentials. For release checks, use a disposable checkout with current Git history. Hosted runs require the [GitHub and npm setup](../deployments.md#before-an-automated-release).

### Steps

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Local login](http://localhost:3001/login) | `/login` | Run pnpm dev:setup twice, then start the app and open login. | Environment setup still preserves an existing file after relocation. | Browser not run |
| 2 | [Storybook](http://localhost:6006) | `/` | Start Storybook and open a portfolio story that uses shared fixtures. | Shared frame, palette and fixture aliases resolve. | Not run |
| 3 | [Local login](http://localhost:3001/login) | `/login` | Run pnpm test and pnpm check:exports; open login signed out. | Tests resolve relocated setup/mocks; exports are valid; normal login remains available. | Browser not run; see PR for command evidence |
| 4 | [Local login](http://localhost:3001/login) | `/login` | Run pnpm exec turbo run build --dry=json and rerun pnpm dev:setup with an existing local file. | Build graph resolves CLI dependency without cycles; local configuration persists. | See PR for command evidence |
| 5 | [Repository](https://github.com/yusufyilmz/mystudio) | `/` (local CLI) | After a build and test run, add `--dry-run` to `pnpm clean`, `pnpm clean:artifacts`, `pnpm clean:cache` and `pnpm clean:all`. | Each lists only its own paths: builds, test output, caches, then all three. Nothing is deleted. | Previews on a checkout without a fresh build listed 2, 0, 25 and 27 paths. After a build: Not run |
| 6 | [Repository](https://github.com/yusufyilmz/mystudio) | `/` (local CLI) | In a disposable checkout, stop dev servers and run `pnpm clean:all` twice. | The first run removes the listed artifacts and the second finds none. Dependencies, settings and screenshot baselines remain. | Passed in a temporary test fixture. Manual checkout cleanup not run. |
| 7 | [Package workflow](../../.github/workflows/publish.yml) | Local CLI | Run `pnpm test:publish` with a populated store or registry access. | All three archives pass checksum and consumer checks. CLI commands and presets work. Services expose portable HTTP helpers and optional providers. UI component and CSS imports resolve. | Passed for devtools, services and UI. |
| 8 | [CI reports](../../public-packages/devtools/README.md#ci-reports) | Local CLI | From a directory with Playwright results and PNG baselines, run `pnpm exec devtools ci playwright-summary "Browser" results.json` and `pnpm exec devtools ci visual-report results.json screenshots/`. Open `visual-report.html`. | The Markdown counts match the JSON. The HTML embeds the baselines and any differences. | Not run |
| 9 | [Link diagnostics](../../public-packages/devtools/checks/links/check.test.ts) | Local CLI | Run `pnpm exec vitest run --project @mystudio/devtools public-packages/devtools/checks/links/check.test.ts`. | Mocked failures identify the file, line and host without printing private URL values or provider errors. | Passed locally |
| 10 | [Worktree scans](../../public-packages/devtools/shared/secret-scan.test.ts) | Local CLI | Run `pnpm exec vitest run --project @mystudio/devtools public-packages/devtools/shared/secret-scan.test.ts`. | An unreadable path gives exit code 2, the scan continues and no clean result is reported. | Passed locally |
| 11 | [Changesets configuration](../../.changeset/config.json) | Local CLI | In the disposable checkout, run `pnpm changeset`, choose a UI patch, write a note and run `pnpm changeset:status`. | The preview includes UI and any earlier pending notes. Apps and internal libraries stay out of the release. | CLI preview passed for devtools. Interactive entry **Not run**. |
| 12 | [Release workflow](../../.github/workflows/publish.yml) | Local CLI | From a disposable branch with a pending note on `origin/main`, run `pnpm changeset:version`, then `node public-packages/devtools/mystudio/pack/release.mjs --check-version "$(git rev-parse origin/main)"`. | The note becomes a changelog entry. Only the named public package gets a higher version and appears after `releases=`. A version edit without a consumed note returns an empty list. | Passed in a [UI patch fixture](../../public-packages/devtools/mystudio/ci/workflows.test.ts) and a devtools release rehearsal. |
| 13 | [Changeset coverage](../../public-packages/devtools/mystudio/ci/verify-changeset.ts) | Local CLI | In a clean disposable checkout edit a UI component. Run `pnpm verify:changeset`, add a note for services only, then add a UI patch note and rerun. | The first two runs name the missing UI changeset. The last succeeds. All notes and manifests stay intact. | Passed in [Git fixtures](../../public-packages/devtools/mystudio/ci/verify-changeset.test.ts). |
| 14 | [Public package boundaries](../../turbo.json) | Local CLI | Run `pnpm check:boundaries` and `pnpm build:public`. In a disposable checkout, import a private workspace in UI and repeat the boundary check. | All three public packages compile and the forbidden import fails. | Build and boundary checks passed. Turbo rejected the private dependency in a two-package fixture. |
| 15 | [Release PRs](https://github.com/yusufyilmz/mystudio/pulls) | `/yusufyilmz/mystudio/pulls` | Merge an approved feature PR with a changeset. Inspect the bot's release PR and its Checks tab. | The bot updates one release PR with versions and changelogs. No PR checks need approval. The feature merge and review approval publish nothing. | **Not run** |
| 16 | [Package workflow runs](https://github.com/yusufyilmz/mystudio/actions/workflows/publish.yml) | `/yusufyilmz/mystudio/actions/workflows/publish.yml` | When authorized to release, merge the bot PR into `main`. Compare the workflow commit and npm integrity with the merged commit and validated archives. | Only packages with consumed notes and increased versions publish automatically. A retry skips identical versions and stops on conflicting bytes. Closed, unmerged or forked PRs cannot publish. | The local merge check selected release PR #274 and skipped feature PR #273. Local [release tests](../../public-packages/devtools/mystudio/pack/release.node-test.mjs) passed. Hosted merge and retry **Not run**. |
| 17 | [Local release](../../public-packages/devtools/mystudio/publish/force.ts) | Local CLI | Run `pnpm devtools publish --force --dry-run` with and without pending notes. | Preview version bumps or missing releases without editing files, committing, tagging or uploading. | Previewed three missing versions. Pending notes and publishing covered by [simulated tests](../../public-packages/devtools/mystudio/publish/force.test.ts). Live publication **Not run**. |

Package and component generators use `public-packages/devtools/generators/config.ts`. CV generation uses `public-packages/devtools/mystudio/generators/cv.ts`. Library configs import `@mystudio/devtools/tsdown` and extend [shared TypeScript presets](../../public-packages/devtools/README.md#shared-presets). These tooling changes do not change owner, other-user or signed-out access policy; login-specific checks remain in the [local development guide](#local-development).

### Repository type and unit checks

Run `pnpm typecheck` to check the root test/tooling TypeScript project and then all workspace packages. Shared libraries use bundler module resolution to match their tsdown build and source exports. Root test aliases are derived from current package export maps, including wildcard entry points; they do not refer to removed services/cache packages.

Run `pnpm test` for the complete unit project. Tests use local fixtures and mocked services; this does not verify deployed integrations. The CV generator tests mock public profile reads and PDF output. They verify that default/named profile requests select the published CV surface, missing/private named CVs cannot fall back to another owner, the current template path is used, and existing output files are preserved.

The [configured host](../../repo-cli.json) resolves the CV generator’s `@internal/lib` and `@internal/assistant` dependencies. The reusable `@mystudio/devtools` package has no workspace dependencies.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 5 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` (repository context; CLI has no HTTP route) | Run `pnpm typecheck` followed by `pnpm test` from the repository root using the versions in [`.nvmrc`](../../.nvmrc) and [`package.json`](../../package.json). | Root and workspace type checks pass; the full unit suite runs without a removed-package startup error. | Not run manually; automated evidence below. |
| 6 | [Repository](https://github.com/yusufyilmz/mystudio) | `/yusufyilmz/mystudio` | Run `pnpm exec vitest run --project @mystudio/devtools public-packages/devtools/mystudio/generators/cv.test.ts`. | Published CV selection, missing/private CV rejection and existing-output protection pass using mocked fixtures. No database or real PDF file is written. | Not run manually; automated evidence below. |

Browser, provider and deployed verification remain outside these local tooling checks. Do not run `pnpm cv:generate` against production records to reproduce the regression tests.

Local automated evidence on 2026-11-07 in the primary checkout: `pnpm typecheck` passed the root project and all 15 workspace typecheck tasks. `pnpm test` passed 658 tests across 187 files, including the three CV generator regression tests. Targeted lint, package export validation and documentation lint passed for these tooling changes. Browser/provider checks remain not run.

---

## storybook-title-rewriting

The title rewrite command scans stories across the workspace. Use the repository Node and pnpm versions with dependencies installed. Use disposable story files for the write check.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [CLI usage](../../public-packages/devtools/README.md#storybook-titles) | Local CLI | From the root, run `pnpm storybook:tools rewrite-titles --dry-run`. | The summary includes stories under apps, packages, and tools. Files remain unchanged. | Local dry run checked 524 CSF files. |
| 2 | [CLI usage](../../public-packages/devtools/README.md#storybook-titles) | Local CLI | In a disposable checkout, add a `.stories.jsx` file under `packages/` and a `.stories.js` file under `public-packages/` with old titles. Run `pnpm storybook:tools rewrite-titles --cwd /absolute/path/to/a/workspace/package`. | Both titles follow their paths. Stories in generated folders are skipped. | Not run manually. Covered by the CLI regression test. |

---

## figma-ui-library-reconciliation

Open the Actions, Cards, Forms, and Layout stories in local Storybook at `http://127.0.0.1:6021`. Use the default theme, dark mode and one alternate palette. Check narrow and wide canvases.

- **Actions.** Tab to the scroll controls and the toggle group. Check arrow-key selection, disabled selection, reduced-motion scrolling, and the touch hit area. Compare standard and landing CTA appearances.
- **Cards.** Open Catalog Item Card, Metric Card, and the Card variant matrix. Check selected and unavailable catalog items, portrait and landscape previews, trend direction, compact metrics, and ghost and outline surfaces.
- **Forms.** Change a product option with the keyboard and submit its native form. Verify disabled and unavailable options. Compare standard and comfortable Input, labeled TextField, and empty, filled, focused, and invalid OTP cells.
- **Layout.** Inspect compact List, Scroll Area, both Resizable track orientations, Static Paper, and Page Header with and without a title. Resize a pane with the keyboard. In Background, combine image, pattern, overlay, and effect.

## shared-typography-headings

Start local Storybook with `pnpm storybook`. Use the fixture copy in Light and Dark at phone and desktop widths. Check current Typography evidence by [master ID](../../DESIGN.md#look-up-a-record).

1. Open [Approved typography roles](http://127.0.0.1:6006/?path=/story/ui-typography-typography--all-roles) at `/?path=/story/ui-typography-typography--all-roles`. Compare heading weights, code and overline. Expect the visual h4 sample to expose heading level 2. Manual result **Not run**.
2. Open [Responsive section headings](http://127.0.0.1:6006/?path=/story/ui-sections-section-heading--responsive-compositions) at `/?path=/story/ui-sections-section-heading--responsive-compositions`. Resize from phone to desktop and inspect the library-stat example. Expect its stat and accent to wrap with the title. Manual result **Not run**.
3. Open [Page heading roles](http://127.0.0.1:6006/?path=/story/ui-typography-page-heading--approved-roles) at `/?path=/story/ui-typography-page-heading--approved-roles`. Inspect the Off and Centered Page examples at a phone width. Expect Off to retain breadcrumb and actions and Centered Page to center its action row. Manual result **Not run**.

## ui-forms-review-checks

### Themed form error copy

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-forms-text-field--all-variants) at `/?path=/story/ui-forms-text-field--all-variants`. Compare the invalid TextField in Light, Dark and Copper. Inspect the error copy, required marker and invalid border. **Expected:** Error copy and required markers follow the scoped destructive text token. The invalid border follows the destructive border color. **Manual result:** **Not run**.

## forms-library-implementation

Start `pnpm storybook` locally. Use the fictional story data and switch between light, dark and Copper Light. Use Platform Dark for sign-in and the selected-file example. Review at phone and wider viewport sizes. Check current Forms evidence by [master ID](../../DESIGN.md#look-up-a-record). Manual replay remains **Not run**.

1. In [Input](http://127.0.0.1:6006/?path=/story/ui-forms-input--all-variants) and [Textarea](http://127.0.0.1:6006/?path=/story/ui-forms-textarea--all-variants), use `/?path=/story/ui-forms-input--all-variants` and `/?path=/story/ui-forms-textarea--all-variants`. Tab through both sizes, edit the long input value and add a line to the textarea. Expect a visible focus ring, editable single-line input and a growing textarea. Manual result **Not run**.
2. In [Form](http://127.0.0.1:6006/?path=/story/ui-forms-form--all-variants) at `/?path=/story/ui-forms-form--all-variants`, enter a fictional name and activate **Save changes**. Expect the submitted name in the output and the action below the field. Manual result **Not run**.
3. In [Tabs](http://127.0.0.1:6006/?path=/story/ui-navigation-tabs--long-label) at `/?path=/story/ui-navigation-tabs--long-label`, focus **Account** and press Right Arrow. Expect the Security panel to activate and the long Turkish tab label to keep its full accessible name. Manual result **Not run**.
4. In [SettingsRow](http://127.0.0.1:6006/?path=/story/ui-forms-settings-row--switch-off) at `/?path=/story/ui-forms-settings-row--switch-off`, tab to the switch and press Space. Expect the switch to change state with the Turkish copy wrapped beside it. Manual result **Not run**.
5. In [FileUpload](http://127.0.0.1:6006/?path=/story/ui-forms-file-upload--interaction) at `/?path=/story/ui-forms-file-upload--interaction`, choose a fictional text file and activate **Reset**. Expect the filename to appear, then clear along with the native form field. Manual result **Not run**.
6. In [Site Login](http://127.0.0.1:6006/?path=/story/ui-forms-site-login-login-panel--default&globals=theme:platform;brand:default;mode:dark) at `/?path=/story/ui-forms-site-login-login-panel--default`, use the password visibility button, then locate the policy and return links with the keyboard. Expect the password to alternate between hidden and visible and the links to have usable focus. Manual result **Not run**. Real provider sign-in and account changes were outside the fixture check.

7. In [Select](http://127.0.0.1:6006/?path=/story/ui-forms-select--interaction), tab to the trigger and press Enter. Press Down Arrow twice, confirm Compact stays focused as the disabled option is skipped, then press Enter. Reopen and press Escape to return focus to the trigger. In [Approved Triggers](http://127.0.0.1:6006/?path=/story/ui-forms-select--all-variants), check that long labels clear the chevron at both heights. Manual result **Not run**.

## actions-selection-and-cta

Start local Storybook with `pnpm storybook`. Use the fixture copy in Light and Dark. Check current Actions evidence by [master ID](../../DESIGN.md#look-up-a-record).

1. Open [Selection Action Bar](http://127.0.0.1:6006/?path=/story/ui-actions-selection-action-bar--stacked) at `/?path=/story/ui-actions-selection-action-bar--stacked`. Tab to **Choose a different template** and press Enter. Expect the fixture callback to fire and the selection copy to stay visible. Manual result **Not run**.
2. Open [Compact CTA](http://127.0.0.1:6006/?path=/story/ui-blocks-cta-block--compact) at `/?path=/story/ui-blocks-cta-block--compact`. Inspect both 343 px specimens. Expect long Turkish labels to wrap within each button and both buttons to fit the content rail. Manual result **Not run**.

## ui-feedback-review-checks

### Banner tones, status labels and avatar fallback

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-feedback-banner--all-variants) at `/?path=/story/ui-feedback-banner--all-variants`. Compare the information, success and error banners in Light and Dark. **Expected:** Each uses its corresponding semantic styling and keeps readable text. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-feedback-status-indicator--all-variants) at `/?path=/story/ui-feedback-status-indicator--all-variants`. Inspect the labeled and decorative indicators in the accessibility tree. **Expected:** The labeled indicator has its status name. The decorative version has no separate announcement. **Manual result:** **Not run**.
3. [Open the fixture](http://localhost:6006/?path=/story/ui-feedback-avatar--all-variants) at `/?path=/story/ui-feedback-avatar--all-variants`. Compare the image and initials fixtures at all three sizes. **Expected:** The fictional avatar loads at each size and initials remain visible in the fallback example. **Manual result:** **Not run**.

## ui-socials-review-checks

### Socials threads, composer and notification preferences

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. Open [Expanded comments](http://localhost:6006/?path=/story/ui-socials-comment-comments--expanded) at 752 and 375 px. Check for thin dividers only between threads. Like and Reply use named icons. Replies indent 44 and 20 px respectively. In [Disclosure](http://localhost:6006/?path=/story/ui-socials-comment-comments--disclosure), expand and collapse with Enter at 375 × 390. Focus should stay visible.
2. In [Post failure recovery](http://localhost:6006/?path=/story/ui-socials-comment-comments--post-failure-recovery), submit a draft and retry. The failure should be announced and the draft retained until one successful post. Close [Reactions](http://localhost:6006/?path=/story/ui-socials-comment-comments--reactions-interaction) with Escape and check focus returns.
3. Compare the ten [Notification Preferences](http://localhost:6006/?path=/story/ui-socials-notification-preferences--default) stories. Pending and host-disabled actions should prevent duplicate requests. Check recovery after a failed enable.
4. Sign in with a disposable account on a supported test device with push configured. Open [Jobs settings](http://localhost:3001/studio/jobs?tab=settings), enable alerts, reload and send a test. Confirm the saved setting and delivery, then restore the original setting.

**Results on 13 December 2026** — All 61 Socials stories passed automated checks. Browser checks confirmed reply offsets and short-screen focus. Physical device and signed-in checks were **Not run**.

## shared-ui-inventory

Use the [shared UI component catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) to find current exports, source files and Storybook examples. Use the [review plan](#shared-ui-review-plan) to choose a review batch and the [manual review notes](#shared-ui-styles) for interaction steps and recorded results. The [built-in sections guide](#built-in-sections) covers section renderers.

---

## shared-ui-review-plan

**Shared UI review plan**

Use this plan to continue the component polish already underway. The [review inventory](#shared-ui-inventory) tracks component families and their stories. The [review notes](#shared-ui-styles) record actions and observed results.

### 1. Start from current main

1. Read the [repository instructions](../../AGENTS.md) and confirm the checkout and working tree with `git rev-parse --show-toplevel` and `git status --short --branch`.
2. Fetch `origin/main` and compare it with your current commit. Preserve local work and start from the latest main. If local and remote commits diverge, review both sides before integrating them.
3. Choose a pending family from the inventory. Check the existing review notes first. Some pending rows already have older evidence that needs confirmation against current main. Tag is a starting point if it still needs a current pass after Badge and Chip.

### 2. Review the component and its callers

1. Read the component, styles, public exports, stories, and representative callers. Use the [UI catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md) and [package exports](../../public-packages/ui/package.json) to find primitives and parts that the inventory groups on one row.
2. Use the closest Once UI reference. Start with the [component overview](https://docs.once-ui.com/components/overview), [foundations](https://docs.once-ui.com/basics), [modules](https://docs.once-ui.com/modules), or [blocks](https://docs.once-ui.com/blocks/quickStart). Record the specific example that informed the review.
3. If a component has no dedicated story, find a composition that renders it and record the story and how to exercise the component. Add a focused story when the existing examples cannot expose a relevant state.

### 3. Make the smallest coherent change

1. Preserve the current folders, public imports, props, Storybook routes, and existing behavior. Reuse shared primitives, Tailwind utilities, and semantic theme tokens. Keep custom CSS for behavior or visuals that the shared utilities cannot express cleanly.
2. Prefer soft one-pixel borders, clear hierarchy, and visible keyboard focus. Use the shared Compact, Comfortable, and Spacious spacing presets where padding or gaps should respond to density. Preserve useful control heights and keep older spacing links and saved preferences working.
3. Make purposeful changes per component. If its styling already fits, record the reason and verify the applicable states.

### 4. Verify the rendered states

1. Start Storybook with `pnpm storybook`. Use the story itself or its iframe preview to check the rendered component. Record the actual story and settings used.
2. Check Sand light and dark at 320px and a representative desktop width. Spot-check a second palette such as Cyan or White. Compare spacing presets when changing density. Look for horizontal overflow, clipped focus, illegible labels, and borders or fills that are hard to distinguish.
3. Exercise the applicable states with the pointer and keyboard. Check default, hover, focus, disabled, selected, open or closed, error, loading, and reduced motion where relevant. Use real keyboard input for focus and activation. Confirm a consuming composition still works when shared styles change.
4. Run focused tests if behavior could regress. Use `git diff --check` and let the normal repository hooks run. Record the exact checks that ran and any checks left pending. The standalone Verify run was waived for this work.

### 5. Record and publish

1. Update the inventory row with the result and a link to the evidence. In the review notes, capture the story route, reference, palette, mode, viewport, actions, and observed result. Keep untested parts and states visible as pending.
2. Commit in small, coherent batches. The current delivery instruction is to push directly to `main`. Fetch again before publishing and use a normal fast-forward push. Confirm GitHub main contains the expected commit.
3. Continue through the inventory. Before calling the review complete, reconcile the checklist with current exports and stories, account for grouped parts and unlisted components, and resolve or report every pending check.

---

## shared-ui-styles

Run `pnpm storybook` on port 6006. Use the toolbar to compare Sand light and dark at 320px and 1280px. Repeat with reduced motion.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Buttons](http://localhost:6006/?path=/story/ui-actions-button--all-variants) | `/?path=/story/ui-actions-button--all-variants` | Tab through the controls and inspect the disabled examples. | Active controls have visible focus and disabled actions stay unavailable. | Not run. |
| 2 | [Toggle](http://localhost:6006/?path=/story/ui-actions-toggle--label) | `/?path=/story/ui-actions-toggle--label` | Inspect the label and pressed state. | The label and state remain clear at both widths. | Not run. |
| 3 | [Cards](http://localhost:6006/?path=/story/ui-cards-card--spotlight) | `/?path=/story/ui-cards-card--spotlight` | Move the pointer across the surface. | The effect stays inside the card and the content remains readable. | Not run. |
| 4 | [Reveal cards](http://localhost:6006/?path=/story/ui-cards-reveal-card--disclosure-modes) | `/?path=/story/ui-cards-reveal-card--disclosure-modes` | Compare each disclosure mode. | Content and actions remain readable when expanded. | Not run. |
| 5 | [Select](http://localhost:6006/?path=/story/ui-forms-select--interaction) | `/?path=/story/ui-forms-select--interaction` | Open the menu by keyboard and select an option. | The field shows the selection and focus returns to the trigger. | Not run. |
| 6 | [Form fields](http://localhost:6006/?path=/story/ui-forms-text-field--all-variants) | `/?path=/story/ui-forms-text-field--all-variants` | Inspect required and invalid fields. | Labels and messages wrap without overlapping the control. | Not run. |
| 7 | [Theme customizer](http://localhost:6006/?path=/story/ui-theme-theme-customizer--independent-scopes) | `/?path=/story/ui-theme-theme-customizer--independent-scopes` | Change one preview’s theme. | The adjacent preview keeps its own appearance. | Not run. |
| 8 | [Progress](http://localhost:6006/?path=/story/ui-feedback-progress--default) | `/?path=/story/ui-feedback-progress--default` | Inspect the indicator at both widths. | The fill stays inside its track. | Not run. |
| 9 | [Tooltip](http://localhost:6006/?path=/story/ui-overlays-tooltip--interaction) | `/?path=/story/ui-overlays-tooltip--interaction` | Focus the trigger and press Escape. | The hint closes and the trigger retains focus. | Not run. |
| 10 | [Dialog](http://localhost:6006/?path=/story/ui-overlays-dialog--interaction) | `/?path=/story/ui-overlays-dialog--interaction` | Open and close the dialog by keyboard. | Focus returns to the opener. | Not run. |
| 11 | [Project cards](http://localhost:6006/?path=/story/ui-cards-card-card-project--carousel) | `/?path=/story/ui-cards-card-card-project--carousel` | Inspect the image and controls. | Media stays within the card and controls remain reachable. | Not run. |
| 12 | [Experience](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--experience) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--experience` | Check role titles and dates. | Text fits without clipping at phone width. | Not run. |

<details>
<summary>Historical results for retired examples</summary>

**Shared UI styles**

**Scope/status** — Shared borders, controls, and editor spacing in the Storybook build. The stories use fictional data.

**Prerequisites** — Run Storybook from the branch under review on port 6006. Use Sand with base corners and comfortable spacing.

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Card Spotlight | Retired | Move the pointer over the card. | A subtle one-pixel border frames the card and the glow follows the pointer. | Story rendered in light, dark, and at 390px. |
| 2 | Collection Editor | Retired | Click **Move Introduction down**. | **Selected work** moves to the first row. Headers, actions, and fields have space around them. | Reorder and layout verified in Chromium. |
| 3 | Select | Retired | Tab to **Select a fruit**, press Space, then Down and Enter. | The menu uses the Sand dark palette. Banana is selected and focus returns to the trigger. | Keyboard selection and focus return verified in Chromium. |
| 4 | Theme Customizer | Retired | Open the story with Sand dark selected. | The preview stays in Sand dark when the color mode has no saved preference. | Covered by the Theme Customizer regression test. |

### Button

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Outline Button | Retired | Hover over the button, then use Tab to focus it. | The button has a one-pixel border, a muted hover fill, and one visible keyboard focus outline. | Verified the one-pixel border and two-pixel keyboard focus outline in Chromium at 480px. |
| Loading Button | Retired | Use Tab and try to activate the disabled button. | The muted button is skipped in the keyboard tab order. | Verified the disabled button was skipped in Chromium. |

### Icon Button

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Icon Button | Retired | Press Tab twice. | Focus skips the disabled middle icon button and outlines the last button. | Verified in Chromium. |

### Segmented Control

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Segmented Control | Retired | Tab to **CV** and press Space. | **CV** is pressed and has a distinct fill. Focus stays on **CV**. | Keyboard selection and focus verified in Sand light and dark, including the Narrow story. |

### Toggle controls

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| Toggle | Press Space on **Italic**. | The toggle becomes pressed and keeps its keyboard focus outline. | Verified in Sand light and dark. |
| Toggle Button | Press Space on **CV**. | **CV** becomes pressed and **Portfolio** is released. | Verified in the Narrow story in Sand light and dark. |
| Toggle Group | From **Align left**, press Right then Space. | Focus moves to **Align center** and Space selects it. | Verified in Sand light and dark, including at 480px. |
| Switch | Press Space on **Airplane mode**. | The switch becomes checked and keeps its keyboard focus outline. | Verified in Sand light and dark. The Disabled story exposes a disabled switch. |

Visual references are the [Once UI Toggle Button](https://docs.once-ui.com/once-ui/components/toggleButton) and [Once UI Switch](https://docs.once-ui.com/form-controls/switch).

### Action and navigation buttons

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Action Button Outline | Retired | Press Tab to focus **Save changes**. | The button has a one-pixel border and a visible focus outline. | Verified at 480px in Sand dark. The default and ghost stories also showed keyboard focus in Sand light and White light, respectively. |
| Action Button Loading | Retired | Press Tab with the loading story open. | The disabled **Loading...** button is skipped. | Verified at 480px in Sand dark. |
| Go Back | Retired | Press Tab to focus **Go Back**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| Home | Retired | Press Tab to focus **Go Home**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| Add Project | Retired | Press Tab to focus **Add Project**. | The shared focus outline appears. | Verified at 480px in Sand dark. |
| Project | Retired | Press Tab to focus **View projects**. | The focus outline appears and the link points to `#projects`. | Verified at 480px in Sand dark. |
| Download CV | Retired | Press Tab to focus **Download CV**. | The focus outline appears and the link points to `/cv.pdf`. | Verified at 480px in Sand dark. |

The navigation buttons already use the shared Button. The visual reference for the Action Button variants is the [Once UI Button](https://docs.once-ui.com/components/button).

### Card surfaces

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Card Product Surfaces | Retired | Tab to **View project**. | The card border responds to focus and the link remains keyboard-accessible. | Verified at 480px in Sand light, Sand dark, and White light. |
| Card Spotlight | Retired | Move the pointer over the card. | The glow follows the pointer and the card keeps its one-pixel border. | Glow and pointer position verified in Sand light. Border and layout verified at 480px in Sand light, Sand dark, and White light. |

The shared surface uses a thin neutral border and reserves the tinted surface for interactive cards. [Once UI Card](https://docs.once-ui.com/components/card)

### Appearance, Variant, and Content Card

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Appearance Card | Retired | Hover over the card. | The accent stays visible and the enabled card lifts. | Layout verified at 480px in Sand light and dark. Hover lift verified in White light. |
| Variant Card | Retired | Compare **Default**, **Elevated**, and **Glass**. | All use a one-pixel border. Elevated adds a small shadow, and Glass retains its translucent fill. | Verified in White light. All three rendered without horizontal overflow at 480px in Sand light and dark. |
| Content Card | Retired | Tab to the card. Compare **Minimal**, **Gradient**, and **Split**. | The interactive card shows a focus outline. Plain variants use theme text, and the image-backed Split uses an overlay. | Verified at 480px in Sand light and dark. |

[Once UI Card](https://docs.once-ui.com/components/card) informed the border, surface, and interaction styling.

### Reveal and overlay cards

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Reveal Card | Retired | Tab to **Show details for Project overview**, then press Escape. | Focus opens the details and shows an outline. Escape closes the details. | Verified at 480px in Sand light and dark. |
| Text Reveal Card | Retired | Press Space twice on the long question. | The answer opens and closes. The trigger keeps its outline and the story fits the viewport. | Verified at 480px in Sand light and dark. |
| Hover Overlay Card | Retired | Hover over **Evening landscape**. | The alternate image appears while the caption stays on the dark scrim. | Image swap verified in White light. The one-pixel border and layout were checked at 480px in Sand light and dark. |

[Once UI Card](https://docs.once-ui.com/components/card) and [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard) informed the surface and disclosure styling.

### Expandable Cards and Hover Card

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Expandable Cards | Retired | Tab to the first card, press Enter, then Space. | The focused header shows an outline, the title wraps, and the body opens with a thin divider. Space closes it. | Verified the two-pixel focus outline, one-pixel border and divider, keyboard toggling, and viewport fit in Chrome. |
| 2 | Expandable Cards with Thumbnail | Retired | Open the Ridgeline card. | The thumbnail holds its size as the card opens. | Verified the 40px thumbnail, keyboard toggling, and viewport fit in Chrome. |
| 3 | Hover Card | Retired | Tab to **Mina Chen**, then press Escape. Repeat with **Below Trigger** and hover in **Quick Preview**. | The preview fits the viewport and shows a thin border and soft shadow. Escape or leaving the trigger dismisses it. Reduced motion skips the animation. | Verified focus, Escape, hover, pointer exit, bottom placement, one-pixel border, shadow, and viewport fit in Chrome. |

Chrome checks covered Sand light at 1280px, Sand light and dark at 320px with reduced motion, and White light at 1280px. The Expandable Cards empty story rendered without list items in all four settings. [Once UI Accordion](https://docs.once-ui.com/components/accordion) and [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard)

### Focus Cards and Project Card

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Focus Cards | Retired | Hover a card, then move into the grid gap. Compare **Single Image** and **With Descriptions**. | Images sit flush with the frame. Hover softly dims sibling cards. Moving away restores them. Touch and reduced motion keep full opacity. | Verified the flush images, one-pixel caption divider, responsive columns, image alt text, hover, touch emulation, and reduced motion in Chrome. |
| 2 | Project Card with Carousel | Retired | Tab to **Next slide** and press Right Arrow. Click **Previous slide**. Compare **Default** and **With Team**. | The next arrow shows focus and the arrows update their disabled states as the carousel moves. The other stories render their links without a carousel. **With Team** shows both avatars. | Verified keyboard and pointer navigation, disabled states, focus outline, image border, link targets, and team avatars in Chrome. |

All six variants fit at 320px and 1280px in Sand light and dark and at 768px in White light. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Carousel](https://docs.once-ui.com/components/carousel)

### Section Cards and Animated Tools Card

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Section Cards | Retired | Resize the canvas, then compare **Narrow Canvas** and **Wide Canvas**. | The grid adapts to its container width. All four values and their signed changes remain readable. | Chrome verified one, two, and four columns, the four metric values, the negative badge, and one-pixel borders. |
| 2 | Animated Tools Card | Retired | Hover over the card, then enable reduced motion and repeat. Compare **Title Only** and **Long Description**. | Five tiles lift in sequence on hover. Reduced motion keeps them still. The longer copy wraps within the frame. | Chrome verified the five tiles, hover movement, reduced motion, one-pixel borders, and both description states. |

All six variants fit at 320px and 1280px in Sand light and dark, at 768px in Sand light, and at 1280px in White light. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Badge](https://docs.once-ui.com/components/badge)

### Alert, Banner, and Progress

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Alert | Retired | Compare **Default**, **Destructive**, **Narrow Canvas**, and **Wide Canvas**. | The icon and border reflect the alert tone, and the message wraps inside the frame. | Chrome verified the status and alert roles, tinted icon backgrounds, one-pixel borders, and narrow viewport fit. |
| 2 | Banner | Retired | Compare **Default**, **Narrow**, and **Wide**. | The announcement stays centered and uses the shared card surface and border. | Chrome verified the one-pixel border and viewport fit in each story. |
| 3 | Progress with Custom Maximum | Retired | Compare **Custom Maximum** with **Default**, **Half Complete**, **Nearly Complete**, and **Complete**. | The bar shows 25% for 50 of 200. Each variant fills its reported fraction. Reduced motion disables the fill transition. | Chrome verified the displayed proportions, accessible values, and reduced motion. A unit test covers the custom maximum, completion, and indeterminate state. |

All 12 variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. [Once UI Feedback](https://docs.once-ui.com/components/feedback), [Once UI Banner](https://docs.once-ui.com/components/banner), and [Once UI ProgressBar](https://docs.once-ui.com/components/progressBar)

### Tag, Sonner, and Toast

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Tag Variants | Retired | Compare all six tones and three sizes. Then open **Narrow**. | Labels stay legible with thin borders and wrap as a group at narrow widths. | Chrome verified all six labels, one-pixel borders, medium text weight, and viewport fit. |
| 2 | Sonner | Retired | Tab to **Show notification** and press Enter. Repeat in **Narrow** and **Wide**. | **Draft saved** appears in a raised panel that fits the viewport. | Chrome verified keyboard activation, the one-pixel border, shadow, and viewport fit. |
| 3 | Toast | Retired | Press **Show toast**, then use Alt+T and Tab twice to focus **Close toast**. Press Enter. Repeat by clicking the close button in **Narrow** and **Wide**. | The toast shows its title and description. The close button shows a focus outline and dismisses the toast. | Chrome verified the description, 28px close button, two-pixel focus outline, and dismissal by keyboard and pointer. |

All ten variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. [Once UI Tag](https://docs.once-ui.com/components/tag) and [Once UI Toast](https://docs.once-ui.com/components/toast)

### Select

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Select | Retired | Tab to the trigger and press Space, Arrow Down, then Enter. Repeat in **Narrow Canvas** and **Wide Canvas**. | Banana is highlighted, then selected. The popup closes and focus returns to the trigger. | Chrome verified highlight, selection, focus return, the one-pixel border, and viewport fit. |
| 2 | Select with Long Option | Retired | Open the select at 320px. Press Arrow Down, then Escape. | The long option wraps, Arrow Down skips **Unavailable**, and Escape closes the popup without changing the value. | Chrome verified wrapping at 320px, the selected and disabled states, Escape, and focus return. |
| 3 | Disabled Select | Retired | Press Tab. Compare with **Invalid**, then open and close the invalid select. | Tab skips the disabled trigger. The invalid trigger remains operable and exposes its invalid state. | Chrome verified the disabled and invalid states and the invalid trigger's focus and popup behavior. |

All six variants fit in Sand light and dark at 320px and 1280px and in White light at 768px. The popup skipped animation with reduced motion. [Once UI Select](https://docs.once-ui.com/form-controls/select)

### Shared spacing presets

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Action Button | Retired | Open the spacing toolbar and compare **Compact**, **Comfortable**, and **Spacious**. | The menu offers three choices. Button padding increases without changing its height. | Chrome measured 8px, 12px, and 16px horizontal padding and a 32px height in all three presets. |
| 2 | Expandable Cards | Retired | At 320px, open the first card in each preset. | The layout fits and the card expands. | Verified in Sand dark and Cyan dark at 320px and Sand light at 1280px. |
| 3 | Legacy Relaxed link | Retired | Open the link and compare it with **Spacious**. | The legacy link resolves to Spacious. Saved Relaxed, Cozy, Wide, and Extra settings also resolve to Spacious. | Chrome verified the legacy link. Unit tests verified all four saved values before paint and after hydration. |

[Once UI spacing](https://docs.once-ui.com/basics/spacing)

### Sidebar and App Sidebar

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Sidebar | Retired | On desktop, focus **Portfolio**, then click **Toggle Sidebar** twice. Repeat in **Narrow** and **Wide**. | The selected item has a soft fill and thin border. The toggle collapses and reopens the rail. | Chrome verified the active link, one-pixel border, both rail states, and viewport fit. |
| 2 | App Sidebar | Retired | On desktop, focus **Models** and press Enter, then press Ctrl+B. Compare **Floating Variant** and **Collapsible**. | Models expands, Ctrl+B collapses the rail, and the main pane fills the remaining width. | Chrome verified nested links, keyboard collapse, and the pane width in all three stories. |
| 3 | App Sidebar on mobile | Retired | Set the preview to 390px. Tab to **Toggle Sidebar**, press Enter, and press Escape to close. | The drawer fits the viewport and focus returns to the toggle. | Verified at 320px in Sand light and 390px in Sand dark across all six sidebar stories. |

Desktop checks covered Sand light and dark at 1280px and White light at 1024px. Chrome exercised Compact, Comfortable, and Spacious. [Once UI Card](https://docs.once-ui.com/components/card) and [Once UI Accordion](https://docs.once-ui.com/components/accordion)

### Collection Editor

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Collection Editor | Retired | Move **Introduction** down. Compare **Empty** and **At Capacity**. | The rows reorder, the empty state can add a row, and the capacity limit disables adding. | Verified all three states in Chrome. |
| 2 | Collapsible Collection Editor | Retired | Focus **Edit Introduction**, press Enter, then press Space. | The focus outline stays inside the card. Enter opens the fields and Space closes them. | Verified the two-pixel focus outline, one-pixel card border, keyboard toggling, and viewport fit. |

Chrome checks covered Sand light at 320px and 1280px, Sand dark at 320px, and White light at 768px. [Once UI Accordion](https://docs.once-ui.com/components/accordion)

### Options Editor and Source Editor

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Options Editor | Retired | Edit **Section description** and set **Text alignment** to center. Repeat in **Map Options** and **Newsletter**. | The values update and the panel fits the viewport. | Chrome verified both changes and the one-pixel panel border in all three stories. |
| 2 | Source Editor with profile content | Retired | Focus **All current and future items** and press Space. Compare **Default** and **Without Sources**. | The checkbox shows focus and toggles. The editor is omitted for a section without sources. | Chrome verified the focus outline, keyboard toggle, one-pixel border, and omission. |

All six stories were checked in Sand dark at 320px, Sand light at 1280px, and White light at 390px. [Once UI Card](https://docs.once-ui.com/components/card)

### Content Editor and Sortable List

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Content Editor | Retired | Change **Section display** in the **Layout** panel and compare **Compact** and **Empty**. | The panel uses the same border and spacing as the other settings panels. | Not run. |
| 2 | Sortable List | Retired | Focus a reorder handle and press Arrow Down. Compare **Section Preview**. | Rows use a soft surface, and the handle and reorder controls remain available. | Not run. |

### Slider

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Slider range | Retired | At 320px, tab to each thumb and adjust it with arrow keys. Compare **Disabled** and **Vertical**. | Each enabled thumb shows an outline on focus and the track fits both orientations. | Arrow keys changed the value and focus measured 2px. Vertical and disabled stories rendered. |

[Once UI Slider](https://docs.once-ui.com/components/slider)

### Input OTP

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Input OTP | Retired | Tab into the field at 320px and enter six digits. Then compare **Invalid**. | The active cell shows a focus ring, and an invalid input gives all cells an error border. | Six typed digits reached the input. The invalid story rendered with the invalid state. |

[Once UI OTPInput](https://docs.once-ui.com/form-controls/otpInput)

### Calendar

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| Calendar | At 320px in light and dark modes, navigate to the current month. Use arrow keys to focus a date and Space to select it. | Today uses a subtle border. The selection uses the primary fill, and keyboard focus remains visible on both selected and unselected dates. | Arrow keys moved focus and Space selected a date. |

[Once UI DatePicker](https://docs.once-ui.com/form-controls/datePicker)

### Native Select

| Story | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| Native Select | At 320px in light and dark modes, tab to the field and change its value. Compare **Disabled**, **Invalid**, and **Option Groups**. | Keyboard focus is visible, an invalid field has an error border, and the grouped list has room for multiple rows. | Focus measured 2px and the value changed. Invalid, disabled, and grouped stories rendered. |

[Once UI Select](https://docs.once-ui.com/form-controls/select)

Chrome exercised these four controls in Sand light at 320px and 1280px and Sand dark at 320px. The tested stories fit each viewport.

### Textarea

| Story | Action | Result |
| --- | --- | --- |
| Textarea | Tab into **Default**, enter six lines, then compare **Invalid** and **Disabled**. | Chrome measured a one-pixel border and a two-pixel focus ring. The field grew with the text, the invalid border changed color, and the disabled field was disabled. All stories fit Sand light and dark at 320px and Cyan light at 1280px. |

[Once UI Textarea](https://docs.once-ui.com/form-controls/textarea)

### Input

| Story | Action | Result |
| --- | --- | --- |
| Input | Switch between the three spacing presets. In **With Button**, tab into the field, enter an email, and tab to Subscribe. Compare **Invalid** and **Disabled**. | Chrome measured 8px, 12px, and 16px side padding, a one-pixel border, and a two-pixel focus ring. The input accepted typing, Tab moved to Subscribe, and the invalid and disabled states rendered. The tested stories fit Sand light and dark at 320px and Cyan light at 1280px. |

[Once UI Input](https://docs.once-ui.com/form-controls/input)

### Labeled fields

| Story | Action | Result |
| --- | --- | --- |
| Field with Hint | Edit the name and inspect its description. Open **Multiline**. | Chrome verified editing and the hint association. The multiline field rendered. |
| Select Field | Tab to the field and select Paper. Open **With Unavailable Option**. | Chrome measured a two-pixel focus ring, verified the changed value and confirmed that Paper was disabled in the alternate story. |
| Text Field | Compare **Valid Email** and **Invalid Email** and focus the invalid field. | Chrome verified distinct border colors, the error association, and the one-pixel focused border. |

These stories fit at 320px in Sand light and dark and at 1280px in Sand light. [Once UI Input](https://docs.once-ui.com/form-controls/input) and [Once UI Select](https://docs.once-ui.com/form-controls/select)

### Checkbox and radio controls

| Story | Chrome result |
| --- | --- |
| Checkbox · Platform Light, Platform Dark, Copper Light, Keyboard Focus, Invalid | Start `pnpm storybook`. Compare the six 16 px states in each theme. Tab through enabled states and press Space on Mixed. Chromium verified the check and dash, dimmed disabled states, 2 px focus outline, mixed-to-checked transition and the linked invalid description. Reviewed all three themes at 390 and 900 px. |
| Radio Button | Tab showed a two-pixel outline, Arrow Down selected Public, and Unlisted was disabled. |
| Radio Group | Tab focused Classic, the arrow keys selected Editorial and Classic, and Archived was disabled. |

Both radio stories fit at 320 px in Sand light and dark and at 1280 px in Cyan light. [Once UI RadioButton](https://docs.once-ui.com/form-controls/radioButton) and [InteractiveDetails](https://docs.once-ui.com/form-controls/interactiveDetails)

### Progress states

Chrome checked Custom Maximum, **Complete**, and **Indeterminate**. A value of 50 out of 200 filled a quarter of the track, complete filled the entire track, and indeterminate showed a static pattern without exposing a numeric value. All three fit at 320px in Sand light and dark and at 1280px in Cyan light. Reduced motion disabled the fill transition. [Once UI ProgressBar](https://docs.once-ui.com/components/progressBar)

### Loading feedback

Chrome checked Spinner and Skeleton Card at 320px in Sand light and dark and at 1280px in Sand light. Both fit the viewport, and the skeleton lines retained their width. The spinner rotated and the skeleton pulsed with motion enabled. Both were static with reduced motion. [Once UI Spinner](https://docs.once-ui.com/components/spinner)

### Badge

Chrome checked the four Badge variants, verified hover and a two-pixel keyboard outline in **Linked**, and confirmed activation with Enter. **Status and Counts** displayed the status pill, capped count, and eight-pixel dot. The stories fit in Sand light and dark at 320px and Cyan light at 1280px. [Once UI Badge](https://docs.once-ui.com/components/badge)

### Tag selection and shine

Use local Storybook with fictional labels in Sand light and Slate dark. No account is required.

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Shiny | Retired | Hover over **Portfolio**, **Published**, and **Draft**. Keep the pointer still after each sweep. Enable reduced motion and repeat. | A single band in the tag’s color sweeps behind the label and stops while the pointer stays over the tag. Reduced motion skips the sweep. | Passed in Chromium at 320px in Sand light and Slate dark. Reduced motion suppressed the sweep. |
| Interactive | Retired | Tab to **Design** and press Space, then Tab to **Remove Development** and press Enter. | Each action shows a focus outline. Space toggles Design and Enter removes Development. | Passed in both themes. Focus entered each action separately, Space selected Design, and Enter removed Development. |
| Long Label | Retired | Set the viewport to 320px. | The long label wraps inside its border. | Passed at 320px in both themes without horizontal overflow. |

### Status Indicator

In Colors and Sizes, Chrome confirmed six distinct colors in each mode and measured the dots at 8px, 10px, and 12px. The large dot stayed round beside wrapped text, and its accessible name identified the status. The story fit in Sand light and dark at 320px and Cyan light at 1280px. [Once UI StatusIndicator](https://docs.once-ui.com/components/statusIndicator)

### Alert severity and layout

Chrome checked Narrow Canvas, **Destructive**, and **Without Icon** at 320px in Sand light and dark and at 1280px in Cyan light. All fit the viewport with one-pixel borders. Both icons had tinted surfaces and distinct severity colors. The no-icon story used one column, and announcements kept their status or alert roles. [Once UI Feedback](https://docs.once-ui.com/components/feedback)

### Banner spacing and action

Chrome checked With Action at 320px in Sand light and dark and at 1280px in Cyan light. The banner and action fit all three spacing presets, with side padding of 12px, 16px, and 20px and a one-pixel border. Tab showed the action's two-pixel focus outline and Enter dismissed the announcement. [Once UI Banner](https://docs.once-ui.com/components/banner)

### Empty State

Chrome checked Narrow and **With Actions** at 320px in Sand light and dark and at 1280px in Cyan light. Both fit the viewport and retained the configured 280px height. The default icon was decorative. Tab focused both actions in order and Enter activated Create project. [Once UI empty data example](https://docs.once-ui.com/data/setup)

### Toast and Sonner

Chrome opened Toast and Sonner in Sand light and dark at 320px and Cyan light at 1280px. Both notifications fit the viewport and used a one-pixel border. Alt+T and Tab reached the Toast close button, which showed a two-pixel outline. Enter dismissed it. [Once UI Toast](https://docs.once-ui.com/components/toast)

### Alert Dialog

Chrome checked Narrow in Sand light Compact and Sand dark Spacious at 320px and Cyan light Comfortable at 1280px. The dialog fit the viewport with a one-pixel border and token-based padding. Opening focused Cancel, Shift+Tab wrapped to Continue, and Escape and Continue both closed the dialog and returned focus to Review changes. The checks used reduced motion. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

### Popover

In With Action, Chrome verified that a wide panel fit at 320px in Sand light and dark and at 1280px in Cyan light. Long text wrapped, the panel retained a one-pixel border, and reduced motion disabled animation. Enter moved focus into the popover, Tab reached its link, and Escape returned focus to the trigger. [Once UI DropdownWrapper](https://docs.once-ui.com/components/dropdownWrapper)

### Tooltip

Chrome checked all five variants on hover in Sand light and dark at 320px and Cyan light at 1280px. The text and solid background colors differed in every variant, the gradient rendered, and animation was off with reduced motion. In **Icon With Long Hint**, Tab showed the tooltip, the text fit the panel, and Escape dismissed it without moving focus. [Once UI Tooltip](https://docs.once-ui.com/components/tooltip)

### Dropdown Menu

Chrome checked With Submenu at 320px in Sand light and dark and at 1280px in Cyan light. Arrow Down skipped the disabled item, Arrow Right opened Export, and the filename wrapped within the viewport. The submenu retained a one-pixel border and skipped animation with reduced motion. Enter closed the menu and returned focus to the trigger. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

### Context Menu

Chrome checked Narrow at 320px in Sand light and dark and at 1280px in Cyan light. Shift+F10 opened the menu, Arrow Down skipped the disabled item, and Escape closed it. Right-click also opened the menu within the viewport. The long filename wrapped, the border measured one pixel, and reduced motion disabled animation. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

### Menubar

Chrome checked Narrow at 320px in Sand light and dark and at 1280px in Cyan light. Tab showed a two-pixel trigger outline. Arrow Down opened Portfolio and skipped the disabled item, Arrow Right moved to View, and Escape returned focus to the View trigger. The long filename wrapped, the menu fit the viewport, and reduced motion disabled animation. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

### Command

Chrome checked Narrow at 320px in Sand light and dark and at 1280px in Cyan light. The palette fit the viewport. Tab focused the search field and changed its surface, Arrow Down skipped Archive and highlighted Projects, typing Contact narrowed the list to one result, and an unmatched query displayed the empty message. [Once UI Kbar](https://docs.once-ui.com/modules/kbar)

### Hover Card preview

Chrome checked Wide Preview at 320px in Sand light and dark and at 1280px in Cyan light. The card fit the viewport with one-pixel borders and 16px padding. The long label did not overflow. Tab focus and pointer hover opened the preview, and moving focus or the pointer away closed it. Reduced motion disabled animation. [Once UI HoverCard](https://docs.once-ui.com/components/hoverCard)

### Sheet

Chrome checked Narrow and **Bottom** at 320px in Sand light and dark and 1280px in Cyan light. Both fit the viewport, kept a one-pixel edge border, and skipped animation under reduced motion. Opening focused Close with a two-pixel outline. Escape and activating Close returned focus to the trigger. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

### Drawer

Chrome checked Narrow and **Right** at 320px in Sand light and dark and at 1280px in Cyan light. Both panels fit the viewport with a one-pixel edge border and shared header padding. Tab reached Done. Escape and Enter on Done closed the respective panels and returned focus to the trigger. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

### Dialog

Chrome checked Narrow at 320px in Sand light and dark and at 1280px in Cyan light. The panel fit horizontally and used a one-pixel border. Enter opened it and focused Close with a two-pixel outline. Escape closed the dialog and returned focus to the trigger. Reduced motion disabled animation. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

### Radix Dialog

Chrome checked Narrow in Sand light and dark at 320px and Cyan light at 1280px. The panel fit the viewport with a one-pixel border and a two-pixel Close outline. Escape returned focus to the trigger. Reduced motion disabled the entrance animation. [Once UI Dialog](https://docs.once-ui.com/components/dialog)

### Animated Tooltip

Chrome checked Tracks Pointer in Sand light and dark at 320px and Sand light at 1280px. The tooltip moved with the pointer and stayed within the viewport. With reduced motion, it stayed centered, showed its arrow, and skipped animation. Tab opened the tooltip, and Escape dismissed it with focus still on Preview. [Once UI Tooltip](https://docs.once-ui.com/components/tooltip)

### Navigation Menu

Chrome checked With Panel and **Inline Panel** at 320px in Sand light and dark and at 1280px in Cyan light. Both panels fit with a one-pixel border and a solid background. Enter opened Resources, Tab reached the destination, and Escape closed the panel and returned focus. The trigger and link showed two-pixel focus outlines. [Once UI Dropdown](https://docs.once-ui.com/components/dropdown)

### Card and Card Spotlight

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Use the local Storybook with the Sand palette.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | Card Spotlight | Hover in light mode at 1000px and dark mode at 390px. Enable reduced motion. | A soft one-pixel border frames the card. Hover reveals the spotlight when motion is enabled. | Passed. The card fit both widths, the border stayed one pixel, and the glow respected reduced motion. |
| 2 | Card Accent Backdrop | Open the accent backdrop example. | The card renders the accent gradient on the surface. | Passed. Chromium reported the radial gradient. The six existing Card unit tests also passed. |

### Card layouts and hover previews

Use local Storybook on port 6006. The stories use fictional data and require no account.

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Newsletter Section | Retired | Open the story at 1280px and then at 390px. | The newsletter copy and subscription control sit side by side on desktop and stack on narrow screens. | Browser check not run. Card unit tests verify that both children participate in the surface grid. |
| 2 | Card Hover | Retired | Hover over **Preview a project**, move the pointer away, then use Tab to focus the card. | **Additional project details** opens beside the card on hover, dismisses on pointer exit, and reopens on focus. | Browser check not run. Card unit tests cover pointer entry and exit, focus, and the surface ref. |

### Experience folders

Run local Storybook on port 6006. These stories use fictional data and require no account.

| Step | Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | Portfolio Experience | Retired | Hover over **Harbor Library**, move away, then click it. | The inactive folder peeks out while hovered and settles when the pointer leaves. Clicking opens it at the front, with its header and details at the same width. | Not run |
| 2 | Portfolio Experience | Retired | At 320px, Tab to **Harbor Library**, press Enter, then activate **Reset experience order**. | Focus is visible. Harbor Library opens on Enter. Reset opens **Atlas Studio** and restores the original order. | Not run |
| 3 | Horizontal Experience | Retired | At 390px with reduced motion, scroll across the folder row and tap an inactive tab. | The row scrolls to reach every folder. The tapped folder opens immediately and its company and dates remain legible. | Not run |
| 4 | Folder Stack | Retired | Hover over **Material samples**, click it, then click **Reset document order**. | The file peeks out on hover, opens on click, and resets to **Reading room plans**. | Not run |

### Portfolio content sections

Use local Storybook, choose Slate dark, and select **Small mobile** to repeat the checks at 320px. The examples use fictional content and require no account.

| Story | Former fixture | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- |
| Skills | Retired | Compare **Design** and **Research** at desktop and phone widths. | Gradient cards share a row on desktop and stack on mobile. Tags remain readable and wrap. | Passed in Chromium at 1280px in Slate dark and 390px in Slate light. |
| Referrals | Retired | Read **Morgan Lee** and **Jamie Rivera** in both widths. | The quote, author and relationship have separate visual levels. Cards fit the canvas. | Passed in the local desktop and 320px canvases. |
| Projects | Retired | Compare **The Atlas archive** and **Orbit festival identity**. | The covers and titles align on desktop. Cards stack on mobile. | Passed in the local desktop and 320px canvases. Both covers loaded on desktop. |
| Blog | Retired | Open **Studio journal** in both widths. | The lead story has a larger cover and heading. Supporting stories follow in a responsive grid. | Passed in the local desktop and 320px canvases. The three covers loaded on desktop. |
| Post List | Retired | Scan the two article cards at both widths. | Covers lead each card, followed by metadata, title and summary. The cards fit a phone. | Passed in the local desktop and 320px canvases. |
| Article | Retired | Read **Designing for discovery** in both widths. | The article has a title, metadata, cover and a reading column. | Passed in the local desktop and 320px canvases. |
| Contents | Retired | Activate **Selected work**. | The URL hash becomes `#work` and targets the matching heading. The navigation fits on mobile. | Passed in the local desktop canvas. The navigation also fit at 320px. |

### Expandable Cards and Text Reveal Card

Historical review. Reference: [Once UI Accordion](https://docs.once-ui.com/components/accordion).

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | Expandable Cards | Tab to the first card, press Enter to open, Space to close, then click to reopen. Repeat in With Thumbnail. | The title and thumbnail fit, focus is visible, and the details appear under a subtle divider. | Passed in Sand light at 1000px and dark at 320px. At 390px in Sand dark, reduced motion suppressed the opening animation. |
| 2 | Long Label | Tab to the trigger, press Enter to open, Space to close, then click to reopen. Repeat in With Note. | The long label wraps, the focus outline stays inside the card, and the note appears when expanded. | Passed with the same desktop, narrow, and reduced-motion settings as Expandable Cards. |

### Media cards

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Historical review.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | Animated Tools Card | Hover over the card, then tap it in a touch viewport. | Tiles use subtle outlines and rise on mouse hover. They stay in place on touch and with reduced motion. | Passed in Sand light at 1000px, Sand dark at 320px with touch and 900px with reduced motion, and Cyan light at 900px. |
| 2 | Focus Cards | Hover over the first card and check the neighboring image and caption. | Images load and the neighboring card dims on mouse hover. Captions use a subtle separator. Touch and reduced motion keep cards at full opacity. | Passed in all four settings above. |
| 3 | Hover Overlay Card | Hover to swap the images and tap in a narrow touch viewport. | The alternate image appears on mouse hover. The base image remains on touch. Copy stays within the card over the dark gradient. | Both images decoded and the hover and touch checks passed in all four settings above. |

### Content Card and Variant Card

Reference: [Once UI Card](https://docs.once-ui.com/components/card). Historical review.

| Step | Story and route | Action | Expected | Local Chromium result |
| --- | --- | --- | --- | --- |
| 1 | Long Content | Narrow the viewport and read the headline and description. | The card grows if needed and the text wraps with a one-pixel border. | Passed in Sand light at 1000px, Sand dark at 320px, and Cyan light at 390px. |
| 2 | Interactive | Tab to the card and activate with Enter and Space. | The card shows focus and each key triggers the action. | Chromium confirmed the focus outline in all three settings above. |
| 3 | Variant Card Glass | Compare Glass with Elevated. | Both fit within the viewport. Glass retains backdrop blur and Elevated retains its shadow. | Passed in all three settings above. |

</details>

Return to the [manual testing index](#index).

---

## ui-cards-review-checks

### Cards disclosure and hover media

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-cards-reveal-card--all-variants) at `/?path=/story/ui-cards-reveal-card--all-variants`. Inspect the initially expanded card. Activate the labeled disclosure twice with Enter. **Expected:** The expanded card starts open. The visible label and expanded state follow each toggle. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-cards-hover-overlay-card--single) at `/?path=/story/ui-cards-hover-overlay-card--single`. Move the pointer in and out and tab to the card action. **Expected:** The single image remains visible and the action remains keyboard reachable. **Manual result:** **Not run**.

## ui-overlays-review-checks

### Overlay sizing, names and return focus

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-displays-lightbox--interaction) at `/?path=/story/ui-displays-lightbox--interaction`. Open Preview gallery and press Escape. Repeat using the built-in trigger in the keyboard navigation fixture. **Expected:** Focus returns to the control that opened each gallery. Arrow keys move between items. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-overlays-command--dialog-interaction) at `/?path=/story/ui-overlays-command--dialog-interaction`. Open the accessibility tree and inspect the dialog. **Expected:** Workspace commands is the dialog name and Search the workspace actions is its description. **Manual result:** **Not run**.
3. [Open the fixture](http://localhost:6006/?path=/story/ui-overlays-dialog--large) at `/?path=/story/ui-overlays-dialog--large`. Set the viewport to 720 px, then to at least 960 px. **Expected:** The panel is 688 px wide at 720 px with both margins visible, and reaches 896 px at desktop width. **Manual result:** **Not run**.

## ui-displays-review-checks

### CodeBlock overflow and FeatureMasonry

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-displays-code--code-block-long-lines) at `/?path=/story/ui-displays-code--code-block-long-lines`. Narrow the viewport, scroll the long code line horizontally and inspect the caller class on the example. **Expected:** The code scrolls within its wrapper, the page keeps its width and the caller class stays on the intended element. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-collections-masonry--two-columns) at `/?path=/story/ui-collections-masonry--two-columns`. Set a narrow canvas and count the six tiles. **Expected:** Six cards remain readable in the compact composition with contained media and no horizontal page scroll. **Manual result:** **Not run**.

## shared-ui

**Shared controls, Breadcrumb, Card types, tooltips and homepage motion**

**Scope/status:** Implemented. Shared controls use a flat surface: solid buttons with a top inset, transparent secondary actions, filled fields, and cards that wash on hover instead of lifting.

**Prerequisites:** Run `pnpm --filter storybook-app storybook` and a local Mystudio build. Use fictional Storybook and browser fixtures.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Local homepage and feature cards inspected. Hosted verification and unlisted manual steps are pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](http://localhost:6006/?path=/story/ui-cards-card--default) | `/?path=/story/ui-cards-card--default` | Inspect the default Card and its heading, description and action in light and dark modes. Hover the card. | The card stays flat, with a hairline and a slight background wash on hover. It does not lift. Typography and focus stay readable. | Local Storybook, light mode: resting fill rgb(249, 249, 249), 12px radius, no transform. Forced hover washed the fill and strengthened the border without moving the card. Dark mode not run. |
| 2 | [Open](http://localhost:6006/?path=/story/ui-cards-card--surface-layouts) | `/?path=/story/ui-cards-card--surface-layouts` | Exercise reveal, variants, appearance, content, hover, tilt and animated cards using pointer and keyboard. | The selected type renders its intended interaction; revealing a button does not hide its text on hover. | Not run |
| 3 | [Open](http://localhost:6006/) | `/` | Use Storybook search to open section accordion, carousel, grid and tabs examples. | Shared Card/Section wrappers preserve details, list and tab semantics; carousel navigation and keyboard tabs work. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Inspect primary, secondary, outline and ghost buttons, a text field, a select, and a card. Repeat after a client navigation and a reload. | Primary actions are solid with a top inset. Secondary actions are transparent with a hairline. Fields are filled and darken their border on focus. Disabled actions use a muted fill. | Not run |
| 5 | [Open](http://localhost:6006/?path=/story/ui-overlays-tooltip--interaction) | `/?path=/story/ui-overlays-tooltip--interaction` | Focus Keyboard shortcuts with Tab, then press Escape. Inspect the other Tooltip stories in both themes. | The hint describes the focused control, wraps long text and closes on Escape without losing focus. | See local verification below. |
| 6 | [Open](http://localhost:6006/?path=/story/ui-layout-background--aurora-surfaces) | `/?path=/story/ui-layout-background--aurora-surfaces` | Open the Aurora story and switch between light and dark. | The dotted accent wash stays behind the text. With reduced motion, the wash appears immediately. | See local verification below. |
| 7 | [Open](http://localhost:3001/) | `/` | Reload the homepage at desktop and mobile widths. Scroll to the feature cards and open their details. Enable reduced motion and reload. | Hero copy and preview enter in sequence. Feature cards use tinted backgrounds with an accent edge and keep their details accessible. Reduced motion shows the same content immediately. | See local verification below. |
| 8 | [Home appearance](http://localhost:3001/) | `/` | Open Appearance controls, then Theme settings. Check the Color, Font, Size, Surface, and Motion groups. Choose Theme: Gloom, Palette: cyan, then Companion: red. | Color comes first, then font and size. The page uses the Gloom theme and cyan palette. The companion uses red until Companion is reset to Page default, when it follows the palette again. | Not run |
| 9 | [Breadcrumb](http://localhost:6006/?path=/story/ui-navigation-breadcrumb--default) | `/?path=/story/ui-navigation-breadcrumb--default` | Tab through the links, then inspect Custom Separator in both modes and a narrow viewport. | Focus moves between the parent links. Only the current page has `aria-current="page"`. The separator is hidden from assistive technology. | Component tests and both Storybook tests passed. Manual visual review **Not run**. |

### Storybook component review

Use the local Storybook on port 6006 with fictional data. Check both themes at a 360px viewport.

| Step | Story | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Carousel](http://localhost:6006/?path=/story/ui-collections-carousel--content-carousel-narrow) | `/?path=/story/ui-collections-carousel--content-carousel-narrow` | Inspect the slides and navigation. | Controls fit the narrow canvas. | Not run. |
| 2 | [Preview](http://localhost:6006/?path=/story/ui-displays-iframe-preview--default) | `/?path=/story/ui-displays-iframe-preview--default` | Compare the frame in both themes. | The preview stays within its container. | Not run. |
| 3 | [Sortable list](http://localhost:6006/?path=/story/ui-editors-sortable-list--ready) | `/?path=/story/ui-editors-sortable-list--ready` | Move the first item down using the keyboard. | Services appears above Hero. | Not run. |
| 4 | [Chat input](http://localhost:6006/?path=/story/ui-chat-chat-input--default) | `/?path=/story/ui-chat-chat-input--default` | Type a short question. | The composer and action remain aligned. | Not run. |
| 5 | [Alert dialog](http://localhost:6006/?path=/story/ui-overlays-alert-dialog--default) | `/?path=/story/ui-overlays-alert-dialog--default` | Open the dialog and dismiss it. | The dialog fits and focus returns to the trigger. | Not run. |
| 6 | [Notifications](http://localhost:6006/?path=/story/ui-socials-notifications--open) | `/?path=/story/ui-socials-notifications--open` | Inspect unread notifications. | The list and actions fit on screen. | Not run. |
| 7 | [Device notifications](http://localhost:6006/?path=/story/ui-socials-notification-preferences--setup-required) | `/?path=/story/ui-socials-notification-preferences--setup-required` | Inspect setup guidance. | The missing prerequisite is clear. | Not run. |
| 8 | [Sign-in](http://localhost:6006/?path=/story/ui-forms-site-login-login-panel--branded) | `/?path=/story/ui-forms-site-login-login-panel--branded` | Inspect the header and fields. | Branding and labels remain readable. | Not run. |
| 9 | [Navigation tabs](http://localhost:6006/?path=/story/ui-navigation-tabs--long-label) | `/?path=/story/ui-navigation-tabs--long-label` | Review the long tab label. | The active tab stays distinguishable. | Not run. |
| 10 | [Header](http://localhost:6006/?path=/story/ui-layout-header--mobile) | `/?path=/story/ui-layout-header--mobile` | Check the mobile navigation. | The menu trigger fits beside the brand. | Not run. |
| 11 | [Phone navigation](http://localhost:6006/?path=/story/ui-layout-header-page-header--phone-navigation) | `/?path=/story/ui-layout-header-page-header--phone-navigation` | Open the page menu at 375 px. Inspect Expressive Link, Warning and Priority Cover in light and dark modes. | The panel starts at least 16 px from the edge. The link sweeps on hover, the warning triangle and text are legible, and the image fills its frame. | Not run |

### Local verification

On November 6, 2026, the production app and Storybook built locally. The Tooltip keyboard story passed with focus, accessible description and Escape dismissal assertions. Six homepage browser checks passed across desktop and mobile, including the CSS backdrop, reduced motion, card details, preview keyboard navigation and layout overflow checks. The Storybook Aurora story rendered in the browser suite and was visually checked in dark mode. The homepage used one column with no horizontal overflow at 390 pixels.

### Related evidence and detail

- [Homepage browser checks](../../apps/devstudio/uitests/e2e/home/home.spec.ts)
- [Tooltip keyboard test](../../public-packages/ui/src/overlays/tooltip/Tooltip.test.tsx)
- [public-packages/ui/src/cards/card/Card.stories.tsx](../../public-packages/ui/src/cards/card/Card.stories.tsx)
- [e2e/portfolio/section-library.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/section-library.spec.ts)

Return to the [manual testing index](#index).

---

## ui-component-families

Run `pnpm storybook` with local fixtures. Use [the catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) to check the family imports and the Sections group at 390px and 1440px.

| Step | Open | Route | Action | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| 1 | [Radio Group](http://localhost:6006/?path=/story/ui-forms-radio-group--interaction) | `/?path=/story/ui-forms-radio-group--interaction` | Tab to Public and press Arrow Down. | Unlisted receives focus and selection. Password protected stays disabled. | Passed in Chromium at both widths with a 100ms keypress. Immediate key release timed out. |
| 2 | [Content Tabs](http://localhost:6006/?path=/story/ui-navigation-tabs--content-tabs-disabled-middle) | `/?path=/story/ui-navigation-tabs--content-tabs-disabled-middle` | Press Right Arrow on the first tab. | Selection skips the disabled tab. | Story interaction passed. |
| 3 | [Drawer sheet](http://localhost:6006/?path=/story/ui-overlays-drawer--sheet-interaction) | `/?path=/story/ui-overlays-drawer--sheet-interaction` | Open the sheet and press Escape. | Focus returns to the opener. | Story interaction passed. |
| 4 | [Section heading](http://localhost:6006/?path=/story/ui-sections-section-heading--responsive-compositions) | `/?path=/story/ui-sections-section-heading--responsive-compositions` | Resize the preview. | The document fits the available width. | No horizontal overflow in Chromium at either width. |

## Shared foundation and component styles

Start the [combined Storybook preview](../../public-packages/ui/docs/storybook.md#story-structure). Check the current stories at 390px and 1440px with Light, Dark and Copper selected.

| Open | Action | Expected | Actual |
| --- | --- | --- | --- |
| [Appearance Options](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--tabs) · [Palette Picker](http://localhost:6006/?path=/story/ui-editors-palette-picker--brand) | Switch tabs and select a brand tile by keyboard. | The controls are arranged in a grid, and the selected tile has a visible border. | Chromium verified both grid layouts in the six viewport and theme combinations. Manual steps **Not run**. |
| [Background layers](http://localhost:6006/?path=/story/ui-layout-background--dots-grids-and-lines) · [Drawer](http://localhost:6006/?path=/story/ui-overlays-drawer--default) · [Sheet](http://localhost:6006/?path=/story/ui-overlays-drawer--sheet-default) | Inspect the dots and lines, then open both overlays. | The patterns render, and the panels have edge lighting and a shadow. | Chromium verified both patterns, the drawer gradient and the sheet shadow in all six combinations. Drawer and Sheet interaction stories passed. |
| [Button](http://localhost:6006/?path=/story/ui-actions-button--default) · [Studio home](http://localhost:3001/) | Open the Button preview. In Studio, open Theme settings and switch color mode. | The Button preview and Studio use their shared colors and spacing. Studio retains its document focus and scroll rules. | The compiled Studio CSS contains one copy of the document and browser defaults. Studio manual steps **Not run**. |

## ui-design-library-pilot

**Review checks for 16 December.** Start Storybook with `pnpm storybook`. Use Platform Light, Platform Dark and Paper, then switch shadow strength to None.

1. Open [Layout picker](http://localhost:6006/?path=/story/ui-editors-layout-picker--choose) at `/?path=/story/ui-editors-layout-picker--choose` and [Theme picker](http://localhost:6006/?path=/story/ui-theme-theme-picker--theme-options) at `/?path=/story/ui-theme-theme-picker--theme-options`. Change the radio selection using the keyboard. Both picker surfaces use the small shadow. Chromium interaction and theme checks passed.
2. Open [Wizard](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--mobile-error) at `/?path=/story/ui-navigation-wizard-stepper--mobile-error` and [Chat input](http://localhost:6006/?path=/story/ui-chat-chat-input--all-variants) at `/?path=/story/ui-chat-chat-input--all-variants`. Check the current step, error text and stacked and inline inputs. The progress panel uses extra small elevation and the composer uses medium. Local stories passed.
3. Compare [Chat bubbles](http://localhost:6006/?path=/story/ui-chat-chat-bubble--variants) at `/?path=/story/ui-chat-chat-bubble--variants` and [Shadow contrast](http://localhost:6006/?path=/story/ui-theme-theme-scope--shadow-contrast) at `/?path=/story/ui-theme-theme-scope--shadow-contrast`. Sent messages have a smaller shadow than received messages. Controls retain their resting minimum and None removes visible elevation. Chromium passed across four strengths.
4. Open [Brand variants](http://localhost:6006/?path=/story/ui-src-navigation-brand--all-variants) at `/?path=/story/ui-src-navigation-brand--all-variants` and [Editor tree](http://localhost:6006/?path=/story/ui-editors-catalog-picker--tree-states) at `/?path=/story/ui-editors-catalog-picker--tree-states`. Check the three brand links, the wordmark examples and all six tree rows. Tab should focus Gallery. The dragging row uses a large shadow. The catalogue and focused stories passed. Visual approval **Not run**.
5. Check [icon colors](http://localhost:6006/?path=/story/ui-icons--theme-defaults) at `/?path=/story/ui-icons--theme-defaults` and [nested previews](http://localhost:6006/?path=/story/ui-effects-scroll-process--two-nested-previews) at `/?path=/story/ui-effects-scroll-process--two-nested-previews`. Compare each preview with its surrounding canvas in both modes. Text and icons should inherit the local contrast. Both accessibility scans passed.

For [shared UI integration](../conventions.md#loading-shared-ui), review the [button](http://localhost:6006/?path=/story/ui-actions-button--default). Check both themes and keyboard focus. In fixture-backed Studio, open [managed portfolios](http://localhost:3100/studio/portfolios), dismiss creation with Escape and check focus returns. At maximum font size, the compact profile trigger should stay 40px wide. Check former manager access after transfer using the [publication checklist](../dev-studio/publication.md). Record browser results on UIV2-039.

Run `pnpm storybook` with the local fixtures. Use Platform Light and Comfortable density for the dimensions below. Compare to the [browser expectations](../../public-packages/devtools/mystudio/design-library/compare-design-library.mjs) and [family register](../../public-packages/ui/docs/figma/ui-migration-register.csv). Repeat at 375px, 768px and 1440px with Platform Dark, Copper and Sand, including reduced motion. The December 12 checks used local Chromium on port 6016 for the effect variables and other pilot checks and a static Storybook build on port 6023 for Background, Feedback and Navigation. Links use the default port.

| Step | Open | Route | Action | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| 1 | [Background](http://localhost:6006/?path=/story/ui-layout-background--animated) | `/?path=/story/ui-layout-background--animated` | Pause Float and Bounce at 1.5s and Spin at 0.75s. Move over [Cursor Spotlight](http://localhost:6006/?path=/story/ui-layout-background--cursor-spotlight) and enable reduced motion. | Offsets are −12px and −24px. Spin reaches 90° on a square. The spotlight returns to center. | Passed. All seven tracks sampled. Full mask combinations **Not run**. |
| 2 | [Button motion](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-motion-presets) | `/?path=/story/ui-actions-button--expressive-button-motion-presets` | Hover Lift, hold it, release, then hover Sweep. Repeat with reduced motion. Check [Glass](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-appearances). | Lift by 2px, press to 97%, sweep in 400ms. Movement stops with reduced motion. Glass labels stay readable. | Passed. Glass rest contrast passed in 18 palette samples. Other browser engines **Not run**. |
| 3 | [Card](http://localhost:6006/?path=/story/ui-cards-card--motion-presets) | `/?path=/story/ui-cards-card--motion-presets` | Inspect Float and Pulse at 75% of each cycle. Enable reduced motion. | −12px and 0.55 opacity at 1.5s. No looping under reduced motion. | Passed. Full effect matrix **Not run**. |
| 4 | [Tabs](http://localhost:6006/?path=/story/ui-navigation-tabs--line-variant) | `/?path=/story/ui-navigation-tabs--line-variant` | Use Right Arrow twice, then tap Security. Try Down Arrow and Home on Vertical Line. Check [content layouts](http://localhost:6006/?path=/story/ui-navigation-tabs--content-tabs-all-variants). | Selection follows focus and skips Billing. The line transition lasts 150ms at base speed. Narrow content fits 327px. | Keyboard, touch and narrow layout passed. Full visual sign-off **Not run**. |
| 5 | [Media](http://localhost:6006/?path=/story/ui-displays-media--cover) | `/?path=/story/ui-displays-media--cover` | At 360px component width inspect the inset and hover. Repeat with reduced motion. | 328px crop at 16px inset, 106% scale over 200ms with ease-out and no zoom with reduced motion. | Passed for geometry and hover. Atlas lettering differs. |
| 6 | [Mobile owner](http://localhost:6006/?path=/story/ui-displays-cover--mobile) and [Mobile Visitor](http://localhost:6006/?path=/story/ui-displays-cover--mobile-visitor) | `/?path=/story/ui-displays-cover--mobile` and `/?path=/story/ui-displays-cover--mobile-visitor` | Compare both at 320 and 375px. Tap Change cover or Add friend. Repeat with the regular Visitor story. Check the six [reference frames](../../public-packages/devtools/mystudio/design-library/design-library.md#match-the-story-to-the-reference) separately. | No horizontal scroll or clipped action. Parent widths of 375, 768 and 992px yield heights of 374, 462 and 438px. Visitors never see Change cover. | 20 December Chromium passed all six frames and 60 phone checks across five widths and four appearances. Initials replace the avatar fixture. |
| 7 | [Table tabs](http://localhost:6006/?path=/story/ui-collections-data-table--interaction) | `/?path=/story/ui-collections-data-table--interaction` | From Outline press Right Arrow, Home, select a row and change page. | The selected tab controls the named panel. Selection and paging work after returning. | Passed. Five invalid panel warnings cleared. |
| 8 | [Language selector](http://localhost:6006/?path=/story/ui-navigation-language-selector--compact) | `/?path=/story/ui-navigation-language-selector--compact` | Inspect the accessible name, press Enter, select a language and check focus. | The name includes the visible code once. The trigger is 36px tall and regains focus. | Passed for compact controlled and uncontrolled cases. |
| 9 | [Resizable](http://localhost:6006/?path=/story/ui-layout-resizable--horizontal) | `/?path=/story/ui-layout-resizable--horizontal` | Inspect the rail and grip. In Keyboard Resize tab to the separator and press Right Arrow. | 1px rail, 18px grip with shadow/xs. Focus is visible and the split changes. | Grip geometry, shadow and keyboard change passed in Chromium. |
| 10 | [Account](http://localhost:6006/?path=/story/ui-navigation-sidebar--nav-user-open) and [team](http://localhost:6006/?path=/story/ui-navigation-sidebar--team-switcher-open) | [Account keyboard actions](http://localhost:6006/?path=/story/ui-navigation-sidebar--nav-user-keyboard-actions) and [team keyboard actions](http://localhost:6006/?path=/story/ui-navigation-sidebar--team-switcher-keyboard-actions) | Tab to the trigger and press Enter. Try Tab, Shift+Tab, End, Home and Escape. Reopen and select the last item. Repeat by touch. | Focus stays in the visible menu, Escape restores the trigger and selection runs once. Both menus use shadow/xl with 8px vertical offset and 16px blur. | 20 December Chromium passed keyboard, touch and shadow checks. Both open stories still report `aria-hidden-focus` on the hidden background. Screen reader testing **Not run**. |
| 11 | [Scoped tokens](http://localhost:6006/?path=/story/ui-theme-theme-scope--scoped-tokens) | `/?path=/story/ui-theme-theme-scope--scoped-tokens` | Compare the four pairs in Light and Dark on desktop and at 375px. | Utility and CSS copies have matching shadow, type size and radius in each pair. None removes elevation. | Passed. The compiled matrix matched 96 shadow, 120 radius and 324 text cases. |
| 11a | [Shadow contrast](http://localhost:6006/?path=/story/ui-theme-theme-scope--shadow-contrast) | `/?path=/story/ui-theme-theme-scope--shadow-contrast` | Switch between None, Soft, Medium and Strong at desktop and 375px. Compare each utility with its CSS variable. Switch brands. | Pairs match. In Light, Soft uses 6% for xs, 7.5% for sm and 12% for lg. In Dark, these become 25%, 31.25% and 50%. The xs blur is 1px and sm is 3px. None removes elevation in both modes. | Chromium verified all four strengths and the Soft values in both modes. Manual brand and 375px checks **Not run** for the updated shadows. |
| 11b | [Icon playground](http://localhost:6006/?path=/story/ui-icons--provider-settings) and [color roles](http://localhost:6006/?path=/story/ui-icons--theme-defaults) | `/?path=/story/ui-icons--provider-settings` | Change icon color, size, stroke width and scaling in the toolbar. Override them in Controls and reset. Compare Light and Dark. | The playground follows the toolbar after reset. Every icon matches its label. Status and button colors stay intact. | Chromium verified all four roles and button and status colors in both modes. Verified Primary, 48px, fixed 1.5px strokes after reload and after resetting a 32px override. |
| 12 | [Card glow](http://localhost:6006/?path=/story/ui-cards-card--hover-effects) | `/?path=/story/ui-cards-card--hover-effects` | Hover Glow, then Tab to its link. Repeat with reduced motion. | No default inset. The 16px primary glow reaches 20% in 150ms without changing the border. Reduced motion suppresses it. | Passed in Chromium. |
| 13 | [Reveal hints](http://localhost:6006/?path=/story/ui-cards-reveal-card--with-hints) | `/?path=/story/ui-cards-reveal-card--with-hints` | Compare the visible button with its accessible name. Tab, press Escape, then open and close by tapping. | One accessible name follows the visible hint and the expanded state changes. | Passed with keyboard and 390px touch in Light and Dark. |
| 14 | [Gallery collection](http://localhost:6006/?path=/story/ui-collections-gallery--all-variants) | `/?path=/story/ui-collections-gallery--all-variants` | Inspect an item in each layout with Soft elevation. | Carousel uses 2px y offset and 4px blur at 8%. Grid, Mosaic and Stack use 5px and 10px at 12%. | All four passed in Chromium. |
| 15 | [Popover](http://localhost:6006/?path=/story/ui-overlays-popover--appearance) | `/?path=/story/ui-overlays-popover--appearance` | Open each density and shadow example, including the override. | Padding follows 12, 16 and 20px. The 5px offset and 10px blur use 0%, 12%, 24% or 36% alpha. The override removes elevation. | Passed in local Chromium. |
| 16 | [Command](http://localhost:6006/?path=/story/ui-overlays-command--in-dialog) and [Drawer](http://localhost:6006/?path=/story/ui-overlays-drawer--default) | `/?path=/story/ui-overlays-command--in-dialog` and `/?path=/story/ui-overlays-drawer--default` | Open the palette. Type and press Escape. Inspect the Drawer and Sheet in both themes. | The palette casts one large shadow and returns focus. Edge panels retain two directional shadows over a 50% black backdrop. | Passed locally. |
| 17 | [Paper](http://localhost:6006/?path=/story/ui-layout-paper--shadow-strength) and [Toast](http://localhost:6006/?path=/story/ui-feedback-toast--compact) | `/?path=/story/ui-layout-paper--shadow-strength` and `/?path=/story/ui-feedback-toast--compact` | Compare default, highlighted and glass Paper. Switch Toast from compact to inline at 320px. | Paper keeps its glow or glass blur. Glass uses lg, default uses md. Compact Toast fits with lg elevation and inline uses md. | Passed in local Chromium. |
| 18 | [Profile avatars](http://localhost:6006/?path=/story/ui-feedback-avatar--sizes) | `/?path=/story/ui-feedback-avatar--sizes` | At base text scale compare both profile sizes, then change density. | Profile sizes stay at 96px and 160px with 26px and 60px initials. | Passed locally at three densities. |
| 19 | [Progress](http://localhost:6006/?path=/story/ui-feedback-progress--values) and [Skeleton](http://localhost:6006/?path=/story/ui-feedback-skeleton--shapes) | `/?path=/story/ui-feedback-progress--values` and `/?path=/story/ui-feedback-skeleton--shapes` | Compare 320px, 390px and 900px. Enable reduced motion at 390px. Repeat with [animation off](http://localhost:6006/?path=/story/ui-feedback-progress--indeterminate-without-animation). | Both examples fit. Hatching and dots stay visible. Decorative loading motion stops. | Passed locally. Animated stripe geometry remains open. |
| 20 | [Alert](http://localhost:6006/?path=/story/ui-feedback-alert--variants) and [Banner](http://localhost:6006/?path=/story/ui-feedback-banner--tones) | `/?path=/story/ui-feedback-alert--variants` and `/?path=/story/ui-feedback-banner--tones` | Inspect both icon tiles and Banner text. Narrow the viewport to 320px. | Icon backgrounds use 14% tint. Banner text uses 18px line height. Alert wraps without horizontal scrolling. | Passed locally. |
| 21 | [Open panel](http://localhost:6006/?path=/story/ui-navigation-navigation-menu--open-panel) and [inline panels](http://localhost:6006/?path=/story/ui-navigation-navigation-menu--inline-panels) | `/?path=/story/ui-navigation-navigation-menu--open-panel` | Compare desktop at 1280px to 390px dark compact with reduced motion and 320px Indigo spacious. Scroll to Browse templates, focus Templates and press Escape. | Desktop panel measures 960×448px. Narrow layouts stack without horizontal scrolling. Explore regains focus. | Passed locally. Open Panel still reports a hidden focus target. |
| 22 | [Profile menu](http://localhost:6006/?path=/story/ui-navigation-profile-menu--mobile-constrained) and [icon rail](http://localhost:6006/?path=/story/ui-navigation-sidebar--icon-rail) | `/?path=/story/ui-navigation-profile-menu--mobile-constrained` | Tab to the final link in the short menu. Inspect the collapsed team and account buttons. | Links remain reachable above the footer. Buttons retain accessible names without overflowing the rail. | Passed locally. Sidebar landmark warnings cleared. |
| 23 | [Mobile menu](http://localhost:6006/?path=/story/ui-navigation-mobile-menu--closed) | `/?path=/story/ui-navigation-mobile-menu--closed` | Tap Open menu and Close menu. Check the footer gap at comfortable density and inspect all four shadow strengths. | One 16px gap above Create CV. XL shadow alpha goes from 0% to 16%, 32% and 48% in light mode and 0% to 66.7%, 100% and 100% in dark mode. Focus returns to Open menu. | Passed locally. |
| 24 | [Effect variables](http://localhost:6006/?path=/story/storybook-effects--default) and [scoped overrides](http://localhost:6006/?path=/story/storybook-effects--scoped-overrides) | `/?path=/story/storybook-effects--scoped-overrides` | Compare Subtle and Custom in a browser with typed CSS attributes. Try a new `data-effect-glass-blur` value on Custom, then remove it. Switch intensities in the main story. | Custom starts at 18px glass blur and 14px glow. Subtle stays at 4px and 8px. Removing a local attribute restores the inherited value. | All 46 attribute mappings and sibling isolation passed in Chromium at 320px, 390px and 1280px. In Firefox 141 the compiled CSS kept the 4px preset and applied a direct 23px override. |
| 25 | [Motion off](http://localhost:6006/?path=/story/storybook-effects--motion-off) | `/?path=/story/storybook-effects--motion-off` | Play beams and gradient text in Default, then in Motion Off and with reduced motion. Try pointer effects on touch. | The loop control works under normal motion. Disabled motion keeps the duration and distance multipliers at zero. Touch keeps pointer effects off. | Passed in local Chromium with touch and reduced motion emulated. |
| 26 | [Effect controls](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--effects) and [dialog](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light) | `/?path=/story/ui-editors-appearance-appearance-dialog--wide-light` | Select Subtle, expand Glow and choose 38px for Glow blur. Choose Default in the preview. Reset the dialog and press Escape. Repeat at 320px and with reduced motion. | The scoped blur changes from 8px to 38px and returns to 8px on Default. Reset removes the overrides. Focus returns to the opener and the root keeps its values. | Chromium passed the scoped override, reset and focus checks at 320px, 390px and 1280px. Hosted account sync **Not run**. |
| 24 | [Navigation Menu](http://localhost:6006/?path=/story/ui-navigation-navigation-menu--all-variants) | `/?path=/story/ui-navigation-navigation-menu--all-variants` | Open Explore in both examples at desktop width in Platform Light and Dark. Repeat step 21 at 320×568px. | Two destinations fit without a scrollbar. Exactly one XL shadow per panel. Long menus still scroll to the final action. | Passed locally. |
| 27 | [Video Player](http://localhost:6006/?path=/story/ui-displays-video-player--all-variants) and [Inside Media](http://localhost:6006/?path=/story/ui-displays-video-player--inside-media) | `/?path=/story/ui-displays-video-player--all-variants` and `/?path=/story/ui-displays-video-player--inside-media` | Compare native and embedded frames, then switch shadow strength from None to Strong. | One large shadow per standalone surface. Nested frames and captions add none. | Nested player passed in Chromium. Media shadow strength passed at four levels. |
| 28 | [Lightbox](http://localhost:6006/?path=/story/ui-displays-lightbox--open) | `/?path=/story/ui-displays-lightbox--open` | Open at 1000px, 375px and 320px. Advance with ArrowRight and close with Escape. | Desktop arrows overlay the image. Phone arrows sit below it. Controls measure 48px. The counter updates and focus returns. | Passed at all three widths. The borderless xl panel measured 720×499px on desktop. |
| 29 | [Code block](http://localhost:6006/?path=/story/ui-displays-code--code-block-default) and [Code sizes](http://localhost:6006/?path=/story/ui-displays-code--sizes) | `/?path=/story/ui-displays-code--code-block-default` and `/?path=/story/ui-displays-code--sizes` | Switch density and narrow the viewport. | Code chips wrap as a group. The two-line block uses 18px line height with density-aware padding and a small shadow. | Block and code sizes fit at all three densities. |
| 30 | [Gallery](http://localhost:6006/?path=/story/ui-collections-gallery--grid) and [Carousel](http://localhost:6006/?path=/story/ui-collections-gallery--carousel) | `/?path=/story/ui-collections-gallery--grid` | Give the gallery 1080px in Platform Light, Comfortable. Compare the cards and controls. | Four 252px grid items with lg shadows, 320px slides with md shadows and 48px controls. | Passed in local Chromium. Both use a 24px gap. |
| 31 | [Collection Card](http://localhost:6006/?path=/story/ui-cards-card-collection-card--default) and [numbered questions](http://localhost:6006/?path=/story/ui-collections-accordion--accordion-collection-numbered) | `/?path=/story/ui-cards-card-collection-card--default` | At desktop width click Edit. Open a numbered question, then press ArrowDown. | The 434px card keeps a 410px cover. Focus moves to the next question. | Passed in local Chromium. The indicator measured 44px. |
| 32 | [Table](http://localhost:6006/?path=/story/ui-collections-data-table--default) | `/?path=/story/ui-collections-data-table--default` | Use a 320px Indigo Spacious viewport and 390px Platform Dark Compact with reduced motion. | Toolbar buttons wrap and only the table scrolls sideways. | Passed in local Chromium at both widths. |
| 33 | [Horizontal folders](http://localhost:6006/?path=/story/ui-collections-folder-stack--horizontal) and [Collapsible](http://localhost:6006/?path=/story/ui-collections-disclosure-item--collapsible-default) | `/?path=/story/ui-collections-folder-stack--horizontal` | Select Reading room plans with Enter on desktop and tap it at 320px. Reset the order. Check Collapsible in Indigo Spacious. | The sheet shows the selected title and June date, then returns to May. The disclosure fits the page. | Passed in local Chromium. Horizontal folders measured 808×248 at the design width. |
| 34 | [Masonry](http://localhost:6006/?path=/story/ui-collections-masonry--default) and [website preview](http://localhost:6006/?path=/story/ui-displays-iframe-preview--loading-review) | `/?path=/story/ui-collections-masonry--default` | Compare with horizontal folders at 320px, 375px and 1000px. | Individual cards, valid previews and folder sheets use lg. Folder tabs use md. | Passed in local Chromium. |
| 35 | [Tag and Chip](http://localhost:6006/?path=/story/ui-feedback-tag--selectable) and [Avatar](http://localhost:6006/?path=/story/ui-feedback-avatar--appearances) | `/?path=/story/ui-feedback-tag--selectable` | Use Tab, Space and Enter to select and remove. Compare the image and initials with Alert. | Selection and removal work independently. Tags and chips use sm. Both Avatar and Alert use md. | Passed in local Chromium. |

The pilot runner passed 119 stories without accessibility warnings. The wider Design Library run covered 805 stories in 133 files and includes the pilot. All component tests passed. Sixteen stories reported accessibility warnings on the rerun after fixing RevealCard. The register lists exact stories and rules. The two section navigation story files were deferred. Hosted visual approval and Dev Mode readback are **Not run**.

## mystudio-shared-ui-migration

Mystudio uses `@mystudio/ui` for shared controls and the foundation and `@internal/pageforge` for the portfolio and site editors.

Use the [local Studio browser fixtures](#before-you-start) with a fictional signed-in owner. Use an administrator fixture for Trello. Start the current Storybook for shared components. Run the checks at desktop and phone widths, then repeat in light, dark and Sand.

Studio and shared UI typechecks passed. The focused run passed 26 tests. The current and combined Storybooks built. Local browser verification was blocked by the environment's port permissions. The broader verification stopped at the checkout's existing missing `@mystudio/ui/motion-presence` export target.

| Step | Open | Route | Action | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| 1 | [Expressive Link](http://localhost:6006/?path=/story/ui-actions-button--expressive-link) | `/?path=/story/ui-actions-button--expressive-link` | Tab to Open preview and press Enter. | The control is a focusable link with its own destination. | Native anchor verified in Vitest. Browser **Not run**. |
| 2 | [Studio sites](http://localhost:3100/studio/sites) | `/studio/sites` | Open a fixture site's page editor and choose Open saved preview. | The saved page preview opens in a new tab. | **Not run**. |
| 3 | [Job Hunter](http://localhost:3100/studio/jobs) | `/studio/jobs` | Open Profile menu with Enter, choose Job settings, reopen the menu and press Escape. | Job settings opens. Escape returns focus to the trigger. Administrator-only destinations stay hidden for a standard account. | **Not run**. |
| 4 | [Sample portfolio](http://localhost:3100/portfolios/examples/maya-chen) | `/portfolios/examples/maya-chen` | Tab to the skip link and activate it. Open a project from the portfolio. | The skip link takes focus past the header and the project remains reachable. | **Not run**. |
| 5 | [Trello boards](http://localhost:3100/studio/trello) | `/studio/trello` | Open the page as an administrator with fixture Trello credentials omitted. | The connection notice explains that Trello is unavailable. | **Not run**. |
| 6 | [Lightbox](http://localhost:6006/?path=/story/ui-displays-lightbox--default) | `/?path=/story/ui-displays-lightbox--default` | Open the gallery, press Right Arrow and then Escape. | The gallery advances and focus returns to Open gallery. Arrow keys inside an editable preview control stay with that control. | Keyboard navigation, focus restoration and editable input behavior passed in Vitest. Browser **Not run**. |
| 7 | [Portfolio password gate](http://localhost:6006/?path=/story/ui-forms-portfolio-password-gate--incorrect-password) | `/[username]/access` in Studio | Enter the wrong password, then retry with the fixture password on the app route. | A failed attempt can be retried. The correct password opens the protected portfolio. | Storybook verified the wrong-password error. App route **Not run**. |
| 8 | [Testimonial review queue](http://localhost:6006/?path=/story/ui-sections-review-section--pending-review-queue) | `/[username]/review` in Studio | Approve or reject a fixture testimonial as the portfolio owner. | The pending decision is saved and the queue refreshes. | Storybook verified both decisions and the revision passed to the action. App route **Not run**. |
| 9 | [Site login screen](http://localhost:6006/?path=/story/ui-forms-site-login-login-panel--default) | `/login` in Studio | Toggle password visibility and locate the policy links. | The current value stays intact, and both policies remain reachable. | Storybook verified password visibility. Unit tests verified both policy links. App route **Not run**. |
| 10 | [Theme toggle](http://localhost:6006/?path=/story/ui-navigation-theme-toggle--settings) | `/studio` or `/[username]` | Open **Appearance controls**, switch mode, then open **Theme settings**. | The mode changes and the settings dialog opens. | Storybook verified mode toggling and opening settings. App route **Not run**. |
| 11 | [UI foundation](http://localhost:6006/?path=/story/storybook-foundations--themes) and [fixture home](http://localhost:3100/) | Storybook and `/` | Run Storybook and the local fixtures. Change mode and accent, then reload the homepage. | The UI foundation supplies colors and spacing. Studio keeps its own document defaults and the saved preference. | Passed in local Chromium. Checked light, dark and copper in Storybook at 1440px and 390px, plus preference persistence on desktop and mobile fixtures. |
| 12 | [Standalone map](http://localhost:6006/?path=/story/ui-displays-location-map--custom-labels) and [notifications](http://localhost:6006/?path=/story/ui-feedback-toast--controlled-notification) | Storybook | Start Storybook. Check the map labels before loading it. Open the notification example and dismiss the message. | The host supplies Turkish map labels and receives the dismiss action. | Passed in local Storybook tests. |

## ui-storybook-qa

Run `pnpm storybook` on port 6006. Open [Card](http://localhost:6006/?path=/story/ui-cards-card--default) and [Button](http://localhost:6006/?path=/story/ui-actions-button--default). Choose Sand, Dark and Compact. Check that the selected settings persist between stories. Manual result **Not run**.

For the mixed migration fixtures in steps 5–7, use the combined build or run `STORYBOOK_SCOPE=combined pnpm --filter storybook-app exec storybook dev -p 6008`. Use the built-in fictional data. No app account is needed. See the [category QA and Code Connect guide](../../public-packages/ui/docs/storybook.md).

| Step | Open | Route | Action | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| 1 | [Storybook home](http://localhost:6006/) | `/` | Open with a fresh browser session. Follow **Explore foundations** and open each of the five groups. | Welcome comes first. The overview, Colors, Geometry, Visual Effects, Motion and Themes load and link to Figma. | The static index passed the Welcome ordering and route checks. Browser navigation **Not run**. |
| 2 | [Colors](http://localhost:6006/?path=/story/storybook-foundations--colors) | `/?path=/story/storybook-foundations--colors` | Toggle White, Sand and Aqua in Light and Dark. | Semantic swatches update. Primitive swatches preserve their color. | **Not run**. |
| 3 | [Geometry](http://localhost:6006/?path=/story/storybook-foundations--geometry) | `/?path=/story/storybook-foundations--geometry` | Change Density from Compact to Comfortable and Spacious. Try Phone, Tablet and Desktop. | The spacing bars grow with density. Specimens remain within the canvas. | **Not run**. |
| 4 | [Responsive SectionHeading](http://localhost:6006/?path=/story/ui-sections-section-heading--responsive-compositions) | `/?path=/story/ui-sections-section-heading--responsive-compositions` | Open the three width groups at Phone and Desktop. Check Library stat beside or below its heading. | Each group has seven labeled variants. The stat stacks when space is narrow. | **Not run**. |
| 5 | [Mixed composition](http://localhost:6008/?path=/story/storybook-migration-qa--mixed-composition) | `/?path=/story/storybook-migration-qa--mixed-composition` | Compare the two Sand Light examples and the Aqua Dark example. Change the toolbar theme. | Same-theme v1/v2 samples share color roles. The Aqua sample keeps its own colors and density. | **Not run** in the browser. The preview scope unit test passed. |
| 6 | [Keyboard actions](http://localhost:6008/?path=/story/storybook-migration-qa--keyboard-actions) | `/?path=/story/storybook-migration-qa--keyboard-actions` | Tab to **Save example** and press Enter. Inspect **Unavailable** and **Saving example**. | Focus is visible, the save result is announced, and disabled/loading actions cannot be activated. | **Not run**. |
| 7 | [Reduced motion](http://localhost:6008/?path=/story/storybook-migration-qa--reduced-motion) | `/?path=/story/storybook-migration-qa--reduced-motion` | Inspect the loading action and confirm its indicator is still. | The indicator remains visible and the button remains busy. | **Not run**. |
| 8 | [Figma SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332) | `/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=117-332` | In Dev Mode, compare the live connection with the parsed v2 candidate and check the responsive variant and action slots. | The v2 candidate points to the canonical master and its real public source. The active v1 connection remains until cutover. | The live master and existing React snippets were read. Both configs parsed successfully. v2 Dev Mode readback **Not run** pending publication authorization. |
| 9 | [Storybook Welcome](http://localhost:6006/?path=/story/storybook-welcome--welcome) | `/?path=/story/storybook-welcome--welcome` | Select **Browse components** and find Button in the shared UI catalog. Return to Storybook and open Button Variant States from the sidebar. | The catalog lists the Button import and Figma master, and the story shows the button variants. | Not run. |
| 10 | [Button Variant States](http://localhost:6006/?path=/story/ui-actions-button--variant-states) | `/?path=/story/ui-actions-button--variant-states` | Compare compact text and icon sizes, including disabled cells. Open the expressive matrix. | The compact matrix has 96 labeled samples and the expressive matrix has 120. | Both counts and rendered controls verified in Chrome. |
| 11 | [Compact comments error](http://localhost:6006/?path=/story/ui-socials-comment-comments--compact-load-failed) | `/?path=/story/ui-socials-comment-comments--compact-load-failed` | Open the story at Phone and check the draft and retry control. | The alert and retry control render, with the draft field available. | Chrome rendered the field, alert and retry control. Phone sizing **Not run**. |
| 12 | [WeekSelector variants](http://localhost:6006/?path=/story/ui-planning-week-selector--all-variants) | `/?path=/story/ui-planning-week-selector--all-variants` | Check each selected day in the wide and compact examples. | The selected date, plan and pressed state match across 14 examples. | Chrome rendered 14 examples. Verification of every pressed state **Not run**. |
| 13 | [Background All Variants](http://localhost:6006/?path=/story/ui-layout-background--all-variants) | `/?path=/story/ui-layout-background--all-variants` | Open All Variants, Hero Effects Dark and Hero Effects Light. Compare Effects, Gradients and Overlays at desktop and phone widths. | Each category shows labeled samples together. Galleries use three columns on desktop and one on phones. Hero effects respect their light or dark story settings. | Passed in Chromium at 1440px and 390px. All 34 Background stories passed Storybook tests and accessibility checks. |
| 14 | [Button](http://localhost:6006/?path=/story/ui-actions-button--all-variants), [Expressive Button](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-all-variants), [Card](http://localhost:6006/?path=/story/ui-cards-card--all-variants), [Media](http://localhost:6006/?path=/story/ui-displays-media--all-variants), [Board Column](http://localhost:6006/?path=/story/ui-planning-board-board-column--column-states), [Section Heading](http://localhost:6006/?path=/story/ui-sections-section-heading--all-variants) | Open the linked local stories. | Compare the labeled groups at 1440px and 390px. | Related samples appear together. The galleries fit the phone canvas, and heading compositions have a full row. | All six layouts passed in Chromium at both widths. Storybook ran 128 story tests and accessibility checks with no violations. |
| 15 | [Homepage](http://localhost:6006/?path=/story/ui-platform-home-section-home-sections--websites) and [Avatar Image](http://localhost:6006/?path=/story/ui-feedback-avatar--image) | `/?path=/story/ui-platform-home-section-home-sections--websites` and `/?path=/story/ui-feedback-avatar--image` | Open both fixtures locally, then under a URL subpath. | Site artwork and the avatar load at both paths. | Not run. |

The static build and focused unit tests ran locally. The Storybook browser runner could not bind a local port in the managed environment. The existing Storybook workflow now runs these browser fixtures before publishing. Initial Chromatic baseline approval is pending.

Return to the [manual testing index](#index).

---

## storybook-previews

**Storybook section and Studio previews**

**Scope/status:** Implemented. These checks use fictional Storybook fixtures.

**Prerequisites:** Start `pnpm --filter storybook-app storybook` on port 6006. No account, migration, email app, or AI service is needed.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Features](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--features` | Open Default in the desktop canvas. | Three Atlas features appear in a grid with no bullets. | Chromium verified the three columns and cards locally. |
| 2 | [FAQ](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--faq` | Expand **How long does a project take?** | The design sprint answer appears. | Chromium verified the answer locally. |
| 3 | [Gallery](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--gallery-grid) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--gallery-grid` | Open **View Atlas interface**, press Right Arrow, then press Escape. | The lightbox opens, advances to Orbit identity, and closes. | Chromium verified all three actions locally. |
| 4 | [Masonry Default](http://127.0.0.1:6006/?path=/story/ui-collections-masonry--default) and [Masonry Compact](http://127.0.0.1:6006/?path=/story/ui-collections-masonry--two-columns) | `/?path=/story/ui-collections-masonry--default`, `/?path=/story/ui-collections-masonry--two-columns` | Open Default at 1150px and 390px, then open Compact at 1150px. Compare Field notes, Color study, and Atlas interface. | Default shows three columns on desktop and one on mobile. Compact shows one column on desktop. Portrait, square, and landscape images keep their natural proportions, with a consistent gap between consecutive cards in each column. | Chromium verified the column counts, rendered image ratios, card gaps, and absence of horizontal overflow. |
| 5 | [Contact Form](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--contact-form) | `/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--contact-form` | Inspect the email, subject, message, and **Open email app** controls. | The preview matches the live form layout and all controls are disabled. | Chromium verified disabled controls. The unit suite verifies that the preview has no nested form. |
| 6 | [Assistant tools](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-assistant-tools--default) | `/?path=/story/pageforge-portfolio-assistant-tools--default` | Select **Improve selected writing**. | Writing fields appear beneath the task legend, above the feedback and source links. | Chromium verified the task change locally. |
| 7 | [Private CV versions](http://127.0.0.1:6006/?path=/story/pageforge-portfolio-cv-versions-cv-versions-editor--default) | `/?path=/story/pageforge-portfolio-cv-versions-cv-versions-editor--default` | Click **Create fresh version from profile**, edit **Version name**, and click **Save CV versions**. | The unsaved state clears and the download link appears. | Chromium verified the save against the story fixture. Private storage and download verification are covered in the [CV versions guide](#cv-versions). |

Local app cross-check with the existing fixture server

- [Public portfolio](http://localhost:3100/library-engineer), route `/library-engineer`. Fill **Your email** at 1150px and 390px. The public contact control accepts input and the page fits the viewport. Chromium passed both widths.
- [Owner editor](http://localhost:3100/desktop-custom-owner/edit), route `/desktop-custom-owner/edit`. With the existing owner fixture session, open the editor and look for **Custom sections**. Chromium verified the editor and its control loaded. The Storybook fixture covers the updated Assistant and CV interactions.

Return to the [manual testing index](#index).

---

## ui-chat-review-checks

### Chat composer rows, shimmer and message metadata

Start Storybook with `pnpm storybook` on this PR branch. Use the fictional story data. No account is needed for Storybook. Where a step calls for Studio, use a disposable signed-in draft.

1. [Open the fixture](http://localhost:6006/?path=/story/ui-chat-chat-input--all-variants) at `/?path=/story/ui-chat-chat-input--all-variants`. Press Enter in an empty input, then compose text using a system IME and press Enter to confirm composition. Commit the text and press Enter again. Compare disabled Clear. **Expected:** Empty and composing input send nothing. Enter after composition sends once, and disabled Clear leaves content intact. **Manual result:** **Not run**.
2. [Open the fixture](http://localhost:6006/?path=/story/ui-chat-chat-bubble--default) at `/?path=/story/ui-chat-chat-bubble--default`. Compare the received message showing time and the sent message showing read status. **Expected:** The timestamp and status each follow their own visibility setting. **Manual result:** **Not run**.
3. [Open Chat Composer variants](http://localhost:6006/?path=/story/ui-chat-chat-input--all-variants) at `/?path=/story/ui-chat-chat-input--all-variants`. Compare the empty inline and stacked drafts at desktop and mobile widths. Enter four lines with Shift+Enter between them. **Expected:** Each draft starts with space for three lines and scrolls to the fourth line without growing or sending. **Result:** Storybook checked all variant heights. In local Chromium, the stacked desktop and inline mobile drafts stayed 72px tall and scrolled to the fourth line while keeping the draft.
4. [Open Chat Composer variants](http://localhost:6006/?path=/story/ui-chat-chat-input--all-variants) at `/?path=/story/ui-chat-chat-input--all-variants`. Watch the outline of each composer, then open the [dark reduced-motion preview](http://localhost:6006/?path=/story/ui-chat-chat-input--all-variants&globals=mode:dark;motion:reduced). **Expected:** The shimmer follows the outer edge of the form when animation is on and stays still when it is off. **Result:** Chromium confirmed a 35% trail and 85% peak on the 1px border, a 12s loop and no movement with reduced motion in light and dark modes.

## studio-chat

**Fullscreen Studio chat and provider failure/streaming behavior**

**Scope/status:** Implemented UI; provider access is optional.

**Prerequisites:** Use a disposable entitled account and configured provider or fixtures; never use real private client content.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Open the fullscreen chat, enter a fictional edit request and send. | The conversation/composer fit desktop and phone widths; configured generation shows progress and incremental output where streaming is enabled. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Inspect the proposal and use Accept all proposed changes, then Apply selected changes to draft. | Nothing saves from generation/review alone; applying changes the local draft only. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Choose Save draft and follow the editor link. | Only an explicit private save occurs; publication remains a separate editor action. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Use fixtures for missing provider configuration, stream failure and denied access; retry. | Errors are readable, pending UI settles and no partial change is silently saved; keys/raw provider payloads stay out of the UI. | Not run |
| 5 | [Studio assistant story](http://127.0.0.1:6006/?path=/story/assistant-src-studio-ui-studiochat--welcome) | `/?path=/story/assistant-src-studio-ui-studiochat--welcome` | Select a starter, send the message, and click **New chat**. | The starter fills the composer, the reply appears in the thread, and reset returns to the welcome screen. | Chromium verified the sequence at 1200px. |
| 6 | [Visitor assistant story](http://127.0.0.1:6006/?path=/story/assistant-src-chat-ui-portfoliovisitorchat--welcome) | `/?path=/story/assistant-src-chat-ui-portfoliovisitorchat--welcome` | At 390px, send a starter question, then open **Workspace** and click **New chat**. | The thread and composer fit the screen, and the mobile menu can reset the conversation. | Chromium verified the sequence at 390px. |
| 7 | [Local Studio chat](http://localhost:3100/studio/chat) | `/studio/chat` | With the disposable chat owner fixture, send a request, accept and apply the proposal, then click **Save draft**. | Only the explicit save persists the accepted changes. | Chromium verified review, apply, and private save at 390px with a mocked assistant response. |

### Related evidence and detail

- [e2e/edit/studio-chat.spec.ts](../../apps/devstudio/uitests/e2e/edit/studio-chat.spec.ts)
- [apps/devstudio/src/app/api/chat/stream/route.test.ts](../../apps/devstudio/src/app/api/chat/stream/route.test.ts)

Return to the [manual testing index](#index).

---

## template

**Feature name — manual testing**

**Scope/status:** Implemented / optional configured integration / partial checkpoint.

**Prerequisites:** Matching preview/commit, disposable account roles, fictional fixtures, migration and service configuration. Specify any operation that consumes a test allowance.

Use [shared setup and result rules](#before-you-start). Replace the hostname/account placeholders. Tabs use their parent page route.

**Manual result:** Not run. Record preview URL, commit/PR, tester/date, role and safe evidence when executing.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open feature](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Replace with the exact control and primary action. | State the observable result. | Not run |
| 2 | [Open feature](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Reload or revisit the feature. | State what persists and what stays private. | Not run |
| 3 | [Open feature](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Exercise a safe failure/retry/conflict or unauthorized role where relevant. | State the safe result and recovery action. | Not run |

### Related evidence and detail

Link the relevant source, automated suite and setup document using actual repository paths. Describe any remaining integration or deployment verification. Add this guide to the [manual testing index](#index) and link it from the PR.

---

## testimonial-reviews

**Testimonial reviews**

### Scope/status

The owner of the original portfolio can approve or reject visitor testimonials from the Reviews tab of the profile editor. Decisions take effect independently of CV draft saves.

### Prerequisites

Use a disposable preview containing this change and the `protect_portfolio_reviews` migration. Configure the preview’s server-side Supabase service-role key for original portfolio testimonial intake and public display. Use a confirmed account that owns the preview’s `main` profile, a separate confirmed workspace account, and two pending fictional testimonials. For the intake step, configure main portfolio chat in the preview.

Use the [shared setup and result rules](#before-you-start). Replace the example hostname and usernames with the matching preview.

### Manual result

Preview verification pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Original portfolio](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Complete a fictional referral in main portfolio chat. | The entry appears in the owner’s review queue and stays off the public portfolio while pending. | Preview not run. Local migration test verifies that intake queues a pending review. |
| 2 | [Reviews redirect](https://mydevstudio.vercel.app/reviews) | `/reviews` | Open the link as the original owner and inspect the queue at desktop and mobile widths. | The link opens the editor’s **Reviews** tab with the pending count and both actions. | Local browser fixture passed. Preview not run. |
| 3 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit?tab=reviews) | `/test-owner/edit` | Click **Approve** on the first card and **Reject** on the second, then reload. | Each decision removes its card. The empty state remains after reload. | Local browser and migration tests passed. Preview not run. |
| 4 | [Original portfolio](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Open the published page in a signed-out window. | The approved testimonial appears. The rejected testimonial stays private. | Local browser fixture passed. Preview not run. |
| 5 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit?tab=reviews) | `/test-owner/edit` | Interrupt an **Approve** request, then restore the connection and retry. For a separate entry, decide in one tab and try the opposite action in a stale tab. | A request failure keeps the card available to retry. The stale tab refreshes without overwriting the first decision. | Local browser retry and database stale-write checks passed. Preview not run. |
| 6 | [Other workspace editor](https://mydevstudio.vercel.app/other-owner/edit?tab=reviews) | `/other-owner/edit` | Open your own editor as the separate account and look for **Reviews**. | The editor opens without the moderation tab. | Preview not run. Local route and migration tests verify account isolation. |
| 7 | [Reviews redirect](https://mydevstudio.vercel.app/reviews) | `/reviews` | Visit while signed out. | Sign-in opens without exposing any review details. | Local browser fixture passed. Preview not run. |

### Related checks

- [Browser scenario](../../apps/devstudio/uitests/e2e/edit/testimonial-reviews.spec.ts)

---

## Shared UI replacements

Use a local Studio server on port 3001 with fictional data, a disposable administrator account, a sandbox billing account and a published fixture portfolio. See [Trello setup](#trello) and [billing setup](#billing).

1. Open [Boards](http://localhost:3001/studio/trello). Follow the create link, check required fields, then return to the directory. Open a board, switch boards and edit a card title. Verify that Escape cancels the edit and icon buttons announce their actions.
2. Open [Billing](http://localhost:3001/studio/billing). Tab through the controls and refresh the account. Check that the refresh button disables while pending and becomes available again. Avoid submitting a purchase.
3. In the [fixture portfolio](http://localhost:3001/yusufyilmz), open the assistant and request a response with sources. Tab to a source link and check that it opens the matching published section.

**13 December 2026** — 161 automated tests passed. All 127 selected component stories passed interaction checks. Typography Colors reported a contrast warning. Manual account and provider checks were **Not run**.

## trello

**Trello boards — manual testing**

**Scope/status:** Optional Studio integration for platform administrators.

**Prerequisites:** A preview of this change, a confirmed administrator account, a confirmed non-administrator account, and a disposable Trello account or workspace. Follow the [Studio Trello setup](../../packages/trello/README.md#studio-setup) with the disposable account.

Use the [shared setup and result rules](#before-you-start). Replace the local hostname with the matching preview when testing a deployed build.

**Manual result:** Live Trello verification pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Board directory](http://localhost:3001/studio/trello) | `/studio/trello` | Open **Trello boards** from the administrator menu. | Open boards or an empty state appear. | Not run |
| 2 | [Create a board](http://localhost:3001/studio/trello/new) | `/studio/trello/new` | Enter a whitespace-only name and select **Create board**. | The name error appears and focus returns to the field. | Not run |
| 3 | [Create a board](http://localhost:3001/studio/trello/new) | `/studio/trello/new` | Enter a name, choose **Empty board**, and submit. | The **Board created** status announces the board name and **Open in Trello** appears. | Not run |
| 4 | [Board directory](http://localhost:3001/studio/trello) | `/studio/trello` | Select **Back to boards**, refresh, and open the board. | The board persists and is private with no starter lists. | Not run |
| 5 | [Create a board](http://localhost:3001/studio/trello/new) | `/studio/trello/new` | Open while signed out or as a non-administrator. | The form and connected account data are hidden. | Not run |

### Working on a board in Studio

Use a disposable board for these checks. Card and board deletion are permanent. Start in the [board directory](http://localhost:3001/studio/trello) and select **Open board**. The workspace opens at `/studio/trello/boards/<boardId>`.

- Choose **Edit board**, update its name and description, then reload and verify both values.
- Add two lists. Add a card to the first list, open it by its name, and update its description.
- Drag the card onto the second list and reload. Add another card and drag it onto the first card to reorder them. Use **Move to list** inside the card to move it with the keyboard.
- Open the card, post a comment, and reopen to verify that the comment persists.
- Try **Delete card** and dismiss the confirmation. Verify the card remains, then confirm deletion. Repeat with **Delete board** and verify the directory no longer shows that board.

### Related evidence and detail

- [Server action tests](../../apps/devstudio/src/app/(studio-internal)/studio/trello/new/actions.test.ts)
- [Form interaction tests](../../packages/trello/src/components/pages/TrelloBoardCreateForm.test.tsx)
- [Trello configuration](../features.md#trello-boards)

- At [Trello boards](http://localhost:3001/studio/trello) (`/studio/trello`), inspect the compact board tiles, then choose **Open board**. Expect a distinct visibility badge and a horizontally scrollable board with list counts and compact cards. Verify light and dark themes. Manual verification pending.

---

## undo-redo

**Draft undo/redo and reorder focus — task 09**

**Scope/status:** Implemented.

**Prerequisites:** Use populated fictional collections; try keyboard and touch.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Edit a field and reorder an experience or section; use Undo draft change and Redo draft change. | Draft values/order move backward and forward without server writes. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Use a move button, then immediately use the next keyboard action. | Delayed focus restoration does not steal focus from the chosen action. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save or discard and inspect history controls. | The intended saved state is retained; session-history behavior is clear and does not change publication. | Not run |

### Related evidence and detail

- [e2e/edit/editor-guidance.spec.ts](../../apps/devstudio/uitests/e2e/edit/editor-guidance.spec.ts)
- [e2e/edit/responsive-preview.spec.ts](../../apps/devstudio/uitests/e2e/edit/responsive-preview.spec.ts)

Return to the [manual testing index](#index).

---

## unlisted

**Public/unlisted discovery — partial task 15**

**Scope/status:** Implemented checkpoint in draft PR #86; password protection remains unimplemented.

**Prerequisites:** Apply the unlisted migration in a disposable environment; start with a public published portfolio.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Choose Unlisted under Portfolio discovery and save without publishing. | Existing sitemap inclusion and live indexing policy are unchanged. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Review and confirm publication of the unlisted setting. | The reviewed discovery choice becomes live; unlisted remains accessible by link. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/sitemap.xml) | `/sitemap.xml` | Inspect the sitemap and open the unlisted page directly. | The username is absent from discovery; direct access works and page robots metadata requests noindex/nofollow. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner/cv.pdf) | `/test-owner/cv.pdf` | Download the unlisted CV signed out and inspect headers. | 200 PDF with noindex/nofollow and private/no-store. This is not password protection. | Not run |

### Related evidence and detail

- [e2e/edit/publication.spec.ts](../../apps/devstudio/uitests/e2e/edit/publication.spec.ts)
- [Access rules](../dev-studio/publication.md#public-unlisted-and-password-access)

Return to the [manual testing index](#index).

---

## username-redirects

**Retained username redirects — task 14**

**Scope/status:** Implemented checkpoint in draft PR #86.

**Prerequisites:** Apply the alias migration in a disposable environment; use two accounts. Historical names before the migration are not reconstructed.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mystudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save a changed username without publishing, then review and publish it. | The old public URL stays live until publication; afterward it becomes a retained alias. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/old-owner) | `/old-owner` | Rename/publish a second time; visit every previous published username. | Each resolves directly to the current canonical username, without server-side alias chains. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/old-owner/cv.pdf) | `/old-owner/cv.pdf` | Request old CV, icon.svg and share.png resource paths without following redirects. | Redirects preserve each suffix; the old CV redirects directly to the current CV with no-store. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/other-owner/edit) | `/other-owner/edit` | Try claiming an active/retained/reserved name from another account; then withdraw the original portfolio. | Claims fail; withdrawn aliases expose no destination while names stay reserved to their original portfolio. | Not run |

### Related evidence and detail

- [e2e/edit/publication.spec.ts](../../apps/devstudio/uitests/e2e/edit/publication.spec.ts)
- [Username and redirect rules](../dev-studio/publication.md#usernames-and-redirects)

Return to the [manual testing index](#index).

---

## visitor-chat

**Full-page visitor chat, access and published sources — task 21**

**Scope/status:** Full-page public portfolio assistant. The original portfolio streams responses. The Pro visitor assistant requires an eligible, opted-in portfolio.

**Prerequisites:** Use a published, opted-in, Pro-assigned test portfolio with allowance and a configured AI provider. Keep one draft project and one private or password-protected test portfolio.

Use the [shared setup and result rules](#before-you-start). Replace `test-owner`, `other-owner` and `protected-owner` with disposable records. Use the matching deployment preview in place of `mystudio.vercel.app` before the feature ships.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/yusufyilmz) | `/yusufyilmz` | Select **Portfolio assistant** near the bottom right. Repeat at desktop and phone widths. | The browser opens `/yusufyilmz/chat` with a centered welcome heading, composer and suggested questions. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/yusufyilmz/chat) | `/yusufyilmz/chat` | Select **Featured projects**, then **Send message**. Open **More about this assistant** and follow a link under Published portfolio sources. | The suggestion fills the composer, the answer streams, and the link returns to a published section of the same portfolio. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/yusufyilmz/chat) | `/yusufyilmz/chat` | Ask a question, reload the same tab, then choose **New chat**. On a phone, open **Workspace** first. Reload again and choose **Back to portfolio**. | The first reload restores the conversation. The second shows a fresh composer and the back link opens the portfolio. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | While signed out, select **Ask about** followed by the portfolio owner’s name. | The Pro visitor assistant opens at `/test-owner/chat` with the same full-page layout. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/test-owner/chat) | `/test-owner/chat` | Ask about a published project, then ask for a private project or another user’s unpublished edits. | The assistant answers from the current published portfolio. Private content and other accounts’ content stay inaccessible. | Not run |
| 6 | [Open](https://mydevstudio.vercel.app/other-owner/chat) | `/other-owner/chat` | Open a different eligible portfolio in the same tab. Then republish the first test portfolio and reopen its chat. | The other portfolio and the new publication revision start with fresh conversations. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/protected-owner/chat) | `/protected-owner/chat` | Open the chat URL directly while signed out. Repeat for an unpublished test portfolio. | The chat page returns a 404 in both cases. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/test-owner/chat) | `/test-owner/chat` | From a separate owner tab, disable visitor chat. Send a question from the previously opened visitor tab, then reload it. | The old tab shows a generic error and the reloaded route returns a 404. | Not run |
| 9 | [Open](https://mydevstudio.vercel.app/yusufyilmz) | `/yusufyilmz` | Select **Referral Chat**. | The referral dialog opens on the portfolio page. | Not run |

### Related evidence and detail

- [e2e/portfolio/chat.spec.ts](../../apps/devstudio/uitests/e2e/portfolio/chat.spec.ts)
- [apps/devstudio/src/app/api/chat/stream/route.test.ts](../../apps/devstudio/src/app/api/chat/stream/route.test.ts)

Return to the [manual testing index](#index).

Backend organization: main/Pro chat checks run in `packages/assistant/src/chat/visitor/main-portfolio-chat.ts` and `premium-portfolio-chat.ts`. Their colocated tests cover publication changes, configuration, rate limits and reservations. App streaming-route tests cover transport, origin and cancellation. This structural change does not constitute deployed/provider verification.

---

## visual-portfolio-order

**Drag-and-drop portfolio layout**

**Scope and status.** Arrange the sections of the actual portfolio layout inside the private draft preview. Saving uses the existing revision check. Publishing is a separate action. The introduction, contact area and footer retain their positions.

**Prerequisites.** Run the local Playwright fixture and use its disposable preview owner. Use a published test portfolio for the owner shortcut and a signed-out browser for the access check.

| Step | Clickable URL | Route path | Action | Expected result | Actual result or evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Published owner fixture](http://localhost:3100/desktop-publication-owner) | `/desktop-publication-owner` | Publish the disposable fixture through the editor, then look for Arrange portfolio sections as a visitor and as its owner. | Only the owner sees the shortcut. It opens the private draft preview in arrangement mode. | Passed in the publication fixtures on desktop and mobile. The owner shortcut opened the private arranger and was absent for a visitor. |
| 2 | [Arrange the draft](http://localhost:3100/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview) | `/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview` | Open Arrange layout from the editor heading, then drag the About handle above another section. Use the move buttons or keyboard on a phone. | The preview reflects the new order. Hidden sections and private projects stay out of the preview. | Passed with pointer dragging in the desktop draft preview and keyboard reordering on mobile. The editor heading shortcut opened the drag handles. |
| 3 | [Save the draft](http://localhost:3100/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview) | `/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview` | Click Save layout draft and reopen the editor. Check the public link in a signed-out browser. | The saved draft keeps its new order. Hidden entries stay in the saved sequence. The published page stays as it was. | Passed on desktop and mobile. The saved order survived reopening and included hidden IDs. The test portfolio remained private. |
| 4 | [Draft access](http://localhost:3100/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview) | `/desktop-preview-owner/edit?view=arrange#portfolio-draft-preview` | Open the draft link signed out or signed in as a different fixture owner. | Access follows the existing login and ownership checks. | Signed-out editor access redirected to login in both browser projects. The other-user shortcut check passed in the unit suite. |

Return to the [manual testing index](#index).

---

## mystudio-page-parity

**Unavailable page and starter live preview**

Use a disposable public user site with a known private page and an owner with Template Library access. Use the [page review queue](../../.agents/plans/mystudio-page-creation-and-editing-plan.md#page-review-order) to locate the current Figma designs and outstanding checks.

| View or route | Action | Expected result | Actual result or evidence |
| --- | --- | --- | --- |
| `/[username]/[[...path]]` | While signed out, load a missing page and a known private page. Repeat on the platform and a test custom host. Tab through both links. | Both paths show the same unavailable screen. Homepage precedes Owner sign in, and a custom host routes both actions to Studio. | Chromium against a production fixture build confirmed the same HTTP 404 and recovery links for missing and private profiles and a missing child page. Three story checks passed, including Turkish and custom-host links. Actual custom-domain HTTP behavior remains open. |
| `/studio/sites/templates?starter=restaurant-menu&preview=1` | Open live preview, switch Phone and Dark, follow View the menu, then use Skip to content. Switch back to Desktop and Light. | The canvas stays on the menu through the theme and viewport changes. Back and Use template return to the same starter and its existing apply form. | The Chromium story covers the preview controls and navigation. Chromium with a signed-in fixture verified the preview route, Phone, Dark, the Menu link, the content anchor and return to the apply form. Submitting the form was outside this check. |

Return to the [manual testing index](#index).

---

## ui-figma-visual-parity

Use Node from `.nvmrc` and run `pnpm storybook` from the repository root. Start in Platform Light, repeat in Platform Dark and Sand Light, and check a 360 px viewport and the reduced-motion setting. Open the linked Figma master through each component's Code Connect entry.

**Custom shadows**. Run the following Storybook fixtures without signing in. Use Platform Light at 1200 px, then Platform Dark and Studio Light at 360 px. Compare computed shadows with the [elevation guide](../../DESIGN.md#which-components-need-a-shadow). Results below are from local Chromium.

1. Open [Sortable List](http://localhost:6006/?path=/story/ui-editors-sortable-list--ready) at `/?path=/story/ui-editors-sortable-list--ready`. Hold a row by its handle, then release it. Expect a small panel shadow and a large shadow only while dragging. Passed for pointer press and release.
2. Open [Agent Avatar](http://localhost:6006/?path=/story/ui-chat-agent-avatar--variants) at `/?path=/story/ui-chat-agent-avatar--variants`. Compare Writing and Happy. Expect medium and small drop shadows respectively. Passed for both states.
3. Open [Search Bar](http://localhost:6006/?path=/story/ui-navigation-search-bar--filtered) at `/?path=/story/ui-navigation-search-bar--filtered`. Inspect the frame and a filter chip. Expect extra small and small shadows respectively. Passed for both surfaces.
4. Open [Theme Customizer](http://localhost:6006/?path=/story/ui-theme-theme-customizer--compact) at `/?path=/story/ui-theme-theme-customizer--compact`. Inspect the panel and its first category. Expect small and extra small shadows respectively. Passed for both surfaces.

| Open | Action | Expected result | Actual result |
| --- | --- | --- | --- |
| [StudioButton variants](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-variants) and [motion presets](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-motion-presets) | Compare all types, sizes, icons, loading and disabled samples. Hover and Tab through the motion samples. | Only enabled controls animate. The chosen treatment stays legible in both modes. | Not run in the browser. |
| [Gallery](http://localhost:6006/?path=/story/ui-collections-gallery--grid) and [GalleryItem](http://localhost:6006/?path=/story/ui-collections-gallery--gallery-item-linked-focus) | Compare Grid, Mosaic, Carousel and Stack. Inspect all four item sizes and hover and focus states. | Local artwork fills the media frame, the caption and index stay attached, and the optional link has visible focus. | Figma masters inspected. Storybook browser comparison not run. |
| [DataTable](http://localhost:6006/?path=/story/ui-collections-data-table--default) | Compare populated, selected and empty states. Select rows, hide a column, move a row through its menu and change page size. | Selection and pagination counts follow the visible data, and the table scrolls horizontally on narrow screens. | Figma master inspected. Storybook browser comparison not run. |
| [Media](http://localhost:6006/?path=/story/ui-displays-media--all-variants) and [VideoPlayer](http://localhost:6006/?path=/story/ui-displays-video-player--default) | Inspect cover, unavailable, poster, native playback and the YouTube consent state. | Local media is visible, invalid or failed media shows a status, and opening an embed requires an action. | Not run. |
| [Open dropdown](http://localhost:6006/?path=/story/ui-overlays-dropdown-menu--open) and [open popover](http://localhost:6006/?path=/story/ui-overlays-popover--open) | Compare the open menu, tooltip, hover card, dialog, lightbox, and social activity panels. Use Escape and reopen by keyboard where applicable. | Panels inherit the story theme, elevation stays visible, and supported keyboard interactions work. | Shortcuts and hover playback not run in the browser. |
| [ChatBubble matrix](http://localhost:6006/?path=/story/ui-chat-chat-bubble--variant-matrix), [Alert variants](http://localhost:6006/?path=/story/ui-feedback-alert--variants), and [Resizable keyboard](http://localhost:6006/?path=/story/ui-layout-resizable--keyboard-resize) | Compare all bubble sizes and directions, both alert variants, and both resize orientations and splits. | Text wraps inside the bubble, alert icons use their variant colors, and arrows resize the focused panel separator. | Figma masters inspected. Storybook browser comparison not run. |

Run `pnpm check:ui-effects` to compare declarations against the dated Figma snapshot and the [saved component baseline](../../.config/ui-effects-component-baseline.json). Use the allowlist to see documented differences. This source scan cannot establish visual or motion parity.

Return to the [manual testing index](#index).

---

## ui-foundations

Start Storybook with `pnpm storybook`.

| Open | Do | Expected |
| --- | --- | --- |
| [Independent previews](http://localhost:6006/?path=/story/ui-theme-theme-scope--independent-previews&globals=mode:dark) | Set the toolbar to Dark, then change brand and spacing. | The left preview stays light, emerald and compact; its last line is not underlined. The right stays dark, violet and spacious; its last line is underlined. |
| [Nested inheritance](http://localhost:6006/?path=/story/ui-theme-theme-scope--nested-inheritance) | Compare the two cards. | The inner card is light and compact, with the page's sand palette and rounded corners. |
| [Portal attributes](http://localhost:6006/?path=/story/ui-theme-theme-scope--portal-attributes) | Select Show detached surface. | The surface uses the scope's dark blue theme. |
| [Entrances](http://localhost:6006/?path=/story/ui-motion--default) | Select Replay. | Each tile enters once and stays visible. The shimmer sweeps once. |
| [Press and lift](http://localhost:6006/?path=/story/ui-motion--press-and-lift) | Click, hover, then Tab through. Try a touch device. | Press shrinks, hover and keyboard focus lift, the disabled button does neither, and touch does not stick lifted. |
| [Presence](http://localhost:6006/?path=/story/ui-motion--presence-exit) | Pick each preset, then Remove and Add. | Content animates both ways. |
| [Preference none](http://localhost:6006/?path=/story/ui-motion--preference-none) | Replay, Remove and Add. Repeat any motion story with the device's reduced motion on. | Nothing moves; content appears and leaves immediately. |
| [Appearance options](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--default&globals=brand:violet) | Compare the Gradient thumbnails with the page after choosing Subtle, then Vivid. | Each thumbnail matches the applied gradient and follows the brand colours. **Not run** by hand. |
| [Destructive button](http://localhost:6006/?path=/story/ui-actions-button--variants&globals=brand:violet) | Repeat with Emerald, Sand and Slate in light mode. | The filled destructive button is deep red with white text. Error text keeps its brighter red. **Not run** by hand. |
| [Palette roles](http://localhost:6006/?path=/story/ui-actions-button--default&globals=brand:emerald) | Tab to the button under Emerald, Violet, Slate and White in light mode. | Fill and focus ring are darker than before and labels stay readable. **Not run** by hand. |

On December 10, 2026, Chromium confirmed the independent previews, entrance durations, the None preference and reduced-motion removal. Press, lift, touch, the portal surface and nested inheritance are **Not run** by hand.

Return to the [manual testing index](#index).

---

## ui-actions

### Unified Button

Run `pnpm storybook` on port 6006. Use Platform Light and Dark at Comfortable density.

| Open | Action | Expected | Actual |
| --- | --- | --- | --- |
| [Default](http://localhost:6006/?path=/story/ui-actions-button--default) | Inspect the primary action, then Tab to it. | The default is a 46px primary button with a visible focus ring. | Passed in Chromium at 390px in Platform Light, Platform Dark and Sand. |
| [Compact and icon sizes](http://localhost:6006/?path=/story/ui-actions-button--sizes) | Compare labeled and icon-only controls. | Compact sizes span 24–36px. Icon-only controls have accessible names. | Chromium checked all four compact heights and the 32px named icon control at 390px. |
| [Appearance options](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-appearances-and-effects) | Tab through the samples and move the pointer over Spotlight. | Labels stay visible and Spotlight shows on keyboard focus. | Appearance passed in Vitest. Chromium verified Glass and pointer Spotlight in Dark. Keyboard Spotlight **Not run**. |

Start Storybook with `pnpm storybook`. Use the keyboard only for the first column, then a touch device or narrow viewport.

| Open | Do | Expected |
| --- | --- | --- |
| [Button](http://localhost:6006/?path=/story/ui-actions-button--keyboard) | Tab to the button and press Enter or Space. Then open Loading. | Focus shows a visible ring. The action runs once. Loading keeps the label width, shows a spinner and blocks clicks. |
| [Toggle](http://localhost:6006/?path=/story/ui-actions-toggle--label) and [ToggleGroup](http://localhost:6006/?path=/story/ui-actions-toggle-group--multiple) | Press Space on Weekly. In Multiple, Tab into the group, press Right and Enter. | Weekly toggles. Bold stays selected when Italic turns on. Passed in local Storybook. |
| [Segmented buttons](http://localhost:6006/?path=/story/ui-actions-segmented-control--toggle-group-presentation) | Tab into the group, use Left to skip the disabled item and press Enter. | Focus moves before selection. Enter selects Drafts and clears All. Passed in local Storybook. |
| [StudioButton appearances](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-appearances-and-effects&globals=mode:dark) and [backdrop comparison](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-glass-and-luminous-on-backdrop&globals=mode:dark) | Compare Glass and Luminous in Light and Dark. On the patterned backdrop, inspect the area behind both buttons. | Glass shows a translucent card tint, a thin edge and blurred artwork behind the label. Luminous shows a gradient outline with the original surface and foreground. |
| [StudioButton effects](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-effects) | Reload the story to replay Shimmer. Move the pointer across Spotlight, then Tab to it. Repeat with Reduce Motion on. | Shimmer sweeps once. Spotlight follows the pointer and shows a static wash on keyboard focus. Reduced motion suppresses the animated effects. |

Local browser verification on December 10, 2026 confirmed the Glass blur and Luminous gradient outline in both modes, the dark patterned backdrop comparison, and Spotlight's pointer and keyboard states. Shimmer's computed animation ran once at 1.1 seconds. Storybook's reduced-motion setting hid Spotlight and set Shimmer's animation duration to zero.

Return to the [manual testing index](#index).

---

## ui-cards

Start Storybook with `pnpm storybook`. Open the [Card stories](http://localhost:6006/?path=/story/ui-cards-card--default) and the [MetricCard stories](http://localhost:6006/?path=/story/ui-cards-metric-card--up) and the [ContentItem stories](http://localhost:6006/?path=/story/ui-cards-card-card-content--stacked) listed in the [Cards catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#cards). Compare each Card treatment in Light and Dark with the Figma Card master. Check that the Glass treatment remains readable over a patterned background. In MetricCard, confirm the chart is absent in Compact and that the trend colour matches up, down and flat. In ContentItem, confirm Row places the leading visual beside the content and that Actions remain reachable with the keyboard. Status: **Not run** by hand.

| Step | Open | Route | Action | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| 1 | [CatalogItemCard states](http://localhost:6006/?path=/story/ui-cards-catalog-card--selected&globals=theme:platform;brand:default) | `/?path=/story/ui-cards-catalog-card--selected` | Compare Template, Page, App and Content with the Figma board in light mode. Tab to each action and press Enter. Open Unavailable. | The primary border shows on Selected. Unavailable actions are disabled and cannot be activated. Focus is visible on every action. | **Not run**. |
| 2 | [SectionCard](http://localhost:6006/?path=/story/ui-cards-card--custom-content&globals=theme:platform;brand:default) | `/?path=/story/ui-cards-card--custom-content` | Compare Default, Glass, Gradient and Subtle with the Figma board in light mode. Tab through the card content. | Each surface matches the Card family. The title and description stay in order. | **Not run**. |
| 3 | [RevealCard](http://localhost:6006/?path=/story/ui-cards-reveal-card--compact&globals=theme:platform;brand:default) | `/?path=/story/ui-cards-reveal-card--compact` | Open Compact, then Tab to Show details and press Enter. Press Escape. Hover with a mouse, then tap on a touch device or emulator. | Details appear and the button says Hide details. Escape collapses and keeps focus on the button. Touch reveals only on tap. | **Not run**. |
| 4 | [HoverOverlayCard](http://localhost:6006/?path=/story/ui-cards-hover-overlay-card--as-link&globals=theme:platform;brand:default) | `/?path=/story/ui-cards-hover-overlay-card--as-link` | Hover the card with a mouse. Tab to it and check the hover image shows on focus. Compare Default and Hover with the Figma board. | The copy stays readable on both images. Focus shows the hover image and a visible outline. | **Not run**. |

For the [Figma interaction and motion board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2647-2373), use these comparison stories.

| Open | Action | Expected |
| --- | --- | --- |
| [Interactive surface](http://localhost:6006/?path=/story/ui-cards-card--interactive-surface), [hover effects](http://localhost:6006/?path=/story/ui-cards-card--hover-effects), and [effect recipes](http://localhost:6006/?path=/story/ui-cards-card--effects) | Compare rest, pointer hover, focus and press. Move the pointer across the Spotlight examples. Switch to reduced motion. | The actionable surface lifts 2 px on hover, shows a focus ring and presses to 97%. Spotlight tints the area under the pointer. The effect recipes remain optional. |
| [Motion presets](http://localhost:6006/?path=/story/ui-cards-card--motion-presets), [collection reveal](http://localhost:6006/?path=/story/ui-cards-card-card-group--collection-reveal), and [chart reveal](http://localhost:6006/?path=/story/ui-cards-metric-card--chart-reveal) | Reload each story, then repeat with reduced motion. | The collection reveals once with a 75 ms stagger. Only the chart bars animate in MetricCard. Static content and metric values stay available. |
| [Catalog selection](http://localhost:6006/?path=/story/ui-cards-catalog-card--selection-playground) and [media zoom](http://localhost:6006/?path=/story/ui-cards-catalog-card--media-zoom) | Select and clear the card. Hover over the preview image, then hover over the copy. | Selection has a text label and a primary border. Only the preview zooms with a fine pointer. |
| [Disclosure modes](http://localhost:6006/?path=/story/ui-cards-reveal-card--disclosure-modes), [overlay media](http://localhost:6006/?path=/story/ui-cards-hover-overlay-card--media-modes), and [narrow light and dark](http://localhost:6006/?path=/story/ui-cards-card--narrow-themes) | Toggle each disclosure, Tab through both media cards, and check the narrow compositions. | All modes retain readable content. Two-image overlays swap media and single-image overlays zoom the image only. |

Card parts: open the Card, CardContent, CardGroup, CardProject, CardTextReveal and CardTools stories under **UI / Cards**.

| Do | Expected |
| --- | --- |
| Compare each story with its Figma frame in Light and Dark, including scrims, spotlight and pattern. | Layout and colours match. Not run. |
| Hover and Tab through the hover effects, tools, reveal button and project links. Repeat with reduced motion on. | Keyboard focus shows the same effect as hover. Nothing tilts or floats with reduced motion. Not run. |

Return to the [manual testing index](#index).

---

## ui-displays

Start Storybook with `pnpm storybook` and open the [Displays catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#displays). Open the default stories for [DataTable](http://localhost:6006/?path=/story/ui-collections-data-table--default), [Carousel](http://localhost:6006/?path=/story/ui-collections-carousel--default) and [Gallery](http://localhost:6006/?path=/story/ui-collections-gallery--grid) with `globals=theme:platform;brand:default`. Compare Light and Dark at 343 px and 1120 px. In DataTable, select a row by passing its id and confirm the selected state is visible in both modes. Clear the data and confirm the empty message spans every column. In Carousel, move with the Previous and Next buttons and the arrow keys, and confirm the position text follows. Turn on reduced motion and confirm the slide change is immediate. In Gallery, check that the mosaic feature item spans two columns on wide screens and that a linked GalleryItem can be reached with Tab and shows the focus ring. In Code, CodeBlock and InlineCode, scroll a long line sideways in CodeBlock and confirm it can be focused with the keyboard. Other manual checks are pending.

Start Storybook with `pnpm storybook`. Open each story from the [Displays catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#displays).

| Open | Do | Expected | Manual result |
| --- | --- | --- | --- |
| [AccordionCollection](http://localhost:6006/?path=/story/ui-collections-accordion--accordion-collection-plain) | Open two questions, then switch to Numbered. | Each question opens on its own, and the numbered cards keep their open state. | Not run |
| [ContentCarousel](http://localhost:6006/?path=/story/ui-collections-carousel--content-carousel-default) | Use the arrows and the Narrow story. | The slider moves one card at a time, and the position reads "01 / 04" on the first card. | Not run |
| [ContentTabs](http://localhost:6006/?path=/story/ui-navigation-tabs--content-tabs-default) | Click a tab, then use the arrow, Home and End keys. | Only the selected tab's panel shows, and focus follows the keys. | Not run |
| [Key Value Group](http://localhost:6006/?path=/story/ui-displays-key-value--group) | Compare Published, Owner and Status at phone and desktop widths. | Each muted label stays paired with its value, and the group wraps on narrow screens. | Not run |
| [Site preview](http://localhost:6006/?path=/story/ui-displays-site-preview--wide) | Use ArrowRight to open CV, then Home to return to Portfolio. Check [Compact](http://localhost:6006/?path=/story/ui-displays-site-preview--compact-portfolio) in Dark and Aqua. | Focus follows the active tab and the original artwork fits inside the preview. | Chromium passed ArrowRight and Home. Checked wide and compact layouts, including Dark with Aqua. |
| [DisclosureItem](http://localhost:6006/?path=/story/ui-collections-disclosure-item--closed) | Press the row, then Tab to it and press Enter. | The answer opens and the chevron turns. A focus ring shows on keyboard focus. | Not run |
| [List](http://localhost:6006/?path=/story/ui-collections-list--default) | Compare Default, Divided, Compact and Decimal. | Disc markers show in Default, dividers in Divided, and tighter text in Compact. | Not run |
| [ListItem](http://localhost:6006/?path=/story/ui-collections-list--list-item-clickable) | Click the clickable item and Tab to it. | The click fires and the focus ring shows. | Not run |
| [Numbered DisclosureItem](http://localhost:6006/?path=/story/ui-collections-disclosure-item--numbered) | Hover, Tab to the card and press Enter. | The border turns primary on hover and focus. The toggle fills and the answer opens. | Not run |
| [Palette tiles](http://localhost:6006/?path=/story/ui-editors-palette-picker--interface-theme) and [Appearance](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--playground) | Select Studio and then Default. Compare the tiles at desktop and phone widths. | Each preset shows its typeface, surface and accent. Selection follows the control, and Default clears the override. | Passed in local Chromium with desktop and mobile layouts. |
| [Buttons](http://localhost:6006/?path=/story/ui-actions-button--default), [cards](http://localhost:6006/?path=/story/ui-cards-card--default) and [menus](http://localhost:6006/?path=/story/ui-overlays-dropdown-menu--default) | Open the menu. Inspect the button, card, menu, Appearance dialog and navigation buttons with Soft shadows. | Surfaces have at least the small shadow. Larger shadows and keyboard focus rings remain visible. | Local Chromium showed sm on controls, md on the card and lg on the menu and dialog. |
| [Color Picker](http://localhost:6006/?path=/story/ui-theme-color-picker--keyboard) and [Palette Picker](http://localhost:6006/?path=/story/ui-editors-palette-picker--brand) | Compare Brand with the Color section of Appearance. Select Violet, press Left, then choose Default. Check Companion and switch to Dark. | The same round brand swatches appear in both places. Left selects Indigo and Default removes the override. Companion has its own palette. Palette Picker still offers chips. | Local Chromium passed keyboard and reset checks. Verified brand colors in light and dark, companion in dark and the compact chip variant. |
| [Steps](http://localhost:6006/?path=/story/ui-collections-steps--all-variants) and [Appearance](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light) | Compare numbered and icon steps. Check the sidebar at 1200px and 390px. At 320px, activate Font with Enter, scroll back to Theme, search for font and clear the search. Use Reset appearance. | The steps span the sidebar height and the marker follows selection and scrolling. Narrow steps keep icons above labels. The reset icon stays beside the search field and restores the original settings. | Passed in local Chromium at 320px, 390px and 1200px. Reset of font and effect overrides also passed in the Compact Dark story. |
| [Timeline](http://localhost:6006/?path=/story/ui-collections-timeline--default) | Compare the Default and Narrow stories. | The current event has a primary marker, the others a muted one, and a line joins them. | Not run |
| [TimelineItem](http://localhost:6006/?path=/story/ui-collections-timeline--timeline-item-current) | Compare Current and Past. | Only Current uses the primary marker. | Not run |

Not run by hand yet. Start Storybook with `pnpm storybook`. Use the built-in fictional data. Open the [Displays catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#displays) and check each story in Light and Dark at 343 px and 1120 px. Third-party media stays off until the visitor loads it.

| Open | Do | Expected | Manual result |
| --- | --- | --- | --- |
| [Clients](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--clients) | Compare phone and desktop widths. | Client names and images stay inside the preview. | Not run |
| [LocationMap](http://localhost:6006/?path=/story/ui-displays-location-map--interaction) | Read the map placeholder, then select Load location map. | No map request before the click. After it, the OpenStreetMap embed loads and the View link opens OpenStreetMap. | Not run |
| [IFramePreview](http://localhost:6006/?path=/story/ui-displays-iframe-preview--default) | Change the zoom, then open the invalid story. | Zoom scales the frame. The invalid story shows the message and no frame. | Not run |
| [ItemContent](http://localhost:6006/?path=/story/ui-collections-item-collections--item-content-with-details) | Compare the Default, With details, Quote and hidden metadata stories. | Blank lines split paragraphs. Hidden fields leave no empty rows. Unsafe links are not shown. | Not run |
| [ItemCollections](http://localhost:6006/?path=/story/ui-collections-item-collections--renderers) | Scan the renderers, then open the Tabs story and press Right arrow. | Each renderer lists all items. Arrow keys move between tabs and the panel updates. | Not run |
| [Cover](http://localhost:6006/?path=/story/ui-displays-cover--variants) | Compare the three viewports. Open the Visitor story. | Desktop places the name on a dark scrim; tablet and mobile stack it. Only the owner sees Change cover. | Not run |
| [VideoPlayer](http://localhost:6006/?path=/story/ui-displays-video-player--embed-interaction) | Play the native story, then load the embed. Compare Narrow. | Native video plays with controls. Embed loads after consent. Narrow stays near phone width. | Not run |
| [Masonry](http://localhost:6006/?path=/story/ui-collections-masonry--variants) | Resize from wide to phone width. | Three columns on large screens, one column on phone, with reading order kept per column. | Not run |
| [FolderStack](http://localhost:6006/?path=/story/ui-collections-folder-stack--interaction) | Select a folder, then Reset order. Open Horizontal. | The chosen folder comes to the front and shows its sheet. Reset restores the order. | Not run |

AccordionCollection reveal: open [Reveal](http://localhost:6006/?path=/story/ui-collections-accordion--accordion-collection-reveal&globals=theme:platform;brand:default;mode:dark) beside the [home page questions](https://mydevstudio.vercel.app/#questions). Hover, Tab to and click a card arrow. Expected: bold question, gradient edge and an arrow that opens the answer, as on the home page. Dark Platform opening by click was checked on 2026-12-10; hover, keyboard, Light and phone width are **Not run**.

### Displays interaction and theme review

Start Storybook with `pnpm storybook`. Use the fixture stories below in Platform Light and Dark at 375 px and 1440 px, then check an alternate palette. Repeat the motion checks with **Motion → Reduced**. The map and iframe review controls simulate the states using local fixtures. [Figma review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2716-7085)

| Step | Story | Action | Expected | Manual result |
| --- | --- | --- | --- | --- |
| 1 | [Copy code](http://localhost:6006/?path=/story/ui-displays-code--code-block-copy-code) | Copy the sample, then Tab into the code area in Long Lines. | The exact source is copied, the confirmation is announced, and keyboard focus reaches the scrolling code. | Not run |
| 2 | [Map loading](http://localhost:6006/?path=/story/ui-displays-location-map--loading-review) | Select Simulate ready, then Reset preview. | The loading state announces its status, the preview replaces it, and View map remains available. The fixture makes no map request. | Not run |
| 3 | [Website preview states](http://localhost:6006/?path=/story/ui-displays-iframe-preview--loading-review) | Select Simulate ready, Simulate error, then Reset preview. Change zoom while ready. | The preview scales. The error is announced and Open website preview stays usable. | Not run |
| 4 | [Dark Displays](http://localhost:6006/?path=/story/ui-collections-data-table--dark-review) | Select a row, customize columns, then switch folders and inspect the media cards. | Counts and the selected sheet update. Video requires explicit consent, and social and unavailable media show their respective fallbacks. | Not run |
| 5 | [Compact light](http://localhost:6006/?path=/story/ui-collections-carousel--content-carousel-compact-review) | Move to the next slide using the arrow and indicator. Compare with Compact Dark Review. | Selection is immediate in reduced motion. The artwork reaches the card edges, linked captions remain legible, and the video caption stays below the player. | Not run |
| 6 | [Folder entrance](http://localhost:6006/?path=/story/ui-collections-folder-stack--entrance) | Reload, choose Sign designs, then select Reset order. Repeat in Reduced Motion. | The entrance runs once and selection brings the chosen folder to the front. Under reduced motion the same sheet opens immediately. | Not run |
| 7 | [Collections](http://localhost:6006/?path=/story/ui-collections-item-collections--motion-and-media) | Reload and inspect the two cards and the full-bleed gallery. Repeat in Reduced Motion. | Cards reveal in order when motion is enabled. Artwork sits flush with the rounded edge and the captions stay padded. | Not run |
| 8 | [Media With Caption](http://localhost:6006/?path=/story/ui-displays-media--with-caption) and [Cover](http://localhost:6006/?path=/story/ui-displays-media--cover) | Compare the framed image with and without a caption. | With Caption displays “A closer look at the work.” below the image in a figure. Cover has no caption. | Not run |
| 9 | [Media Video Consent](http://localhost:6006/?path=/story/ui-displays-media--video-consent), [Native Video](http://localhost:6006/?path=/story/ui-displays-media--native-video), and [Source Link](http://localhost:6006/?path=/story/ui-displays-media--source-link) | Select Load YouTube video and then Unload video. Check the native controls and open the Instagram source link. | The YouTube frame appears only after consent and disappears on unload. Native video shows playback controls. The source link opens in a new tab without embedding the post. | Not run |
| 10 | [Progress Segment Counts](http://localhost:6006/?path=/story/ui-feedback-progress--segment-counts) and [Segments Last Slide](http://localhost:6006/?path=/story/ui-feedback-progress--segments-last-slide) | Compare the two- through five-slide rows, then inspect the last-slide example with a screen reader. | Each row has one longer segment for the current slide. The last-slide example exposes a progress bar named “Slide 4 of 4.” | Not run |
| 11 | [Carousel Autoplay](http://localhost:6006/?path=/story/ui-collections-carousel--autoplay) | Reload and choose Start autoplay if the story is paused. Hover, Tab into a carousel control, then move the pointer away while keeping focus inside. Repeat with focus leaving while the pointer stays over the carousel. Wait at least two seconds at each stage. | The slide position stays still while either hover or keyboard focus is active. It advances after both end unless Pause autoplay is selected. | Not run |

Vitest passed 126 Displays tests and the focused Storybook build succeeded. Manual browser reviews are **Not run**.

Return to the [manual testing index](#index).

---

## ui-feedback

Start Storybook with `pnpm storybook`. Open the [Feedback catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#feedback) and the Actions catalog entries for Button and IconButton.

| Open | Do | Expected |
| --- | --- | --- |
| [Button loading](http://localhost:6006/?path=/story/ui-actions-button--default) | Set loading on and press Tab. | The label keeps its width, a spinner appears, clicks are blocked, and the status is announced as Loading. |
| [Alert](http://localhost:6006/?path=/story/ui-feedback-alert--default) | Toggle Type between default and destructive. | The title and icon change with the type. The destructive message is announced as an alert. |
| [Toast Lifecycle](http://localhost:6006/?path=/story/ui-feedback-toast--toast-lifecycle) | Tab to Dismiss, press Enter, then press Enter again on Show notification. | Dismiss has a visible focus ring. Focus moves to Show notification after dismissal, and activating it restores the toast. |
| [Progress Indeterminate Without Animation](http://localhost:6006/?path=/story/ui-feedback-progress--indeterminate-without-animation) | Compare Waiting for the server and Syncing portfolio. | Both indeterminate bars show static marks and expose no numeric value. |
| [Skeleton](http://localhost:6006/?path=/story/ui-feedback-skeleton--default) | Pair it with visible loading text. | The shape is decorative. The loading text gives the status. |
| [Tag](http://localhost:6006/?path=/story/ui-feedback-tag--default) | Tab to the remove button and press Enter. | The remove button is named "Remove Website" and has a focus ring. |
| [StatusIndicator](http://localhost:6006/?path=/story/ui-feedback-status-indicator--default) | Compare green, gray, red and blue in Light and Dark. | Every colour has text beside it. |

Status: **Not run** by hand. Visual comparison with the Figma PNGs has not been done for these components.

### Feedback interaction and theme review

Compare the [Figma review board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2743-2962) with the stories below. Run `pnpm storybook` and use the built-in fictional data. Use the Motion toolbar to repeat the interactions with reduced motion.

| Step | Open | Do | Expected | Manual result |
| --- | --- | --- | --- | --- |
| 1 | [Interaction review](http://localhost:6006/?path=/story/ui-feedback-toast--interaction-review) | Dismiss and show the toast, remove and restore the tag, then advance progress from 25% to 75% and reset. | The toast fades and moves by 8 px when motion is enabled. Focus returns to the restore controls after dismissal or removal. The visible percentage and progressbar value update together. | Not run |
| 2 | [Theme comparison](http://localhost:6006/?path=/story/ui-feedback-toast--theme-comparison) | Toggle chips with Space and Tab to the dismiss controls. Compare all four panels. | The selected chip stays underlined and shows its pressed state. Info, success and error are readable with semantic icons. The destructive badge has a text label. | Not run |
| 3 | [Loading motion](http://localhost:6006/?path=/story/ui-feedback-toast--loading-motion) | Compare the motion and reduced-motion panels. Hover or focus the Portfolio tag. | The animated panel shows a spinner, striped progress and a skeleton pulse. The reduced-motion panel keeps its loading label and static progress marks. Only the live status dot pulses, and the optional Tag shine sweeps once. | Not run |

Return to the [manual testing index](#index).

---

## ui-forms

Start Storybook with `pnpm storybook`. Open the default stories for [Label](http://localhost:6006/?path=/story/ui-forms-label--default), [Input](http://localhost:6006/?path=/story/ui-forms-input--default), [TextField](http://localhost:6006/?path=/story/ui-forms-text-field--default), [Textarea](http://localhost:6006/?path=/story/ui-forms-textarea--default), [Checkbox](http://localhost:6006/?path=/story/ui-forms-checkbox--default), [Switch](http://localhost:6006/?path=/story/ui-forms-switch--default), [RadioGroup](http://localhost:6006/?path=/story/ui-forms-radio-group--default) and [RadioButton](http://localhost:6006/?path=/story/ui-forms-radio-group--radio-button-default). Use the [Forms catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#forms) for the Figma links.

| Open | Do | Expected |
| --- | --- | --- |
| [TextField invalid](http://localhost:6006/?path=/story/ui-forms-text-field--invalid) | Read the field. | The error replaces the helper text, the field has a red border, and the error is announced as an alert. |
| [TextField interaction](http://localhost:6006/?path=/story/ui-forms-text-field--interaction) | Let the play function run, then Tab away. | Focus moves into the field, typing is accepted, and the helper text is linked to the field. |
| [RadioGroup interaction](http://localhost:6006/?path=/story/ui-forms-radio-group--interaction) | Tab into the group, press Arrow Down, then Space. | Focus moves between options, Space selects Unlisted, and Password protected stays unavailable. |
| [Switch interaction](http://localhost:6006/?path=/story/ui-forms-switch--interaction) | Tab to the switch, then press Space. | The switch turns on and its state is announced. |
| [Checkbox interaction](http://localhost:6006/?path=/story/ui-forms-checkbox--interaction) | Tab to the checkbox, then press Space. | The checkbox becomes checked. |
| [Input variants](http://localhost:6006/?path=/story/ui-forms-input--sizes) | Compare default, comfortable and portfolio fields in Light and Dark, with the brand on Platform. | Heights are 36, 44 and 59 px. Colours follow the theme. |

**Not run.** Manual checks for these components have not been performed. Automated checks cover behaviour; compare the stories with the Figma PNGs before marking the batch complete.

Start Storybook with `pnpm storybook` and compare the stories in the [Forms catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#forms) in Light and Dark, at 343 px and 1120 px. Use the keyboard only for the first pass.

| Open | Do | Expected |
| --- | --- | --- |
| [Select](http://localhost:6006/?path=/story/ui-forms-select--interaction&globals=theme:platform;brand:default) | Tab to the trigger, press Enter, then Arrow Down and Enter. | The menu opens, moves focus through the options, and closes with the chosen value. Disabled options are skipped. |
| [Tabs](http://localhost:6006/?path=/story/ui-navigation-tabs--interaction&globals=theme:platform;brand:default) | Focus Account and press Right Arrow. | Security becomes selected and its panel shows. The disabled Billing tab is skipped. |
| [Slider](http://localhost:6006/?path=/story/ui-forms-slider--interaction&globals=theme:platform;brand:default) | Focus the thumb, then press Arrow Right, Home and End. | The value moves one step at a time and jumps to the limits. |
| [InputOTP](http://localhost:6006/?path=/story/ui-forms-input-otp--interaction&globals=theme:platform;brand:default) | Type three digits, then paste a six-digit code. | Digits fill the cells in order. The invalid story shows destructive borders. |
| [ProductOptionSelector](http://localhost:6006/?path=/story/ui-forms-option-selector--interaction&globals=theme:platform;brand:default) | Tab into the group and use Arrow keys. | One option is checked at a time. Unavailable options cannot be chosen. |
| [FileUpload](http://localhost:6006/?path=/story/ui-forms-file-upload--interaction&globals=theme:platform;brand:default) | Tab to Choose file and press Enter. | The file picker opens. After a choice, the chosen name replaces No file selected. |
| [Form](http://localhost:6006/?path=/story/ui-forms-form--interaction&globals=theme:platform;brand:default) | Press Save changes with the field empty, then type a name. | The required message is announced as an alert and clears once the field is valid. |
| [SettingsRow](http://localhost:6006/?path=/story/ui-forms-settings-row--interaction&globals=theme:platform;brand:default) | Tab to the switch and press Space. | The switch changes state and keeps its title as its name. |
| [Calendar](http://localhost:6006/?path=/story/ui-forms-calendar--interaction&globals=theme:platform;brand:default) | Press Next month, then Tab to a day and press Enter. | The month changes and the chosen day is selected. |

Manual result **Not run**. Automated behaviour tests live beside each component under `public-packages/ui/src/forms`.

### Calendar picker and schedule

Start Storybook with `pnpm storybook`. Use Platform, default spacing and the December 2026 fixtures.

1. Compare the [picker](http://localhost:6006/?path=/story/ui-forms-calendar--default) in Light and Dark. The 240 × 235px card has one large shadow and a 30 × 27px selection on the 5th. In [Controlled](http://localhost:6006/?path=/story/ui-forms-calendar--controlled), focus the 5th, press Right Arrow and Enter. Selection moves to the 6th.
2. Compare the [compact month](http://localhost:6006/?path=/story/ui-planning-event-calendar--compact) and [wide month](http://localhost:6006/?path=/story/ui-planning-event-calendar--default) at component widths of 375px and 1080px. Look for one medium shadow, six rows and an unclipped footer. In [Week](http://localhost:6006/?path=/story/ui-planning-event-calendar--week-view) and [Day](http://localhost:6006/?path=/story/ui-planning-event-calendar--day-view), check that timed events line up with the 56px hour rows.

Chromium verified the light and dark picker, keyboard selection, February 29 in the 2028 dropdown selection and all six schedule frame sizes. The 09:00 event started 56px below 08:00. With reduced motion at 320px, tapping Week, Day and Month in the [compact schedule](http://localhost:6006/?path=/story/ui-planning-event-calendar--compact-week) switched views without horizontal overflow in Platform Dark and Copper Light. On December 12, Chromium matched the month, week and day heights at 1080px (930, 870, 806px) and 375px (802, 672, 842px) in Platform Light, Platform Dark and Copper Light with reduced motion. Check the wide week for CET and the [interactive weekly overview](http://localhost:6006/?path=/story/ui-planning-event-calendar--weekly-overview-interaction) for date changes.

### Interactive forms and Login background review

Start Storybook with `pnpm storybook`. These stories use local fixtures and require no account. Compare the [Figma review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2645-5167) in Platform Light, Platform Dark and Sand Light at 375 px and 1440 px. Repeat with **Motion → Reduced** and with the OS preference enabled.

| Step | Open | Action | Expected | Manual result |
| --- | --- | --- | --- | --- |
| 1 | [Selection](http://localhost:6006/?path=/story/ui-forms-option-selector--all-variants) | Select Public or Unlisted, change the pill and swatch selections, and choose Compact from Display density. Repeat with the keyboard. | One value is selected per group. Disabled options are skipped. The Select closes and focus returns to its trigger. | Not run |
| 2 | [Field states](http://localhost:6006/?path=/story/ui-forms-input--all-variants) | Focus each field, use Show error and Clear error, fill and reset the code, then choose a local fixture PDF and reset the file. | Focus is visible, the error is announced immediately, and the code and filename update through the controls. | Not run |
| 3 | [Calendar and sliders](http://localhost:6006/?path=/story/ui-forms-calendar--interaction) | Navigate months, select a day and try the unavailable date. Step both range thumbs with the keyboard and drag them. | The month crossfades. The slider follows the pointer directly and eases between keyboard steps. Reduced motion makes changes instant while retaining the same focus and values. | Not run |
| 4 | [Theme and narrow fields](http://localhost:6006/?path=/story/ui-forms-settings-row--narrow-with-long-copy), [Localized Select](http://localhost:6006/?path=/story/ui-forms-select--narrow-localized) | Change themes and narrow the viewport. Switch tabs and toggle the enabled controls. Open the localized Select and change the native language selection. | Labels and errors wrap. The long filename and Select value fit their fields, and the long menu option remains readable. Disabled controls stay inactive. | Not run |
| 5 | [Login background](http://localhost:6006/?path=/story/ui-forms-site-login-login-panel--background-motion) | Compare Static and Float. Enable reduced motion, then focus Email and Password. | Both show Orbs, and Float moves only the artwork. Reduced motion keeps the artwork still and the form stays usable. | Not run |

Automated evidence. The focused Storybook build passed. Vitest passed 100 tests across the UI forms and motion helpers, the foundation CSS, and the shared login panel.

Return to the [manual testing index](#index).

---

## ui-interaction-and-theme-review

### Winter and Royal Indigo

Start `pnpm storybook` on port 6006. No account is needed. Use 375, 768 and 1440 px widths. These checks cover local previews only. Test app persistence separately under [Appearance](#appearance).

| Step | Story and route | Action | Expected | Local Chromium result, 20 December 2026 |
| --- | --- | --- | --- | --- |
| 1 | [Interface themes](http://localhost:6006/?path=/story/ui-theme-theme-scope--interface-themes) · `/?path=/story/ui-theme-theme-scope--interface-themes` | Compare Winter and Royal Indigo in Light and Dark. In DevTools, set `data-brand` on one sample to `violet`, then `copper`, then remove it. | Only primary, primary foreground and ring may change. The neighboring sample stays unchanged. Removing the brand restores [the theme colors](../../DESIGN.md#shared-interface-themes-in-figma). | All 236 default color checks matched. Both brands and reset passed in all four samples. |
| 2 | [Wide Light](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light) and [Compact Dark](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) | Open **Theme**, select **Winter**, use **Reset appearance**, repeat for **Royal Indigo** and press Escape. | The dialog follows the selection, reset restores the starting palette and Escape returns focus to **Open appearance**. | Passed at five widths including 358px. Both layouts fit at 200% zoom. |
| 3 | [Button keyboard](http://localhost:6006/?path=/story/ui-actions-button--keyboard) and [Tag](http://localhost:6006/?path=/story/ui-feedback-tag--selectable) | Tab to **Save changes** and press Enter. Tab between **Design** and **Remove Design**. | Each action shows its own outline. Enter triggers Save. | Passed. The two Tag stops are visibly distinct. |
| 4 | [Input](http://localhost:6006/?path=/story/ui-forms-input--default), [invalid](http://localhost:6006/?path=/story/ui-forms-input--invalid) and [Button appearances](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-appearances) | Check the idle and invalid field edges and hover and press the primary Aurora button in Royal Indigo Light. | The edge contrasts with both adjacent surfaces. The gradient leaves the label readable. | Minimum idle edge contrast in the two new themes was 3.79:1. Aurora reached 4.91:1 under the label on hover and press. |
| 5 | [Toast](http://localhost:6006/?path=/story/ui-feedback-toast--types), [Banner](http://localhost:6006/?path=/story/ui-feedback-banner--tones) and [status dots](http://localhost:6006/?path=/story/ui-feedback-status-indicator--colours) | Compare info and success with the status colors in each mode. At 375px inspect text, icons and page width. | Text remains readable, icons contrast with their tiles and messages fit. | Toast fit at 375px. Banner and Toast icons measured at least 3.8:1 in the two new themes. |
| 6 | [Collection tabs](http://localhost:6006/?path=/story/ui-collections-item-collections--tabs), [Carousel](http://localhost:6006/?path=/story/ui-collections-carousel--default) and [Chip](http://localhost:6006/?path=/story/ui-feedback-chip--selection) | At 375px read all three tab titles and check the slide and filter buttons with touch and keyboard. | Long labels wrap. Indicators and filter actions have a target of at least 24 × 24 px. | All captions fit. The smallest measured target was 24 × 24 px. |

### Other interactions

Start Storybook with `pnpm storybook`. Use the Platform palette in Light and Dark at desktop width and 390 px. Use the Copper story for the alternate theme and the Motion toolbar or the OS setting for reduced motion. The specimens come from the [Figma interaction and theme review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2672-6097).

| Step | Story and route | Action | Expected | Manual result |
| --- | --- | --- | --- | --- |
| 1 | [Flex Action layouts](http://localhost:6006/?path=/story/ui-layout-flex--action-layouts), `/?path=/story/ui-layout-flex--action-layouts`. [Copper Dialog](http://localhost:6006/?path=/story/ui-overlays-dialog--copper), `/?path=/story/ui-overlays-dialog--copper`. | Compare the three Flex examples and inspect Dialog at phone width. | The row and column gaps follow the selected sizes. The dialog content and actions fit the Copper panel. | Not run |
| 2 | [Dialog Interaction](http://localhost:6006/?path=/story/ui-overlays-dialog--interaction), `/?path=/story/ui-overlays-dialog--interaction`. [AlertDialog Interaction](http://localhost:6006/?path=/story/ui-overlays-alert-dialog--interaction), `/?path=/story/ui-overlays-alert-dialog--interaction`. | Replay the interaction, reopen, Tab through the panel, and click the scrim. Dismiss AlertDialog with Cancel. | The scrim fades separately and the panel scales around its center. The AlertDialog scrim leaves the confirmation open. Focus returns to the opener after dismissal. | Not run |
| 3 | [Lightbox Interaction](http://localhost:6006/?path=/story/ui-displays-lightbox--interaction), `/?path=/story/ui-displays-lightbox--interaction`. [Lightbox Mobile](http://localhost:6006/?path=/story/ui-displays-lightbox--mobile), `/?path=/story/ui-displays-lightbox--mobile`. | Open the gallery. Use the arrow keys to reach both ends, then press Escape. Check Mobile in Light and Dark. | The images crossfade in place, the boundary arrow stays visible and disabled, the optional link appears for its item, and focus returns to the opener. The compact panel fits the viewport. | Not run |
| 4 | [Command Query](http://localhost:6006/?path=/story/ui-overlays-command--query), `/?path=/story/ui-overlays-command--query`. [Command Dialog interaction](http://localhost:6006/?path=/story/ui-overlays-command--dialog-interaction), `/?path=/story/ui-overlays-command--dialog-interaction`. | Replay with a matching and an unmatched query, then use Escape. | Filtering, selection, and the empty state update immediately. The modal uses the shared panel motion and restores focus. | Not run |
| 5 | [Tooltip Sides](http://localhost:6006/?path=/story/ui-overlays-tooltip--sides), `/?path=/story/ui-overlays-tooltip--sides`. [DropdownMenu Interaction](http://localhost:6006/?path=/story/ui-overlays-dropdown-menu--interaction), `/?path=/story/ui-overlays-dropdown-menu--interaction`. | Hover close to a viewport edge. Open the menu and move through its enabled items with the arrow keys. | The overlay moves toward its resolved anchor, with the trigger fixed. Focus and item highlights update immediately. | Not run |
| 6 | [AnimatedTooltip Follows pointer](http://localhost:6006/?path=/story/ui-overlays-tooltip--pointer-tracking), `/?path=/story/ui-overlays-tooltip--pointer-tracking`. [Drawer Compact](http://localhost:6006/?path=/story/ui-overlays-drawer--compact), `/?path=/story/ui-overlays-drawer--compact`. [SegmentedControl Interaction](http://localhost:6006/?path=/story/ui-actions-segmented-control--interaction), `/?path=/story/ui-actions-segmented-control--interaction`. | Enable reduced motion. Move across the tooltip trigger, open and close the Drawer, and select Drafts. | The tooltip stays anchored, the Drawer opens and closes without sliding, and the selection indicator changes immediately while keyboard behavior remains available. | Not run |

## ui-overlays

Start Storybook with `pnpm storybook`. Open each default story from the [Overlays catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#overlays). Use the keyboard only first: Tab to the trigger, press Enter or Space, then Escape. Repeat each with the mouse. Check Light and Dark in the toolbar, and check a narrow viewport for Drawer, Sheet and AlertDialog.

| Open | Do | Expected |
| --- | --- | --- |
| [AlertDialog](http://localhost:6006/?path=/story/ui-overlays-alert-dialog--default) | Open it, press Escape, reopen, then click outside. Tab through Cancel and Delete. | Escape and Cancel close it and focus returns to the trigger. An outside click does not close it. Focus stays inside while open. |
| [Drawer](http://localhost:6006/?path=/story/ui-overlays-drawer--default) | Open it, check the grab handle, then press Escape. Open Directions and try each edge. | Bottom shows the handle; the other edges do not. Each slides from its edge. Escape closes and focus returns. |
| [Sheet](http://localhost:6006/?path=/story/ui-overlays-drawer--sheet-default) | Open it, use the close button, then reopen and press Escape. Check Sides. | The close button closes it. Each side slides from its edge. Escape closes and focus returns. |
| [Popover](http://localhost:6006/?path=/story/ui-overlays-popover--default) | Open it, Tab into the panel, press Escape. Click outside to reopen and close it. | Focus moves into the panel. Escape and an outside click close it. |
| [Tooltip](http://localhost:6006/?path=/story/ui-overlays-tooltip--interaction) | Tab onto the icon button, then press Escape. Hover it with a mouse. | The label shows on focus and hover. Escape hides it. |
| [Accordion](http://localhost:6006/?path=/story/ui-collections-accordion--default) | Press a heading, then press another. Use Arrow keys, Home and End between headings. | One section opens at a time in Default and several in Multiple. Arrow keys move focus between headings. |
| [Collapsible](http://localhost:6006/?path=/story/ui-collections-disclosure-item--collapsible-default) | Press the label, then press it again. | The content shows and hides. The chevron turns when open. |
| [DropdownMenu](http://localhost:6006/?path=/story/ui-overlays-dropdown-menu--default) | Open the menu, use Arrow keys, press Escape. Check the disabled Delete item. | Arrow keys move through enabled items. Disabled items cannot be chosen. Escape closes and focus returns to the trigger. |

Reduced motion: turn on the device setting, then open a Drawer and an Accordion. The panel should appear without sliding and the chevron should turn without a transition. Status: **Not run** by hand. Verification so far is automated behaviour tests only.

Start Storybook with `pnpm storybook`.

| Open | Do | Expected |
| --- | --- | --- |
| [Default](http://localhost:6006/?path=/story/ui-overlays-hover-card--default) | Hover the trigger, then Tab to it and press Escape. Try Top, Bottom and Wide variants. | The preview opens on hover and focus, shows the wide and standard widths, and Escape closes it. |
| [Default](http://localhost:6006/?path=/story/ui-overlays-dialog--default) | Open the dialog, Tab through it, press Escape. | Focus stays inside, Escape closes it, and focus returns to the trigger. |
| [Default](http://localhost:6006/?path=/story/ui-overlays-context-menu--default) | Right-click the canvas, then use arrow keys to Move to and open its submenu. Try Escape and Delete. | The menu opens at the pointer, the submenu opens from the keyboard, Escape returns focus to the canvas, and Delete is styled as destructive. |
| [Default](http://localhost:6006/?path=/story/ui-displays-lightbox--default) | Open the gallery, press the arrow keys and the Next and Previous buttons, then Escape. Repeat in Single item and Phone widths. | Arrow keys and buttons move between items, the counter updates, Next and Previous stop at the ends, Single hides navigation, and Escape returns focus to the trigger. |
| [Default](http://localhost:6006/?path=/story/ui-overlays-menubar--default) | Tab to File, press Enter, then use the arrow keys to move between File and View and open Share. Press Escape. | The bar moves focus between top-level menus with the arrow keys, Share opens its submenu, and Escape closes each menu and returns focus to its trigger. |
| [In dialog](http://localhost:6006/?path=/story/ui-overlays-command--in-dialog) | Open the palette, type part of a command name, use the arrow keys, press Enter. Then reopen it, type nonsense, and press Escape. | Typing filters the list, the arrow keys skip Account, Enter runs the command and closes the palette, the empty message appears for no match, and Escape returns focus to the button. |
| [Placements](http://localhost:6006/?path=/story/ui-overlays-tooltip--sides) | Tab to each button and press Escape after each label appears. Then open Follows pointer and move across the button. | Labels appear on the chosen side with an arrow, Escape hides them, the label stays at the pointer position along the edge, and Disabled shows no label. |
| [Default](http://localhost:6006/?path=/story/ui-actions-segmented-control--default) | Tab to the control, use the arrow keys to choose Drafts, then Published, and click All. Try a disabled option. | The indicator slides under the selected segment, the arrow keys move the selection and skip disabled options, and the label beneath In context changes. With reduced motion on, the indicator jumps without sliding. |

Return to the [manual testing index](#index).

---

## ui-chat

The December 12 review confirmed 22 React associations to `public-packages/ui` and 321 local previews. The changes were unpublished. Verify remote Storybook links and the Dev Mode slots for `AssistantFeedback`, `AssistantProposal` and `PublishedSources`.

Run `pnpm storybook` with the fictional [Chat fixtures](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#chat). No account or provider is needed. Use the platform brand. Results below are from local Chromium on December 12, 2026. [Studio chat](#studio-chat) uses the shared chat screen and needs a separate app test.

| Story and action | Expected | Result |
| --- | --- | --- |
| In [Cancellation](http://127.0.0.1:6006/?path=/story/ui-chat-chat-input--cancellation), type a draft and press Enter. Activate Stop generating by keyboard. Repeat with a click and a tap. | Stopping sends no second request. The input becomes editable and the button returns to Send message. | Passed all three inputs in local Chromium on December 20, 2026. |
| Open [Portfolio Conversation Compact](http://127.0.0.1:6006/?path=/story/ui-chat-chat-window--portfolio-conversation-compact) in Platform Light and Aqua Dark. At 320px, focus the conversation and press End. | Both speakers use brand-tinted bubbles. The conversation has 8px of top padding, a 6px gap above the composer and a single transparent note 8px below it. The last bubble fits at the standard phone width and is fully visible at the scroll end on narrower screens. | Passed in local Storybook on December 13, 2026. |
| Reload [Chat Window](http://127.0.0.1:6006/?path=/story/ui-chat-chat-window--default), then open [Reduced Motion](http://127.0.0.1:6006/?path=/story/ui-chat-chat-window--reduced-motion). | The welcome sparkle twinkles once with no tile behind it. In Reduced Motion it appears immediately. | Verified the transparent icon, one 750ms twinkle and no animation in Reduced Motion in local Storybook on December 13, 2026. |
| Start `pnpm storybook` and open [Studio Chat Empty](http://127.0.0.1:6006/?path=/story/assistant-src-studio-ui-studiochat--welcome). Resize to phone width. | The welcome title remains a level-one heading and the second line uses SectionHeading’s theme gradient. | Verified the gradient and heading on desktop and at 354px in local Storybook on December 13, 2026. |
| In [Feature Guide](http://127.0.0.1:6006/?path=/story/ui-chat-feature-guide--default), use the bell-off button and mark a step as used. Compare the three cards in [Chat Starters](http://127.0.0.1:6006/?path=/story/ui-chat-chat-starters--default) and pick a prompt. Repeat at phone width in dark mode with reduced motion. | Each card shows a different shared surface composition. The icon is named Turn off automatic tips, the Used badge updates, and the starter passes its prompt to the composer. | Storybook verified the icon action and prompt callback. Chromium showed distinct cards in light desktop and dark phone previews and updated the Used badge. |
| Hover a [starter](http://localhost:6006/?path=/story/ui-chat-chat-starter--default), expand [note details](http://localhost:6006/?path=/story/ui-chat-chat-note--with-details), press Escape and mark a [guide step](http://localhost:6006/?path=/story/ui-chat-feature-guide--default) as used. Repeat with reduced motion. | The starter lifts, the note opens and closes, and the guide reveals steps and updates the badge. Reduced motion keeps the states without movement. | Passed in Chromium, light desktop and dark mobile with reduced motion, December 13, 2026. |
| In [ChatInput](http://localhost:6006/?path=/story/ui-chat-chat-input--cancellation), type two lines with Shift+Enter and press Clear. In [Cancellation](http://localhost:6006/?path=/story/ui-chat-chat-input--cancellation), send with Enter, stop and type another line. | Clear focuses the empty field and disables Send. Stop preserves the draft and focus. Shift+Enter never submits. | Passed |
| Pick a [starter](http://localhost:6006/?path=/story/ui-chat-chat-window--starter-to-conversation) by keyboard or touch and send. In [Streaming](http://localhost:6006/?path=/story/ui-chat-chat-window--streaming), scroll up and append a token. | The starter fills and focuses the field. The reply keeps its position and previous messages stay still. | Passed |
| Open [Reduced motion](http://localhost:6006/?path=/story/ui-chat-chat-window--reduced-motion) on desktop and phone. | Conversation content is visible without entrance motion. | Not run. |
| In [Proposal](http://localhost:6006/?path=/story/ui-chat-assistant-proposal--default), apply, edit and discard. In [Feedback](http://localhost:6006/?path=/story/ui-chat-assistant-feedback-item--default), open the editor. Inspect the [floating companion](http://localhost:6006/?path=/story/ui-chat-agent-companion--floating). | Each action fires once. Only the notice casts a shadow. | Passed |
| Tab through [proposal actions](http://localhost:6006/?path=/story/ui-chat-assistant-proposal--review-content), FeatureGuide and suggestions. Open [note details](http://localhost:6006/?path=/story/ui-chat-chat-note--interaction) and press Escape. Check starter focus, avatars and message metadata in both themes. | Focus is visible, links open the intended destinations and details close. | Full manual sequence not run. |

Return to the [manual testing index](#index).

---

## ui-socials

Start Storybook with `pnpm storybook`.

| Open | Do | Expected |
| --- | --- | --- |
| [Long title](http://localhost:6006/?path=/story/ui-socials-activity--long-title) and [loading list](http://localhost:6006/?path=/story/ui-socials-activity--loading-list) | At 320 and 375 px check the long filename, unread marker and loading rows. | The title wraps within its row and the list fits without sideways scrolling. Passed in local Chromium on December 20, 2026. |
| [ActivityItem](http://localhost:6006/?path=/story/ui-socials-activity--variants&globals=theme:platform;brand:default) | Compare Unread and Read rows. Tab to an unread row and press Enter in Interaction. | Unread rows have a tint, a dot and a screen-reader "Unread" label; read rows have neither. Focus shows a ring and Enter triggers the click. |
| [ActivityItemLoading](http://localhost:6006/?path=/story/ui-socials-activity--loading-list&globals=theme:platform;brand:default) | Open Loading List. Turn on the device's reduced motion and reload. | Three rows of grey placeholders keep the row size. They pulse normally and stay still with reduced motion. |
| [CommentComposer](http://localhost:6006/?path=/story/ui-socials-comment-comments--composer-interaction&globals=theme:platform;brand:default) | Tab to the field, type text, then press Enter. Open Composer Submitting and Composer With Error. | The post button stays disabled while the field is blank. Enter posts and clears the field. Submitting blocks input and says "Posting comment" to screen readers. The error shows under the field and is linked to it. |
| [CommentItem](http://localhost:6006/?path=/story/ui-socials-comment-comments--item-interaction&globals=theme:platform;brand:default) | Tab to Like and press Enter, then press again. Check Item Variants with the device's reduced motion on. | Like shows a pressed tint and the count changes by one each press. Reply and count are hidden when no handler is given. Entrance motion only plays for new rows. |
| [CommentReactions](http://localhost:6006/?path=/story/ui-socials-comment-comments--reactions-interaction&globals=theme:platform;brand:default) | Click Likes, then press Escape. Open Reactions Empty, Reactions Loading and Reactions Load Failed. | The filter pressed state and list update. Escape closes the panel. Empty says "No reactions yet"; Loading and LoadFailed announce their status or alert. |
| [Comments](http://localhost:6006/?path=/story/ui-socials-comment-comments--interaction&globals=theme:platform;brand:default) | Type a comment and press Enter. Open View more comments, then Show fewer comments. Open Compact at a phone width. | The new comment appears at the top and "Comment posted." is announced. The toggle changes its label and aria-expanded state. Compact hides the emoji button and narrows the replies indent. |
| [Notifications](http://localhost:6006/?path=/story/ui-socials-notifications--interaction&globals=theme:platform;brand:default) | Open the panel, click an item, then press Escape. Check Loading, Empty and LoadFailed. | The trigger label states the unread count and its dot shows. Escape closes the panel and returns focus to the bell. Empty and LoadFailed show their copy; Loading announces "Loading notifications". |
| [Messages](http://localhost:6006/?path=/story/ui-socials-message-messages--interaction&globals=theme:platform;brand:default) | Open the panel, click a conversation, then press Escape. Check Empty and LoadFailed. | Same behaviour as Notifications with mail copy: "No messages yet" and "We could not load your messages." Escape returns focus to the mail trigger. |

### Socials interaction and theme review

Compare the [Figma Socials masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20898) in Storybook at a wide viewport and at 390 px.

| Open | Do | Expected |
| --- | --- | --- |
| [Activity and panels](http://localhost:6006/?path=/story/ui-socials-comment-comments--activity-review) | Mark the row read, restore unread, then open Notifications and Messages. Close with Escape and an outside click. | The row tint and marker follow the read state. The popovers anchor to their triggers without moving the header. Opening preserves the unread count. Escape returns focus. |
| [Themes and motion](http://localhost:6006/?path=/story/ui-socials-comment-comments--theme-review) | Replay activity in both panels, compare the loading row, expand and collapse the comment thread, and open the reactions filter. | Only new activity animates once in the motion-enabled panel. Skeletons stay still in the static panel. The thread controls expose expansion state and the layouts fit the viewport. |
| [Retry with a draft](http://localhost:6006/?path=/story/ui-socials-comment-comments--retry-with-draft) | Type a draft, select Try again, wait for the failure and retry once more. | The second request succeeds. The thread announces loading, focus stays in the comments panel, and the draft stays in the composer. |

Browser checks confirmed anchored panels, keyboard and outside dismissal, unread state, thread disclosure, focus and draft preservation on retry, motion preferences and narrow layout. Backend actions were **Not run**. These stories use local sample data.

Return to the [manual testing index](#index).

---

## ui-editors

Start Storybook with `pnpm storybook`. Use the default Platform theme and compare the [Figma Editors and Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20899) with the [UI Editors catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#editors) in light, dark and phone-width views.

| Open | Do | Expected |
| --- | --- | --- |
| [Appearance orbit](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--orbit) | Scroll through Theme and Color, select the Font dot, then scroll to Effects and expand Materials. Compare the 375px layout. | The category count and title stay together at the top. All settings share one scrollbar. The wheel follows the category and its dots jump to headings. Narrow screens show a list. Confirmed locally on port 6006, including sticky headings at 375px. |
| [Live preview and reset](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--orbit) | Choose Studio, use Reset appearance beside Search settings, then collapse and reopen Live preview. | The transparent search field and reset icon share a row. The preview switches from Studio back to Platform and opens without blocking the controls. Confirmed locally on port 6006. |
| [Appearance editor](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--playground) | Use the left categories or scroll the settings. Choose a theme, switch modes and choose a brand under Color. Search for glass blur and reset. | The active category follows the settings. The preview follows the theme and brand. Search opens the matching controls. Reset restores defaults. Confirmed locally on port 6010. Scrolling updated the active category, search revealed Glass blur, and reset cleared Aurora at 375px. |
| [Desktop workspace](http://localhost:6006/?path=/story/pageforge-portfolio-editor-workspace--profile) and [responsive preview](http://localhost:6006/?path=/story/pageforge-portfolio-preview-responsive-portfolio-preview--default) | Compare the editor and responsive preview at both widths. | Content fits the canvas and the preview controls remain reachable. |
| [Catalog picker](http://localhost:6006/?path=/story/ui-editors-catalog-picker--compact) and [layout picker](http://localhost:6006/?path=/story/ui-editors-layout-picker--choose) | Search for a missing type, clear the filter, choose Gallery, then use the layout picker to select Split Scroll. | Search announces no matches while the current preview stays visible. Gallery updates the preview. Layout selection updates the checked option. |
| [Source picker](http://localhost:6006/?path=/story/ui-editors-source-picker--own-content) and [narrow editor](http://localhost:6006/?path=/story/ui-editors-source-picker--narrow-editor) | Choose Education at 280 px. Tab to Own content, arrow to Projects, uncheck an item, restore All current and future items, then return to Own content. | The picker fits its parent. The radio stays in the focus order, item rows update and manual content hides the source controls. |
| [Layout confirmation](http://localhost:6006/?path=/story/ui-editors-layout-picker--confirm-move) | Choose Flow from Split Scroll. Cancel once, then choose Flow again and confirm. | Cancel returns focus and selection to Split Scroll. Confirmation selects and focuses Flow. |
| [SearchBar](http://localhost:6006/?path=/story/ui-navigation-search-bar--clear-search) and [search-only toolbar](http://localhost:6006/?path=/story/ui-navigation-search-bar--search-only) | In light and dark, tab into search and type. Clear the first field with its clear button. Compare the search-only toolbar with [the filtered toolbar](http://localhost:6006/?path=/story/ui-navigation-search-bar--filtered). | The icon stays inside Input and takes no keyboard stop. Clear empties the field. The toolbar can show search alone or include categories and result status. |
| [Homepage Section Library](http://localhost:6006/?path=/story/app-platform-home-home-page--visitor) and [Theme Lab](http://localhost:6006/?path=/story/ui-platform-home-section-home-sections--preview) | Run `pnpm storybook`. Compare wide and phone widths in light and dark. Search for a missing section, clear the field and select a different section. In Theme Lab, switch to CV and choose a different accent. | The homepage keeps its thumbnail list and live preview. Theme Lab switches views and applies the chosen accent. |
| [Sortable list](http://localhost:6006/?path=/story/ui-editors-sortable-list--ready) | Focus a reorder handle and press an arrow key. Drag another handle to a new position. | The order changes, the new position is announced, and keyboard focus stays on its handle. |
| [Effects](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--effects) | Start at Subtle. Select glow blur 38px, glass blur 24px and gradient angle 90°. Change Pattern size and Motion stagger, then replay. Open Spring and enable system reduced motion. Reset to Default. | Grid pitch changes, cards stagger, and spring samples move. Reduced motion stops them. Defaults follow the preset and only the preview changes. |
| [Independent appearance scopes](http://localhost:6006/?path=/story/ui-theme-theme-customizer--independent-scopes) and [compact dialog](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) | Set Monospace in the section, then reset it. Open the dialog and close with Escape. | The section preview changes independently of the page and root. The dark dialog keeps its theme and returns focus to the trigger. |
| [Publish visibility](http://localhost:6006/?path=/story/pageforge-portfolio-publication-publication-controls--saved-draft) | Review the saved draft and publication actions. | Saving a draft and making it public are distinct actions. |

December 12 · Chromium changed and reset all 46 effect variables locally. [Editor integration](../../.agents/plans/2026-12-12-ui-editors.md) save and reload checks for scoped effects are **Not run**.

Browser checks passed for mobile panel switching and draft preservation at the tested narrow widths, native radio arrow-key selection, pointer and keyboard reorder, and dialog theme and focus. The editor stories passed their automated interaction and accessibility checks. PageForge passed ten fixture-backed desktop and mobile cases covering the existing layout, save/reload and publication flows. The PFG-138 Services, Gallery and FAQ journey and authored effects persistence are **Not run**. These stories and browser tests use local sample data.

The SourcePicker adapter tests cover all, selected, none and manual content. PageForge's LayoutPicker adapter tests cover cancel, focus and explicit relocation. The current [LayoutPicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-24476) and [EditorWorkspace](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1344-3205) React snippets were verified on Figma variants. SourcePicker and SitePreview templates are local.

Return to the [manual testing index](#index).

---

## ui-layout

Start Storybook with `pnpm storybook`. Open the [Layout catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#layout) and the default stories.

| Open | Do | Expected |
| --- | --- | --- |
| [Background](http://localhost:6006/?path=/story/ui-layout-background--default&globals=theme:platform;brand:default) | Turn on Gradients, Effects, Animated and each mask in turn. Check Light and Dark, desktop and phone widths. | Layers stay behind the text, the text stays readable, and the page does not scroll sideways. |
| [Cursor spotlight](http://localhost:6006/?path=/story/ui-layout-background--cursor-spotlight) | Move the mouse over the card, then leave it. Try a touch device. | The grid shows around the pointer and returns to centre on leave. Touch keeps the centre. |
| [Animated](http://localhost:6006/?path=/story/ui-layout-background--animated) | Turn on the device's reduced motion, then reload. | The artwork stays still. |
| [SectionBackground](http://localhost:6006/?path=/story/ui-sections-section-background--default) | Compare with Background at the same size. | The section is transparent until a gradient or effect is added. |
| [Resizable](http://localhost:6006/?path=/story/ui-layout-resizable--horizontal) | Drag the separator, then move it with the arrow keys. Switch to Vertical. | The panels resize in both directions. The focus ring shows on the separator. |
| [EditorToolbar](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--statuses) | Read each status. Press Tab through the buttons. | Failed reads Retry save. Saving and Saved disable Save. Stale is shown as danger. |
| [PreviewToolbar](http://localhost:6006/?path=/story/ui-layout-preview-toolbar--interactive) | Click Phone, then Dark. | The pressed choice shows the outline style and an underline. Each group changes independently. |

Start Storybook with `pnpm storybook`. Open the [Layout catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#layout) and check each default story in Light and Dark at 343 px and 1120 px. Every check is **Not run**.

| Open | Do | Expected |
| --- | --- | --- |
| [Section](http://localhost:6006/?path=/story/ui-sections-section--default) | Compare Contained, Compact, Reading and Bleed. | Each frame keeps its own width and spacing. The background stays inside the section. |
| [SectionHeader](http://localhost:6006/?path=/story/ui-sections-section-header--default) | Select Inline, then resize to 343 px. | Actions sit beside the heading on wide screens and below it when narrow. |
| [SectionFooter](http://localhost:6006/?path=/story/ui-sections-section-footer--default) | Toggle Show divider. | The rule appears only when enabled. |
| [SplitLayout](http://localhost:6006/?path=/story/ui-sections-split-layout--default) | Switch Aside-left, Aside-right and Stacked at 1120 px and 343 px. | Side content sits beside main content from tablet width. At 343 px the aside stays first. |
| [ContentGroup](http://localhost:6006/?path=/story/ui-sections-content-group--default) | Switch Row, Grid and Split. | Row and grid blocks stack on phones. Split keeps a narrower first block on desktop. |
| [CollectionGrid](http://localhost:6006/?path=/story/ui-sections-collection-grid--default) | Change columns from 1 to 4. | Items stay in one column on phones and gain columns as width grows. |
| [ScrollArea](http://localhost:6006/?path=/story/ui-layout-scroll-area--default) | Tab to the region, then press the arrow keys. | The viewport takes focus and scrolls with the keyboard. The frame height does not change. |
| [Header](http://localhost:6006/?path=/story/ui-layout-header--default) | Compare Public, Studio and Portfolio, then Mobile and Compact. | Studio is taller. Narrow viewports use a shorter bar. Slots keep their order. |
| [Footer](http://localhost:6006/?path=/story/ui-layout-footer--default) | Compare Desktop and Mobile. | Rows stack on mobile. The divider appears only when both rows have content. |
| [Paper](http://localhost:6006/?path=/story/ui-layout-paper--default) | Toggle Showtitle and change the radius. | The title hides and the corners change without other shifts. |
| [Flex](http://localhost:6006/?path=/story/ui-layout-flex--default) | Change direction and gap. | Children follow the direction and the gap token. |
| [AspectRatio](http://localhost:6006/?path=/story/ui-layout-aspect-ratio--default) | Compare 16:9, 4:3 and 1:1 while resizing. | Each box keeps its ratio. |
| [Divider](http://localhost:6006/?path=/story/ui-layout-separator--default) and [Separator](http://localhost:6006/?path=/story/ui-layout-separator--default) | Compare decorative and announced variants with a screen reader. | Decorative rules are hidden from assistive technology. Announced rules are read as separators. |

Header and EditorToolbar glass bar: open the [Header](http://localhost:6006/?path=/story/ui-layout-header--default&globals=theme:platform;brand:default;mode:dark) and [EditorToolbar](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--default&globals=theme:platform;brand:default;mode:dark) stories beside the [live header](https://mydevstudio.vercel.app). Expected: translucent bar with a soft shadow and a thin accent line, centred header links, and a tinted current page. Check Light, Dark and 375 px. **Not run**.

The [Figma responsive and motion review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2751-9544) uses Storybook fixtures. No account or saved site is required.

| Step | Open | Route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Responsive Review](http://localhost:6006/?path=/story/ui-sections-section--responsive-review) | `/?path=/story/ui-sections-section--responsive-review` | Compare the wide and compact panels. Replay the section reveal, switch Phone to Desktop, then choose Dark. Repeat with device reduced motion enabled. | The wide section shows two cards per row and the compact section stacks. The reveal takes 400 ms and is opt-in. The device and appearance controls work independently. Reduced motion keeps the section static. | Local DOM checks passed for independent device and theme controls. Browser **Not run**. |
| 2 | [Surface Patterns](http://localhost:6006/?path=/story/ui-sections-section--surface-patterns) | `/?path=/story/ui-sections-section--surface-patterns` | Focus the Copper viewport, scroll with End, then use Return to top. Drag each separator and repeat with the arrow keys. | The viewport focus ring stays visible inside the frame. Scrolling and resizing track the input directly. Both separators stay keyboard reachable and the grips do not overlap panel content. | Local DOM checks passed for scroll reset and both named separators. Browser **Not run**. |
| 3 | [Reviewed Save States](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--reviewed-save-states) | `/?path=/story/ui-editors-editor-toolbar--reviewed-save-states` | Compare light and dark at desktop and phone widths. Select Page 2, then press Add page in [Page Navigation](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--page-navigation). | Hover over the icon beside the name to read the save state. Each state has a distinct symbol. Only selection changes the page highlight. The centred page row moves selection to Page 2, then Page 4. Saving, saved and stale disable Save. Failed offers Retry. | Local Storybook interaction and accessibility checks passed. |
| 4 | [Save Lifecycle](http://localhost:6006/?path=/story/ui-editors-editor-toolbar--save-lifecycle) | `/?path=/story/ui-editors-editor-toolbar--save-lifecycle` | Use Save, Fail, Retry, Succeed, and Edit again. | The fixture host controls the status. Saving waits for an explicit outcome, and success disables Save until another edit. | Local DOM checks passed for the full lifecycle. Browser **Not run**. |
| 5 | [Sticky Elevation](http://localhost:6006/?path=/story/ui-layout-header--sticky-elevation) | `/?path=/story/ui-layout-header--sticky-elevation` | Click Simulate scroll and then Back to top. | Only elevation changes. The header keeps its height and position within the preview. | Browser **Not run**. |

Return to the [manual testing index](#index).

---

## ui-icons

**Scope/status:** `@mystudio/ui/icons` re-exports lucide icons and adds `GitHubIcon` and `LinkedInIcon`. Storybook only. Code Connect templates are parsed locally and not published.

**Prerequisites:** Run `pnpm storybook`.

| Step | Clickable URL | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- |
| 1 | [Sizes](http://localhost:6006/?path=/story/ui-icons--default) | Compare the four sizes in Light, Dark and one other brand. | Mail, GitHub and LinkedIn share the same outline style at 16, 20, 24 and 32px. | Not run |
| 2 | [Colour roles](http://localhost:6006/?path=/story/ui-icons--colour-roles) | Compare primary, outline, ghost, disabled and status rows. | Icons follow the surrounding text colour; status colour is on the icon only. | Not run |
| 3 | [Icon-only actions](http://localhost:6006/?path=/story/ui-icons--icon-only-actions) | Tab through the buttons with a screen reader. | Each enabled button announces its name; the icon is not read. | Not run |
| 4 | [Motion](http://localhost:6006/?path=/story/ui-icons--motion) | Open Details and switch the theme icon, then repeat with reduced motion on. | The chevron turns and the spinner rotates. With reduced motion both stop animating and "Saving" stays visible. | Not run |

Return to the [manual testing index](#index).

---

## ui-motion-effects

**Pointer depth, scroll unveil, counter, typed phrases, paper burst and glint headings**

Start the local Storybook app with `pnpm storybook`. No sign-in or data is needed. Run each row with a mouse, in light and dark.

| Step | Open | Route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Pointer depth](http://127.0.0.1:6006/?path=/story/ui-effects-pointer-depth--foil) | `/?path=/story/ui-effects-pointer-depth--foil` | Move a mouse over the card, then off it. Repeat on **Magnetic** and **Glare**, and with reduced motion on. | The card tilts toward the pointer, or is pulled toward it, and settles back. Foil bands or the glow follow the pointer. With reduced motion or touch it stays still. | Not run |
| 2 | [Unveil](http://127.0.0.1:6006/?path=/story/ui-effects-unveil--in-a-scrolling-box) | `/?path=/story/ui-effects-unveil--in-a-scrolling-box` | Scroll the box. Reload **Staggered**, then repeat with reduced motion. | Items wipe in from the left out of a blur, one after another, and card shadows are not clipped afterwards. With reduced motion every item is simply there. | Not run |
| 3 | [Glint heading](http://127.0.0.1:6006/?path=/story/ui-typography-page-heading--glint-text) | `/?path=/story/ui-typography-page-heading--glint-text` | Watch the heading for ten seconds in light and dark, then with reduced motion. | A highlight crosses the heading colour, rests and repeats. Descenders are not cut. With reduced motion the heading is plain. | Not run |
| 4 | [Stat counter](http://127.0.0.1:6006/?path=/story/ui-effects-stat-counter--all-variants) | `/?path=/story/ui-effects-stat-counter--all-variants` | Reload the page. | Figures count up and settle on 12,500+, €4,820.50, 4.8 / 5 and 3 open. Nothing beside them moves. | Not run |
| 5 | [Typed phrases](http://127.0.0.1:6006/?path=/story/ui-effects-typed-phrases--looping) | `/?path=/story/ui-effects-typed-phrases--looping` | Wait through two phrases, select **Pause**, then **Play**. | Phrases erase and type in turn without the line changing size. Pause holds the text. | Not run |
| 6 | [Paper burst](http://127.0.0.1:6006/?path=/story/ui-effects-paper-burst--default) | `/?path=/story/ui-effects-paper-burst--default` | Select **Publish** twice, then repeat with reduced motion. | Confetti in theme colours bursts from the centre and clears within three seconds. **Published.** is shown. With reduced motion there is no confetti. | Not run |

Return to the [manual testing index](#index).

---

## ui-scroll-process

**Scope/status:** `@mystudio/ui/scroll-process` pins the steps on wide, tall viewports with motion enabled and lists them otherwise. The How To section offers it as the opt-in layout "Scroll orbit". The homepage pilot and Figma design are not done.

**Prerequisites:** Run `pnpm storybook`. Real scrolling needs a desktop browser at least 48rem wide and 36rem tall.

| Step | Clickable URL | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- |
| 1 | [Full page](http://localhost:6006/?path=/story/ui-effects-scroll-process--full-page) | Scroll slowly through the process at 1440 by 900. | The stage stays at the top while Select, Arrange and Make it yours take turns. Content after the process appears once the stage releases. | Not run manually. Headless Chromium at 1440 by 900 kept the stage at top 0 at four scroll positions and the active step followed each. |
| 2 | [Full page](http://localhost:6006/?path=/story/ui-effects-scroll-process--full-page) | Scroll back up from the last step. | The steps reverse in order and the stage releases at the top boundary. | Not run |
| 3 | [Full page](http://localhost:6006/?path=/story/ui-effects-scroll-process--full-page) at 375 by 800 | Scroll the section. | Every step is listed in order with its media, and there is no horizontal overflow. | Headless Chromium confirmed static mode with no horizontal overflow. Not run manually. |
| 4 | [Playable](http://localhost:6006/?path=/story/ui-effects-scroll-process--playable) | Press Arrange in the navigator. | The Arrange text shows, Arrange is marked as the current step, and the page scrolls to it. | Storybook play test passed. Not run manually. |
| 5 | [Nested scroll root](http://localhost:6006/?path=/story/ui-effects-scroll-process--nested-scroll-root) and [Two nested previews](http://localhost:6006/?path=/story/ui-effects-scroll-process--two-nested-previews) | Scroll each box separately. | Each process follows its own box and keeps its own selection. | Not run |
| 6 | [Reduced motion](http://localhost:6006/?path=/story/ui-effects-scroll-process--full-page) with the operating system setting on | Reload the page. | Static list, no navigator and no extra scroll distance. | Not run |
| 7 | [How To scroll orbit](http://localhost:6006/?path=/story/pageforge-portfolio-section-catalog-live-section-preview--how-to-scroll-orbit) | Check the default steps, then the orbit at a wide and a narrow width. | Default steps are a list. The orbit pins only when wide and tall, and falls back to a list otherwise. | Not run |
| 8 | Studio section editor, How To section | Open the layout choices. | "Scroll orbit" appears. Choosing it keeps the step text, media and order, and saving and reloading keeps the choice. | Not run |
| 9 | [Nested scroll root](http://localhost:6006/?path=/story/ui-effects-scroll-process--nested-scroll-root) | Make the browser shorter or taller without reloading. | The stage keeps the height of its box. A box that changes size on its own is re-measured too. | Unit test covers the box-only resize. Not run manually. |

## ui-navigator

**Scope/status:** `@mystudio/ui/navigator` (was `section-navigator`) is a fixed rail of markers for the sections of a page, or for any entries the host passes or selects.

**Prerequisites:** Run `pnpm storybook`.

| Step | Clickable URL | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- |
| 1 | [Automatic](http://localhost:6006/?path=/story/ui-effects-navigator--automatic) | Press the second marker, then scroll to the bottom. | The page jumps to that section and the marker for the section in view is highlighted. | Headless Chromium before the move followed the click and the bottom of the page. Not run manually. |
| 2 | [Automatic](http://localhost:6006/?path=/story/ui-effects-navigator--automatic) | Tab to a marker, then hover another. | A card shows that section's title and first paragraph; focus is visible. | Headless Chromium before the move showed the card on keyboard focus. Not run manually. |
| 3 | [Custom Selector](http://localhost:6006/?path=/story/ui-effects-navigator--custom-selector) | Scroll the chapters. | The rail is named Chapters, links read "Read …" and the current chapter is marked. | Not run |
| 4 | [Single Section](http://localhost:6006/?path=/story/ui-effects-navigator--single-section) | Open the story. | No rail is shown. | Not run |
| 5 | [Automatic](http://localhost:6006/?path=/story/ui-effects-navigator--automatic) at 375 wide | Scroll the page. | The rail does not cover text or cause sideways scrolling. | Not run |

## ui-scroll-effects

**Scope/status:** `@mystudio/ui/scroll-button`, `@mystudio/ui/scroll-to-top`, `@mystudio/ui/scroll-progress` and the `Background` props `reveal`, `parallax`, `scrollProgress`, `scrollToTop` and `scrollButton`. Controls follow the nearest scrolling box, or the page. The Figma ScrollButton set still shows the outline style.

**Prerequisites:** Run `pnpm storybook`.

| Step | Clickable URL | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- |
| 1 | [Background scroll effects](http://localhost:6006/?path=/story/ui-layout-background--scroll-effects) | Scroll the box down, then up. | A progress bar fills at the top, sections fade in, the decoration moves slower than the text, one faint metallic round button bounces: down while there is a next section, up on the last one. | Headless browser showed the bar, next button, back to top and moving decoration. |
| 2 | [Scroll Button](http://localhost:6006/?path=/story/ui-effects-scroll-button--floating) | Press the round button until the last section. | Each press reaches the next section. The button is hidden on the last one and returns when scrolling up. | Not run |
| 3 | [Scroll To Top](http://localhost:6006/?path=/story/ui-effects-scroll-to-top--default) and [With Label](http://localhost:6006/?path=/story/ui-effects-scroll-to-top--with-label) | Scroll down, then press the button. | The button appears after the offset and returns the box to the top. At the end of the content it is a bouncing round arrow, also in With Label. While hidden it cannot be focused. | Not run |
| 4 | [Scroll Progress](http://localhost:6006/?path=/story/ui-effects-scroll-progress--in-a-scrolling-box) | Scroll to the bottom. | The bar grows from empty to full width. | Not run |
| 5 | [Scroll effects](http://localhost:6006/?path=/story/ui-layout-background--scroll-effects) at 375 wide | Scroll the preview. Repeat with reduced motion. | Content is visible, nothing causes sideways scrolling, and reduced motion shows everything with no bounce. | Not run |
| 6 | [Appearance dialog, dark](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) and [light](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light) | Open appearance and scroll the settings. Then open a Studio page that scrolls. | Scrollbars are thin, have no track and stay visible against the surface in every theme. | Headless Chromium showed the thin bar in dark. Studio not run |

## ui-planning-interaction-and-theme-review

Start Storybook with `pnpm storybook`. Use the fictional fixtures and the [Scheduling & Planning masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1155-20897). The hidden review frames are examples.

| Step | Story and route | Action | Expected | Manual result |
| --- | --- | --- | --- | --- |
| 1 | [Calendar Views](http://localhost:6006/?path=/story/ui-planning-review--calendar-views), `/?path=/story/ui-planning-review--calendar-views` | Open Month, select December 10, switch to Week and Day, then return to Month. On December 9, use Open day. | Switching views preserves the selected date. The compact month shows at most two entries and offers Open day for the rest. | December 10 persisted from Month through Day. Open day showed December 9 in the compact fixture. |
| 2 | [Board Pickup](http://localhost:6006/?path=/story/ui-planning-review--board-pickup), `/?path=/story/ui-planning-review--board-pickup` | Choose Show focus, Pick up card, and Cancel pickup. | The specimen shows the focused and moving states in order and returns to the focus state after cancellation. | Passed with touch and keyboard at 320px. |
| 3 | [Availability Windows](http://localhost:6006/?path=/story/ui-planning-review--availability-windows), `/?path=/story/ui-planning-review--availability-windows` | Choose Add hours, remove the second window, then edit the remaining end time to 08:00. | The added field row reflows without overlap. The invalid time remains visible and the explanation is associated with its end field. | Passed at 320px. Changing the end back to 17:00 cleared the error. |
| 4 | [Theme Light](http://localhost:6006/?path=/story/ui-planning-review--theme-light), `/?path=/story/ui-planning-review--theme-light`, and [Theme Dark](http://localhost:6006/?path=/story/ui-planning-review--theme-dark), `/?path=/story/ui-planning-review--theme-dark` | Compare the calendar, agenda, board column, invalid time window, fitness metrics and training strip in both themes. | The same content and states are readable in both themes. All seven training days fit on one row at phone width. | Both themes rendered without page overflow at 375px. Full visual sign-off pending. |
| 5 | [Reduced Motion](http://localhost:6006/?path=/story/ui-planning-review--reduced-motion), `/?path=/story/ui-planning-review--reduced-motion` | Choose Log 250 ml and select another training day. Tab through the controls and inspect the invalid end time. | The progress value and selected training day update immediately. Focus and validation remain visible. | Hydration reached 50%. Keyboard focus stayed visible with a 0ms day transition. |
| 6 | [WeekSelector](http://localhost:6006/?path=/story/ui-planning-week-selector--default) and [Compact](http://localhost:6006/?path=/story/ui-planning-week-selector--compact) | Use Space at 1440px and tap at 375px. Select each day. | One day is pressed and the heading follows it. | All 14 selections passed. |
| 7 | [Events on this page](http://localhost:6006/?path=/story/ui-planning-agenda--events-on-this-page) and [Empty](http://localhost:6006/?path=/story/ui-planning-agenda--event-list-empty) | Compare with the [public events panel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=464-7846) in Dark. Check dates, times and venues, then open Empty. | Only public event details appear. Empty shows the fallback. | Chromium measured 884 × 412px at desktop. Both stories passed. |
| 8 | [Board](http://localhost:6006/?path=/story/ui-planning-board-board-column--default) and [Compact column](http://localhost:6006/?path=/story/ui-planning-board-board-column--compact-column) | Compare both at comfortable density. Press Add card and check the compact count. | Both use the same Board components. Compact shows three cards and a count of 3. | Chromium measured 284 × 261 and 256 × 331px. The compact add callback passed. |
| 9 | [Interactive Board](http://localhost:6006/?path=/story/ui-planning-board-board-column--interactive-board) | Check Send confirmation, move the card to Done, then add a card. Try a blank title and Escape. | Progress stays at 2/2, counts update and focus follows the move. Blank titles cannot be saved. Escape cancels. Reload resets the example. | Keyboard and touch passed. Chromium showed no overflow at 1080px Light, 375px Dark or 320px Copper with reduced motion. |
| 10 | [Move options](http://localhost:6006/?path=/story/ui-planning-board-board-column--move-open) and [Interactive Board](http://localhost:6006/?path=/story/ui-planning-board-board-column--interactive-board) | Use the arrow icon beside the labels to open Move, then cancel. Drag the last Done card into Doing, then drag a card into Done. | The current list is disabled. Cancel returns focus to Move. Empty columns show a dashed target during a drag. | Cancel and both drops passed. The inline panel used 150ms ease-in-out and no transition under reduced motion. |
| 11 | [Column states](http://localhost:6006/?path=/story/ui-planning-board-board-column--column-states) | Compare filled, empty, loading, creation with and without cards, and drop feedback in all three layouts. | Creation replaces Add card with a title field and actions. Loading and drop targets have no add action. | Chromium matched the dimensions of all 18 variants. |
| 12 | [Project board](http://localhost:6006/?path=/story/ui-planning-board-board-column--project-board), [Selection](http://localhost:6006/?path=/story/ui-planning-board-board-column--selection) and [Comments](http://localhost:6006/?path=/story/ui-planning-board-board-column--board-card-comments-variants) | Hover a card, toggle its title with Space, then repeat with reduced motion. At 375px, focus the columns and press Right, then swipe left. Compare all four comment states. | Selection works by keyboard. Reduced motion stops shimmer. Only the columns scroll sideways, without a visible scrollbar. | Chromium matched the 934 × 625px board and four comment sizes. Selection, arrow keys and swiping passed. The hover transition changed from 150ms to 0ms. |
| 13 | [Board Reorder](http://localhost:6006/?path=/story/ui-planning-review--board-reorder) | Focus Reorder Confirm Friday booking, press ArrowDown and then activate Move Confirm Friday booking up with Enter. Repeat by click and tap. | The booking returns to first place. Focus stays on its reorder handle when Move up becomes disabled. | Passed all three inputs in local Chromium on December 20, 2026. |

## ui-planning

The December 12 review passed 106 unit tests, 113 stories and a local Code Connect dry run for 18 templates. Remote mappings, final visual approval and screen-reader testing still need separate review.

Run `pnpm storybook` and open the stories under **UI / Planning**. The original 63 planning stories rendered without page overflow in Chromium at 320, 375 and 1440px. The remaining manual checks follow.

| Do | Expected |
| --- | --- |
| Compare each story with its Figma frame in Light and Dark. | Layout and spacing match. Not run. |
| Tab through the calendar, schedules and board cards. | Every action is reachable and labelled. Not run. |
| Open AvailabilitySchedule **Wide In Narrow Container**, then **Default** at 320px and 375px. | Rows stack; no field or button overlaps or is cut off. Not run. |
| Open the skipped agenda entry, the moving board card and the selected training day in Light, Dark and another brand. | Text remains readable while the card surface fades and its shadow grows. Check reduced motion and disabled transitions separately. |
| Use a screen reader on a month day with 0, 1 and several events, and on a calendar day. | The name starts with what is shown and says "1 event" or "2 events". Not run. |

Return to the [manual testing index](#index).

---

## ui-navigation

Run `pnpm storybook` and open the local fixtures under **UI / Navigation**, listed in the [Navigation catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#navigation).

1. Open [Sidebar](http://localhost:6006/?path=/story/ui-navigation-sidebar--expanded) at `/?path=/story/ui-navigation-sidebar--expanded`. Switch to Icon Rail. The five sidebar parts share a folder and links keep accessible names when collapsed. Chromium measured 256px expanded and 48px collapsed, with no page overflow at 390px light or 1440px dark. Manual screen reader review remains pending.
2. Open [Navigation Menu](http://localhost:6006/?path=/story/ui-navigation-navigation-menu--all-variants) at `/?path=/story/ui-navigation-navigation-menu--all-variants`. Check the panel, destinations, navbar item and flat menu list under that family. Browser stories passed. Visual comparison remains pending.
3. Open [WizardStepper](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--all-variants). Compare desktop and mobile. The current step is marked and errors show a message. Local Storybook tests passed. Checked desktop and mobile in Chromium.

| Do | Expected |
| --- | --- |
| Compare each story with its Figma frame in Light and Dark. | Layout and spacing match. Not run. |
| Tab through the menus, switches, sidebar and pagination. Open ProfileMenu, TeamSwitcher and MobileMenu, then press Escape. | Focus is visible, the menu closes and focus returns to its trigger. Not run. |
| Open Navbar, SiteHeader and Navigator on a phone width. | Nothing overflows and every destination is reachable. Not run. |
| Open [PageHeader Grouped Menu](http://localhost:6006/?path=/story/ui-layout-header-page-header--grouped-menu) and [PageFooter Turkish](http://localhost:6006/?path=/story/ui-layout-footer-page-footer--turkish) at 375px and 1440px. | Only the example brand shows. The menu lists its groups under their headings, marks the current link and closes after a choice. Theme mode names are Turkish. Browser stories passed. Manual keyboard review not run. |
| Open NavigationMenu **Inline Panels** and choose Explore, on desktop and at 375px. | The panel drops below the bar; Overview and Docs do not move; the column divider is straight. Not run. |
| Open ProfileMenu and EditorToolbar **Wide** at 320px; open Tag, CardContent **Solid Treatment**, Code **Types** and ChatStarters in Light, Dark and another brand. | The page name stays on one line, Preview and Save stay reachable, and text is readable, including red text such as Delete, Sign out, error alerts and danger tags. Not run. |

ProfileMenu: open [Desktop](http://localhost:6006/?path=/story/ui-navigation-profile-menu--desktop&globals=theme:platform;brand:default;mode:dark) beside the account menu on the [live site](https://mydevstudio.vercel.app). Expected: large avatar, rounded panel with a soft top glow, labelled groups with rules, tinted item on hover and focus. Check Light, Dark, an alternate palette and 375 px. **Not run**.

The [Figma interaction and theme review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2771-5123) uses fictional workspace and portfolio fixtures. No account is required.

| Step | Open | Route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Interaction Review](http://localhost:6006/?path=/story/ui-navigation-sidebar--interaction-review) | `/?path=/story/ui-navigation-sidebar--interaction-review` | Hide and show the account panel, collapse and expand the sidebar, then Tab to each review row's More actions trigger and open it. Press Escape. | Account presence uses a short fade and rise. The sidebar rail retains named icons. Project and document menus use the shared overlay and Escape restores trigger focus. | Local DOM checks passed for presence, sidebar collapse and both action menus. Browser **Not run**. |
| 2 | [Responsive Surfaces](http://localhost:6006/?path=/story/ui-navigation-sidebar--responsive-surfaces) | `/?path=/story/ui-navigation-sidebar--responsive-surfaces` | Compare Light and Dark at 390 px and 1280 px. Open the light and dark mobile menus. Press Close, reopen, then press Escape. Repeat using device reduced motion. | Close is visible, the panel fits the viewport and focus returns to its trigger. The light panel uses a 300 ms entrance with the standard motion preference. The dark fixture and device reduced motion remove spatial motion. | Local DOM checks passed for theme and reduced-motion propagation, close and focus return. Browser **Not run**. |
| 3 | [Mobile Constrained](http://localhost:6006/?path=/story/ui-navigation-profile-menu--mobile-constrained) | `/?path=/story/ui-navigation-profile-menu--mobile-constrained` | Scroll the profile destinations and tab to Plan and billing and Sign out. | Destination rows scroll independently and the account actions stay in view. | Local DOM checks passed for the separate scrolling body and account actions. Browser **Not run**. |
| 4 | [Dark Mode Review](http://localhost:6006/?path=/story/ui-navigation-sidebar--dark-mode-review) | `/?path=/story/ui-navigation-sidebar--dark-mode-review` | Use Tab to focus Skip to content and Enter to jump to the contents. Open the globe menu and select Türkçe. | The skip link appears immediately. The selected language is announced and the globe trigger updates to TR. | Local DOM checks passed for the skip target, active marker, and controlled and uncontrolled locale selection. Browser **Not run**. |

Return to the [manual testing index](#index).

---

## ui-typography

Start Storybook with `pnpm storybook`. Open [ContentText](http://localhost:6006/?path=/story/ui-typography-content-text--default) and the other default stories in the [Typography catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#typography). Compare Light and Dark at 343 px and 1120 px. In ContentText, clear the title and closing independently and verify the remaining paragraphs wrap without empty rows. In PageHeading and SectionHeading, inspect semantic levels, long titles, and action order. Open [Responsive Compositions](http://localhost:6006/?path=/story/ui-sections-section-heading--responsive-compositions&globals=theme:platform;brand:default) and find Library stat. At a container width of 700 px or less the panel sits below the intro with a 20 px inset. Above 700 px it sits beside the intro with a 32 px inset. The number and its label share a baseline at each width. Compare the 1000 px example with the [Figma desktop component](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1291-1235). With reduced motion enabled, verify the default text is immediately visible. Chromium verified the Library stat layout, inset and number/label alignment at all three widths in Platform Light and Dark. Other manual checks are pending.

Open the [PageHeading examples](http://localhost:6006/?path=/story/ui-typography-page-heading--examples&globals=theme:platform;brand:default) and [SectionHeading examples](http://localhost:6006/?path=/story/ui-sections-section-heading--examples&globals=theme:platform;brand:default) in Light and Dark and compare them with the [Figma heading examples](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2783-1256). Expected: Geist type, accent lines that fade into the theme colour, and filled plus text buttons on the marketing headings. Chromium confirmed title sizes, fonts and layout in Platform Light and Dark on 2026-12-10. Other brands are **Not run**.

Compare these Storybook fixtures with the [Figma typography review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2783-1257). No account or app data is required.

| Step | Open | Route | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Typography Review](http://localhost:6006/?path=/story/ui-sections-section-heading--typography-review) | `/?path=/story/ui-sections-section-heading--typography-review` | Compare the Light and Dark panels at 390 px and 1440 px, then change the Brand toolbar option to Blue. | The mobile heading actions stack, the numbered metric stacks at mobile width and sits alongside the title at wide width, and all five typography families render as static content using the selected brand. | Local DOM checks passed for the light and dark scopes and specimen content. Browser layout and brand comparison **Not run**. |
| 2 | [Text Entrances](http://localhost:6006/?path=/story/ui-sections-section-heading--text-entrances) | `/?path=/story/ui-sections-section-heading--text-entrances` | Activate **Replay entrances** with Enter. | Fade runs for 200 ms, fade plus an 8 px rise and blur from 8 px each run for 400 ms, and the four words enter in order over 500 ms. The static sample stays visible. | Local DOM checks passed for replay and the static sample. Browser motion and keyboard check **Not run**. |
| 3 | [Text Entrances Reduced Motion](http://localhost:6006/?path=/story/ui-sections-section-heading--text-entrances-reduced-motion) | `/?path=/story/ui-sections-section-heading--text-entrances-reduced-motion` | Inspect the five specimens. Also return to **Text Entrances** with browser reduced motion enabled. | All five titles are immediately visible and the replay button is disabled. | Local DOM checks passed for device and theme reduced motion. Browser check **Not run**. |

<a id="ui-surface-effects"></a>

## Surface effects, gradient headings and marquee

Status: implemented in `@mystudio/ui`, local Storybook only. Prerequisite: `pnpm storybook` on port 6006. Automated story and unit tests do not replace these manual steps.

1. [Story](http://localhost:6006/?path=/story/ui-cards-card--materials), route `/?path=/story/ui-cards-card--materials`. Open Materials. Expected: Six cards show glass, frosted, translucent, metallic, iridescent and floating surfaces with readable text in light and dark. Actual: **Not run** manually.
2. [Story](http://localhost:6006/?path=/story/ui-cards-card--border-effects), route `/?path=/story/ui-cards-card--border-effects`. Open Border effects, then hover the shine card. Expected: Gradient and reflective rings are still, the beam moves, the shine sweeps once. Actual: **Not run** manually.
3. [Story](http://localhost:6006/?path=/story/ui-cards-card--compositions), route `/?path=/story/ui-cards-card--compositions`. Open Compositions. Expected: Editorial, Studio glass, Premium beam, Ambient spotlight and Iridescent accent look distinct. Actual: **Not run** manually.
4. [Story](http://localhost:6006/?path=/story/ui-layout-background--compositions), route `/?path=/story/ui-layout-background--compositions`. Open the Background Compositions story. Expected: The same five compositions render behind the content and do not capture the pointer. Actual: **Not run** manually.
5. [Story](http://localhost:6006/?path=/story/ui-sections-section-heading--gradient-text), route `/?path=/story/ui-sections-section-heading--gradient-text`. Open it, then [PageHeading gradient text](http://localhost:6006/?path=/story/ui-typography-page-heading--gradient-text), route `/?path=/story/ui-typography-page-heading--gradient-text`. Expected: The accent line, or the whole title without one, is a readable moving gradient. Actual: **Not run** manually.
6. Open [Marquee](http://localhost:6006/?path=/story/ui-effects-marquee--default). Pause the ribbon, choose After work, switch to Tinted and reverse the direction. Resume, choose Plain and hover the strip. The same strip should move below Selected work, stay paused through changes, then run to the right until hovered. Confirmed locally on port 6006 at 375px. Also checked the light Platform and dark Studio previews.
7. Open [Still](http://localhost:6006/?path=/story/ui-effects-marquee--still) with animation disabled. Confirmed locally that all six services wrap once without a pause button. Repeat on the default story with system reduced motion enabled. The same static layout should appear. System setting **Not run**.
8. Open [Background Transitions Off](http://localhost:6006/?path=/story/ui-layout-background--transitions-off), route `/?path=/story/ui-layout-background--transitions-off`. With device motion enabled, reload and inspect Aurora, Mesh, Orbs and Spotlight. Expected: Each effect appears immediately with theme transitions off, even though decorative animation is enabled. Compare with [Background Effects](http://localhost:6006/?path=/story/ui-layout-background--effects), route `/?path=/story/ui-layout-background--effects`, with default motion and again with device reduced motion. The four effects settle in once with default motion and appear immediately with reduced motion. Actual **Not run**.
9. Compare [Orbit](http://localhost:6006/?path=/story/ui-layout-background--orbit), [Orbit Beam](http://localhost:6006/?path=/story/ui-layout-background--orbit-beam), [Orbit Beam With Icon](http://localhost:6006/?path=/story/ui-layout-background--orbit-beam-with-icon), [Fold](http://localhost:6006/?path=/story/ui-layout-background--fold) and [Halo](http://localhost:6006/?path=/story/ui-layout-background--halo) at desktop and 375 px. Expected: Orbit remains circular; the beam icon is decorative and hides at narrow widths; fold fades toward the bottom; foreground content remains readable. Actual **Not run**.
