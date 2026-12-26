import { getMessages } from "@internal/config/i18n";
import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@internal/types";

import { saveStudioLocaleAction } from "@/actions/account/save-account-locale";
import { InterfaceLanguageForm } from "@/components/account/InterfaceLanguageForm";
import { ProfileMenu } from "@/components/account-menu";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { isPageForgeEnabled } from "@/lib/pageforge/access/builder-access";
import { sitePath, sitesPath } from "@/lib/pageforge/routes";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

import { StudioHeader } from "./StudioHeader";

/** Loads the Studio header for a URL: the member's links, open site and account tools. */
export async function StudioRouteHeader({ path }: { path: string }) {
  const action = await getHomeAction();
  const locale = await getInterfaceLocale(path);
  const canBuild = action.signedIn && isPageForgeEnabled();
  const id = pageForgeIdSchema.safeParse(path.split("/")[3]);
  const activeSite =
    canBuild && id.success && path.startsWith(`${sitesPath}/`)
      ? await getPageForgeDrafts()
          .then((drafts) => drafts.readSite(id.data))
          .catch(() => null)
      : null;
  const links = canBuild
    ? [{ href: sitesPath, label: getMessages(locale).studio.shell.sites }]
    : [];
  if (activeSite) links.push({ href: sitePath(activeSite.id), label: activeSite.settings.title });
  return (
    <StudioHeader
      links={links}
      locale={locale}
      tools={
        <>
          {action.signedIn && (
            <InterfaceLanguageForm action={saveStudioLocaleAction} compact locale={locale} />
          )}
          <ProfileMenu action={action} protectDraft={path.endsWith("/edit")} />
        </>
      }
    />
  );
}
