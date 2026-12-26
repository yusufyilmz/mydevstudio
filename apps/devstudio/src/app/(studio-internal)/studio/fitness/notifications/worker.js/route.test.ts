import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("Studio notification service worker", () => {
  it("limits the worker to its own directory and caches only a public icon", async () => {
    const result = GET();
    expect(result.headers.get("Content-Type")).toContain("javascript");
    expect(result.headers.get("Cache-Control")).toContain("no-store");
    expect(result.headers.get("Service-Worker-Allowed")).toBe("/studio/fitness/notifications/");
    const body = await result.text();
    expect(body).toContain('"offlineUrl":"/studio-icon.svg"');
    expect(body).not.toContain("x-fitness-account");
  });
});
