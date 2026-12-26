import { getMessages } from "@internal/config/i18n";
import {
  type PageForgeStarter,
  pageForgeStarter,
  pageForgeStarters,
  pageForgeTemplateKey,
  starterPageContent,
} from "@internal/pageforge/templates";
import {
  MakeItYours,
  StarterApplyForm,
  StarterGallery,
  TemplateLivePreview,
} from "@internal/pageforge/templates/ui";
import { pageForgePageContentSchema } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { StudioPage } from "@mystudio/ui/studio";

import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { sitesPath, starterSetupPath } from "@/lib/pageforge/routes";

import { applyStarter } from "../actions";

export default async function PageForgeTemplates({
  searchParams,
}: {
  searchParams: Promise<{ editor?: string; preview?: string; starter?: string }>;
}) {
  const { editor, preview, starter: selected } = await searchParams;
  const simple = editor === "simple";
  const drafts = await requirePageForgeBuilder(
    simple && selected ? starterSetupPath(selected) : undefined,
  );
  if (!selected && !preview) return <StarterGallery sitesPath={sitesPath} />;
  const locale = await getInterfaceLocale(sitesPath);
  const starter: PageForgeStarter | undefined =
    selected === undefined ? pageForgeStarter : pageForgeStarters.find(({ id }) => id === selected);
  if (!starter) {
    const labels = getMessages(locale).studio.sites;
    return (
      <StudioPage width="sm">
        <p role="alert">{labels.missingTemplate}</p>
        <Button className="w-fit" href={`${sitesPath}/templates`}>
          {labels.browse}
        </Button>
      </StudioPage>
    );
  }
  const { pages, label } = starter;
  const detailHref = `${sitesPath}/templates?starter=${starter.id}${simple ? "&editor=simple" : ""}`;
  // Only the simple editor creates a site with the finished design, so only it previews one.
  const previewPages = pages.map((page) => ({
    content: simple
      ? starterPageContent(page)
      : pageForgePageContentSchema.parse({ document: page.document, sections: page.sections }),
    id: page.id,
    key: page.key,
  }));

  if (preview === "1" && previewPages.length > 0) {
    return (
      <TemplateLivePreview
        backHref={detailHref}
        footer={simple ? starter.footer : undefined}
        label={label}
        look={simple ? starter.look : undefined}
        pages={previewPages}
        siteName={simple ? starter.siteName : undefined}
      />
    );
  }

  const key = pageForgeTemplateKey(starter);
  if (simple) {
    return (
      <MakeItYours
        action={applyStarter.bind(null, key)}
        backHref={`${sitesPath}/new?editor=simple`}
        locale={locale}
        owner={drafts.setupOwner}
        planHref="/studio/billing"
        requestId={crypto.randomUUID()}
        sitesHref={sitesPath}
        starter={starter}
      />
    );
  }
  return (
    <StarterGallery selected={starter.id} sitesPath={sitesPath}>
      <StarterApplyForm
        action={applyStarter.bind(null, key)}
        key={key}
        locale={locale}
        pages={pages.map(({ document, key: pageKey, optional }) => ({
          key: pageKey,
          optional,
          title: document.title,
        }))}
        requestId={crypto.randomUUID()}
      />
    </StarterGallery>
  );
}
