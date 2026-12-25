---
name: using-mystudio-services
description: "Use when an app needs an @mystudio/services export, when adding or debugging sign-in, session checks, request limits, a cache, body parsing, browser storage, a signed-in user cache, push notifications, checkout or billing webhooks, when a local helper looks redundant, or when a switch to the package breaks one of these. For domain policy, permissions and database changes use repo-development."
---

# Use @mystudio/services in an app

This file works in any app that installs `@mystudio/services`. If this skill's folder has `references/host.md`, read it for this repository's own paths, callers and commands.

## Boundary

The public package supplies reusable operations. Apps bind configuration, cookies, verified identity and responses. Keep business decisions and persistence in the feature that owns them.

For “can we reuse this?” return the public import, runtime, required peers, caller and differences in behavior. Recommend direct reuse, a small adapter or retaining the helper. Stop before editing.

## Read first

1. Find the capability in the [services catalog](references/CATALOG.md). It is generated from the package. Then search the app for that import path to find an existing caller or adapter.
2. Check the `exports` in the installed `@mystudio/services/package.json` and follow the subpath to its `.d.ts` file and the code beside it. The installed release can be older than this skill, so confirm that a name exists before using it.
3. Find required peers in the package `README.md`. Verify them in the consuming workspace. Avoid adding unrelated peers.

## Map

Every category, its main entries and its guide. Append each path to `@mystudio/services`. Open a guide only when the task needs its functions, options, results or a full example.

| Need | Entry | Constraint | Guide |
| --- | --- | --- | --- |
| Sign-in and identity | `/auth/handlers`, `/auth/server`, `/auth/session` | The app supplies its redirects and what happens after sign-in. | [Auth](references/auth.md) |
| Read bytes once | `/http` | `readBoundedBody` has no provider dependency. The caller parses or verifies. | [Limits, cache and bodies](references/limits-and-cache.md) |
| Meter requests | `/rate-limiter`, `/cache`, `/cache/memory` | The app owns the limits and keys. Memory is process-local. Redis uses `@upstash/redis`. | [Limits, cache and bodies](references/limits-and-cache.md) |
| Browser state | `/storage`, `/user` | Storage takes the app's keys. The user cache is display data only. | [Storage and user](references/storage-and-user.md) |
| Web Push | `/notifications/client`, `/notifications/worker`, `/notifications/server` | Browser registration, worker code and delivery stay separate. Keep `web-push` server-side. | [Notifications](references/notifications.md) |
| Billing | `/billing/handler`, `/billing/stripe` | Separate user requests from signed events. Keep Stripe server-side. | [Billing](references/billing.md) |

## Choose the right export

These exports look alike. Pick by what the caller must do when the check fails or the data is missing.

| Need | Use | Common wrong choice |
| --- | --- | --- |
| Stop an operation unless the user is confirmed | `requireConfirmedUser` from `/auth`. It throws, and accepts your own error. | `readVerifiedSession` without a `null` check |
| Render differently for signed-in and signed-out people | `readVerifiedSession` from `/auth/session`. It returns `null` when signed out. | `requireConfirmedUser`, which throws for every signed-out visitor |
| Read the cookie session in a request | `createClient` from `/auth/server` | The browser client from `/auth/client` |
| Verify a bearer token | `createRequestClient` from `/auth/server`. It never persists a session. | `createClient`, which reads cookies |
| Refresh session cookies | `updateSession` from `/auth/middleware` | Treating it as an access check. It lets signed-out requests through. |
| Reject cross-site writes | `sameOrigin` from `/auth`, together with a user check | `sameOrigin` alone. It compares origins and knows nothing about the user. |
| Read a body with a size limit | `readBoundedBody` from `/http` | `request.json()` or `request.text()`, which have no limit and lose the original bytes a webhook signs |
| Count attempts across server instances | `RateLimiter` with `RedisCacheClient` from `/cache` | `MemoryCacheClient` from `/cache/memory`. Each instance keeps its own count. |
| Apply a limit the app already has | The app's own limit helper | A new `RateLimiter`, which has one counter and none of the app's policy |
| Save a Zustand store in the browser | `versionedStorage` from `/storage` | `localStorageBase` alone, which does not check the saved version |
| Read or write one browser value | `localStorageBase` or `sessionStorageBase` from `/storage` | `window.localStorage`, which can throw when storage is blocked |
| Hold signed-in account settings in memory | `createAccountPreferenceSession` from `/storage` | `versionedStorage`, which keeps the record in the browser after sign-out |
| Show a cached name or avatar | `createUserStore` from `/user` | Using that store to decide access |

