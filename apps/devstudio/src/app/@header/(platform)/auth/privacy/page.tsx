import { PlatformHeader } from "@/components/platform/PlatformHeader";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

export default async function PrivacyHeaderSlot() {
  return <PlatformHeader locale={await getInterfaceLocale("/auth/privacy")} />;
}
