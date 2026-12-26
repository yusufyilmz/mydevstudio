import { notificationWorker } from "@mystudio/services/notifications/worker";

export function GET() {
  return new Response(
    notificationWorker({
      cacheName: "studio-fitness-notifications-v1",
      icon: "/studio-icon.svg",
      offlineUrl: "/studio-icon.svg",
      title: "My Fitness Studio",
    }),
    {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "text/javascript; charset=utf-8",
        "Service-Worker-Allowed": "/studio/fitness/notifications/",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
