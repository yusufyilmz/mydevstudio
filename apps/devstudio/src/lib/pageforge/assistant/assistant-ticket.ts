import { createHmac, timingSafeEqual } from "node:crypto";

import { z } from "zod";

import { pageForgeAssistantProposal } from "@internal/pageforge/pages/assistant";
import { pageForgeIdSchema } from "@internal/types";

const envelope = z.strictObject({
  expires: z.number().int().positive(),
  owner: pageForgeIdSchema,
  proposal: pageForgeAssistantProposal,
  requestId: pageForgeIdSchema,
});
type Ticket = z.input<typeof envelope>;

type Purpose =
  | "pageforge-proposal-v1"
  | "section-proposal-v1"
  | "page-layout-proposal-v1"
  | "page-translation-v1";

function sign(payload: string, key: string, purpose: Purpose) {
  return createHmac("sha256", key).update(purpose).update(".").update(payload).digest();
}

export function sealAssistantTicket(value: unknown, key: string, purpose: Purpose) {
  const payload = Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${payload}.${sign(payload, key, purpose).toString("base64url")}`;
}

export function openAssistantTicket(ticket: string, key: string, purpose: Purpose): unknown {
  const [payload, token, extra] = ticket.split(".");
  if (!payload || !token || extra !== undefined || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const signature = Buffer.from(token, "base64url");
  if (!timingSafeEqual(signature, sign(payload, key, purpose))) return null;
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
}

export function sealPageForgeProposal(value: Ticket, key: string) {
  return sealAssistantTicket(envelope.parse(value), key, "pageforge-proposal-v1");
}

export function readPageForgeProposal(
  ticket: string,
  owner: string,
  key: string,
  now = Date.now(),
) {
  const raw = openAssistantTicket(ticket, key, "pageforge-proposal-v1");
  if (!raw) return null;
  const result = envelope.parse(raw);
  return result.owner === owner && result.expires > now ? result : null;
}
