import { calendarRangeSchema } from "@internal/lib/services/calendar";
import { openStudioCalendar, taskMutation } from "@internal/lib/services/studio-calendar";
import { sameOrigin } from "@mystudio/services/auth";

import { calendarJson } from "@/lib/calendar/get-access";
import { googleFeed } from "@/lib/calendar/get-google";
import type { CalendarData } from "@/types/calendar/contracts";

const taskSetupMessage =
  "Studio task storage isn’t set up yet. Ask your administrator to apply the calendar migration.";

export async function GET(request: Request) {
  const account = await openStudioCalendar(request.headers.get("x-calendar-account"));
  if (!account) return calendarJson({ error: "Sign in again to view your calendar." }, 401);
  const params = new URL(request.url).searchParams;
  const range = calendarRangeSchema.safeParse({
    from: params.get("from"),
    timeZone: params.get("timeZone"),
    to: params.get("to"),
  });
  if (!range.success) return calendarJson({ error: "Choose a valid date range." }, 400);

  const [{ tasks, issue }, google] = await Promise.all([
    account.loadTasks(range.data),
    googleFeed(account.accountId, range.data),
  ]);
  const result: CalendarData = {
    ...google,
    tasks,
    warnings: issue
      ? [
          ...google.warnings,
          issue === "setup"
            ? taskSetupMessage
            : "Studio tasks couldn’t load. Try refreshing the calendar.",
        ]
      : google.warnings,
  };
  return calendarJson(result);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return calendarJson({ error: "Invalid origin." }, 403);
  const account = await openStudioCalendar(request.headers.get("x-calendar-account"));
  if (!account) return calendarJson({ error: "Sign in again to change your tasks." }, 401);

  const raw = await request.text();
  if (raw.length > 16_384) return calendarJson({ error: "This task is too large." }, 413);
  const input = taskMutation.safeParse(
    await Promise.resolve(raw)
      .then(JSON.parse)
      .catch(() => null),
  );
  if (!input.success)
    return calendarJson({ error: "Enter a title, a valid date, and an optional time." }, 400);

  const result = await account.changeTask(input.data);
  if (result === "setup" || result === "storage")
    return calendarJson(
      { error: result === "setup" ? taskSetupMessage : "Couldn’t save the task. Try again." },
      503,
    );
  if (result === "conflict")
    return calendarJson(
      { error: "This task has changed. Refresh the calendar and try again." },
      409,
    );
  return calendarJson({ saved: true });
}
