import { PageFooter } from "@mystudio/ui/footer";

import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { platformLayoutLabels } from "@/lib/i18n/labels";

/** The footer of the sign-in and legal pages. */
export async function LegalFooter({ path }: { path: string }) {
  const { footerGroups, footerLabels, homeHref } = platformLayoutLabels(
    await getInterfaceLocale(path),
  );
  return (
    <PageFooter
      footerGroups={footerGroups}
      footerLabels={footerLabels}
      homeHref={homeHref}
      variant="platform"
    />
  );
}
