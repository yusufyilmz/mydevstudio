import type { Locale } from "@internal/config/i18n";

import { saveAccountLocaleAction } from "@/actions/account/save-account-locale";
import { localizeAction } from "@/actions/home/localize-action";
import { ProfileMenu } from "@/components/account-menu";
import { PageLanguage } from "@/components/page-language/PageLanguage";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

import { PlatformHeader } from "../PlatformHeader";

/** The homepage header, with the visitor's own action and account menu. */
export async function HomeHeader({ locale }: { locale: Locale }) {
  const action = localizeAction(await getHomeAction(), locale);
  return (
    <PlatformHeader
      accountMenu={action.signedIn ? <ProfileMenu action={action} /> : null}
      homeAction={action}
      language={
        <PageLanguage
          compact
          homePage
          locale={locale}
          saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
        />
      }
      locale={locale}
    />
  );
}
