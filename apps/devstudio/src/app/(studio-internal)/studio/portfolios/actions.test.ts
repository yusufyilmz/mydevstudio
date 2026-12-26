import { beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  getUser: vi.fn(),
  insert: vi.fn(),
  managed: vi.fn(),
  rpc: vi.fn(),
}));
vi.mock("@mystudio/services/auth/server", () => ({
  createClient: async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.from,
    rpc: mocks.rpc,
  }),
}));

import { createManagedPortfolioAction, transferManagedPortfolioAction } from "./actions";

const id = "88888888-8888-4888-8888-888888888888";
const create = (body: unknown) => createManagedPortfolioAction(JSON.stringify(body));

describe("Managed portfolio actions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "verified-admin" } },
      error: null,
    });
    mocks.rpc.mockResolvedValue({ data: true, error: null });
    const filters = { eq: () => filters, is: () => filters, maybeSingle: mocks.managed };
    mocks.from.mockReturnValue({ insert: mocks.insert, select: () => filters });
    mocks.insert.mockReturnValue({
      select: () => ({ single: async () => ({ data: { id }, error: null }) }),
    });
  });

  it("blocks ordinary users and signed out users before creation", async () => {
    mocks.rpc.mockResolvedValue({ data: false, error: null });
    expect(await create({ profile, username: "sample" })).toHaveProperty("status", 403);
    expect(mocks.insert).not.toHaveBeenCalled();
  });

  it("creates only a private managed profile with validated content and a server verified administrator", async () => {
    const result = await create({
      isPublic: true,
      managed_by: "victim",
      owner_id: "victim",
      profile,
      username: "sample-import",
    });
    expect(result).toEqual({ id });
    expect(mocks.insert).toHaveBeenCalledExactlyOnceWith({
      document: expect.objectContaining({ name: profile.name }),
      managed_by: "verified-admin",
      owner_id: null,
      username: "sample-import",
    });
  });

  it("rejects invalid imports and oversized bodies without writing records", async () => {
    expect(await create({ profile, username: "admin" })).toHaveProperty("status", 400);
    expect(await create({ profile: {}, username: "valid" })).toHaveProperty("status", 400);
    expect(await createManagedPortfolioAction("x".repeat(250_001))).toHaveProperty("status", 413);
    expect(mocks.insert).not.toHaveBeenCalled();
  });
  it("rechecks management before a transfer", async () => {
    mocks.managed.mockResolvedValue({ data: null, error: null });
    const result = await transferManagedPortfolioAction(
      id,
      JSON.stringify({ email: "owner@example.com", revision: 2 }),
    );
    expect(result).toHaveProperty("status", 403);
    expect(mocks.managed).toHaveBeenCalledOnce();
    expect(mocks.rpc).toHaveBeenCalledExactlyOnceWith("is_portfolio_admin", {});
  });

  it("reports transfer failures without performing an alternate ownership write", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: true, error: null }).mockResolvedValueOnce({
      error: { code: "23505", message: "This account already has edited work" },
    });
    mocks.managed.mockResolvedValue({ data: { id }, error: null });
    const result = await transferManagedPortfolioAction(
      id,
      JSON.stringify({ email: "owner@example.com", revision: 2 }),
    );
    expect(result).toEqual({ error: "This account already has edited work", status: 409 });
    expect(mocks.rpc).toHaveBeenCalledWith("transfer_managed_portfolio", {
      expected_revision: 2,
      profile_id: id,
      target_email: "owner@example.com",
    });
  });
});
