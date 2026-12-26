import { notFound } from "next/navigation";

import { CreatePageForm } from "@internal/pageforge/site-builder";
import { addablePageLayouts } from "@internal/pageforge/templates";
import { AddPageLayouts, AddPageScreen } from "@internal/pageforge/templates/ui";
import { pageForgeIdSchema } from "@internal/types";

import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { newPagePath, sitePath } from "@/lib/pageforge/routes";

import { addSimplePage, createPageFromTitle } from "../../../actions";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ editor?: string; layout?: string }>;
}) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const path = newPagePath(id.data);
  const drafts = await requirePageForgeBuilder(path);
  const [site, locale] = await Promise.all([drafts.readSite(id.data), getInterfaceLocale(path)]);
  if (!site) notFound();
  const { editor, layout } = await searchParams;
  // Trial switch for the simple editor: ready layouts first, the blank form one click away.
  const simple = editor === "simple";
  const layouts = `${path}?editor=simple`;
  if (simple && layout && addablePageLayouts.some((entry) => entry.id === layout)) {
    const pages = await drafts.listPages(site.id);
    return (
      <AddPageScreen
        action={addSimplePage.bind(null, site.id, layout)}
        back={layouts}
        key={layout}
        layout={layout}
        locale={locale}
        pages={pages.map((page) => ({ id: page.id, title: page.title }))}
        requestId={crypto.randomUUID()}
        site={site.settings}
      />
    );
  }
  if (simple && layout !== "blank") {
    return (
      <AddPageLayouts
        back={`${sitePath(site.id)}?editor=simple`}
        blankHref={`${layouts}&layout=blank`}
        layoutHref={(choice) => `${layouts}&layout=${choice}`}
        locale={locale}
        site={site.settings}
      />
    );
  }
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, site.id)}
      back={simple ? layouts : sitePath(site.id)}
      locale={locale}
      requestId={crypto.randomUUID()}
      settings={site.settings}
      simpleEditor={simple}
      siteTitle={site.settings.title}
    />
  );
}
