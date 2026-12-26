import { managedPortfolioWorkspace } from "@internal/lib/services/managed-portfolios";

import { cvResponse } from "@/lib/cv/get-response";
import { managedFailure } from "@/lib/pageforge/portfolios/managed-portfolios/get-api";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { readProfile } = await managedPortfolioWorkspace((await context.params).id);
    const saved = await readProfile();
    if (!saved) return new Response("Not found", { status: 404 });
    return cvResponse(saved);
  } catch (error) {
    return managedFailure(error);
  }
}
