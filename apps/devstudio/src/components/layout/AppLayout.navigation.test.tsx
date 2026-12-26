// @vitest-environment jsdom

import type { ReactNode } from "react";

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppLayout } from "./AppLayout";

const pathname = vi.hoisted(() => vi.fn<() => string>());
vi.mock("next/navigation", () => ({ usePathname: pathname }));
vi.mock("@mystudio/ui/page-shell", () => ({
  PageLayout: ({
    bodyClassName,
    children,
    navigator,
  }: {
    bodyClassName?: string;
    children: ReactNode;
    navigator?: unknown;
  }) => (
    <div className={bodyClassName} data-navigator={Boolean(navigator)} data-testid="document-shell">
      {children}
    </div>
  ),
}));
vi.mock("@/providers/page/PageProviders", () => ({
  PageProviders: ({
    children,
    defaultMode,
    defaultTheme,
    locale,
  }: {
    children: ReactNode;
    defaultMode: string;
    defaultTheme?: string;
    locale?: string;
  }) => (
    <div>
      <span
        data-locale={locale}
        data-testid="page-providers"
        data-theme={defaultTheme ?? undefined}
      >
        {defaultMode}
      </span>
      {children}
    </div>
  ),
}));

describe("AppLayout", () => {
  afterEach(cleanup);

  it("keeps the portfolio mode after hydration and scopes it to its original path", () => {
    const shell = () => (
      <AppLayout
        appearance={{ accent: "violet", defaultTheme: "system" }}
        customDomain={false}
        defaultMode="system"
        documentLanguage="en"
        locale="tr"
        portfolioTheme="paper"
      >
        <div data-content />
      </AppLayout>
    );
    pathname.mockReturnValue("/ada");
    const { rerender } = render(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("system");
    expect(screen.getByTestId("document-shell").dataset.navigator).toBe("true");
    expect(screen.getByTestId("page-providers").dataset.locale).toBe("tr");
    for (const [path, mode] of [
      ["/studio", "dark"],
      ["/bea", "light"],
      ["/ada", "system"],
    ] as const) {
      pathname.mockReturnValue(path);
      rerender(shell());
      expect(screen.getByTestId("page-providers").textContent).toBe(mode);
      expect(screen.getByTestId("page-providers").dataset.theme).toBe(
        path === "/studio" ? "platform" : undefined,
      );
      expect(
        screen.getByTestId("document-shell").classList.contains("platform-page-background"),
      ).toBe(path === "/studio");
    }
  });

  it("keeps custom domains light regardless of the path", () => {
    const shell = () => (
      <AppLayout
        appearance={{ accent: "violet", defaultTheme: "dark" }}
        customDomain
        defaultMode="dark"
        defaultTheme="platform"
        documentLanguage="en"
      >
        <div data-content />
      </AppLayout>
    );
    pathname.mockReturnValue("/ada");
    const { rerender } = render(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("light");
    expect(screen.getByTestId("page-providers").dataset.theme).toBeUndefined();
    pathname.mockReturnValue("/studio");
    rerender(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("light");
  });
});
