import { redirect } from "next/navigation";

import { getMessages } from "@internal/config/i18n";
import { StudioPage } from "@mystudio/ui/studio";

import { saveStudioLocaleAction } from "@/actions/account/save-account-locale";
import { InterfaceLanguageForm } from "@/components/account/InterfaceLanguageForm";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

export default async function Page() {
  if (!(await getHomeAction()).signedIn) redirect("/login");
  const locale = await getInterfaceLocale("/studio/account");
  return (
    <StudioPage title={getMessages(locale).studio.account.title} width="sm">
      <div className="rounded-xl border border-border bg-card p-lg">
        <InterfaceLanguageForm action={saveStudioLocaleAction} locale={locale} />
      </div>
    </StudioPage>
  );
}
