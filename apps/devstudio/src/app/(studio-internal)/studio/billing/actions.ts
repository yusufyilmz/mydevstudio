"use server";

import { readProfileStatus } from "@/lib/pageforge/portfolios/profile-save";

export async function readBillingProfileAction() {
  return readProfileStatus();
}
