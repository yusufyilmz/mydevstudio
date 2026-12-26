import type { Locale } from "@internal/config/i18n";
import { PageFooter } from "@mystudio/ui/footer";

import { saveAccountLocaleAction } from "@/actions/account/save-account-locale";
import { localizeAction } from "@/actions/home/localize-action";
import { PageLanguage } from "@/components/page-language/PageLanguage";
import { platformLayoutLabels } from "@/lib/i18n/labels";
import { isPageForgeEnabled } from "@/lib/pageforge/access/builder-access";
import { newSitePath } from "@/lib/pageforge/routes";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

/** The homepage footer. */
export async function HomeFooter({ locale }: { locale: Locale }) {
  const action = localizeAction(await getHomeAction(), locale);
  const { footerGroups, footerLabels, homeHref } = platformLayoutLabels(locale, action);
  return (
    // Keep the footer controls clear of the floating assistant at its default dock.
    <div className="[--footer-control-inset:clamp(0px,760px-50vw,9rem)] max-md:pb-20">
      <PageFooter
        createHref={isPageForgeEnabled() ? newSitePath : undefined}
        footerGroups={footerGroups}
        footerLabels={footerLabels}
        homeHref={homeHref}
        language={
          <PageLanguage
            homePage
            locale={locale}
            saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
          />
        }
        variant="platform"
      />
    </div>
  );
}
