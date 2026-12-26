# Notifications and Web Push

Read this to ask for permission, show a notification, receive live updates or send a push. Paths are subpaths of `@mystudio/services`.

## Entries

| Entry | Job | Runs in | Peers |
| --- | --- | --- | --- |
| `/notifications` | Message schema, browser support, safe links, stable ids | Both | None |
| `/notifications/client` | Register the device, ask permission, install the app | Browser | None |
| `/notifications/worker` | Create the service worker's code | Server route | None |
| `/notifications/websocket` | Live messages while the app is open | Browser | None |
| `/notifications/server` | Check subscriptions and send pushes | Node.js server | `web-push` |

The app owns sign-in, the stored subscriptions, the schedule and the text. A short message about what the user just did is a toast, not a notification. Use the toast from `@mystudio/ui`.

## The message

| Field   | Rule                                                   |
| ------- | ------------------------------------------------------ |
| `id`    | Required, up to 200 characters. The same id shows once |
| `title` | Required, up to 100                                    |
| `body`  | Up to 300. Empty by default                            |
| `url`   | Up to 1,000. `/` by default. Must stay in the app      |
| `tag`   | A new message replaces a shown one with the same tag   |

Another field makes `notificationSchema` fail. `await stableNotificationId(value)` makes the same id from the same text, so a retry does not alert twice. Leave private details out of the text, because a locked screen can show it.

## Set up push

1. **Worker.** Serve the worker from your own origin:

   ```ts
   import { notificationWorker } from "@mystudio/services/notifications/worker";

   export function GET() {
     const code = notificationWorker({
       cacheName: "acme-notifications-v1",
       icon: "/icon-192.png",
       offlineUrl: "/offline.html",
       title: "Acme",
     });
     return new Response(code, {
       headers: {
         "Cache-Control": "no-store",
         "Content-Type": "text/javascript; charset=utf-8",
         "Service-Worker-Allowed": "/",
       },
     });
   }
   ```

2. **Browser.** Create one client. Call `enablePush` directly in a click handler:

   ```ts
   "use client";

   import { NotificationClient } from "@mystudio/services/notifications/client";

   export async function turnOnPush(publicKey: string) {
     const client = new NotificationClient({
       applicationServerKey: publicKey,
       workerUrl: "/notifications-sw.js",
     });
     const subscription = await client.enablePush();
     const response = await fetch("/api/push", {
       body: JSON.stringify(subscription),
       headers: { "Content-Type": "application/json" },
       method: "POST",
     });
     if (!response.ok) throw new Error("Could not save this device. Try again.");
   }
   ```

3. **Save.** In the route check the origin and the user, run `validatePushSubscription(body)` and store the result with that user's id. `subscriptionFingerprint(endpoint)` gives a key for the device. Without the check, someone could make your server call any address.

4. **Send.** Run this from a schedule:

   ```ts
   import {
     createPushSender,
     type DeliveryQueue,
     deliverQueuedNotifications,
     parseVapidConfig,
     type VapidConfig,
   } from "@mystudio/services/notifications/server";

   export async function sendDue(queue: DeliveryQueue, keys: Partial<VapidConfig>) {
     const vapid = parseVapidConfig(keys);
     if (!vapid) throw new Error("Push is not configured.");
     return deliverQueuedNotifications(queue, createPushSender(vapid));
   }
   ```

   It returns the number `sent`, `retry`, `expired`, `failed` and `processed`.

## Browser client

| Method           | Use                                                                     |
| ---------------- | ----------------------------------------------------------------------- |
| `register()`     | Registers the worker without asking for permission                      |
| `enablePush()`   | Asks permission and returns the subscription to save                    |
| `subscription()` | The present subscription, or `null`                                     |
| `disablePush()`  | Stops this device and returns its endpoint. Remove it on the server too |
| `show(message)`  | Shows one while the app is open. `false` without permission             |

Call `notificationCapabilities()` before you show a button:

| Field | Meaning |
| --- | --- |
| `push`, `notifications`, `secure` | The browser supports it, and the page uses HTTPS or localhost |
| `permission` | granted, denied, default or unsupported. After denied, only browser settings can change it |
| `requiresHomeScreen` | iPhone or iPad. The person must add the app to the Home Screen first |
| `installed` | The app runs as an installed app |

`capturePwaInstall(onAvailable)` catches the browser's install prompt. Call its `install()` in a click handler and `dispose()` on unmount.

## Queue and failures

`DeliveryQueue` is the app's contract. `claim(limit)` must take jobs atomically, with a lease that expires. `finish(delivery, outcome)` must write only while that lease is current.

| Outcome | Cause | The app does |
| --- | --- | --- |
| `sent` | The push service accepted it. This does not prove that it was shown | Close the job |
| `expired` | 404 or 410 | Remove the subscription |
| `retry` | 429, 5xx or a network error, on attempts before the third | Schedule it again |
| `failed` | Another 4xx, or the third attempt | Close the job |

A run takes 20 jobs, and at most 50. If saving an outcome fails, the run throws, and those jobs come back when the lease ends.

## Live messages

`connectNotificationSocket({ url, onMessage, onState })` returns a function that closes the connection. `url` is a function that runs at each reconnect, so return a new short-lived address. Never put a service key in it. The connection needs `wss:`, drops invalid and repeated messages, and reconnects by itself. Messages sent while it was closed are lost, so load them again when `onState` reports `connected`.
