import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  allow: vi.fn(async () => true),
  importer: vi.fn(async () => ({ duplicates: 0, imported: 1, summary: "Found a role." })),
  loadJobs: vi.fn(async () => ({ jobs: [] })),
  workspace: vi.fn(async () => ({ user: { id: "signed-in" } })),
}));

vi.mock("@/lib/auth/get-auth", () => ({
  requireWorkspace: mocks.workspace,
}));

vi.mock("@/lib/jobs/import-chatgpt", () => ({
  importChatgptResearch: mocks.importer,
}));
vi.mock("@/lib/jobs/get-workspace", () => ({
  JobsError: class extends Error {},
  loadJobs: mocks.loadJobs,
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowJobResearchImport: mocks.allow }));

import { ProfileAccessError } from "@internal/lib/services/profile";

import { importJobResearchAction, loadJobsAction } from "./actions";

const example = JSON.stringify({
  jobs: [{ company: "Example", originalUrl: "https://example.com/jobs/1", title: "Engineer" }],
  report: {
    automationTitle: "Job research",
    generatedAt: "2026-11-19T19:00:00Z",
    source: "chatgpt_automation",
    summary: "One result.",
  },
  schemaVersion: 1,
});

describe("ChatGPT job research action", () => {
  beforeEach(() => vi.clearAllMocks());

  it("requires a signed-in workspace", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await importJobResearchAction(example, false)).toHaveProperty("status", 403);
    expect(mocks.importer).not.toHaveBeenCalled();
  });

  it("rejects oversized reports", async () => {
    expect(await importJobResearchAction("x".repeat(20_001), false)).toHaveProperty("status", 413);
    expect(mocks.importer).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    expect(await importJobResearchAction("{broken", false)).toHaveProperty("status", 400);
  });

  it("previews without saving when requested", async () => {
    expect(await importJobResearchAction(example, true)).toMatchObject({
      summary: "Found a role.",
    });
    expect(mocks.importer).toHaveBeenCalledWith(
      { user: { id: "signed-in" } },
      JSON.parse(example),
      true,
    );
  });

  it("returns field errors without echoing the rejected value", async () => {
    const secret = "recruiter@private.example";
    const result = await importJobResearchAction(
      JSON.stringify({
        ...JSON.parse(example),
        jobs: [{ company: "Example", originalUrl: `javascript:${secret}`, title: "Engineer" }],
        owner_id: secret,
      }),
      false,
    );
    expect(result).toMatchObject({ fields: expect.any(Array), status: 400 });
    expect(JSON.stringify(result)).not.toContain(secret);
    expect(mocks.importer).not.toHaveBeenCalled();
  });

  it("limits repeated attempts for the signed-in account", async () => {
    mocks.allow.mockResolvedValueOnce(false);
    expect(await importJobResearchAction(example, false)).toHaveProperty("status", 429);
    expect(mocks.importer).not.toHaveBeenCalled();
    expect(mocks.allow).toHaveBeenCalledWith("signed-in");
  });

  it("does not import when the attempt limit cannot be checked", async () => {
    mocks.allow.mockRejectedValueOnce(new Error("redis down"));
    const response = await importJobResearchAction(example, false);
    expect(response).toHaveProperty("status", 503);
    expect(JSON.stringify(response)).not.toContain("redis");
    expect(mocks.importer).not.toHaveBeenCalled();
  });

  it("keeps existing jobs available when import is switched off", async () => {
    vi.stubEnv("JOBS_CHATGPT_IMPORT", "false");
    expect(await importJobResearchAction(example, false)).toHaveProperty("status", 404);
    expect(mocks.workspace).not.toHaveBeenCalled();
    vi.stubEnv("JOBS_CHATGPT_IMPORT", undefined);
  });

  it("delegates persistence with the confirmed workspace", async () => {
    const response = await importJobResearchAction(example, false);
    expect(response).toMatchObject({ imported: 1 });
    expect(mocks.importer).toHaveBeenCalledWith(
      { user: { id: "signed-in" } },
      JSON.parse(example),
      false,
    );
  });
});

describe("Job Hunter load action", () => {
  beforeEach(() => vi.clearAllMocks());

  it("loads only the confirmed workspace's jobs", async () => {
    expect(await loadJobsAction()).toEqual({ jobs: [] });
    expect(mocks.loadJobs).toHaveBeenCalledWith({ user: { id: "signed-in" } });
  });

  it("returns a failure result without loading when the user is not signed in", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    const response = await loadJobsAction();
    expect(response).toHaveProperty("error");
    expect(response).toHaveProperty("status", 403);
    expect(mocks.loadJobs).not.toHaveBeenCalled();
  });
});
