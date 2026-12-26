# Trello boards

## When to read

Connect Trello to Studio, change board actions or troubleshoot access to cards, lists and comments.

`@internal/trello` supplies the [board screens and services](#package-entry-points). Studio supplies credentials, verifies the administrator and binds each action to the open board. See the [package catalog](CATALOG.md) for usage guidance and the lookup command for individual exports.

## Studio setup

1. Set `TRELLO_API_KEY` and `TRELLO_API_TOKEN` in the Studio server environment. Use a token with read and write access for the connected Trello account. See the [environment example](../../apps/devstudio/.env.example).
2. Set `TRELLO_WORKSPACE_ID` to choose where new boards are created. If omitted, Trello chooses the connected account's default destination.
3. Sign in as a platform administrator and open [Trello boards](http://localhost:3001/studio/trello) from the Studio profile menu. Create a private board with starter lists or an empty layout, or select **Open board** for an existing board. Use **Open in Trello** for member management and other board settings.

Keep credentials on the server. For preview checks, use a disposable Trello board and follow the [manual checklist](../../docs/testing/manual-testing.md#trello).

## Package entry points

| Import | Use |
| --- | --- |
| `@internal/trello/service` | `TrelloService` for direct, server-side Trello API access. Its domain services cover boards, lists, cards and members. |
| `@internal/trello/pages` | `TrelloBoardDirectory`, `TrelloBoardCreateForm` and `TrelloBoardWorkspace` for app-supplied data and server actions. |
| `@internal/trello/board-creation` | Board form parsing, validation limits and Trello board links. |
| `@internal/trello` | Shared types, services, hooks and the Zustand board store. |

## Trace a Studio board action

1. The [board route](../../apps/devstudio/src/app/(studio-internal)/studio/trello/boards/[boardId]/page.tsx) uses [openBoard](../../apps/devstudio/src/lib/boards/get-board-access.ts) to check administrator access and confirm the board is open and available to the connected account.
2. Studio passes the board, open lists, cards and bound actions to [TrelloBoardWorkspace](src/components/pages/TrelloBoardWorkspace.tsx). The workspace loads comments on demand.
3. The [server actions](../../apps/devstudio/src/app/(studio-internal)/studio/trello/boards/[boardId]/actions.ts) verify that the targeted cards and lists belong to this board. Keep the [cross-board rejection tests](../../apps/devstudio/src/app/(studio-internal)/studio/trello/boards/[boardId]/actions.test.ts) alongside the actions.

## Existing client integrations

- [useTrelloBoards](src/hooks/useTrelloBoards.ts) uses `TrelloApiService` and the Zustand board store. It uses `@mystudio/ui/toast` for toasts. Error toasts are on by default and success toasts are opt-in. [useTrelloBoardView](src/hooks/useTrelloBoardView.ts) returns loading and error state for list and card operations.
- The `TrelloBoardPageSSR` export seeds the client store from an initial board, lists, cards and members. The app supplies that initial data. Studio uses `TrelloBoardWorkspace` for its board route.
- Older article-linked cards may store metadata in Trello custom fields or a block in the card description. The [metadata reader](src/components/integration/TrelloArticleComments.tsx) tries custom fields first, then uses the [description parser](src/utils/article-metadata.ts). Studio comments are read from and written to the Trello card.

## API troubleshooting

The [direct API client](src/services/trello-client.ts) makes up to two retries with a random delay after an HTTP 429. Use the request ID and HTTP status from its logs when investigating failures. Keep credentials, member emails and raw response bodies out of logs.

## Checks

From the repository root, run the package checks with stubbed Trello requests.

```sh
pnpm --filter @internal/trello lint
pnpm --filter @internal/trello typecheck
pnpm --filter @internal/trello test
```
