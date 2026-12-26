"use server";

import { z } from "zod";

import { pageForgeHandleSchema } from "@internal/types";

import { isPageForgeEnabled } from "@/lib/pageforge/access/builder-access";
import { applyPageForgeProposal } from "@/lib/pageforge/assistant/assistant";
import { pageForgeAssistantFailure } from "@/lib/pageforge/assistant/assistant-error";

const proposalInput = z.strictObject({
  handle: pageForgeHandleSchema.optional(),
  ticket: z.string().min(1).max(220_000),
});

export async function applyPageForgeProposalAction(ticket: string, handle?: FormDataEntryValue) {
  if (!isPageForgeEnabled()) return { error: "PageForge is unavailable." };
  const input = proposalInput.safeParse({ handle, ticket });
  if (!input.success) return { error: "Invalid proposal request." };

  try {
    return { href: await applyPageForgeProposal(input.data.ticket, input.data.handle) };
  } catch (error) {
    return { error: pageForgeAssistantFailure(error).error };
  }
}
