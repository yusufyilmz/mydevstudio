import { PlatformHeader } from "@/components/platform/PlatformHeader";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

export default async function LoginHeaderSlot() {
  return <PlatformHeader hideAction locale={await getInterfaceLocale("/login")} />;
}
