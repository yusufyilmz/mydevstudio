import type { z } from "zod";

import {
  changeFitnessDay,
  createFitnessWorkspaceService,
  fitnessDay,
  InvalidDayChange,
  InvalidWorkspaceError,
  RevisionConflictError,
} from "@internal/lib/services/fitness";
import { sameOrigin } from "@mystudio/services/auth";

import { fitnessOwner } from "@/lib/fitness/owner";
import { updateDay } from "@/types/fitness/contracts";

function json(value: unknown, status = 200) {
  return Response.json(value, { headers: { "Cache-Control": "private, no-store" }, status });
}
async function respond(request: Request, write: boolean) {
  try {
    if (write && !sameOrigin(request)) return json(null, 403);
    const owner = await fitnessOwner(request);
    if (!owner) return json(null, 401);
    let input: z.infer<typeof updateDay> | undefined;
    if (write) {
      const raw = await request.text();
      if (raw.length > 32768) return json(null, 413);
      const parsed = updateDay.safeParse(
        await Promise.resolve(raw)
          .then(JSON.parse)
          .catch(() => null),
      );
      if (!parsed.success) return json(null, 400);
      input = parsed.data;
    }
    const workspace = createFitnessWorkspaceService({
      client: owner.client,
      userId: owner.user.id,
    });
    const snapshot = await workspace.load();
    if (!input) return json(fitnessDay(snapshot));
    const state = changeFitnessDay(snapshot, input);
    const revision = await workspace.save({ revision: input.revision, state });
    return json(fitnessDay({ revision, state }));
  } catch (error) {
    if (error instanceof RevisionConflictError) return json(null, 409);
    if (error instanceof InvalidWorkspaceError || error instanceof InvalidDayChange)
      return json(null, 400);
    return json(null, 503);
  }
}
export function GET(request: Request) {
  return respond(request, false);
}
export function POST(request: Request) {
  return respond(request, true);
}
