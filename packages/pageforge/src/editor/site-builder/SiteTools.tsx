"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

import type { PageForgeSectionTheme } from "@internal/types/page";
import { ControlledAppearanceOptions } from "@mystudio/ui/appearance";
import { Button } from "@mystudio/ui/button";
import { Check, FileText, SlidersHorizontal } from "@mystudio/ui/icons";

import { BuilderDock } from "../shared/BuilderDock";
import {
  appearanceTools,
  type Category,
  isCategory,
  SpacingPicker,
  StylePicker,
} from "../shared/DesignFields";
import { type SiteLookActions, SiteLookAssistant, type SiteLookBrand } from "./SiteLookAssistant";
import { type SaveSiteTheme, SiteThemeComparison } from "./SiteThemeComparison";

const titles = {
  add: "Add a page",
  images: "Images",
  more: "More tools",
  pages: "Page options",
  settings: "Site settings",
};
type Panel = keyof typeof titles | Category;
const SiteThemeContext = createContext<{
  theme: PageForgeSectionTheme;
  write: (value: PageForgeSectionTheme) => void;
  customize: () => void;
} | null>(null);
const PageOptionsContext = createContext<((id: string) => void) | null>(null);

function withBrand(
  { brand: _replaced, ...theme }: PageForgeSectionTheme,
  brand: SiteLookBrand | null,
) {
  return brand ? { ...theme, brand } : theme;
}

export function PageOptionsButton({ id, title }: { id: string; title: string }) {
  const show = useContext(PageOptionsContext);
  return (
    <Button
      aria-label={`Page options for ${title}`}
      disabled={!show}
      onClick={() => show?.(id)}
      presentation="icon"
      title="Page options"
      variant="outline"
    >
      <SlidersHorizontal />
    </Button>
  );
}

export function SiteTools({
  initial,
  saveTheme,
  lookAssistant,
  children,
  add,
  pages,
  archived,
  settings,
  images,
  more,
}: {
  initial: PageForgeSectionTheme;
  saveTheme?: SaveSiteTheme;
  lookAssistant?: SiteLookActions;
  children: ReactNode;
  add: ReactNode;
  pages: { id: string; title: string; options: ReactNode }[];
  archived: ReactNode;
  settings: ReactNode;
  images?: ReactNode;
  more: ReactNode;
}) {
  const [draft, write] = useState<PageForgeSectionTheme>();
  // A comparison saves without navigation. A refreshed settings response supplies
  // the next comparison baseline, independently of any local changes in the dock.
  const [applied, setApplied] = useState<{
    source: PageForgeSectionTheme;
    theme: PageForgeSectionTheme;
  }>();
  const savedTheme = applied?.source === initial ? applied.theme : initial;
  const theme = draft ?? savedTheme;
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selected, setSelected] = useState<string>();
  const current = pages.find((page) => page.id === selected) ?? pages[0];
  const actions: Panel[] = ["add", "pages", "settings"];
  if (images) actions.push("images");
  actions.push("more", ...appearanceTools);

  useEffect(() => {
    // Publication review, image uploads and address changes link back to these forms.
    function followHash() {
      const hash = window.location.hash;
      if (hash === "#images") setPanel("images");
      if (hash === "#settings" || hash === "#public-handle") setPanel("settings");
      if (hash === "#pages") setPanel(null);
    }
    followHash();
    setReady(true);
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);
  function select(next: Panel | null) {
    if (["#public-handle", "#images", "#settings"].includes(window.location.hash)) {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
    }
    setPanel(next);
  }
  return (
    <SiteThemeContext.Provider value={{ customize: () => select("Theme"), theme, write }}>
      <PageOptionsContext.Provider
        value={
          ready
            ? (id) => {
                setSelected(id);
                select("pages");
              }
            : null
        }
      >
        {children}
        <BuilderDock
          actions={actions}
          disabled={!ready}
          footer={
            isCategory(panel) && (
              <Button form="site-settings" type="submit">
                Save site settings
              </Button>
            )
          }
          keepMounted
          label="Site tools"
          panel={panel}
          select={select}
          title={isCategory(panel) ? `Site ${panel}` : titles[panel ?? "settings"]}
        >
          {panel === "Theme" && saveTheme && (
            <SiteThemeComparison
              initial={savedTheme}
              save={saveTheme}
              theme={theme}
              write={(next) => {
                write(undefined);
                setApplied({ source: initial, theme: next });
              }}
            />
          )}
          {panel === "Theme" && lookAssistant && (
            <SiteLookAssistant
              actions={lookAssistant}
              onSaved={(brand) => {
                // Unsaved dock changes stay. Only the colour moves.
                setApplied({ source: initial, theme: withBrand(savedTheme, brand) });
                write((current) => current && withBrand(current, brand));
              }}
              theme={savedTheme}
            />
          )}
          {isCategory(panel) && (
            <StylePicker
              category={panel}
              key={panel}
              layout={
                <SpacingPicker name="Site spacing" scope="site" theme={theme} write={write} />
              }
              scope="site"
              select={select}
              theme={theme}
              write={write}
            />
          )}
          <div hidden={panel !== "add"}>{add}</div>
          <div hidden={panel !== "pages"}>
            {current ? (
              <>
                <fieldset className="grid gap-xs">
                  <legend>Page</legend>
                  {pages.map((page) => (
                    <Button
                      aria-pressed={page.id === current.id}
                      data-menu-row=""
                      key={page.id}
                      onClick={() => setSelected(page.id)}
                      variant="outline"
                    >
                      <FileText />
                      <span className="min-w-0 flex-1 truncate text-left">{page.title}</span>
                      {page.id === current.id && <Check />}
                    </Button>
                  ))}
                </fieldset>
                <div key={current.id}>{current.options}</div>
              </>
            ) : (
              <p>Create a page to manage its options.</p>
            )}
            {archived}
          </div>
          <div hidden={panel !== "settings"}>{settings}</div>
          <div hidden={panel !== "images"}>{images}</div>
          <div hidden={panel !== "more"}>{more}</div>
        </BuilderDock>
      </PageOptionsContext.Provider>
    </SiteThemeContext.Provider>
  );
}

export function SiteMode() {
  const context = useContext(SiteThemeContext);
  if (!context) return null;
  const { mode = "system", ...appearance } = context.theme;
  return (
    <>
      <input name="theme" type="hidden" value={mode} />
      <input name="appearance" type="hidden" value={JSON.stringify(appearance)} />
      <ControlledAppearanceOptions
        mode={mode}
        onModeChange={(next) => context.write({ ...appearance, mode: next })}
        onValueChange={() => {}}
        section={["mode"]}
        values={{}}
      />
      <Button onClick={context.customize} type="button" variant="outline">
        Customize site theme
      </Button>
    </>
  );
}

export function SitePreview({ src, title }: { src: string; title: string }) {
  const context = useContext(SiteThemeContext);
  return (
    <iframe
      data-site-appearance={JSON.stringify({
        ...context?.theme,
        mode: context?.theme.mode ?? "system",
      })}
      loading="lazy"
      src={src}
      tabIndex={-1}
      title={`Saved draft of ${title}`}
    />
  );
}
