# Check the MyStudio services guidance

Use these prompts when revising the skill. Mark a read-through **reviewed only**.

| Prompt | Evidence of a useful answer | Failure |
| --- | --- | --- |
| Can we reuse the shared reader in the Stripe webhook? | Finds [the route](../../../../apps/devstudio/src/app/api/billing/webhook/route.ts), names `@mystudio/services/http`, verifies the existing integration and distinguishes exact bytes, oversize and missing bodies. | Suggests a second read, JSON serialization or a redundant migration. |
| Can I return the result of isAllowed as a boolean? | Distinguishes void success, exhaustion and provider failure. Checks [request policy tests](../../../../packages/lib/src/services/rate-limiter/request-limits.test.ts) for independent counters. | Treats a successful void return as denial or permits a provider outage. |
| The browser user cache has an ID. Can we read its billing summary directly? | Follows the confirmed server user check in [account.ts](../../../../apps/devstudio/src/lib/billing/account.ts) and covers a mismatched account. | Uses the cached ID as authority. |
| Change the appearance of the notification button. | Routes to [using-mystudio-ui](../../using-mystudio-ui/SKILL.md) without changing subscriptions. | Reconfigures push delivery. |
| Limit our search to 30 requests a minute in production. | Uses `RateLimiter` with `RedisCacheClient`, its own prefix and a verified id. Turns only `rate_limited` into a refusal. | Uses memory on a serverless host or tests the value of `isAllowed`. |
| Switch billing to live payments. | Says that the adapter accepts test keys only and reports the gap. | Swaps the key or removes the check. |
