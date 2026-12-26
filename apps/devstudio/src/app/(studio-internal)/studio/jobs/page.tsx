import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { applicationStatuses } from "@internal/lib/services/jobs";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { Card, CardBody, CardHeader, CardTitle } from "@mystudio/ui/card";

import { JobsClient } from "@/components/jobs/JobsClient";
import { requireWorkspace } from "@/lib/auth/get-auth";
import { chatgptImportEnabled } from "@/lib/jobs/get-config";
import { loadJobs } from "@/lib/jobs/get-workspace";

import { changeJobAction, importJobResearchAction, loadJobsAction } from "./actions";

export const maxDuration = 60;
export const metadata: Metadata = { title: "Job Hunter" };
export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  try {
    const workspace = await requireWorkspace();
    const data = await loadJobs(workspace);
    const { tab } = await searchParams;
    const initialTab =
      tab === "saved" ||
      tab === "tracker" ||
      tab === "applications" ||
      tab === "settings" ||
      (tab === "linkedin" && data.linkedInAlerts)
        ? tab
        : "discover";
    return (
      <JobsClient
        changeAction={changeJobAction}
        importAction={importJobResearchAction}
        importEnabled={chatgptImportEnabled()}
        initial={data}
        initialTab={initialTab}
        key={workspace.user.id}
        readAction={loadJobsAction}
        statuses={applicationStatuses}
      />
    );
  } catch (error) {
    if (error instanceof ProfileAccessError) redirect("/login");
    return (
      <Card className="gap-md p-md" layout="custom">
        <CardHeader>
          <CardTitle>Job Hunter</CardTitle>
        </CardHeader>
        <CardBody>Job Hunter is unavailable. Try again shortly.</CardBody>
      </Card>
    );
  }
}
