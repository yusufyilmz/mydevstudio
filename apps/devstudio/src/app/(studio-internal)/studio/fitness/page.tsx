import { redirect } from "next/navigation";

import { requireConfirmedUser } from "@mystudio/services/auth";
import { createClient } from "@mystudio/services/auth/server";

import { FitnessPush } from "@/components/fitness/FitnessPush";
import { FitnessWorkspace } from "@/components/fitness/FitnessWorkspace";
import { env } from "@/env";

export const metadata = { title: "Fitness" };

export default async function FitnessPage() {
  const user = await requireConfirmedUser(await createClient(env)).catch(() => null);
  if (!user) redirect("/login");
  return (
    <FitnessWorkspace accountId={user.id} key={user.id}>
      <FitnessPush accountId={user.id} />
    </FitnessWorkspace>
  );
}