## Procedure

### Replace a helper

1. Trace callers, re-exports and mocks. Record input units, missing values, errors, side effects and response status. Characterize existing behavior in a caller test. Reproduce bugs first.
2. Import the narrow public entry. Keep an adapter for host keys, policies or error translation. If the contract or peers cannot support the caller, keep the working path and describe the gap.
3. Move mocks with callers. Check remaining references and test parity before removing a duplicate. On regression undo only your migration edits and retain the failing case.

### Bind an authenticated operation

1. Use the host's request-bound server client. `readVerifiedSession` can return `null` for missing configuration or unconfirmed identity. Middleware refresh and browser state cannot authorize a write.
2. Preserve same-origin checks, app-owned redirects, attempts and post-login provisioning. Password handling in `/auth/handlers` caps input at 10,000 bytes and checks attempts before creating the client. A rejection follows the failed-credentials path.
3. Compare the confirmed user with the account being changed. Keep the scoped client, owner filters, publication and revision guards in the domain path. A webhook verifies signatures.

### Configure a request limit

1. Look for the app's existing limits before adding one. Keep address and account keys separate and opaque, so one cannot use up the other.
2. Preserve atomic increment and first-use expiry. `RateLimiter.isAllowed` resolves without a value and throws `rate_limited` when the limit is reached. If an adapter returns a boolean, only `rate_limited` becomes `false`. Propagate invalid counts and provider failures. Incomplete Redis settings or missing hosted configuration must refuse the operation.

### Integrate storage or delivery

1. For browser storage, retain the key and version. Blocked storage or invalid JSON yields a null read. `versionedStorage` ignores other versions and skips hydration. Validate the state and rehydrate after mount. Clear the account preference session on account changes.
2. For push, register in the browser, serve worker code from the app and validate subscriptions on the server. Bind each to the verified account. Check denied permission, offline recovery and account switches. Delivery in `/notifications/server` treats 404 and 410 as expired and 429 as retryable.

## Rules and traps

- Pass a positive safe integer byte limit or expect `RangeError`. An excessive declared length or streamed size yields `null`. Otherwise a missing stream yields empty bytes. The reader cancels a stream that crosses the limit. Parse the returned bytes only once.
- Use fictional fixtures. Keep credentials, raw bodies and CV content out of logs. Stop before hosted writes, migrations or publication without authorization.

## Example

From a Stripe webhook route that verifies the original bytes in Node. `event` and `gateway` belong to the app. Re-encoding parsed JSON can invalidate the signature.

```ts
const raw = await readBoundedBody(request, 1_000_000);
if (!raw) return new Response("Payload too large", { status: 413 });
event = gateway.stripe.webhooks.constructEvent(
  Buffer.from(raw),
  request.headers.get("stripe-signature") || "",
  gateway.config.webhook,
);
```

Return 400 for a bad signature. Return a 5xx status when setup or sync fails, so the provider retries.

## Verify

Run the caller's tests and the app's typecheck. Take the commands from the repository's `AGENTS.md`. Extend caller tests for exact byte limits, rejection before sync, retries, expiry or outages as applicable. Check signed-out, wrong-owner and allowed cases for protected paths. Report local and provider results separately.

## Related skills

Use these by name if the repository has them: `repo-development` for product policy and `using-mystudio-ui` for controls.
