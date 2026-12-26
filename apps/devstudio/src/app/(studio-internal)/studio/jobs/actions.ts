"use server";

import { requireWorkspace } from "@/lib/auth/get-auth";
import { loadJobs } from "@/lib/jobs/get-workspace";
import { jobCommandFailure, submitJobCommand } from "@/lib/jobs/job-command";
import { submitJobResearch } from "@/lib/jobs/job-research";

export async function changeJobAction(command: string) {
  return submitJobCommand(async () => command);
}

export async function importJobResearchAction(report: string, preview: boolean) {
  return submitJobResearch(report, preview);
}

export async function loadJobsAction() {
  try {
    return await loadJobs(await requireWorkspace());
  } catch (error) {
    return jobCommandFailure(error);
  }
}
