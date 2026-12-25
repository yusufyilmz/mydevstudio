import { randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import { type APIRequestContext, type BrowserContext, expect, test } from "@playwright/test";
import sharp from "sharp";

import {
  fixtureServerUrl,
  test as fixtureTest,
  fixtureToken,
  type SeededOwner,
  signInAs,
} from "../../support/fixture-owners";
import { allowFixturePages } from "../../support/pageforge-audience";
import { saveFaqDesign } from "../../support/pageforge-design";

async function signIn(context: BrowserContext, id: string) {
  const expires_at = Math.floor(Date.now() / 1000) + 3600;
  const token = `fixture.${Buffer.from(JSON.stringify({ exp: expires_at, sub: id })).toString("base64url")}.signature`;
  const session = {
    access_token: token,
    expires_at,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: "pageforge-fixture@example.test", id },
  };
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
    },
  ]);
}

test("Studio opens a private first page before a public handle is claimed", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  await signIn(context, `45454545-4545-4545-8545-45454545454${mobile ? "1" : "0"}`);
  await page.goto("/studio");
  await expect(page.getByRole("heading", { name: "Your sites" })).toBeVisible();
  await page.getByRole("link", { name: "Create a site" }).click();
  await expect(page.getByRole("heading", { name: "Site Builder" })).toBeVisible();
  await page.getByRole("link", { name: "Create a site from a page" }).click();
  await page.getByRole("textbox", { name: "Page title" }).fill("Studio fixture");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
  await page.getByRole("link", { name: "Back to Site Builder" }).click();
  await expect(page.getByText("Private draft", { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
  await expect(page.getByRole("group", { name: "Site tools" })).toBeVisible();
  const url = page.url();
  await page.getByRole("link", { name: "Review publication" }).click();
  await page.getByRole("link", { name: "Choose a public address before publishing" }).click();
  await expect(page).toHaveURL(`${url}#public-handle`);
  await expect(page.getByRole("button", { exact: true, name: "Settings" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.getByRole("textbox", { name: "Site handle" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto(`${url}?media=uploaded#images`);
  await expect(page.getByRole("button", { name: "Upload image" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { exact: true, name: "Create page" }).click();
  await page.getByRole("textbox", { name: "Page title" }).fill("About");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
});

function siteRpc(request: APIRequestContext, owner: SeededOwner) {
  return async (name: string, data: Record<string, unknown>) => {
    const response = await request.post(`${fixtureServerUrl}/rest/v1/rpc/${name}`, {
      data,
      headers: {
        authorization: `Bearer ${fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600)}`,
      },
    });
    expect(response.ok(), name).toBe(true);
    return response.json();
  };
}

fixtureTest(
  "compares site themes, cancels and then saves one draft while refusing a stale tab",
  async ({ page, context, seedOwner }) => {
    await seedOwner("pageforge");
    await page.goto("/studio/sites/new");
    await page.getByRole("textbox", { name: "Page title" }).fill("Studio comparison");
    await page.getByRole("button", { name: "Create page" }).click();
    await page.getByRole("link", { name: "Back to Site Builder" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);

    async function compare(tab: typeof page) {
      await tab
        .getByRole("group", { name: "Site tools" })
        .getByRole("button", { name: "Theme" })
        .click();
      await tab.getByRole("button", { name: "Compare site themes" }).click();
      const dialog = tab.getByRole("dialog", { name: "Site themes" });
      await expect(dialog).toBeVisible();
      return (name: string) => dialog.getByRole("button", { exact: true, name });
    }

    const trial = await compare(page);
    await trial("Riviera").click();
    await trial("Cancel").click();
    await page.reload();
    const choose = await compare(page);
    await expect(choose("Riviera")).toHaveAttribute("aria-pressed", "false");
    const other = await context.newPage();
    await other.goto(page.url());
    const stale = await compare(other);
    await stale("Kiln").click();
    await choose("Canopy").click();
    await choose("Apply to draft").click();
    await expect(page.getByText("Site theme saved to draft.")).toBeVisible();
    await stale("Apply to draft").click();
    await expect(other.getByText(/The saved theme changed/)).toBeVisible();
    await expect(stale("Kiln")).toHaveAttribute("aria-pressed", "true");
    await other.close();
    await page.reload();
    const saved = await compare(page);
    await expect(saved("Canopy")).toHaveAttribute("aria-pressed", "true");
  },
);

fixtureTest(
  "interrupted section work resumes separately from the page and clears after save",
  async ({ page, seedOwner }) => {
    await seedOwner("pageforge");
    await page.goto("/studio/sites/new");
    const button = (name: string) => page.getByRole("button", { exact: true, name });
    const heading = page.getByRole("textbox", { exact: true, name: "Heading" });
    await page.getByRole("textbox", { name: "Page title" }).fill("Studio recovery");
    await button("Create page").click();
    await saveFaqDesign(page);
    await button("Edit section").click();
    await heading.fill("Accepted on page");
    await button("Done").click();
    await button("Edit section").click();
    await heading.fill("Unfinished section");
    page.once("dialog", (dialog) => dialog.accept());
    await page.reload();
    await button("Resume editing").click();
    await expect(heading).toHaveValue("Unfinished section");
    await button("Cancel").click();
    await expect(page.getByRole("heading", { name: "Accepted on page" })).toBeVisible();
    await button("Save design").click();
    await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
    await page.reload();
    await expect(button("Edit section")).toBeEnabled();
    await expect(button("Resume editing")).toHaveCount(0);
  },
);

fixtureTest(
  "concurrent section edits require comparing drafts and a second save",
  async ({ page, context, seedOwner }) => {
    await seedOwner("pageforge");
    await page.goto("/studio/sites/new");
    await page.getByRole("textbox", { name: "Page title" }).fill("Bookings");
    await page.getByRole("button", { name: "Create page" }).click();
    await saveFaqDesign(page);
    const editor = page.url();
    const other = await context.newPage();
    await other.goto(editor);
    async function edit(tab: typeof page, title: string) {
      await tab.getByRole("button", { exact: true, name: "Edit section" }).click();
      await tab.getByRole("textbox", { exact: true, name: "Heading" }).fill(title);
      await tab.getByRole("button", { exact: true, name: "Done" }).click();
    }
    await edit(other, "Second tab draft");
    await edit(page, "First saved change");
    await page.getByRole("button", { name: "Save design" }).click();
    await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
    await other.getByRole("button", { name: "Save design" }).click();
    const dialog = other.getByRole("dialog", { name: "Review save conflict" });
    await expect(dialog).toContainText("First saved change");
    await expect(dialog).toContainText("Second tab draft");
    await dialog.getByRole("button", { name: "Keep my changes for review" }).click();
    await page.goto(`${editor}/preview`);
    await expect(page.getByRole("heading", { name: "First saved change" })).toBeVisible();
    await other.getByRole("button", { name: "Save design" }).click();
    await expect(other.getByText("All changes saved", { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: "Second tab draft" })).toBeVisible();
    await other.close();
  },
);

fixtureTest(
  "four section presets survive two pages, owner preview and publication",
  async ({ page, request, seedOwner }, info) => {
    fixtureTest.setTimeout(100_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const rpc = siteRpc(request, await seedOwner("pageforge"));
    const handle = `dining-${randomUUID().slice(0, 8)}`;
    const button = (name: string) => page.getByRole("button", { exact: true, name });
    const field = (name: string) => page.getByRole("textbox", { exact: true, name });
    const heading = (name: string) => page.getByRole("heading", { exact: true, name });
    const tool = (name: string) =>
      page.getByRole("group", { name: "Page tools" }).getByRole("button", { exact: true, name });
    await page.goto("/studio/sites");
    await page.getByLabel("Site name").fill("Orchard");
    await page.getByLabel("Site handle").fill(handle);
    await button("Create site").click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    const site = page.url();
    const target = { target_site: site.split("/").at(-1) };
    const png = await sharp({
      create: { background: "#324e46", channels: 3, height: 48, width: 64 },
    })
      .png()
      .toBuffer();
    const asset = await rpc("pageforge_upload_asset", {
      ...target,
      asset_label: "Garden",
      png_base64: png.toString("base64"),
    });
    await rpc("pageforge_set_asset_approval", { ...target, approved: true, target_asset: asset });
    const createPage = async (title: string) => {
      await page.goto(site);
      await button("Add").click();
      await page.getByText("Create a page with a custom URL").click();
      await field("Page name").fill(title);
      await field("Page slug").fill(title.toLowerCase());
      await button("Create page").click();
      await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
      return page.url();
    };
    const save = async () => {
      await button("Save design").click();
      await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
    };
    const read = async (url: string) =>
      (
        await rpc("pageforge_read_builder_record", {
          ...target,
          record_kind: "page",
          target_id: url.split("/").at(-1),
        })
      ).record.page.sections;
    const home = await createPage("Home");
    await tool("Add").click();
    await button("Add services").click();
    await field("Heading").fill("Dinner at the orchard");
    await page.getByText("Links and actions", { exact: true }).click();
    await field("Action label").first().fill("Request a table");
    await button("3 · Private dining").press("Enter");
    await field("Title").fill("Garden table");
    await button("Duplicate block").press("Enter");
    await button("Undo").press("Enter");
    await expect(field("Title")).toHaveValue("Garden table");
    await button("Done").press("Enter");
    await expect(button("Edit section")).toBeFocused();
    await tool("Add").click();
    await button("Add FAQ").click();
    await button("1 · faq").click();
    await button("Add question").click();
    await field("Question").last().fill("Can we sit outside?");
    await field("Answer").last().fill("Yes, in the garden.");
    await button("Done").click();
    await save();
    const before = await read(home);
    expect(before).toMatchObject([
      { document: { preset: { key: "services" } } },
      { document: { preset: { key: "faq" } } },
    ]);
    await page.reload();
    await expect(heading("Garden table")).toBeVisible();
    await expect(page.getByText("Request a table", { exact: true })).toBeVisible();
    await page.goto(`${home}/preview`);
    await page.getByText("Can we sit outside?", { exact: true }).click();
    await expect(page.getByText("Yes, in the garden.")).toBeVisible();

    const journal = await createPage("Journal");
    await tool("Add").click();
    await button("Add gallery").click();
    await field("Heading").fill("The garden");
    await button("1 · gallery").click();
    await field("Caption").first().fill("Orchard gate");
    await button("Done").click();
    await tool("Catalog").click();
    await button("Mixed").click();
    await button("Add Mixed section").click();
    await field("Heading").fill("From the kitchen");
    await field("Footer").fill("Come by on Friday.");
    await button("Done").click();
    await save();
    const saved = await read(journal);
    expect(saved).toMatchObject([
      { document: { preset: { key: "gallery" } } },
      { document: { preset: { key: "mixed" } } },
    ]);
    await page.reload();
    await expect(heading("From the kitchen")).toBeVisible();
    await page.goto(`${journal}/preview`);
    await expect(page.getByText("Orchard gate", { exact: true })).toBeVisible();
    await expect(page.getByText("Come by on Friday.")).toBeVisible();
    await expect(heading("Garden table")).toHaveCount(0);
    await page.goto(journal);
    await page.getByRole("link", { name: "Review & publish" }).click();
    await allowFixturePages(page);
    await button("Publish reviewed draft").click();
    await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
    await page.goto(home);
    await button("Edit section").first().click();
    await field("Heading").fill("Unpublished changes");
    await button("Done").click();
    await save();
    const changed = await read(home);
    before[0].document.header.title = "Unpublished changes";
    expect(changed).toEqual(before);
    expect(await read(journal)).toEqual(saved);

    await page.goto(site);
    await button("Page options for Journal").click();
    await page.getByText("Rename", { exact: true }).click();
    const rename = page.getByRole("form", { name: "Rename page" });
    await rename.getByRole("textbox", { name: "Page name" }).fill("Field notes");
    await rename.getByRole("textbox", { name: "Page slug" }).fill("field-notes");
    await button("Save name and slug").click();
    await page.getByRole("link", { exact: true, name: "Field notes" }).click();
    await expect(page).toHaveURL(journal);
    await expect(heading("Page design · Field notes")).toBeVisible();
    await button("Edit section").last().click();
    await expect(field("Heading")).toHaveValue("From the kitchen");
    await expect(field("Footer")).toHaveValue("Come by on Friday.");
    await button("Done").click();
    await expect(button("Edit section").last()).toBeFocused();
    expect(await read(journal)).toEqual(saved);
    expect(await read(home)).toEqual(changed);

    const live = await request.get(`/${handle}`);
    await expect(live).toBeOK();
    const html = await live.text();
    expect(html).toContain("Dinner at the orchard");
    expect(html).toContain("Can we sit outside?");
    expect(html).not.toContain("Unpublished changes");
    expect((await request.get(`/${handle}/field-notes`)).status()).toBe(404);
    await page.goto(`/${handle}/journal`);
    await expect(heading("From the kitchen")).toBeVisible();
    await expect(page.getByText("Orchard gate", { exact: true })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    await info.attach("Journal release", {
      body: await page.screenshot(),
      contentType: "image/png",
    });
  },
);

fixtureTest(
  "media and journal bindings survive a confirmed transfer between owners",
  async ({ page, request, seedOwner }) => {
    const original = siteRpc(request, await seedOwner("pageforge"));
    await page.goto("/studio/sites/new");
    await page.getByRole("textbox", { name: "Page title" }).fill("Home");
    await page.getByRole("button", { name: "Create page" }).click();
    await page.getByRole("link", { name: "Back to Site Builder" }).click();
    await page.getByRole("link", { exact: true, name: "Create page" }).click();
    await page.getByRole("textbox", { name: "Page title" }).fill("Gallery");
    await page.getByRole("button", { name: "Create page" }).click();
    await saveFaqDesign(page);
    const [, site, id] = page.url().match(/sites\/([a-f0-9-]+)\/pages\/([a-f0-9-]+)/) ?? [];
    if (!id || !site) throw new Error("Missing editor URL");
    const target = { target_site: site };
    const source = await original("pageforge_read_builder_record", {
      ...target,
      record_kind: "page",
      target_id: id,
    });
    // Exercise multipart submission above 1 MB with an actual, decodable test image.
    const png = (
      await sharp(randomBytes(960 * 960), { raw: { channels: 1, height: 960, width: 960 } })
        .toColourspace("b-w")
        .png()
        .toBuffer()
    ).toString("base64");
    const assetId = await original("pageforge_upload_asset", {
      ...target,
      asset_label: "Shore",
      png_base64: png,
    });
    await original("pageforge_set_asset_approval", {
      ...target,
      approved: true,
      target_asset: assetId,
    });
    const archived = await original("manage_site_page", {
      ...target,
      operation: "create",
      page_slug: "old-gallery",
      page_title: "Old gallery",
    });
    const collection = { ...target, collection_slug: "journal", expected_revision: 0 };
    await original("pageforge_write_collection", {
      ...collection,
      entry_slug: "",
      input: { kind: "post", pageIds: [id, archived], title: "Travel journal" },
    });
    await original("pageforge_write_collection", {
      ...collection,
      entry_slug: "coast",
      input: {
        body: "Private travel notes",
        status: "draft",
        summary: "Trip",
        tags: [],
        title: "Day by the sea",
      },
    });
    await original("manage_site_page", { ...target, operation: "archive", target_page: archived });
    const design = source.record.page;
    design.document.groups[0].backgroundAssetId = assetId;
    design.sections[0].document.content.push({
      binding: { collection: "journal", entry: "coast", field: "title", kind: "post" },
      body: "Fallback",
      id: randomUUID(),
      kind: "text",
    });
    await original("pageforge_save_builder_record", {
      ...target,
      base_page_revision: source.basePageRevision,
      expected_revision: source.revision,
      payload: source.record,
      target_id: id,
    });
    await page.goto(`/studio/sites/${site}`);
    await page
      .getByRole("group", { name: "Site tools" })
      .getByRole("button", { exact: true, name: "More" })
      .click();
    await page.getByRole("checkbox", { name: /Include authored text/ }).check();
    const pending = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download with content" }).click();
    const file = await pending;
    const buffer = await readFile(await file.path());
    expect(buffer.byteLength).toBeGreaterThan(1024 * 1024);
    expect(JSON.parse(buffer.toString()).version).toBe(3);
    const [sourceJournal] = await original("pageforge_collection_drafts", target);
    expect(sourceJournal.pageIds).toContain(archived);
    const second = siteRpc(request, await seedOwner("chat"));
    await page.goto("/studio/sites/import");
    await page
      .getByLabel("JSON file")
      .setInputFiles({ buffer, mimeType: "application/json", name: file.suggestedFilename() });
    await page.getByRole("button", { name: "Review file" }).click();
    await expect(page.getByText("Shore", { exact: true })).toBeVisible();
    await page
      .getByText(/Travel journal/)
      .first()
      .click();
    await expect(page.getByText(/Day by the sea.*draft/i)).toBeVisible();
    const handle = `gallery-${randomUUID().slice(0, 8)}`;
    await page.getByLabel("Site handle").fill(handle);
    await page.getByLabel("Copy the reviewed content").check();
    await page.getByRole("button", { name: "Create reviewed draft" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    const copy = { target_site: page.url().split("/").at(-1) };
    const [image] = await second("pageforge_list_assets", copy);
    expect(image).toMatchObject({ label: "Shore", status: "pending" });
    expect(image.id).not.toBe(assetId);
    const [journal] = await second("pageforge_collection_drafts", copy);
    expect(journal.entries).toMatchObject([{ body: "Private travel notes", status: "draft" }]);
    expect(journal.pageIds).toHaveLength(1);
    expect(journal.pageIds[0]).not.toBe(id);
    const saved = await second("pageforge_read_builder_record", {
      ...copy,
      record_kind: "page",
      target_id: journal.pageIds[0],
    });
    expect(saved.record.page.document.groups[0].backgroundAssetId).toBe(image.id);
    expect(saved.record.page.sections[0].document.content.at(-1).binding.entry).toBe("coast");
    expect(await original("pageforge_list_assets", copy)).toEqual([]);
    expect(await original("pageforge_collection_drafts", copy)).toEqual([]);
    // Continue on the imported secondary page. The companion must write to the
    // active design without replacing the restored media and collection links.
    await page.goto("/studio/chat");
    const command = async (message: string, button = "Apply change") => {
      await page.getByRole("textbox", { name: "Your message" }).fill(message);
      await page.getByRole("button", { exact: true, name: "Send message" }).click();
      const confirmation = page.getByRole("button", { exact: true, name: button });
      await confirmation.click();
      await expect(confirmation).toHaveCount(0);
    };
    const scope = `${handle}/gallery`;
    const current = () =>
      second("pageforge_read_builder_record", {
        ...copy,
        record_kind: "page",
        target_id: journal.pageIds[0],
      });
    await command(`Update section ${scope} #1 to Travel`);
    await expect
      .poll(async () => (await current()).record.page.sections[0].document.header?.title)
      .toBe("Travel");
    await command(`Add section ${scope} titled Notes`);
    await expect.poll(async () => (await current()).record.page.sections.length).toBe(2);
    await command(`Delete section ${scope} #2`, "Cancel");
    expect((await current()).record.page.sections).toHaveLength(2);
    await command(`Delete section ${scope} #2`, "Confirm deletion");
    await expect.poll(async () => (await current()).record.page.sections.length).toBe(1);
    await command(`Rename page ${scope} to Travel log`);
    await expect.poll(async () => (await current()).record.page.document.title).toBe("Travel log");
    const edited = (await current()).record.page;
    expect(edited.document.groups[0].backgroundAssetId).toBe(image.id);
    expect(edited.sections[0].document.content.at(-1).binding.entry).toBe("coast");
    expect((await request.get(`/${handle}/gallery`)).status()).toBe(404);
  },
);

fixtureTest(
  "a second page design survives export, review and private import",
  async ({ page, seedOwner }) => {
    await seedOwner("pageforge");
    await page.goto("/studio/sites/new");
    await page.getByRole("textbox", { name: "Page title" }).fill("Home");
    await page.getByRole("button", { name: "Create page" }).click();
    await page.getByRole("link", { name: "Back to Site Builder" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    const site = page.url();
    await page.getByRole("link", { exact: true, name: "Create page" }).click();
    await page.getByRole("textbox", { name: "Page title" }).fill("About");
    await page.getByRole("button", { name: "Create page" }).click();
    await saveFaqDesign(page);

    for (const method of ["GET", "POST"]) {
      await page.goto(site);
      await page
        .getByRole("group", { name: "Site tools" })
        .getByRole("button", { exact: true, name: "More" })
        .click();
      if (method === "POST")
        await page.getByRole("checkbox", { name: /Include authored text/ }).check();
      const download = page.waitForEvent("download");
      if (method === "POST")
        await page.getByRole("button", { name: "Download with content" }).click();
      else await page.getByRole("link", { name: "Download configuration" }).click();
      const file = await download;
      const path = await file.path();
      const data = await readFile(path, "utf8");
      expect(data.includes("Can we book a private room?")).toBe(method === "POST");
      expect(JSON.parse(data).version).toBe(2);
      if (method === "POST") {
        await seedOwner("pageforge");
        await page.goto("/studio/sites/import");
        await page.getByLabel("JSON file").setInputFiles({
          buffer: Buffer.from(data),
          mimeType: "application/json",
          name: file.suggestedFilename(),
        });
        await page.getByRole("button", { name: "Review file" }).click();
        await expect(page.getByText(/Review content and links/).first()).toBeAttached();
        await page.getByLabel("Site handle").fill(`copied-${randomUUID().slice(0, 8)}`);
        await page.getByLabel("Copy the reviewed content").check();
        await page.getByRole("button", { name: "Create reviewed draft" }).click();
        await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
        await page.getByRole("link", { name: /About/ }).first().click();
        await expect(page.getByText("Can we book a private room?").first()).toBeVisible();
      }
    }
  },
);

test("a newer saved design cannot be overwritten by opening the original builder", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  await signIn(context, `f9000000-0000-4000-8000-00000000000${mobile ? "1" : "0"}`);
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Future version");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
  const design = page.url();
  const heading = page.getByRole("heading", { name: "Studio can’t open this draft" });
  await expect(heading).toBeVisible();
  for (const suffix of ["?builder=original", "/preview"]) {
    await page.goto(design + suffix);
    await expect(heading).toBeVisible();
    await expect(page.getByRole("button", { name: /save/i })).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText("future-only-field");
    await page.getByRole("link", { name: "Try again" }).click();
    await expect(page).toHaveURL(design + (suffix === "/preview" ? suffix : ""));
    await expect(heading).toBeVisible();
  }
  await page.getByRole("main").getByRole("link", { name: "All sites" }).click();
  await expect(page).toHaveURL(/\/studio\/sites$/);
});

test("a saved FAQ keeps its questions and keyboard navigation after changing layout", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  await signIn(context, `f8000000-0000-4000-8000-00000000000${mobile ? "1" : "0"}`);
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Reservations");
  await page.getByRole("button", { name: "Create page" }).click();
  const tools = page.getByRole("group", { name: "Page tools" });
  await tools.getByRole("button", { exact: true, name: "Add" }).click();
  await page.getByRole("button", { exact: true, name: "Add FAQ" }).click();
  await page.getByRole("button", { name: /1 · faq/i }).click();
  await page.getByRole("textbox", { name: "Answer" }).first().fill("Please call us before noon.");
  await page.getByRole("combobox", { name: "FAQ layout" }).click();
  await page.getByRole("option", { name: "Tabs" }).click();
  await page.getByRole("button", { exact: true, name: "Done" }).click();
  await page.getByRole("button", { name: "Save design" }).click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  const design = page.url();
  for (const url of [design, `${design}/preview`]) {
    await page.goto(url);
    const first = page.getByRole("tab", { name: "Can we book a private room?" });
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Please call us before noon.")).toBeVisible();
    await first.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Are there vegetarian menus?" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      page.getByText("Yes, please mention dietary preferences when booking."),
    ).toBeVisible();
  }
});

fixtureTest(
  "a blank site publishes two isolated pages and withdraws both public routes",
  async ({ page, context, browser, seedOwner }, info) => {
    // Three browser contexts cover both editors, a site theme save, two releases and a restore.
    fixtureTest.slow();
    const mobile = info.project.name.startsWith("mobile");
    // Each repeat needs a new site allowance as well as a fresh public handle.
    await seedOwner("pageforge");
    const other = await seedOwner("pageforge", { signIn: false });
    const handle = `fixture-${randomUUID().slice(0, 8)}`;
    const visitor = await browser.newContext({
      baseURL: "http://localhost:3100",
      viewport: page.viewportSize(),
    });
    const foreign = await browser.newContext({ baseURL: "http://localhost:3100" });
    try {
      await signInAs(foreign, other);
      await page.goto("/studio/sites");
      await page.getByLabel("Site name").fill("Fixture Studio");
      await page.getByLabel("Site handle").fill(handle);
      await page.getByRole("button", { exact: true, name: "Create site" }).click();
      await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
      const site = page.url();
      await page.getByRole("button", { exact: true, name: "Add" }).click();
      await page.getByText("Create a page with a custom URL").click();
      await page.getByRole("textbox", { name: "Page name" }).fill("Home");
      await page.getByRole("textbox", { name: "Page slug" }).fill("home");
      await page.getByRole("button", { name: "Create page" }).click();
      await page.getByRole("link", { name: "Return to original editor" }).click();
      await page.getByRole("combobox", { name: "Section type" }).click();
      await page.getByRole("option", { exact: true, name: "Hero" }).click();
      await page.getByRole("button", { name: "Add section" }).click();
      await expect(page.getByRole("button", { exact: true, name: "Hero" })).toBeFocused();
      await page.getByRole("textbox", { name: "Heading" }).fill("Original hero");
      await page.getByRole("button", { name: "Apply section changes" }).click();

      await page.getByRole("button", { name: "Phone" }).click();
      await expect(page.getByRole("button", { name: "Phone" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await page.getByRole("button", { name: "Save page" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("All changes saved");
      const homeEditor = page.url();
      const preview = await page
        .getByRole("link", { name: "Open saved preview" })
        .getAttribute("href");
      if (!preview) throw new Error("The owner preview link is missing");
      const savedPreview = await context.newPage();
      await savedPreview.goto(preview);
      await expect(savedPreview.getByRole("heading", { name: "Original hero" })).toBeVisible();
      await page.reload();
      await expect(page.getByRole("heading", { name: "Original hero" })).toBeVisible();
      expect((await foreign.request.get(preview)).status()).toBe(404);

      await page.goto(site);
      await page.getByRole("button", { exact: true, name: "Add" }).click();
      await page.getByText("Create a page with a custom URL").click();
      await page.getByRole("textbox", { name: "Page name" }).fill("About");
      await page.getByRole("textbox", { name: "Page slug" }).fill("about");
      await page.getByRole("button", { name: "Create page" }).click();
      await page.getByRole("link", { name: "Return to original editor" }).click();
      await page.getByText("Split", { exact: true }).click();
      await expect(page.getByRole("radio", { name: "Split" })).toBeChecked();
      await page.getByRole("button", { name: "Add section" }).click();
      await page.getByLabel("Region for Text").click();
      await page.getByRole("option", { exact: true, name: "aside" }).click();
      await page.getByRole("textbox", { name: "Heading" }).fill("Meet our team");
      await page.getByRole("button", { name: "Apply section changes" }).click();
      await page.getByRole("button", { name: "Save page" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("All changes saved");
      await page.goto(site);
      const canvas = page.getByRole("region", { name: "Page canvas" });
      for (const [title, own, otherPage] of [
        ["About", "Meet our team", "Original hero"],
        ["Home", "Original hero", "Meet our team"],
      ] as const) {
        await page.getByRole("link", { exact: true, name: title }).press("Enter");
        await expect(page.getByRole("heading", { name: `Page design · ${title}` })).toBeVisible();
        await expect(canvas.getByRole("heading", { name: own })).toBeVisible();
        await expect(canvas.getByText(otherPage)).toHaveCount(0);
        await page.getByRole("link", { name: "Back to Site Builder" }).press("Enter");
      }
      expect((await visitor.request.get(`/${handle}`)).status()).toBe(404);
      expect((await visitor.request.get(`/${handle}/about`)).status()).toBe(404);
      await page.getByRole("link", { name: "Review publication" }).click();
      await allowFixturePages(page);
      await page.getByRole("button", { name: "Publish reviewed draft" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
      const guest = await visitor.newPage();
      await guest.goto(`/${handle}`);
      await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
      await expect(guest.getByText("Meet our team")).toHaveCount(0);
      await guest.goto(`/${handle}/about`);
      const aside = guest.getByRole("complementary", { name: "Related content" });
      await expect(aside.getByRole("heading", { name: "Meet our team" })).toBeVisible();
      await expect(guest.getByText("Original hero")).toHaveCount(0);

      const stale = await context.newPage();
      await stale.goto(homeEditor);
      await expect(stale.getByRole("textbox", { name: "Heading" })).toHaveValue("Original hero");
      await page.goto(homeEditor);
      await page.getByRole("textbox", { name: "Heading" }).fill("Private replacement");
      await page.getByRole("button", { name: "Apply section changes" }).click();
      await page.getByRole("button", { name: "Save page" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("All changes saved");
      await stale.getByRole("textbox", { name: "Heading" }).fill("Stale editor text");
      await stale.getByRole("button", { name: "Apply section changes" }).click();
      await stale.getByRole("button", { name: "Save page" }).click();
      await expect(stale.getByRole("main").getByRole("status")).toContainText("A newer revision");
      await expect(stale.getByRole("textbox", { name: "Heading" })).toHaveValue(
        "Stale editor text",
      );
      await savedPreview.reload();
      await expect(
        savedPreview.getByRole("heading", { name: "Private replacement" }),
      ).toBeVisible();
      await expect(savedPreview.getByText("Stale editor text")).toHaveCount(0);
      await savedPreview.close();
      await stale.close();

      await guest.goto(`/${handle}`);
      await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
      await expect(guest.getByText("Private replacement")).toHaveCount(0);
      await page.goto(site);
      const siteTools = page.getByRole("group", { name: "Site tools" });
      await siteTools.getByRole("button", { exact: true, name: "Font" }).click();
      await page.getByRole("button", { name: "Font: Editorial Serif" }).click();
      const siteFont = '[data-font="serif"]';
      await expect(
        page.getByTitle("Saved draft of Home").contentFrame().locator(siteFont).first(),
      ).toBeVisible();
      await Promise.all([
        page.waitForResponse(
          (response) =>
            response.request().method() === "POST" && response.url().includes("/studio/sites/"),
        ),
        page.getByRole("button", { name: "Save site settings" }).click(),
      ]);
      await page.goto(site);
      await expect(
        page.getByTitle("Saved draft of Home").contentFrame().locator(siteFont).first(),
      ).toBeVisible();
      await page.getByRole("link", { exact: true, name: "Home" }).click();
      await expect(page.getByRole("heading", { name: /Page design · Home/ })).toBeVisible();
      const width = await canvas.evaluate((el) => el.clientWidth);
      const tools = page.getByRole("group", { name: "Page tools" });
      const position = await tools.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return { bottom: innerHeight - rect.bottom, right: innerWidth - rect.right };
      });
      expect(mobile ? position.bottom : position.right).toBeLessThan(24);
      await tools.getByRole("button", { exact: true, name: "Font" }).click();
      const resetFont = page.getByRole("button", { name: "Reset Font to inherited value" });
      const inheritedFont = page.getByRole("button", {
        name: "Font: Editorial Serif",
        pressed: true,
      });
      await expect(inheritedFont).toBeVisible();
      await expect(resetFont).toBeDisabled();
      await page.getByRole("button", { name: "Font: Monospace" }).click();
      await resetFont.click();
      await expect(inheritedFont).toBeVisible();
      const add = tools.getByRole("button", { exact: true, name: "Add" });
      await add.click();
      await expect(add).toHaveAttribute("aria-expanded", "true");
      expect(await canvas.evaluate((el) => el.clientWidth)).toBe(width);
      await page.getByRole("heading", { name: "Page design · Home" }).click();
      await expect(add).toHaveAttribute("aria-expanded", "false");
      await tools.getByRole("button", { name: "Catalog" }).click();
      await page.getByRole("button", { exact: true, name: "Services" }).click();
      await page.getByRole("button", { name: "Add Services section" }).click();
      await expect(page.getByRole("group", { name: "Section tools" })).toBeVisible();
      expect(await canvas.evaluate((el) => el.clientWidth)).toBe(width);
      await page.getByRole("textbox", { exact: true, name: "Heading" }).fill("Dinner reservations");
      const sectionTools = page.getByRole("group", { name: "Section tools" });
      await sectionTools.getByRole("button", { name: "Catalog" }).click();
      await page.getByRole("button", { exact: true, name: "Profile" }).click();
      await page.getByRole("button", { name: "Add Profile blocks" }).click();
      await expect(canvas.getByText("Mira Sato")).toBeVisible();
      await sectionTools.getByRole("button", { exact: true, name: "Font" }).click();
      await page.getByRole("button", { name: "Weight: Semibold" }).click();
      await page.getByRole("button", { name: "Font: Monospace" }).click();
      await resetFont.click();
      await expect(inheritedFont).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Weight: Semibold", pressed: true }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      const blockSize = canvas.getByRole("separator", { name: "Resize block height" }).first();
      await blockSize.press("ArrowDown");
      await expect(blockSize).toHaveAttribute("aria-valuetext", /^\d+px$/);
      const blockHeight = await blockSize.getAttribute("aria-valuetext");
      if (!mobile) {
        const split = canvas.getByRole("separator", { name: "Resize block columns" });
        await split.press("ArrowRight");
        await expect(split).toHaveAttribute("aria-valuenow", "55");
      }
      await page.getByRole("button", { exact: true, name: "Done" }).click();
      const lastRow = canvas.getByRole("separator", { name: "Resize row height" }).last();
      await lastRow.press("ArrowDown");
      await expect(lastRow).toHaveAttribute("aria-valuetext", /^\d+px$/);
      const rowHeight = await lastRow.getAttribute("aria-valuetext");
      await page.getByRole("button", { name: "Save design" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("All changes saved");
      await page.getByRole("link", { name: "Back to Site Builder" }).click();
      const thumbnail = page.getByTitle("Saved draft of Home");
      await expect(
        thumbnail.contentFrame().getByRole("heading", { name: "Dinner reservations" }),
      ).toBeVisible();
      await page
        .getByRole("listitem")
        .filter({ has: thumbnail })
        .click({ position: { x: 80, y: 70 } });
      await expect(page.getByRole("heading", { name: "Dinner reservations" })).toBeVisible();
      await expect(lastRow).toHaveAttribute("aria-valuetext", rowHeight ?? "");
      await page.getByRole("heading", { name: "Dinner reservations" }).click();
      await expect(canvas.locator('[data-weight="semibold"]').first()).toBeVisible();
      await expect(blockSize).toHaveAttribute("aria-valuetext", blockHeight ?? "");
      await info.attach("Home in Page Builder", {
        body: await page.screenshot({ animations: "disabled" }),
        contentType: "image/png",
      });
      if (!mobile)
        await expect(
          canvas.getByRole("separator", { name: "Resize block columns" }),
        ).toHaveAttribute("aria-valuenow", "55");
      await page.goto(preview);
      await expect(page.getByRole("heading", { name: "Dinner reservations" })).toBeVisible();
      await expect(page.getByRole("separator", { name: /Resize/ })).toHaveCount(0);
      await expect(page.getByText("Make it an occasion").locator("..")).toHaveCSS(
        "min-height",
        blockHeight ?? "",
      );
      expect((await foreign.request.get(preview)).status()).toBe(404);
      await guest.reload();
      await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
      await expect(guest.getByText("Dinner reservations")).toHaveCount(0);
      await page.goto(homeEditor);
      await page.getByRole("link", { name: "Review & publish" }).click();
      await allowFixturePages(page);
      await page.getByRole("button", { name: "Publish reviewed draft" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
      await guest.reload();
      await expect(guest.getByRole("heading", { name: "Dinner reservations" })).toBeVisible();
      await expect(
        guest.getByRole("heading", { exact: true, name: "Private dining" }),
      ).toBeVisible();
      await expect(guest.locator(siteFont).first()).toBeVisible();
      await expect(guest.locator('[data-weight="semibold"]').first()).toBeVisible();
      await expect(guest.getByText("Mira Sato")).toBeVisible();
      await info.attach("Home after publication", {
        body: await guest.screenshot({ animations: "disabled" }),
        contentType: "image/png",
      });
      await guest.goto(`/${handle}/about`);
      await expect(aside.getByRole("heading", { name: "Meet our team" })).toBeVisible();
      await expect(guest.getByText("Dinner reservations")).toHaveCount(0);
      await page.getByRole("button", { name: /Restore release/ }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("live again");
      await guest.goto(`/${handle}`);
      await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
      await expect(guest.getByText("Dinner reservations")).toHaveCount(0);
      await page.getByRole("button", { name: "Withdraw live site" }).click();
      await expect(page.getByRole("main").getByRole("status")).toContainText("withdrawn");
      expect((await visitor.request.get(`/${handle}`)).status()).toBe(404);
      expect((await visitor.request.get(`/${handle}/about`)).status()).toBe(404);
      expect((await guest.goto("/yusufyilmz"))?.status()).toBe(200);
      await expect(guest).toHaveURL("/yusufyilmz");
      await expect(guest.getByRole("heading", { level: 1 })).toContainText("Yusuf");
      const cv = await visitor.request.get("/yusufyilmz/cv.pdf", { maxRedirects: 0 });
      expect(cv.status()).toBe(200);
      expect(cv.headers()["content-type"]).toContain("application/pdf");
      expect((await cv.body()).subarray(0, 5).toString()).toBe("%PDF-");
    } finally {
      await visitor.close();
      await foreign.close();
    }
  },
);

const pilots = [
  { account: "62626262-6262-4262-8262-62626262626", heading: "Alex Rivera", key: "portfolio" },
  { account: "83838383-8383-4383-8383-83838383838", heading: "Fieldwork", key: "product-launch" },
  {
    account: "87878787-8787-4787-8787-87878787878",
    heading: "Along the coast",
    key: "photo-gallery",
  },
  {
    account: "67676767-6767-4767-8767-67676767676",
    heading: "Olive & Ember",
    key: "restaurant-menu",
  },
];

const expansion = [
  {
    account: "f1000000-0000-4000-8000-00000000000",
    action: "Explore programs",
    heading: "Northline Training",
    key: "trainer",
    slug: "programs",
    state: "Availability to confirm",
    target: "Open sample consultation",
  },
  {
    account: "f2000000-0000-4000-8000-00000000000",
    action: "Browse the archive",
    heading: "Harbour City Supporters",
    key: "fan-page",
    slug: "archive",
    state: "No photos yet",
    target: "Open sample fan community",
  },
  {
    account: "f3000000-0000-4000-8000-00000000000",
    action: "Browse the collection",
    heading: "Cove Objects",
    key: "showroom",
    slug: "collections",
    state: "Oak tray · sold",
    target: "Open sample product inquiry",
  },
  {
    account: "f4000000-0000-4000-8000-00000000000",
    action: "View properties",
    heading: "Kıyı Emlak",
    key: "emlakci",
    slug: "listings",
    state: "No active viewings",
    target: "Open sample viewing request",
  },
  {
    account: "f5000000-0000-4000-8000-00000000000",
    action: "See services",
    heading: "Gather Studio",
    key: "service-event",
    slug: "services",
    state: "No dates listed",
    target: "Open sample availability inquiry",
  },
] as const;

// PageForge tests cover every starter in packages/pageforge/src/catalog/templates.
// The browser journey uses one pilot and one expansion starter.
for (const starter of [...pilots.slice(0, 1), ...expansion.slice(0, 1)]) {
  test(`owner applies and publishes the ${starter.key} starter`, async ({
    page,
    context,
    browser,
  }, info) => {
    const mobile = info.project.name.startsWith("mobile");
    await signIn(context, `${starter.account}${mobile ? "1" : "0"}`);
    const handle = `pilot-${randomUUID().slice(0, 8)}`;
    await page.goto(`/studio/sites/templates?starter=${starter.key}`);
    await expect(page.getByRole("heading", { name: starter.heading })).toBeVisible();
    await page.getByLabel("Site name").fill("Pilot fixture");
    await page.getByLabel("Site handle").fill(handle);
    await page.getByRole("button", { name: "Create site and manage pages" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    await page.getByRole("link", { name: "Review publication" }).click();
    await allowFixturePages(page);
    await expect(
      page.getByRole("paragraph").filter({ hasText: "Unedited starter content" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Publish reviewed draft" }).click();
    await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
    const visitor = await browser.newContext({
      baseURL: "http://localhost:3100",
      viewport: page.viewportSize(),
    });
    try {
      const guest = await visitor.newPage();
      await guest.goto(`/${handle}`);
      await expect(guest.getByRole("heading", { name: starter.heading })).toBeVisible();
      if ("action" in starter) {
        const action = guest.getByRole("link", { name: starter.action });
        await action.focus();
        await guest.keyboard.press("Enter");
        await expect(guest).toHaveURL(new RegExp(`/${handle}/${starter.slug}$`));
        await expect(guest.getByRole("heading", { name: starter.state })).toBeVisible();
        await expect(guest.getByRole("link", { name: starter.target })).toHaveAttribute(
          "href",
          /^https:\/\/example\.com\//,
        );
      }
      if (starter.key === "restaurant-menu") {
        await guest.getByRole("link", { name: "View the menu" }).click();
        await expect(guest).toHaveURL(new RegExp(`/${handle}/menu$`));
        await expect(guest.getByText("€0.00")).toBeVisible();
        await expect(guest.getByText("Ask for price")).toBeVisible();
      }
    } finally {
      await visitor.close();
    }
  });
}

fixtureTest(
  "starter duplicate feedback keeps the configuration and accepts a corrected handle",
  async ({ page, browser, request, seedOwner }) => {
    const claimed = `starter-${randomUUID().slice(0, 8)}`;
    const other = await browser.newContext({ baseURL: "http://localhost:3100" });
    try {
      await signInAs(other, await seedOwner("pageforge", { signIn: false }));
      const existing = await other.newPage();
      await existing.goto("/studio/sites");
      await existing.getByLabel("Site name").fill("Existing fixture");
      await existing.getByLabel("Site handle").fill(claimed);
      await existing.getByRole("button", { exact: true, name: "Create site" }).click();
      await expect(existing).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);

      await seedOwner("pageforge");
      await page.goto("/studio/sites/templates?starter=studio-starter");
      await page.getByLabel("Site name").fill("Starter retry fixture");
      await page.getByLabel("Site handle").fill(claimed);
      await page.getByRole("checkbox", { exact: true, name: "Home" }).uncheck();
      await page.getByRole("combobox", { name: "Homepage" }).click();
      await page.getByRole("option", { exact: true, name: "About" }).click();
      await page.getByRole("button", { name: "Create site and edit About" }).click();
      await expect(
        page.getByRole("alert").filter({ hasText: "That site handle is already taken" }),
      ).toBeVisible();
      await expect(page).toHaveURL(/\/studio\/sites\/templates\?starter=studio-starter$/);
      await expect(page.getByLabel("Site name")).toHaveValue("Starter retry fixture");
      await expect(page.getByLabel("Site handle")).toHaveValue(claimed);
      await expect(page.getByRole("checkbox", { exact: true, name: "Home" })).not.toBeChecked();
      await expect(page.getByRole("checkbox", { exact: true, name: "About" })).toBeChecked();
      await expect(page.getByRole("combobox", { name: "Homepage" })).toContainText("About");
      await page.getByLabel("Site handle").fill(`${claimed}-retry`);
      await page.getByRole("button", { name: "Create site and edit About" }).click();
      await expect(page.getByRole("heading", { name: "Page design · About" })).toBeVisible();
      await page.getByRole("link", { name: "Back to Site Builder" }).click();
      await expect(page.getByRole("heading", { name: "Starter retry fixture" })).toBeVisible();

      await page.getByRole("button", { exact: true, name: "More" }).click();
      await page.getByRole("link", { name: "App pages" }).click();
      await expect(page.getByRole("heading", { name: "App pages" })).toBeVisible();
      await expect(page.getByText("Coming soon", { exact: true })).toHaveCount(6);
      expect((await other.request.get(page.url())).status()).toBe(404);
      expect((await request.get(`/${claimed}-retry/about`)).status()).toBe(404);

      await page.goto("/studio/sites/templates?starter=studio-starter");
      await page.getByLabel("Site name").fill("Capacity retry fixture");
      await page.getByLabel("Site handle").fill(`${claimed}-capacity`);
      await page.getByRole("checkbox", { exact: true, name: "Home" }).uncheck();
      await page.getByRole("combobox", { name: "Homepage" }).click();
      await page.getByRole("option", { exact: true, name: "About" }).click();
      await page.getByRole("button", { name: "Create site and edit About" }).click();
      await expect(
        page.getByRole("alert").filter({ hasText: "Your plan limit has been reached" }),
      ).toBeVisible();
      await expect(page.getByLabel("Site name")).toHaveValue("Capacity retry fixture");
      await expect(page.getByLabel("Site handle")).toHaveValue(`${claimed}-capacity`);
      await expect(page.getByRole("checkbox", { exact: true, name: "Home" })).not.toBeChecked();
      await expect(page.getByRole("combobox", { name: "Homepage" })).toContainText("About");
    } finally {
      await other.close();
    }
  },
);

fixtureTest("SaaS Minimal opens its saved homepage directly", async ({ page, seedOwner }) => {
  await seedOwner("pageforge");
  await page.goto("/studio/sites/templates?starter=saas-minimal#apply-template");
  await page.getByLabel("Site name").fill("Invoice studio");
  await page.getByLabel("Site handle").fill(`invoice-${randomUUID().slice(0, 8)}`);
  await page.getByRole("button", { name: "Create site and edit Home" }).click();
  await expect(page.getByRole("heading", { name: "Page design · Home" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Invoices that chase themselves" })).toBeVisible();
  await page.getByRole("link", { name: "Back to Site Builder" }).click();
  await expect(page.getByRole("link", { exact: true, name: "Home" })).toBeVisible();
  await page.getByRole("button", { name: "Page options for Home" }).click();
  await page.getByText("Rename", { exact: true }).click();
  await expect(
    page.getByRole("form", { name: "Rename page" }).getByRole("textbox", { name: "Page name" }),
  ).toHaveValue("Home");
});
