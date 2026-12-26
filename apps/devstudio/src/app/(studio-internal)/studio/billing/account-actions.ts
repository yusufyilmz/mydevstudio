"use server";

import { assignBillingProfile, readBillingSummary } from "@/lib/billing/server";

/** Read the owner's plan, usage and assignment. */
export async function readBillingSummaryAction() {
  return readBillingSummary();
}

/** Assign Pro to one of the owner's profiles. */
export async function assignBillingProfileAction(input: {
  profileId: string | null;
  chatEnabled: boolean;
}) {
  return assignBillingProfile(input);
}
