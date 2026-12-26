import { expect, type Page, test } from "@playwright/test";

import { seedFixtureOwner, signInAs } from "../support/fixture-owners";

type NextWindow = { next: { router: { push: (href: string) => void } } };

// The home page uses plain anchors, so drive the app router the way a `<Link>` does.
const push = (page: Page, url: string) =>
  page.evaluate((href) => (window as unknown as NextWindow).next.router.push(href), url);

/** Every URL has one `main`. The app's header exists only where the app draws one. */
async function expectFrame(page: Page, context: "public" | "studio" | null) {
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("main")).toHaveId("page-content");
  // By attribute, not role: an open dialog hides the header from the accessibility tree.
  const header = page.locator("header[data-context]:not(main header)");
  if (context) await expect(header).toHaveAttribute("data-context", context);
  else await expect(header, page.url()).toHaveCount(0);
}

test("the header follows the URL across client navigation", async ({ page }) => {
  await page.goto("/");
  await expectFrame(page, "public");
  // A full reload would drop this marker, so it proves the navigation stayed on the client.
  await page.evaluate(() => Object.assign(window, { sameDocument: true }));

  for (const [url, context] of [
    ["/login", "public"],
    ["/auth/privacy", "public"],
    ["/portfolios/examples/maya-chen", null],
    ["/tr", "public"],
  ] as const) {
    // A push made before the router is ready is dropped, so repeat it until it lands.
    await expect(async () => {
      await push(page, url);
      await expect(page).toHaveURL(url, { timeout: 2_000 });
    }).toPass();
    await expectFrame(page, context);
  }

  await page.goBack();
  await expectFrame(page, null);
  expect(await page.evaluate(() => "sameDocument" in window)).toBe(true);
});

test("each URL gets its own frame on a full load", async ({ page }) => {
  for (const url of ["/tr", "/login", "/auth/privacy", "/auth/terms"]) {
    await page.goto(url);
    await expectFrame(page, "public");
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
  }
  for (const url of ["/portfolios/examples/maya-chen", "/?chat=preview"]) {
    await page.goto(url);
    await expectFrame(page, null);
  }
});

test("the skip link speaks the page language and moves focus to the content", async ({ page }) => {
  await page.goto("/tr");
  const skip = page.getByRole("link", { name: "İçeriğe geç" });
  await expect(skip).toHaveAttribute("href", "#page-content");
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  // A published portfolio brings its own skip link, so the app's link steps aside.
  await page.goto("/portfolios/examples/maya-chen");
  await expect(page.locator('a[href="#page-content"]')).toBeHidden();
  await expect(page.locator('[data-slot="skip-link"]:not([href="#page-content"])')).toHaveCount(1);
  await page.keyboard.press("Tab");
  await expect(page.locator("a:focus")).not.toHaveAttribute("href", "#page-content");
});

test("Studio URLs get the Studio header and route handlers still answer", async ({
  context,
  page,
  request,
}) => {
  // Loads many pages, the editor among them.
  test.slow();
  const owner = await seedFixtureOwner(request, "starter");
  await signInAs(context, owner);

  for (const [url, footers] of [
    ["/studio", 1],
    ["/studio/account", 1],
    [`/${owner.username}/edit`, 0],
  ] as const) {
    await page.goto(url);
    await expect(page).toHaveURL(url);
    await expectFrame(page, "studio");
    // The editor's setup dialog has a footer of its own.
    const footer = page.locator('footer:not(main footer, [role="dialog"] footer)');
    await expect(footer, url).toHaveCount(footers);
  }
  const id = "3f8b1a52-6a0e-4a53-9a3a-0c6d8b1a2f10";
  for (const url of [
    "/studio/chat",
    `/studio/sites/${id}/pages/${id}/preview`,
    `/${owner.username}`,
  ]) {
    await page.goto(url);
    await expectFrame(page, null);
  }

  // The slots must also change without a reload, from the catch-all to a more specific folder.
  await page.goto("/studio/account");
  for (const [url, frame] of [
    ["/studio/chat", null],
    ["/studio", "studio"],
    [`/${owner.username}`, null],
  ] as const) {
    await expect(async () => {
      await push(page, url);
      await expect(page).toHaveURL(url, { timeout: 2_000 });
    }).toPass();
    await expectFrame(page, frame);
  }
  for (const url of ["/robots.txt", "/sitemap.xml", "/portfolios/examples/maya-chen/cv.pdf"])
    expect((await page.request.get(url)).status(), url).toBe(200);
});
