# Request limits, cache and bodies

Read this to limit how often something runs, keep a value for a while or read a request body safely. Paths are subpaths of `@mystudio/services`. Everything here runs on the server.

## Entries

| Entry | Exports | Peers |
| --- | --- | --- |
| `/rate-limiter` | `RateLimiter`, type `RateLimitStore` | None |
| `/cache` | `RedisCacheClient`, `MemoryCacheClient`, types `CacheClient` and `RedisCacheOptions` | `@upstash/redis` |
| `/cache/memory` | `MemoryCacheClient` alone | None |
| `/http` | `readBoundedBody` | None |

Import `MemoryCacheClient` from `/cache/memory`. The `/cache` entry also loads Upstash.

## Choose a store

| Question | `RedisCacheClient` | `MemoryCacheClient` |
| --- | --- | --- |
| Shared between server instances | Yes | No |
| Survives a restart | Yes | No |
| Use for | Production limits | Tests, local work and a single process |
| Settings | `url`, `token` and `keyPrefix`. An empty one throws | None |
| `get` returns | What Upstash decoded, which can be a number or an object | Always text |

On a serverless host each instance has its own memory, so a memory limit does not hold there.

## Cache methods

| Method | Notes |
| --- | --- |
| `get(key)` | `null` on a miss. Validate the value before use |
| `set(key, value, ttl)` | `ttl` is in whole seconds. Leave it out or pass 0 to keep the value |
| `expire(key, seconds)` | Sets an expiry on an existing key |
| `incr(key)` | Adds one, without an expiry |
| `incrementWithExpiry(key, seconds)` | Adds one, and starts the window on the first call only |

Use `incrementWithExpiry` for counters. With `incr` followed by `expire`, a crash between the two leaves a counter that never resets.

## Limit requests

`new RateLimiter(store, limit = 10, windowSeconds = 60)` counts in a fixed window. `isAllowed(id)` resolves without a value when the request may continue, and throws otherwise.

```ts
import { RedisCacheClient } from "@mystudio/services/cache";
import { RateLimiter } from "@mystudio/services/rate-limiter";

export function createSearchLimit(url: string, token: string) {
  const store = new RedisCacheClient({ keyPrefix: "acme:search", token, url });
  const limiter = new RateLimiter(store, 30, 60);

  return async (accountId: string) => {
    try {
      await limiter.isAllowed(accountId);
      return true;
    } catch (error) {
      if (error instanceof Error && error.message === "rate_limited") return false;
      throw error;
    }
  };
}
```

- Never write `if (await limiter.isAllowed(id))`. The value is always `undefined`, so the branch never runs.
- Turn only `rate_limited` into `false`. Other errors mean that the counter is broken. Refuse the request or answer 503.
- Give each policy its own `keyPrefix`. Two limiters with one prefix share their counts.
- Use an id that the server verified. For guests use the address from your host's trusted header, not a header that the client can set.
- A fixed window can let through twice the limit around the moment it resets.

## Read a body

`readBoundedBody(request, limit)` returns the exact bytes, up to `limit`.

| Result              | Meaning                                | Answer              |
| ------------------- | -------------------------------------- | ------------------- |
| `Uint8Array`        | The body                               | Continue            |
| Empty `Uint8Array`  | No body                                | 400 if you need one |
| `null`              | Too large                              | 413                 |
| Throws `RangeError` | `limit` is not a positive whole number | Fix the code        |

```ts
import { readBoundedBody } from "@mystudio/services/http";

export async function readJson(request: Request) {
  const bytes = await readBoundedBody(request, 50_000);
  if (!bytes) return { status: 413 as const };
  try {
    const value: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    return { status: 200 as const, value };
  } catch {
    return { status: 400 as const };
  }
}
```

A body can be read once. Validate the parsed value with a schema. For a signed webhook verify these bytes before you parse them.
