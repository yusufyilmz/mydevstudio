import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import type { Locale } from "@internal/config/i18n";
import { Brand } from "@mystudio/ui/brand";
import { Button } from "@mystudio/ui/button";
import { PageHeader } from "@mystudio/ui/header";
import { ThemeSettingsToggle } from "@mystudio/ui/theme/controls";

import { platformLayoutLabels } from "../../lib/i18n/labels";

export type PlatformHeaderProps = {
  accountMenu?: ReactNode;
  /** Drop the sign-in button where it would only link to the current screen. */
  hideAction?: boolean;
  /** The homepage's own action. Other product pages offer sign-in and link back to the homepage. */
  homeAction?: { href: string; signedIn: boolean };
  language?: ReactNode;
  locale: Locale;
};

/** The header of MyStudio's product pages. */
export function PlatformHeader({
  accountMenu,
  hideAction,
  homeAction,
  language,
  locale,
}: PlatformHeaderProps) {
  const { action, companionLabels, homeHref, labels, links } = platformLayoutLabels(
    locale,
    homeAction,
  );
  return (
    <PageHeader
      actions={
        <>
          {!hideAction && (
            <Button
              className={accountMenu ? "max-md:hidden" : undefined}
              href={action.href}
              size="lg"
              variant="outline"
            >
              {action.signedIn ? labels.myStudio : labels.signIn}
              <ArrowUpRight aria-hidden="true" size={14} />
            </Button>
          )}
          {accountMenu}
        </>
      }
      brand={
        <Brand aria-label="MyStudio" className="max-[560px]:[&>span]:hidden" href={homeHref} />
      }
      context="public"
      links={links}
      menuLabel={labels.menu}
      navigationLabel={labels.navigation}
      settings={
        <>
          {language && <div className="hidden md:block">{language}</div>}
          <ThemeSettingsToggle
            companionLabels={companionLabels}
            labels={{ dark: labels.switchToDark, light: labels.switchToLight }}
          />
        </>
      }
    />
  );
}
