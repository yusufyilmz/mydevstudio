import { PageFooter } from "@mystudio/ui/footer";

import { saveAccountLocaleAction } from "@/actions/account/save-account-locale";
import { PageLanguage } from "@/components/page-language/PageLanguage";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { studioLayoutLabels } from "@/lib/i18n/labels";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

import { studioFieldClass } from "./styles";

/** Loads the Studio footer for a URL. */
export async function StudioRouteFooter({ path }: { path: string }) {
  const action = await getHomeAction();
  const locale = await getInterfaceLocale(path);
  const { footerGroups, footerLabels, homeHref } = studioLayoutLabels(locale, []);
  return (
    <div className={`contents ${studioFieldClass}`}>
      <PageFooter
        footerGroups={footerGroups}
        footerLabels={footerLabels}
        homeHref={homeHref}
        language={
          action.signedIn && (
            <PageLanguage locale={locale} saveLocaleAction={saveAccountLocaleAction} />
          )
        }
        variant="platform"
      />
    </div>
  );
}
