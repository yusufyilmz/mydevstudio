import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTask, validateWorkspace, type Workspace, workspaceSchema } from "@internal/types";
import { dateKey } from "@internal/utils/date";

import { GET, POST } from "./route";

const doubles = vi.hoisted(() => ({
  load: vi.fn(),
  open: vi.fn(),
  origin: vi.fn(),
  save: vi.fn(),
  user: vi.fn(),
}));
vi.mock("@mystudio/services/auth", () => ({
  requireConfirmedUser: doubles.user,
  sameOrigin: doubles.origin,
}));
vi.mock("@mystudio/services/auth/server", () => ({ createClient: async () => ({}) }));
vi.mock("@internal/lib/services/fitness", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@internal/lib/services/fitness")>()),
  createFitnessWorkspaceService: doubles.open,
}));
const date = dateKey("UTC");
function request(change?: unknown, account = "owner", revision = 4) {
  return new Request("https://studio.example/studio/fitness/data", {
    body: change ? JSON.stringify({ change, date, revision }) : undefined,
    headers: { "x-fitness-account": account },
    method: change ? "POST" : "GET",
  });
}
const add = { action: "meal", items: ["Rice", "Beans"], time: "12:00", title: "Lunch" };
function seed(): Workspace {
  return {
    choices: [],
    ingredients: [],
    overrides: [],
    schedules: [],
    settings: {
      leadMinutes: 10,
      name: "Private",
      proteinTarget: 100,
      reminders: false,
      rotation: ["diet"],
      rotationStart: date,
      timezone: "UTC",
      waterTarget: 2000,
    },
    tasks: [
      createTask({ id: "diet", kind: "diet", title: "Default" }),
      createTask({
        details: { type: "meal", waterMl: 0 },
        id: "other",
        kind: "meal",
        title: "Private template",
      }),
    ],
    version: 2,
    weights: [],
  };
}
describe("Owner fitness agenda", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    let state = seed();
    doubles.user.mockResolvedValue({ id: "owner" });
    doubles.origin.mockReturnValue(true);
    doubles.open.mockReturnValue(doubles);
    doubles.load.mockImplementation(async () => ({ revision: 4, state }));
    doubles.save.mockImplementation(async (input) => {
      state = workspaceSchema.parse(input.state);
      validateWorkspace(state);
      return 5;
    });
  });
  it("requires a confirmed matching owner and same origin before loading", async () => {
    doubles.origin.mockReturnValueOnce(false);
    expect((await POST(request(add))).status).toBe(403);
    expect((await GET(request(undefined, "another"))).status).toBe(401);
    doubles.user.mockRejectedValueOnce(new Error("anonymous"));
    expect((await POST(request(add))).status).toBe(401);
    expect(doubles.open).not.toHaveBeenCalled();
  });
  it("returns only the current day without disclosing templates or caching", async () => {
    const response = await GET(request());
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(await response.json()).toMatchObject({ activities: [], date, revision: 4 });
    expect(doubles.open).toHaveBeenCalledWith({ client: {}, userId: "owner" });
    expect(doubles.save).not.toHaveBeenCalled();
  });
  it("rejects stale changes and invalid commands including private template writes", async () => {
    expect((await POST(request(add, "owner", 3))).status).toBe(409);
    expect((await POST(request({ ...add, userId: "victim" }))).status).toBe(400);
    expect((await POST(request({ action: "complete", done: true, id: "other" }))).status).toBe(400);
    expect(doubles.save).not.toHaveBeenCalled();
  });
  it("persists meal checks and undo with the owner's revision", async () => {
    const result = await (await POST(request(add))).json();
    expect(result.revision).toBe(5);
    const meal = result.activities[0];
    expect(meal.items).toHaveLength(2);
    const done = async (id: string, done: boolean) =>
      (await (await POST(request({ action: "complete", done, id }))).json()).activities[0];
    expect((await done(meal.items[1].id, true)).completed).toBe(false);
    expect((await done(meal.id, true)).completed).toBe(true);
    expect((await done(meal.id, false)).items.every((i: { checked: boolean }) => !i.checked)).toBe(
      true,
    );
    expect(doubles.save).toHaveBeenCalledWith(expect.objectContaining({ revision: 4 }));
  });
  it("requires logs for all scheduled sets and persists counts", async () => {
    const workout = (
      await (
        await POST(request({ action: "workout", reps: 8, sets: 1, time: "13:00", title: "Rows" }))
      ).json()
    ).activities[0];
    expect((await POST(request({ action: "complete", done: true, id: workout.id }))).status).toBe(
      400,
    );
    const log = { action: "log", id: workout.sets[0].id, kg: 12.5, reps: 8 };
    expect((await POST(request({ ...log, reps: 300 }))).status).toBe(400);
    const completed = await (await POST(request(log))).json();
    expect(completed.activities[0]).toMatchObject({
      completed: true,
      sets: [{ done: true, kg: 12.5, reps: 8 }],
    });
  });
  it("accepts only managed recurring reminders and preserves other templates", async () => {
    const row = { enabled: true, id: "new", recurrence: "daily", time: "00:00", title: "Water" };
    const save = (rows: unknown[]) =>
      POST(request({ action: "reminders", enabled: true, reminders: rows }));
    expect((await save([{ ...row, id: "other" }])).status).toBe(400);
    const stored = await (await save([row])).json();
    expect(stored.reminders[0].id).not.toBe("new");
    expect(stored.notices[0].title).toBe("Water");
    const next = await (await save([{ ...stored.reminders[0], enabled: false }])).json();
    expect(next.notices).toEqual([]);
    expect(next.reminders[0].enabled).toBe(false);
  });
  it("reports concurrent writes and storage failures without leaking data", async () => {
    const { RevisionConflictError } = await import("@internal/lib/services/fitness");
    doubles.save.mockRejectedValueOnce(new RevisionConflictError());
    expect((await POST(request(add))).status).toBe(409);
    doubles.load.mockRejectedValueOnce(new Error("private diagnostic"));
    const response = await GET(request());
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("private");
  });
});
