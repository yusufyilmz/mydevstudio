// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { PageForgeReview } from "@internal/types";

import { ReleaseReviewView } from "./ReleaseReviewView";

const home = {
  audience: "public" as const,
  id: "home",
  included: true,
  revision: 1,
  slug: "home",
  title: "Home",
  visible: true,
};
const menu = { ...home, id: "menu", slug: "menu", title: "Menu" };
const review: PageForgeReview = {
  active: "current",
  collections: [],
  handle: "olive",
  history: [{ createdAt: "2026-12-20", id: "current", number: 2 }],
  livePages: [
    { changed: false, id: "home", path: "", title: "Home" },
    { changed: true, id: "menu", path: "menu", title: "Menu" },
    { changed: true, id: "old", path: "about", title: "About" },
  ],
  liveTranslations: [],
  pages: [home, { ...menu, builderRevision: 4 }],
  samples: [],
  settings: {
    homePageId: "home",
    navigation: [],
    schemaVersion: 1,
    theme: "system",
    title: "Olive Kitchen",
  },
  token: "1".repeat(32),
  unapprovedImages: 0,
};

function openReview(overrides: Partial<PageForgeReview> = {}, result?: string) {
  render(
    <ReleaseReviewView
      change={async () => {}}
      result={result}
      review={{ ...review, ...overrides }}
      siteId="olive"
    />,
  );
  return screen.getByRole("button", { name: "Publish reviewed draft" }) as HTMLButtonElement;
}

describe("Release review", () => {
  afterEach(cleanup);

  it("warns about an unedited sample footer only while there is one", () => {
    const warning = /footer still shows sample details/;
    openReview({ sampleFooter: true });
    expect(screen.getByText(warning)).toBeTruthy();
    cleanup();
    openReview({ sampleFooter: false });
    expect(screen.queryByText(warning)).toBeNull();
    cleanup();
    // A database without the new migration sends no flag.
    openReview();
    expect(screen.queryByText(warning)).toBeNull();
  });

  it("lists what to fix under the page it belongs to", () => {
    render(
      <ReleaseReviewView
        change={async () => {}}
        checks={{ menu: ["imageDescription", "placeholder"] }}
        review={review}
        siteId="olive"
      />,
    );
    const rows = screen.getAllByRole("listitem");
    const row = (title: string) => rows.find((item) => within(item).queryByText(title));
    expect(row("Menu")?.textContent).toContain("Add a short description to each picture.");
    expect(row("Menu")?.textContent).toContain("Replace the sample address or filler text.");
    expect(row("Home")?.textContent).not.toContain("picture");
    expect(
      screen.getByRole<HTMLButtonElement>("button", { name: "Publish reviewed draft" }).disabled,
    ).toBe(false);
  });

  it("keeps withdrawal available while page access cannot be verified", () => {
    const publish = openReview({
      history: [...review.history, { createdAt: "2026-12-19", id: "previous", number: 1 }],
      pages: [home, { ...menu, audience: undefined, included: undefined }],
    });
    expect(publish.disabled).toBe(true);
    expect(screen.getByRole("alert").textContent).toContain("verify page access");
    expect(screen.getByRole("button", { name: "Restore release 1" }).hasAttribute("disabled")).toBe(
      true,
    );
    expect(
      screen.getByRole("button", { name: "Withdraw live site" }).hasAttribute("disabled"),
    ).toBe(false);
  });

  it("compares the reviewed pages with live content, including removals", () => {
    const publish = openReview();
    expect(publish.disabled).toBe(false);
    expect(screen.getByText("Unchanged")).toBeTruthy();
    expect(screen.getByText("Updated")).toBeTruthy();
    expect(screen.getByText(/Design 4/)).toBeTruthy();
    expect(screen.getByText("About").closest("li")?.textContent).toContain("Removed");
    expect(screen.getByRole("link", { name: "Menu" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/menu/preview",
    );
    expect(publish.closest("form")?.querySelector("input[name=token]")?.getAttribute("value")).toBe(
      review.token,
    );
  });

  it("leaves a private draft out of publication and provides an access link", () => {
    const publish = openReview({
      pages: [home, { ...menu, audience: "private", liveAudience: "public", stale: true }],
    });
    expect(publish.disabled).toBe(false);
    const item = screen.getByRole("link", { name: "Menu" }).closest("li");
    if (!item) throw new Error("Missing page");
    expect(
      within(item)
        .getByRole("link", { name: /Private/ })
        .getAttribute("href"),
    ).toBe("/studio/sites/olive/pages/menu/audience");
    expect(item.textContent).toContain("Removed");
  });

  it("blocks private homepages, stale public pages and unapproved images while keeping the live link", () => {
    expect(
      openReview(
        {
          pages: [
            { ...home, audience: "private" },
            { ...menu, stale: true },
          ],
          unapprovedImages: 2,
        },
        "stale",
      ).disabled,
    ).toBe(true);
    expect(screen.getByRole("alert").textContent).toContain("changed after review");
    expect(screen.getByText(/Make the homepage public/)).toBeTruthy();
    expect(screen.getByText(/2 image placements/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Visit live site" }).getAttribute("href")).toBe(
      "/olive",
    );
  });

  it("requires a handle and links to the correct settings", () => {
    expect(openReview({ active: null, handle: null, history: [], livePages: [] }).disabled).toBe(
      true,
    );
    expect(
      screen
        .getByRole("link", { name: "Choose a public address before publishing" })
        .getAttribute("href"),
    ).toBe("/studio/sites/olive#public-handle");
    expect(screen.queryByRole("link", { name: "Visit live site" })).toBeNull();
  });

  it("uses the source path for translated drafts and detects pending URL changes", () => {
    const translation = { ...menu, id: "menu-tr", slug: "yemek", title: "Menü" };
    openReview({
      livePages: [{ changed: false, id: "menu-tr", path: "tr/previous", title: "Menü" }],
      pages: [home, menu, translation],
      settings: {
        ...review.settings,
        translations: [{ locale: "tr", pageId: "menu-tr", sourcePageId: "menu" }],
      },
    });
    const row = screen.getByRole("link", { name: "Menü" }).closest("li");
    expect(row?.textContent).toContain("/tr/menu");
    expect(row?.textContent).toContain("Updated");
  });

  it("blocks links to excluded pages and identifies an excluded translation", () => {
    expect(
      openReview({
        pages: [
          { ...home, unavailableLinks: true },
          { ...menu, audience: "public", included: false },
        ],
      }).disabled,
    ).toBe(true);
    expect(screen.getByText(/source page is private/)).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /link points to an excluded page/ }).getAttribute("href"),
    ).toBe("/studio/sites/olive/pages/home");
  });

  it("keeps the active release unavailable for restore and warns before an older restore", () => {
    openReview(
      { history: [...review.history, { createdAt: "2026-12-19", id: "older", number: 1 }] },
      "restore",
    );
    expect(screen.getByRole("status").textContent).toContain("live again");
    expect(screen.getByText(/cannot be restored/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Restore release 2" })).toBeNull();
    expect(screen.getByRole("button", { name: "Restore release 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Withdraw live site" })).toBeTruthy();
  });

  it("shows a withdrawn site with restore available and no visitor link", () => {
    openReview({ active: null, livePages: [] }, "withdraw");
    expect(screen.getByRole("status").textContent).toContain("withdrawn");
    expect(screen.queryByRole("link", { name: "Visit live site" })).toBeNull();
    expect(screen.getByRole("button", { name: "Restore release 2" })).toBeTruthy();
  });
});
