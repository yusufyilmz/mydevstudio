// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { accountPreferenceSession, companionStorage } from "@internal/assistant/companion";
import { LocaleProvider, useLocale } from "@internal/config/i18n/react";
import { AgentCompanion } from "@mystudio/ui/agent-companion";
import { AppearanceOptions, CompanionSettings } from "@mystudio/ui/appearance";
import { Dialog, DialogContent } from "@mystudio/ui/dialog";
import { PageLayout } from "@mystudio/ui/page-shell";
import { useThemeControls } from "@mystudio/ui/theme/providers";
import { useToast } from "@mystudio/ui/toast";

import { themeStore } from "@/stores/theme-store";

import { PageProviders } from "./PageProviders";

function LocaleLabel({ name }: { name: string }) {
  return <span data-testid={name}>{useLocale()}</span>;
}

function ModeToggle() {
  const { mode, toggle } = useThemeControls();
  return (
    <button onClick={toggle} type="button">
      {mode}
    </button>
  );
}

function Trigger() {
  const { showError } = useToast();
  return (
    <button onClick={() => showError("Could not save")} type="button">
      save
    </button>
  );
}

describe("PageProviders", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    cleanup();
    themeStore.setState({ activeMode: null, themePreferences: {} });
    document.documentElement.removeAttribute("class");
    for (const key of ["accent", "brand", "iconColor", "mode", "spacing", "theme"]) {
      delete document.documentElement.dataset[key];
    }
    accountPreferenceSession.load(undefined);
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("uses the interface locale for all page content and inherits the host locale when omitted", () => {
    const { rerender } = render(
      <LocaleProvider locale="tr">
        <PageProviders accent="cyan" defaultMode="light">
          <LocaleLabel name="content-locale" />
        </PageProviders>
      </LocaleProvider>,
    );
    expect(screen.getByTestId("content-locale").textContent).toBe("tr");
    rerender(
      <LocaleProvider locale="tr">
        <PageProviders accent="cyan" defaultMode="light" locale="en">
          <LocaleLabel name="content-locale" />
        </PageProviders>
      </LocaleProvider>,
    );
    expect(screen.getByTestId("content-locale").textContent).toBe("en");
  });

  it("resets the dialog to system mode and page defaults in one action", () => {
    themeStore.setState({
      activeMode: "dark",
      themePreferences: { brand: "aqua", spacing: "spacious" },
    });

    render(
      <PageProviders accent="cyan" defaultMode="dark" defaultTheme="platform">
        <Dialog defaultOpen>
          <DialogContent
            bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
            className="portfolio-appearance-dialog"
            title={"Portfolio appearance"}
          >
            <AppearanceOptions />
          </DialogContent>
        </Dialog>
      </PageProviders>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reset appearance" }));
    expect(themeStore.getState()).toMatchObject({ activeMode: "system", themePreferences: {} });
    expect(document.documentElement.dataset.mode).toBe("light");
    expect(document.documentElement.dataset.accent).toBe("cyan");
    expect(document.documentElement.dataset.spacing).toBeUndefined();
  });

  it("applies runtime appearance on the root and exposes its live mode toggle", () => {
    themeStore.setState({
      activeMode: "light",
      themePreferences: { brand: "aqua", spacing: "spacious" },
    });

    render(
      <PageProviders accent="cyan" defaultMode="dark" defaultTheme="platform">
        <ModeToggle />
      </PageProviders>,
    );

    const root = document.documentElement;
    expect(root.dataset.mode).toBe("light");
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.spacing).toBe("spacious");
    fireEvent.click(screen.getByRole("button", { name: "light" }));
    expect(root.classList.contains("dark")).toBe(true);
    expect(themeStore.getState().activeMode).toBe("dark");
    act(() => themeStore.setState({ themePreferences: {} }));
    expect(root.dataset.accent).toBe("cyan");
    expect(root.dataset.spacing).toBeUndefined();
  });

  it("shows one toast for a notification in the page layout and dismisses it", () => {
    render(
      <PageProviders accent="cyan" defaultMode="light">
        <PageLayout embed lang="en">
          <Trigger />
        </PageLayout>
      </PageProviders>,
    );
    expect(screen.queryByRole("alert")).toBeNull();
    act(() => screen.getByText("save").click());
    expect(screen.getByRole("alert").textContent).toContain("Could not save");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each([true, false])(
    "updates the dock and restores it in the same tab, signed in %s",
    (signed) => {
      if (signed) accountPreferenceSession.load({});
      render(
        <PageProviders accent="cyan" defaultMode="light">
          <CompanionSettings />
          <AgentCompanion agent="studio" zoomControls />
        </PageProviders>,
      );
      expect(screen.getByRole("status").textContent).toBe("60 px");
      fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
      expect(screen.getByRole("status").textContent).toBe("76 px");
      fireEvent.click(screen.getByRole("button", { name: "Hide companion" }));
      expect(screen.queryByRole("button", { name: "Open Studio assistant" })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Show companion" }));
      expect(screen.getByRole("button", { name: "Open Studio assistant" })).toBeTruthy();
      expect(companionStorage.readLayout("studio")?.size).toBe(76);
    },
  );

  it("uses a saved size even when it matches the previous default", () => {
    companionStorage.writeLayout("studio", { size: 84, x: 0, y: 1 });
    render(
      <PageProviders accent="cyan" defaultMode="light">
        <CompanionSettings />
        <AgentCompanion agent="studio" zoomControls />
      </PageProviders>,
    );
    expect(screen.getByRole("status").textContent).toBe("84 px");
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("100 px");
  });
});
