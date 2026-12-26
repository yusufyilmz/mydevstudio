import type { ReactNode } from "react";

import type { Locale } from "@internal/config/i18n";
import { Brand } from "@mystudio/ui/brand";
import { PageHeader } from "@mystudio/ui/header";
import { ThemeSettingsToggle } from "@mystudio/ui/theme/controls";

import { studioLayoutLabels } from "../../lib/i18n/labels";
import { studioFieldClass } from "./styles";

export type StudioHeaderProps = {
  /** Links to the workspace pages this member may open, after "Workspace". */
  links: { href: string; label: string }[];
  locale: Locale;
  /** Account and workspace controls at the end of the header. */
  tools?: ReactNode;
};

/** The header of the signed-in workspace. */
export function StudioHeader({ links, locale, tools }: StudioHeaderProps) {
  const copy = studioLayoutLabels(locale, links);
  return (
    // `contents` keeps the header sticky against the page rather than this wrapper.
    <div className={`contents ${studioFieldClass}`}>
      <PageHeader
        actions={tools}
        brand={
          <Brand aria-label="MyStudio" className="max-lg:[&>span]:hidden" href={copy.homeHref} />
        }
        context="studio"
        links={copy.links}
        menuLabel={copy.labels.navigation}
        navigationLabel={copy.labels.navigation}
        settings={
          <ThemeSettingsToggle
            companionLabels={copy.companionLabels}
            labels={{ dark: copy.labels.switchToDark, light: copy.labels.switchToLight }}
          />
        }
      />
    </div>
  );
}
