import { renderToReadableStream } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  admin: vi.fn(),
  config: vi.fn(),
  list: vi.fn(),
  locale: vi.fn(),
}));
vi.mock("@internal/lib/services/managed-portfolios", () => ({
  requirePortfolioAdmin: mocks.admin,
}));
vi.mock("@/lib/boards/get-config", () => ({ trelloConfig: mocks.config }));
vi.mock("@/lib/i18n/get-interface-locale", () => ({ getInterfaceLocale: mocks.locale }));
vi.mock("@internal/trello/service", () => ({
  TrelloService: class {
    boardService = { getBoards: mocks.list };
  },
}));

import TrelloBoardsPage from "./page";

async function pageHtml() {
  const stream = await renderToReadableStream(await TrelloBoardsPage());
  await stream.allReady;
  return new Response(stream).text();
}
describe("Admin Trello directory", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.admin.mockResolvedValue({});
    mocks.config.mockReturnValue({});
    mocks.locale.mockResolvedValue("en");
  });
  it("refuses access before checking configuration or loading boards", async () => {
    mocks.admin.mockRejectedValue(new Error("Forbidden"));
    await expect(TrelloBoardsPage()).rejects.toMatchObject({
      digest: expect.stringContaining("404"),
    });
    expect(mocks.config).not.toHaveBeenCalled();
    expect(mocks.list).not.toHaveBeenCalled();
  });
  it("omits board actions when no connection is available", async () => {
    mocks.config.mockReturnValue(null);
    const html = await pageHtml();
    expect(html).toContain("Trello is not connected");
    expect(html).not.toContain("/studio/trello/new");
    expect(mocks.list).not.toHaveBeenCalled();
  });
  it("distinguishes a failed lookup from an empty directory", async () => {
    mocks.list.mockResolvedValue({ success: false });
    const html = await pageHtml();
    expect(html).toContain("Could not load Trello boards");
    expect(html).not.toContain("No open boards");
  });
  it("binds only currently open boards to Studio routes with localized activity", async () => {
    mocks.locale.mockResolvedValue("tr");
    const id = "a".repeat(24);
    const board = {
      closed: false,
      dateLastActivity: "2026-04-04T00:00:00.000Z",
      desc: "Plans",
      id,
      name: "Atlas",
      shortLink: "Atlas100",
    };
    mocks.list.mockResolvedValue({
      data: [board, { ...board, closed: true, id: "b".repeat(24), name: "Archived" }],
      success: true,
    });
    const html = await pageHtml();
    expect(html).toContain(`/studio/trello/boards/${id}`);
    expect(html).toContain("https://trello.com/b/Atlas100");
    expect(html).not.toContain("Archived");
    expect(html).toContain("Son etkinlik");
  });
});
