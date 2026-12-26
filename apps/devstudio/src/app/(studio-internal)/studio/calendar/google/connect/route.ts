import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

import { googleAuthorizationUrl } from "@internal/lib/services/calendar";
import { sameOrigin } from "@mystudio/services/auth";

import { calendarJson, calendarSession } from "@/lib/calendar/get-access";
import { googleConfig, googleCookieOptions, oauthCookie } from "@/lib/calendar/get-google";
import { sealGoogleSession } from "@/lib/calendar/get-google-session";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return calendarJson({ error: "Invalid origin." }, 403);
  const { user } = await calendarSession();
  if (!user) return calendarJson({ error: "Sign in required." }, 401);
  const config = googleConfig();
  if (!config || config.callback.origin !== new URL(request.url).origin) {
    return calendarJson({ error: "Google Calendar isn’t configured for this address." }, 503);
  }

  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const response = NextResponse.redirect(googleAuthorizationUrl(config, state, challenge), 303);
  response.headers.set("Cache-Control", "private, no-store");
  response.cookies.set(
    oauthCookie,
    sealGoogleSession(config.sessionKey, user.id, "oauth", `${state}.${verifier}`, 600),
    googleCookieOptions(config.callback, 600),
  );
  return response;
}
