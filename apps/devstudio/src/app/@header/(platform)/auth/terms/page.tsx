import { PlatformHeader } from "@/components/platform/PlatformHeader";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

export default async function TermsHeaderSlot() {
  return <PlatformHeader locale={await getInterfaceLocale("/auth/terms")} />;
}
