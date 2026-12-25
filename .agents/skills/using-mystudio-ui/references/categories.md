# Component categories

Use this to decide which part of `@mystudio/ui` to look in. Paths are subpaths of the package, so `/card` means `@mystudio/ui/card`. Names here are examples, not the full list. Search the [catalog](CATALOG.md) for the rest.

| Category | Holds | Start with |
| --- | --- | --- |
| Actions | Buttons and groups of choices | `Button` `/button`, `ActionGroup` `/action-group`, `SegmentedControl` `/segmented-control`, `ToggleGroup` `/toggle-group` |
| Blocks | Ready page openers with copy, actions and a visual | `HeroBlock` `/hero-block`, `HeroSurface` `/hero-surface`, `PageBanner` `/page-banner`, `ShowcaseBlock` `/showcase-block` |
| Cards | Surfaces for one item | `Card` `/card`, `MetricCard` `/metric-card`, `RevealCard` `/reveal-card`. See [Cards and buttons](cards-and-buttons.md) |
| Chat | Conversation and assistant UI | `ChatWindow` `/chat-window`, `ChatInput` `/chat-input`, `ChatBubble` `/chat-bubble`, `AgentCompanion` `/agent-companion` |
| Collections | Many items in one layout | `Accordion` `/accordion`, `Carousel` `/carousel`, `DataTable` `/data-table`, `Gallery` `/gallery`, `ItemCollections` `/item-collections`, `Timeline` `/timeline` |
| Displays | Media, code and previews | `Media` `/media`, `VideoPlayer` `/video-player`, `Lightbox` `/lightbox`, `CodeBlock` `/code-block`, `KeyValue` `/key-value` |
| Editors | Parts of a site or page editor | `EditorToolbar` `/editor-toolbar`, `LibraryPicker` `/library-picker`, `SortableList` `/sortable-list`, `PreviewFrame` `/preview-frame` |
| Effects | Scroll, pointer and celebration effects | `Unveil` `/unveil`, `Marquee` `/marquee`, `PaperBurst` `/paper-burst`. Use the `developing-page` skill for effects on a whole page |
| Feedback | Status, results and empty states | `Alert` `/alert`, `Badge` `/badge`, `Banner` `/banner`, `EmptyState` `/empty-state`, `Skeleton` `/skeleton`, `Toast` `/toast` |
| Forms | Fields and form state | `Form` `/form`, `TextField` `/text-field`, `SelectField` `/select`, `Checkbox` `/checkbox`, `Switch` `/switch`, `DatePicker` `/calendar` |
| Hooks | Browser state | `useIsMobile` `/is-mobile` |
| Icons | The platform mark and initials icons | `BrandMark` `/icons`, `initialsIconSvg` `/initials-icon` |
| Layout | Page frame and arrangement | `Flex` `/flex`, `Paper` `/paper`, `StudioPage` `/studio`. See [Sections, layout and typography](sections-and-layout.md) |
| Motion | Enter and exit animation, motion preference | `MotionPresence` `/motion-presence`, `useMotionPreference` `/motion-preference` |
| Navigation | Moving between pages and panels | `Link` `/link`, `Tabs` `/tabs`, `Breadcrumb` `/breadcrumb`, `Pagination` `/pagination`, `Sidebar` `/sidebar`, `SearchBar` `/search-bar` |
| Overlays | Anything above the page | `Dialog` `/dialog`, `AlertDialog` `/alert-dialog`, `Sheet` `/sheet`, `DropdownMenu` `/dropdown-menu`, `Popover` `/popover`, `Tooltip` `/tooltip` |
| Planning | Boards, calendars and schedules | `Board` `/board`, `EventCalendar` `/event-calendar`, `Agenda` `/agenda` |
| Portfolio | Portfolio and CV parts | `/portfolio-sections`, `/cv`, `/cv-fields` |
| Section | Parts you compose a section from | `Section` `/section`, `SectionHeader` `/section-header`, `CollectionGrid` `/collection-grid` |
| Sections | Finished sections for one subject | `/sections/services`, `/sections/help`, `/sections/contact`, `/sections/trust` |
| Seo | Structured data and share images | `ArticleSchema` `/seo`, `createShareImage` `/seo/image` |
| Socials | Comments, messages and notifications | `CommentComposer` `/comment-composer`, `Notifications` `/notifications`, `Messages` `/messages` |
| Styles | Class merging | `cn` `/cn` |
| Theme | Providers, controls and pickers | `ThemeProvider` `/theme/providers`, `ThemeSettingsToggle` `/theme/controls`. See [Theme](theme.md) |
| Typography | Text and headings | `Typography` `/typography`, `PageHeading` `/page-heading`, `Eyebrow` `/eyebrow` |

## Names that look alike

- **Section, Sections and Blocks.** Section holds empty parts that you fill. Sections holds finished sections. Blocks holds finished openers for the top of a page.
- **Cards and Collections.** A card shows one item. A collection arranges many, and can hold cards.
- **Layout and Section.** Layout frames a page or arranges anything. Section frames one band of a page.
- **Feedback and Overlays.** Feedback reports something. Overlays ask for something or offer choices.
