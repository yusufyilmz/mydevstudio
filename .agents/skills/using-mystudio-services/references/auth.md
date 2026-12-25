# Sign-in and identity

Read this to add sign-in, read the current user or protect a request. Paths are subpaths of `@mystudio/services`. The auth provider is Supabase.

## Contents

- [Entries](#entries)
- [How a request is checked](#how-a-request-is-checked)
- [Read the user](#read-the-user)
- [Protect a write](#protect-a-write)
- [Sign-in routes](#sign-in-routes)
- [Google profile consent](#google-profile-consent)
- [Local test login](#local-test-login)

## Entries

| Entry | Exports | Runs in | Peers |
| --- | --- | --- | --- |
| `/auth` | `requireConfirmedUser`, `sameOrigin`, `AuthAccessError` | Server | `@supabase/supabase-js`, types only |
| `/auth/config` | `supabaseConfig`, `supabaseConfigured`, type `SupabasePublicEnv` | Both | None |
| `/auth/server` | `createClient`, `createRequestClient` | Next.js server | Supabase, `next`, `react`, `react-dom` |
| `/auth/session` | `readVerifiedSession`, `readConfirmedSession` | Next.js server | The same |
| `/auth/middleware` | `updateSession` | Next.js proxy or middleware | The same |
| `/auth/client` | `createClient` | Browser | Supabase |
| `/auth/handlers` | `createAuthHandlers` | Server | `@supabase/supabase-js`, types only |
| `/auth/oauth` | `googleAuthOrigin`, `authCallbackPath`, `oauthLotCookie` | Both | None |
| `/auth/providers` | Google profile consent | Browser | None |
| `/auth/login` | Local test login checks | Server | None |

Every function takes the settings as an argument. The package never reads your environment. Pass `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the older `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

## How a request is checked

1. `updateSession(request, env)` refreshes the cookies in the proxy. It does not block anyone.
2. `sameOrigin(request)` rejects writes sent from another site.
3. `requireConfirmedUser(client)` or `readVerifiedSession(env)` asks the provider who the user is.
4. The app checks that this user may touch this record. The package cannot do that for you.

## Read the user

| Function | Signed out or unconfirmed | Not configured |
| --- | --- | --- |
| `readVerifiedSession(env)` | `null` | `null` |
| `readConfirmedSession(client)` | `null` | Takes your client, or `null` |
| `requireConfirmedUser(client, accessError?)` | Throws `AuthAccessError`, or the error you supply | `createClient` throws first |

The session functions return `{ client, email, userId }`. `readVerifiedSession` and the server `createClient` are cached for one request, so calling them again is free. A user without a confirmed email counts as signed out.

```tsx
import type { SupabasePublicEnv } from "@mystudio/services/auth/config";
import { readVerifiedSession } from "@mystudio/services/auth/session";

export async function Greeting({ settings }: { settings: SupabasePublicEnv }) {
  const session = await readVerifiedSession(settings);
  return <p>{session ? `Signed in as ${session.email}` : "Sign in to continue"}</p>;
}
```

## Protect a write

```ts
import { AuthAccessError, requireConfirmedUser, sameOrigin } from "@mystudio/services/auth";
import type { SupabasePublicEnv } from "@mystudio/services/auth/config";
import { createClient } from "@mystudio/services/auth/server";

export async function guardedWrite(
  request: Request,
  settings: SupabasePublicEnv,
  save: (userId: string) => Promise<void>,
) {
  if (!sameOrigin(request)) return Response.json({ error: "Invalid origin." }, { status: 403 });
  try {
    const user = await requireConfirmedUser(await createClient(settings));
    await save(user.id);
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof AuthAccessError)
      return Response.json({ error: "Sign in first." }, { status: 403 });
    throw error;
  }
}
```

`sameOrigin` compares the `Origin` header with the request's own URL. Behind a proxy that changes the host, compare with the app's configured origin instead. For a bearer token use `createRequestClient(env, token)`, then `requireConfirmedUser` with it.

## Sign-in routes

`createAuthHandlers(options)` returns the handlers. Bind each to a route.

| Handler | Method | Answer |
| --- | --- | --- |
| `signIn(request)` | POST with JSON `email` and `password` | JSON. 200, 400 bad input, 401 rejected, 403 other origin or no access, 413 too large, 503 setup failure |
| `google(request)` | POST | 303 to Google, or to the login page with `error=google_failed` |
| `callback(request)` | GET | 303 to `successPath`, or to the login page with an `error` code |
| `signOut(request)` | POST | JSON. Signs out this browser only |
| `startGoogle(origin)` | Called from your code | The Google URL. It has no origin check, so validate `origin` yourself |

| Option | Default | Meaning |
| --- | --- | --- |
| `createClient` | Required | Returns the client for this request |
| `allowPasswordSignIn(request, email)` | Required | Return `false` to refuse. Limit by address and by email. The email arrives in lower case |
| `afterSignIn(client)` | None | Set up or authorize the account. If it throws, the user is signed out |
| `isAccessError(error)` | None | Marks your own errors as "no access" (403) instead of "setup failed" (503) |
| `loginPath`, `successPath`, `callbackPath` | `/login`, `/dashboard`, `/auth/callback` | Must be local paths. Another value throws |
| `accessErrorCode` | `unconfirmed` | The `error` code after a refused Google sign-in |
| `accessErrorMessage`, `setupErrorMessage` | English text | Replace to translate |

```ts
import type { SupabasePublicEnv } from "@mystudio/services/auth/config";
import { createAuthHandlers } from "@mystudio/services/auth/handlers";
import { createClient } from "@mystudio/services/auth/server";

export function authHandlers(
  settings: SupabasePublicEnv,
  allowPasswordSignIn: (request: Request, email: string) => Promise<boolean>,
) {
  return createAuthHandlers({
    allowPasswordSignIn,
    createClient: () => createClient(settings),
    loginPath: "/sign-in",
    successPath: "/home",
  });
}
```

A refused attempt gets the same 401 answer as a wrong password, so nobody learns that a limit was reached. If the counter is down, let `allowPasswordSignIn` throw. The answer is then 503, not a free attempt.

`googleAuthOrigin(value)` returns a safe origin, or `undefined` to hide the Google button. It accepts HTTPS, and HTTP only on this machine.

## Google profile consent

This is separate from sign-in. It asks once for profile fields to import.

1. Call `loadGoogleConsent()` when the user opens the import feature. It loads Google's script.
2. Call `requestGoogleProfileConsent(oauth, { clientId, categories, onToken, onError })` directly in the click handler. After an `await` the browser can block the window.
3. Use the `granted` list from `onToken`. People can refuse some categories.

Categories are `basic`, `location`, `phone`, `birthday` and `work`. `googleProfilePermissions` has the label, scopes and fields of each. Do not store the token.

## Local test login

`localTestLoginCredentials(env)` returns a test account only in development, with `LOCAL_TEST_LOGIN=true` and a Supabase URL on this machine. Also check `localTestLoginRequestAllowed(request, env)` in the route. Never loosen either check for a hosted preview.
