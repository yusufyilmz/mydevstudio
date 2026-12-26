import { beforeEach, describe, expect, it, vi } from "vitest";

import { DELETE, GET, POST } from "./route";

const user = vi.hoisted(() => vi.fn());
vi.mock("@mystudio/services/auth/server", () => ({ createClient: async () => ({}) }));
vi.mock("@mystudio/services/auth", () => ({
  requireConfirmedUser: user,
  sameOrigin: (request: Request) => request.headers.get("origin") === "https://studio.example",
}));
vi.mock("@/env", () => ({
  env: {
    SUPABASE_DB_URL: "postgres://fixture.invalid",
    WEB_PUSH_PRIVATE_KEY: "private-fixture",
    WEB_PUSH_PUBLIC_KEY: "public-fixture",
    WEB_PUSH_SUBJECT: "mailto:fixture@example.org",
  },
}));
function request(method: string, account = "owner", origin = "https://studio.example") {
  return new Request("https://studio.example/studio/fitness/notifications", {
    headers: { origin, "x-fitness-account": account },
    method,
    ...(method === "GET" ? {} : { body: "{}" }),
  });
}
describe("Studio fitness notification device route", () => {
  beforeEach(() => {
    user.mockReset().mockResolvedValue({ id: "owner" });
  });
  it("only exposes setup and the public key for the matching verified owner", async () => {
    const response = await GET(request("GET"));
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await response.json()).toEqual({ configured: true, publicKey: "public-fixture" });
    expect((await GET(request("GET", "other"))).status).toBe(403);
    user.mockRejectedValueOnce(new Error("unconfirmed"));
    expect((await GET(request("GET"))).status).toBe(403);
  });
  it("rejects foreign writes, stale accounts and invalid registration bodies before storage", async () => {
    expect((await POST(request("POST", "owner", "https://foreign.example"))).status).toBe(403);
    expect((await DELETE(request("DELETE", "owner", "https://foreign.example"))).status).toBe(403);
    expect(user).not.toHaveBeenCalled();
    expect((await DELETE(request("DELETE", "stale"))).status).toBe(403);
    expect((await POST(request("POST"))).status).toBe(400);
  });
});
