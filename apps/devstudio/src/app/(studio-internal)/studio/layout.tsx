import type { Metadata } from "next";
import { headers } from "next/headers";

import { StudioRouteCompanion } from "@/components/assistant/StudioRouteCompanion";
import { studioFieldClass } from "@/components/studio";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Studio",
};

/** What Studio screens add inside the page: form styles and the assistant. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-profile-path") ?? "";
  if (path === "/studio/chat" || /^\/studio\/sites\/[^/]+\/pages\/[^/]+\/preview$/.test(path))
    return children;

  const action = await getHomeAction();
  const locale = await getInterfaceLocale(path);
  return (
    // `EditorSidebar` sticks below the header, whose height is read from this variable.
    <div
      className={`${studioFieldClass} [--studio-masthead-height:calc(4.5rem+1px)]`}
      data-keep-skip-link
      data-page="studio"
    >
      {children}
      {action.signedIn && !path.endsWith("/edit") && <StudioRouteCompanion locale={locale} />}
    </div>
  );
}
