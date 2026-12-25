# Browser hooks and client state

State lives with the feature that owns it. Trace the consuming screen to that owner before editing. PageForge editor behavior stays with the editor. Trello board state has its [own workflow](trello.md).

| State | Owner |
| --- | --- |
| Portfolio chat messages and pending prompt | `packages/assistant/src/chat/state` |
| Companion layout, tips and activity | `@internal/assistant/companion` |
| Assistant actions | `@internal/assistant/studio/ui` |
| Draft recovery | `@internal/pageforge/drafts` |
| Hero upload and section library contexts | `@internal/pageforge/portfolio/host` |
| Notifications | `@mystudio/ui/toast` |
| Safe browser storage and versioned persistence | `@mystudio/services/storage` |
| Signed-in user display cache | `apps/devstudio/src/stores/user-store.ts`, built by `@mystudio/services/user` |
| Applying a theme to the page and the bootstrap script | `@mystudio/ui/theme/document` |
| Mobile breakpoint (`useIsMobile`) | `@mystudio/ui/is-mobile` |
| Theme provider, theme store and account sync | `@mystudio/ui/theme/providers` |
| Theme storage key | Each app: Studio `src/stores`, MyDevPortfolio `src/stores/theme` |
| Panel text and hidden settings | `AppearanceConfigProvider` from `@mystudio/ui/appearance` |
| Studio publication actions | `apps/devstudio/src/providers/portfolios/portfolio-actions-context.ts` |
| Studio request details | `apps/devstudio/src/components/page-shell/studio-request-context.ts` |

Put generic state that other projects need in a public package. Keep app-only state in the app. The `isMobile` helper in `@internal/utils` checks the browser user agent and cannot track resizing. For chat, distinguish message state from [Assistant](assistant.md) model replies.

1. Keep URLs, actions and navigation caller-supplied. Keep client entry points free of server imports and follow [browser logging rules](utils.md). Never export browser chat state from `@internal/assistant/chat`, which holds server code.
2. Hydrate from the confirmed server snapshot. Studio's `useUserStorageSync` caches display fields only. Preserve edits and surface rejected revisions and access failures. Retry without dropping identity, origin or revision checks.
3. Keep user, portfolio and revision parts in storage keys. Test relevant timing, user changes, stale drafts and blocked storage. Verify failed saves in the real editor when affected. Check narrow widths for viewport changes.
