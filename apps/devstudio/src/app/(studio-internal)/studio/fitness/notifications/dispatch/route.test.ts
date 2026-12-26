import { describe, expect, it, vi } from "vitest";

import { GET } from "./route";

const secret = vi.hoisted(() => "fixture-studio-scheduler-credential-32");
vi.mock("@/env", () => ({ env: { CRON_SECRET: secret } }));
vi.mock("@/lib/fitness/owner", () => ({ fitnessOwner: vi.fn() }));
vi.mock("@mystudio/services/auth", () => ({ sameOrigin: vi.fn() }));
describe("Studio reminder dispatch", () => {
  it("rejects missing and wrong credentials and never accepts a URL secret", async () => {
    const run = (authorization: string) =>
      GET(
        new Request(
          `https://studio.example/studio/fitness/notifications/dispatch?token=${secret}`,
          { headers: { authorization } },
        ),
      );
    expect((await run("")).status).toBe(403);
    expect((await run("Bearer incorrect")).status).toBe(403);
    const result = await run(`Bearer ${secret}`);
    expect(result.status).toBe(503);
    expect(result.headers.get("Cache-Control")).toContain("no-store");
    expect(await result.text()).not.toContain(secret);
  });
});
