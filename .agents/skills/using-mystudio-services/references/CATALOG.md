<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @mystudio/services catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "requireConfirmedUser" --package @mystudio/services --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](../../../../public-packages/services/package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

## Authentication

Use `@mystudio/services/auth` for `requireConfirmedUser`, `AuthAccessError`, `AuthClient` and `sameOrigin`. See the [host setup](../../../../public-packages/services/README.md#authentication).

## Billing

The host supplies a `BillingStore`, verified identities, feature rules and limits. [Studio](../../../../apps/devstudio/src/lib/billing) connects these to the [billing controls](../../../../public-packages/ui/src/displays/billing).

## HTTP bodies

Use `readBoundedBody(request, limit)` from `@mystudio/services/http` to read unmodified bytes up to the supplied byte limit. An oversized request returns `null`.

## Redis cache

Import from `@mystudio/services/cache` on the server. The host supplies the settings and handles provider failures.

| Export | Purpose |
| --- | --- |
| `RedisCacheClient` | Prefixes Redis keys and runs `incrementWithExpiry` in one script so only the first increment starts the window |
| `RedisCacheOptions` | Required Upstash REST `url`, `token` and `keyPrefix` |
| `CacheClient` | Contract for `get`, `set`, `incr`, `expire` and `incrementWithExpiry` |
| `CacheValue` | String, number or buffer accepted by `set` |

## In-memory cache

`@mystudio/services/cache/memory` exports `MemoryCacheClient` without loading Upstash. Each instance supports the same cache and fixed-window counter operations in one process. See the [usage example](../../../../public-packages/services/README.md#in-memory-cache).

## Rate limiter

Use `@mystudio/services/rate-limiter` for a single fixed window. `RateLimiter` accepts a `RateLimitStore`, an attempt limit and a window in seconds. See the [usage example](../../../../public-packages/services/README.md). Studio's multi-counter policies remain in `@internal/lib/services/rate-limits`.

## Browser storage and user state

See the [usage example](../../../../public-packages/services/README.md#browser-storage-and-user-state).

## Notifications

Notification imports work without React, Supabase or a database client. Apps own authorization, persistence, scheduling and their manifest. The companion `@mystudio/ui/notification-preferences` accepts presentation props and callbacks; it does not choose an API or store subscriptions.

<!-- BEGIN:service-catalog -->

### Auth

| Name                      | Description                                                                        | Import                               | Also exports                                                                                              | Source                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| AuthAccessError           |                                                                                    | `@mystudio/services/auth`            | `requireConfirmedUser`, `sameOrigin`                                                                      | [Entry](../../../../public-packages/services/src/auth/index.ts)               |
| authCallbackPath          | Validate the configured Google origin and build callback paths                     | `@mystudio/services/auth/oauth`      | `googleAuthOrigin`, `oauthLotCookie`                                                                      | [Entry](../../../../public-packages/services/src/auth/oauth.ts)               |
| createAuthHandlers        | Routes are app configuration, never read from query parameters or forwarded hosts. | `@mystudio/services/auth/handlers`   |                                                                                                           | [Entry](../../../../public-packages/services/src/auth/create-auth-handler.ts) |
| createClient              | Browser client with host settings                                                  | `@mystudio/services/auth/client`     |                                                                                                           | [Entry](../../../../public-packages/services/src/auth/client.ts)              |
| createClient              | One cookie-bound client for the current request.                                   | `@mystudio/services/auth/server`     | `createRequestClient`                                                                                     | [Entry](../../../../public-packages/services/src/auth/server.ts)              |
| googleProfileCategories   | Google profile permissions and one-time consent                                    | `@mystudio/services/auth/providers`  | `googleProfilePermissions`, `grantedGoogleCategories`, `loadGoogleConsent`, `requestGoogleProfileConsent` | [Entry](../../../../public-packages/services/src/auth/providers.ts)           |
| localTestLoginCredentials | Opt-in local development login with loopback and origin checks                     | `@mystudio/services/auth/login`      | `localTestLoginEnabled`, `localTestLoginRequestAllowed`                                                   | [Entry](../../../../public-packages/services/src/auth/local-test-login.ts)    |
| readConfirmedSession      | Read verified, confirmed sessions                                                  | `@mystudio/services/auth/session`    | `readVerifiedSession`                                                                                     | [Entry](../../../../public-packages/services/src/auth/session.ts)             |
| supabaseConfig            | Public URL and publishable or legacy anon key                                      | `@mystudio/services/auth/config`     | `supabaseConfigured`                                                                                      | [Entry](../../../../public-packages/services/src/auth/config.ts)              |
| updateSession             | Refresh the signed-in session and propagate cookies                                | `@mystudio/services/auth/middleware` |                                                                                                           | [Entry](../../../../public-packages/services/src/auth/middleware.ts)          |

### Billing

| Name                      | Description                                                                        | Import                                       | Also exports                                                                                                                                       | Source                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| BillingActionError        | Plan periods, usage reservations, safe payment destinations and pricing validation | `@mystudio/services/billing`                 | `billingDestination`, `billingErrorMessage`, `billingMessages`, `planAccess`, `publicPlanSchema`, `runPremiumOperation`                            | [Entry](../../../../public-packages/services/src/billing/index.ts)           |
| BillingActionError        | Simulated payment validation, order transitions and idempotent retries             | `@mystudio/services/billing/simulated-order` | `orderStatusSchema`, `simulatePayment`, `simulatedOrderSchema`                                                                                     | [Entry](../../../../public-packages/services/src/billing/simulated-order.ts) |
| billingPost               | Same-origin, confirmed-account billing requests with a required attempt check      | `@mystudio/services/billing/handler`         |                                                                                                                                                    | [Entry](../../../../public-packages/services/src/billing/handler.ts)         |
| billingServiceClient      | Server-only Supabase client for host billing adapters                              | `@mystudio/services/billing/server`          |                                                                                                                                                    | [Entry](../../../../public-packages/services/src/billing/server.ts)          |
| ExistingSubscriptionError | Sandbox Stripe gateway, pricing, checkout, portal, leases and synchronization      | `@mystudio/services/billing/stripe`          | `StripeBilling`, `billingGateway`, `checkout`, `createStripe`, `portal`, `publicPricing`, `stripeConfiguration`, `synchronize`, `withBillingLease` | [Entry](../../../../public-packages/services/src/billing/stripe.ts)          |

### Cache

| Name              | Description                                                               | Import                            | Also exports       | Source                                                                  |
| ----------------- | ------------------------------------------------------------------------- | --------------------------------- | ------------------ | ----------------------------------------------------------------------- |
| MemoryCacheClient | One store per instance. Use a shared backend for limits across processes. | `@mystudio/services/cache`        | `RedisCacheClient` | [Entry](../../../../public-packages/services/src/cache/index.ts)        |
| MemoryCacheClient | One store per instance. Use a shared backend for limits across processes. | `@mystudio/services/cache/memory` |                    | [Entry](../../../../public-packages/services/src/cache/memory-cache.ts) |

### Http

| Name            | Description                                                                    | Import                    | Also exports | Source                                                              |
| --------------- | ------------------------------------------------------------------------------ | ------------------------- | ------------ | ------------------------------------------------------------------- |
| readBoundedBody | Returns the unmodified bytes, or null once the request exceeds the byte limit. | `@mystudio/services/http` |              | [Entry](../../../../public-packages/services/src/http/read-body.ts) |

### Notifications

| Name                      | Description                                                                                                                                        | Import                                       | Also exports                                                                                                                                          | Source                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| classifyPushFailure       | What one failed push means: `expired` when the device is gone (404 or 410), `retry` when a later attempt may work, or `failed` when it never will. | `@mystudio/services/notifications/server`    | `createPushSender`, `deliverQueuedNotifications`, `parseVapidConfig`, `pushSubscriptionSchema`, `subscriptionFingerprint`, `validatePushSubscription` | [Entry](../../../../public-packages/services/src/notifications/server.ts)    |
| connectNotificationSocket | Framework/backend independent connection. Supply a short-lived authenticated URL, never a service key.                                             | `@mystudio/services/notifications/websocket` |                                                                                                                                                       | [Entry](../../../../public-packages/services/src/notifications/websocket.ts) |
| localNotificationUrl      | Validated message shape, same-origin URL guard, browser capability detection and stable message IDs                                                | `@mystudio/services/notifications`           | `notificationCapabilities`, `notificationSchema`, `stableNotificationId`                                                                              | [Entry](../../../../public-packages/services/src/notifications/index.ts)     |
| NotificationClient        | NotificationClient: explicit permission, worker registration, push subscription/unsubscription and foreground display; capturePwaInstall           | `@mystudio/services/notifications/client`    | `capturePwaInstall`, `requestWebNotificationPermission`                                                                                               | [Entry](../../../../public-packages/services/src/notifications/client.ts)    |
| notificationWorker        | Serve this from a same-origin JavaScript route at the desired worker scope. No app data is cached.                                                 | `@mystudio/services/notifications/worker`    |                                                                                                                                                       | [Entry](../../../../public-packages/services/src/notifications/worker.ts)    |

### Rate limiter

| Name        | Description | Import                            | Also exports | Source                                                                  |
| ----------- | ----------- | --------------------------------- | ------------ | ----------------------------------------------------------------------- |
| RateLimiter |             | `@mystudio/services/rate-limiter` |              | [Entry](../../../../public-packages/services/src/rate-limiter/index.ts) |

### Storage

| Name                           | Description                                                                           | Import                       | Also exports                                                 | Source                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| createAccountPreferenceSession | Account settings held in memory for one app. Changes are announced under `eventName`. | `@mystudio/services/storage` | `localStorageBase`, `sessionStorageBase`, `versionedStorage` | [Entry](../../../../public-packages/services/src/storage/index.ts) |

### User

| Name            | Description                                                                                                                                       | Import                    | Also exports | Source                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------ | --------------------------------------------------------------- |
| createUserStore | A display cache of the signed-in user, stored under the app's own name. Call it once per app. Authorization always comes from the server session. | `@mystudio/services/user` |              | [Entry](../../../../public-packages/services/src/user/index.ts) |

<!-- END:service-catalog -->
