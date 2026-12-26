# MyStudio notes for @mystudio/services

Facts about this repository only. `devtools skills install` does not copy this file.

## Find an export

Run `pnpm --silent lookup "readBoundedBody" --package @mystudio/services --limit 1 --max-tokens 1000` with the exact export. Query the result ID for source, importers and tests. Check the [manifest](../../../../public-packages/services/package.json) and [peer table](../../../../public-packages/services/README.md).

Business decisions and persistence belong in the owning feature or [internal service and repository](../../repo-development/workflows/lib.md). Public packages cannot import apps or `@internal/*`. For product policy use [repo-development](../../repo-development/SKILL.md), for controls [using-mystudio-ui](../../using-mystudio-ui/SKILL.md).

## Callers

| Need | Caller | Package source |
| --- | --- | --- |
| Sign-in and identity | [Studio](../../../../apps/devstudio/src/lib/auth/get-auth-handlers.ts) and [portfolio](../../../../apps/devportfolio/src/lib/auth/auth-handlers.ts) have different redirects and provisioning. | [handlers](../../../../public-packages/services/src/auth/create-auth-handler.ts), [session](../../../../public-packages/services/src/auth/session.ts) |
| Confirmed user and account comparison | [Billing account](../../../../apps/devstudio/src/lib/billing/account.ts) | [access](../../../../public-packages/services/src/auth/access.ts) |
| Read bytes once | [Billing webhook](../../../../apps/devstudio/src/app/api/billing/webhook/route.ts) | [read-body](../../../../public-packages/services/src/http/read-body.ts) |
| Meter requests | [Request policy](../../../../packages/lib/src/services/rate-limiter/request-limits.ts) owns the counters. | [rate-limiter](../../../../public-packages/services/src/rate-limiter/rate-limiter.ts) |
| Browser state | Studio and portfolio theme stores | [browser-storage](../../../../public-packages/services/src/storage/browser-storage.ts), [account-preferences](../../../../public-packages/services/src/storage/account-preferences.ts) |
| Web Push | [Fitness client](../../../../apps/devstudio/src/lib/fitness/push.ts), [worker route](../../../../apps/devstudio/src/app/(studio-internal)/studio/fitness/notifications/worker.js/route.ts), [delivery](../../../../packages/lib/src/services/fitness-notifications/index.ts) | [server](../../../../public-packages/services/src/notifications/server.ts) |

## Current limits

| Operation        | Per address | Per account            | Window      |
| ---------------- | ----------- | ---------------------- | ----------- |
| Password sign-in | 20          | 5 per normalized email | 900 seconds |
| Billing          | 20          | 5                      | 60 seconds  |
| Pricing          | 30          | None                   | 60 seconds  |

## Billing webhook responses

Bad signatures and live events return 400. Unsupported test events return 200 without sync. A supported event needs a customer or returns 400. Pass the customer ID and event ID to `synchronize`. Success returns 200. Setup or sync failure returns 503.

## Verify

Pair the body and webhook suites for signature changes.

```sh
pnpm test public-packages/services/src/http/read-body.test.ts apps/devstudio/src/app/api/billing/webhook/route.test.ts
pnpm test packages/lib/src/services/rate-limiter/request-limits.test.ts
pnpm test public-packages/services/src/storage public-packages/services/src/notifications
```

Run affected typechecks and [gates](../../../../AGENTS.md#verification-gates), including `pnpm build:devstudio` for Studio routes. Use the [evaluation cases](evaluation.md) when revising this skill.
