import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";

const mocks = vi.hoisted(() => ({ loadJobs: vi.fn(), requireWorkspace: vi.fn() }));
vi.mock("@/lib/auth/get-auth", () => ({ requireWorkspace: mocks.requireWorkspace }));
vi.mock("@/lib/jobs/get-config", () => ({ chatgptImportEnabled: () => false }));
vi.mock("@/lib/jobs/get-workspace", () => ({ loadJobs: mocks.loadJobs }));
vi.mock("@/components/jobs/JobsClient", () => ({ JobsClient: () => null }));
vi.mock("./actions", () => ({
  changeJobAction: vi.fn(),
  importJobResearchAction: vi.fn(),
  loadJobsAction: vi.fn(),
}));

import JobsPage from "./page";

const request = { searchParams: Promise.resolve({ tab: "tracker" }) };
describe("Private job tracker", () => {
  beforeEach(() => vi.resetAllMocks());
  it("loads the requested tracker only for the verified workspace", async () => {
    const workspace = { user: { id: "owner" } };
    mocks.requireWorkspace.mockResolvedValue(workspace);
    mocks.loadJobs.mockResolvedValue({ applications: [], jobs: [] });
    const page = await JobsPage(request);
    expect(page.props.initialTab).toBe("tracker");
    expect(mocks.loadJobs).toHaveBeenCalledExactlyOnceWith(workspace);
  });
  it("never loads matches without workspace access", async () => {
    mocks.requireWorkspace.mockRejectedValue(Object.create(ProfileAccessError.prototype));
    await expect(JobsPage(request)).rejects.toMatchObject({
      digest: expect.stringContaining(";/login;"),
    });
    expect(mocks.loadJobs).not.toHaveBeenCalled();
  });
});
