import { describe, expect, it } from "vitest";

import { pageForgeCreationReturn } from "./creation-return";

const siteId = "10000000-0000-4000-8000-000000000001";
const setup = "/studio/sites/templates?starter=restaurant-menu&editor=simple";

describe("pageForgeCreationReturn", () => {
  it.each(["/studio/sites/new", `/studio/sites/${siteId}/pages/new`, setup])(
    "returns to %s",
    (path) => {
      expect(pageForgeCreationReturn(path)).toBe(path);
    },
  );

  it.each([
    undefined,
    "/studio",
    `https://example.com${setup}`,
    `//example.com${setup}`,
    `${setup}&next=https://example.com`,
    "/studio/sites/templates?starter=../login&editor=simple",
    "/studio/sites/templates?starter=restaurant-menu",
  ])("refuses %s", (path) => {
    expect(pageForgeCreationReturn(path)).toBeUndefined();
  });
});
