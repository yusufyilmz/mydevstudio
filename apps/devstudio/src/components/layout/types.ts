import type { ReactNode } from "react";

import type { Locale } from "@internal/config/i18n";
import type { PortfolioProfile, PortfolioTheme } from "@internal/types";
import type { PageLayoutProps } from "@mystudio/ui/page-shell";
import type { AppearanceMode, AppearanceValue } from "@mystudio/ui/theme/appearance";
import type { ThemeOverrides } from "@mystudio/ui/theme/document";

import type { StudioRequest } from "@/providers/requests/request-context";

type InterfaceTheme = AppearanceValue<"theme">;

export type PageShellOptions = {
  accountTheme?: ThemeOverrides;
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  customDomain?: boolean;
  defaultTheme?: InterfaceTheme;
  defaultMode?: AppearanceMode;
  documentLanguage: string;
  /** App interface locale, independent of the document language. */
  locale?: Locale;
  portfolioTheme?: PortfolioTheme;
  structuredData?: unknown;
  request?: StudioRequest;
};

export type AppLayoutProps = PageShellOptions &
  Pick<PageLayoutProps, "companion" | "footer" | "header" | "skipLabel">;

export type PageAppearance = NonNullable<PortfolioProfile["appearance"]>;
