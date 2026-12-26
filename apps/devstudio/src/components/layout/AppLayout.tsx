"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { PageLayout } from "@mystudio/ui/page-shell";
import { themeBootstrapScript } from "@mystudio/ui/theme/document";

import { themeStorage } from "../../lib/account/theme-storage";
import { getRouteAppearance } from "../../lib/site/site-paths";
import { PageProviders } from "../../providers/page/PageProviders";
import type { AppLayoutProps } from "./types";

const portfolioAnchor = (index: number) => `page-section-${index}`;

/** Studio's root layout: the app's providers around the shared page frame. */
export function AppLayout({
  accountTheme,
  appearance,
  bodyClassName,
  children,
  companion,
  customDomain = false,
  defaultTheme: serverTheme,
  defaultMode: serverMode = "light",
  documentLanguage,
  footer,
  header,
  locale,
  portfolioTheme,
  skipLabel,
  structuredData,
  request,
}: AppLayoutProps) {
  const pathname = usePathname();
  // The root layout stays mounted during navigation. Server defaults only belong to the initial URL.
  const [initialPathname] = useState(pathname);
  const { defaultMode, defaultTheme } = customDomain
    ? { defaultMode: "light" as const, defaultTheme: undefined }
    : pathname && pathname !== initialPathname
      ? getRouteAppearance(pathname)
      : { defaultMode: serverMode, defaultTheme: serverTheme };
  const initialMode = accountTheme?.activeMode;
  const initialDark =
    (initialMode === "light" || initialMode === "dark" ? initialMode : defaultMode) === "dark";
  const themeScript = themeBootstrapScript({
    accountTheme,
    fallbackMode: defaultMode,
    storageKey: themeStorage.name,
    version: themeStorage.version,
  }).replace(/</g, "\\u003c");

  return (
    <PageProviders
      accent={appearance.accent}
      defaultMode={defaultMode}
      defaultTheme={defaultTheme ?? null}
      locale={locale}
      portfolioTheme={portfolioTheme}
      request={request}
    >
      <PageLayout
        attributes={{
          "data-accent": appearance.accent,
          "data-platform": "mydevstudio",
          "data-portfolio-theme": portfolioTheme,
          "data-preview-accent": portfolioTheme ? appearance.accent : undefined,
          "data-theme": defaultTheme,
        }}
        bodyClassName={[bodyClassName, defaultTheme && "platform-page-background"]
          .filter(Boolean)
          .join(" ")}
        bootScript={themeScript}
        companion={companion}
        footer={footer}
        header={header}
        lang={documentLanguage}
        mode={initialDark ? "dark" : "light"}
        navigator={{ getFallbackId: portfolioAnchor }}
        pointer={{ circle: true }}
        skipLabel={skipLabel}
        structuredData={structuredData}
      >
        {children}
      </PageLayout>
    </PageProviders>
  );
}
