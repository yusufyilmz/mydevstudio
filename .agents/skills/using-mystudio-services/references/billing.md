# Billing

Read this to show a plan, start a checkout, handle Stripe events or limit a paid feature. Paths are subpaths of `@mystudio/services`.

**Test mode only.** The Stripe adapter accepts only `sk_test_` keys and one flat monthly test price. It cannot take real payments.

## Entries

| Entry | Exports | Peers |
| --- | --- | --- |
| `/billing` | `planAccess`, `runPremiumOperation`, `billingDestination`, `publicPlanSchema`, `billingErrorMessage`, `billingMessages`, `BillingActionError` | None |
| `/billing/handler` | `billingPost` | `@supabase/supabase-js`, types only |
| `/billing/stripe` | `checkout`, `portal`, `synchronize`, `publicPricing`, `billingGateway`, `withBillingLease`, types `BillingStore` and `GatewaySettings` | `stripe` |
| `/billing/server` | `billingServiceClient` | `@supabase/supabase-js` |
| `/billing/simulated-order` | `simulatePayment`, `simulatedOrderSchema`, `orderStatusSchema` | None |

`/billing` is safe in the browser. Keep `/billing/stripe` and `/billing/server` on the server, because they hold secret keys. `/billing/simulated-order` has its own `BillingActionError` with other codes, so import it from the same entry as the function you call.

## Who does what

| The package | The app |
| --- | --- |
| Talks to Stripe and checks the price | Supplies the keys, price, origin and return path |
| Claims one account at a time, so two checkouts cannot run together | Implements `BillingStore` on its database |
| Checks origin and user | Sets the attempt limit |
| Works out whether a period is active | Decides which features a plan includes |

## Read a plan

`planAccess(record, now?)` turns a stored period into one word:

| Result                             | When                                                       |
| ---------------------------------- | ---------------------------------------------------------- |
| `free`                             | No record                                                  |
| `active`                           | Status is active or trialing, and now is inside the period |
| `scheduled`, `expired`             | The period has not started, or has ended                   |
| `past_due`, `canceled`, `inactive` | The stored status, or a period with wrong dates            |

Give paid access only for `active`. `publicPricing(settings)` reads the price for a pricing page and waits at most 2.5 seconds. It throws when Stripe or the setup fails, so show the page without a price.

## Checkout and portal

```ts
import type { AuthClient } from "@mystudio/services/auth";
import { billingPost } from "@mystudio/services/billing/handler";
import { checkout, type GatewaySettings } from "@mystudio/services/billing/stripe";

export function startCheckout(
  request: Request,
  settings: GatewaySettings,
  createClient: () => Promise<AuthClient>,
  allowSession: (account: string) => Promise<boolean>,
) {
  return billingPost(request, (account) => checkout(account, settings), createClient, allowSession);
}
```

`billingPost` answers with JSON. Success is `{ url }`. Failure is `{ code, error }`, except for a wrong origin, which has no `code`.

| Status | Cause                                                                                 |
| ------ | ------------------------------------------------------------------------------------- |
| 403    | Another origin, or `sign_in_required`                                                 |
| 429    | `allowSession` returned `false` (`busy`)                                              |
| 503    | `busy`, `existing_subscription`, `no_subscription`, `not_configured` or `unavailable` |

In the browser pass the URL through `billingDestination(url)` before you navigate. It throws unless the address belongs to Stripe. Show `billingErrorMessage(code, messages)`, with your own `messages` to translate. `portal(account, settings)` works like `checkout`.

`GatewaySettings` needs `key`, `price`, `webhook`, `origin`, `billingPath` (a local path), `customerKeyPrefix` and `createStore`. Keep `customerKeyPrefix` stable, because it stops Stripe from creating a second customer.

## Webhook

1. Read the raw bytes with `readBoundedBody` and verify the signature. See the example in [the skill](../SKILL.md#example).
2. Reject live events and ignore event types that you do not use.
3. Call `synchronize(gateway, customerId, event.id)`. It reads the present state from Stripe instead of trusting the event, so late or repeated events are safe.
4. Return a 5xx status when it throws, so Stripe sends the event again.

`synchronize` returns without an error for a customer that you do not know. It throws when a customer has more than one open subscription.

## BillingStore

The app implements this contract. `claim` must be atomic and give the lease an expiry, or a crash locks the account for good. Every write that receives a `lease` must fail when that lease is no longer the current one. `commit` must record `eventId` and apply each event once.

## Limit a paid feature

`runPremiumOperation(usage, input, operation)` reserves one use, runs the operation and records the outcome.

```ts
import { type PremiumUsage, runPremiumOperation } from "@mystudio/services/billing";

export function improveText(
  usage: PremiumUsage<"improve_text">,
  ids: { accountId: string; requestId: string; resourceId: string },
  improve: () => Promise<string>,
) {
  return runPremiumOperation(usage, { ...ids, feature: "improve_text" }, improve);
}
```

`accountId` and `requestId` must be UUIDs that the server resolved. The operation does not run when `reserve` returns `false`. `reserve` must be atomic and must not count the same `requestId` twice. A failure in `finish` is ignored, so clean up old open reservations.
