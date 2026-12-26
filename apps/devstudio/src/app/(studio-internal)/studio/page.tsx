import { redirect } from "next/navigation";

import { getHomeAction } from "@/lib/platform/home/get-home-links";

import { StudioHome } from "../../../components/studio/StudioHome";
import { getInterfaceLocale } from "../../../lib/i18n/get-interface-locale";
import {
  isPageForgeEnabled,
  requirePageForgeBuilder,
} from "../../../lib/pageforge/access/builder-access";

export default async function AdminPage() {
  const action = await getHomeAction();
  if (!action.signedIn) redirect("/login");
  const builderEnabled = isPageForgeEnabled();
  const sites = builderEnabled ? await (await requirePageForgeBuilder()).listSites() : [];
  return (
    <StudioHome
      builderEnabled={builderEnabled}
      locale={await getInterfaceLocale("/studio")}
      portfolioHref={action.href === "/studio" ? undefined : action.href}
      sites={sites}
    />
  );
}
