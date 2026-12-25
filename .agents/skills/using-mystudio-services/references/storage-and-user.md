# Browser storage and the user cache

Read this to save something in the browser, hold account settings for a session or show the signed-in person without a wait. Paths are subpaths of `@mystudio/services`.

## Choose

| Need | Use | Kept in |
| --- | --- | --- |
| One value that may be missing | `localStorageBase` or `sessionStorageBase` from `/storage` | The browser, or this tab |
| A Zustand store that survives a reload | `versionedStorage` from `/storage` | The browser |
| Settings of the signed-in account | `createAccountPreferenceSession` from `/storage` | Memory only |
| Name and avatar of the signed-in person | `createUserStore` from `/user` | The browser |

`/storage` needs `zustand` for types only. `/user` needs `react` and `zustand`. All of them work in the browser only. The theme has its own store in `@mystudio/ui`, so do not build one here.

## One value

`localStorageBase` and `sessionStorageBase` have the same methods and never throw.

| Method                                     | When storage is blocked, or the value is bad |
| ------------------------------------------ | -------------------------------------------- |
| `getItem(key)`, `readJSON(key)`            | `null`                                       |
| `setItem(key, value)`                      | `false`. It returns `true` when saved        |
| `writeJSON(key, value)`, `removeItem(key)` | Nothing happens                              |
| `access(area => …)`                        | `undefined`                                  |

`readJSON` returns `unknown`, so validate it. Use `setItem` when you must tell the user that saving failed, because `writeJSON` does not report it.

## A versioned store

```ts
"use client";

import { localStorageBase, versionedStorage } from "@mystudio/services/storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type DraftState = { text: string; setText: (text: string) => void };

export const useDraft = create<DraftState>()(
  persist(
    (set) => ({ setText: (text) => set({ text }), text: "" }),
    versionedStorage<DraftState>(localStorageBase, "acme:draft", 1),
  ),
);
```

- Nothing loads by itself, so the server and the first render agree. Call `useDraft.persist.rehydrate()` in an effect after mount.
- A record with another version is ignored. Raise the version when the shape changes. Old data is then lost, so migrate it first if it matters.
- The version is checked, the content is not. Validate state that can be old or edited by hand.

## Account settings in memory

`createAccountPreferenceSession(eventName)` holds one account's settings and tells listeners about changes.

| Method | Use |
| --- | --- |
| `load(values, accountId)` | Start with the values from the server. `load(undefined)` clears them |
| `active()`, `scope()` | Whether values are loaded, and for which account |
| `get(key)`, `update(key, value)` | Read or change one. `update` returns `false` when nothing is loaded |
| `onChange(callback)` | Receives each changed key, to save it. Returns a function that stops it |
| `subscribe(callback)`, `refresh()` | Runs on every change, or triggers one. `subscribe` returns a function that stops it |

It does not save anything. Send the changes from `onChange` to the server. Call `load` again when the account changes, or the next person sees the earlier settings.

## The signed-in person

Create it once per app:

```ts
"use client";

import { createUserStore } from "@mystudio/services/user";

export const { useUserStorageSync, useUserStore } = createUserStore({ name: "acme", version: 1 });
```

Pass the user that the server confirmed to `useUserStorageSync` in one component near the root:

| Value       | Effect                                      |
| ----------- | ------------------------------------------- |
| A user      | Saves `id`, `name`, `email` and `avatarUrl` |
| `null`      | Signed out. Clears the cache                |
| `undefined` | Not known yet. Keeps the cache              |

Read it with `useUserStore((state) => state.user)`. Anyone can edit this cache in their browser. Never use it to decide access or to choose whose data to load.
