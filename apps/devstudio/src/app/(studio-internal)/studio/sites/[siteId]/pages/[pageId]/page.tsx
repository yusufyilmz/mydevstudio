import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { ForgetStart } from "@internal/pageforge/templates/ui";

import { DesignBuilder } from "@/components/pageforge/page-builder/DesignBuilder";
import { DraftUnavailable } from "@/components/pageforge/page-builder/DraftUnavailable";
import { PageBuilder } from "@/components/pageforge/page-builder/PageBuilder";
import { premiumAiConfigured } from "@/lib/billing/server";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { photoDescriptionsEnabled } from "@/lib/pageforge/assistant/photo-description";
import { readPageForgeBuilderPage } from "@/lib/pageforge/page-builder/read-builder-page";
import { pagePath } from "@/lib/pageforge/routes";

import { setEditorImageApproval } from "../../../actions";
import { loadPageDraftAction, saveDesignAction, savePageDraftAction } from "./actions";
import { archivePreset, listPresets, loadPreset, savePreset } from "./preset-actions";
import {
  acceptPageAction,
  acceptSectionAction,
  describePhotoAction,
  proposePageAction,
  proposeSectionAction,
} from "./section-actions";

export const maxDuration = 60;

export default async function EditPage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ builder?: string; editor?: string }>;
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const result = await readPageForgeBuilderPage(params);
  if ("unreadable" in result) {
    const retry = pagePath(result.siteId, result.pageId);
    return <DraftUnavailable locale={await getInterfaceLocale(retry)} retry={retry} />;
  }
  const { collections, design, designAvailable, site, page, pages, siteId, pageId } = result;
  const assets = await (await getPageForgeReleases()).listAssets(siteId);
  const query = await searchParams;
  if (design || (designAvailable && query.builder !== "original")) {
    const scope = { base: page.revision, pageId, siteId };
    const builder = (
      <DesignBuilder
        assets={assets.filter((a) => a.status !== "revoked")}
        collections={collections}
        describePhoto={
          query.editor === "simple" && photoDescriptionsEnabled()
            ? describePhotoAction.bind(null, siteId, pageId)
            : undefined
        }
        initial={page}
        pageAssistant={
          premiumAiConfigured()
            ? {
                accept: acceptPageAction.bind(null, scope),
                propose: proposePageAction.bind(null, scope),
              }
            : undefined
        }
        pageId={pageId}
        pages={pages}
        presets={{
          archive: archivePreset.bind(null, { pageId, siteId }),
          list: listPresets.bind(null, siteId),
          load: loadPreset.bind(null, { pageId, siteId }),
          save: savePreset.bind(null, { pageId, siteId }),
        }}
        recoveryOwner={result.recoveryOwner}
        save={saveDesignAction.bind(null, siteId, pageId)}
        sectionAssistant={
          premiumAiConfigured()
            ? {
                accept: acceptSectionAction.bind(null, scope),
                propose: proposeSectionAction.bind(null, scope),
              }
            : undefined
        }
        settings={site.settings}
        // Trial switch for the simple editor. Off unless the address asks for it.
        simpleEditor={query.editor === "simple"}
        siteId={siteId}
        snapshot={design}
      />
    );
    if (query.editor !== "simple") return builder;
    return (
      <>
        <ForgetStart owner={result.setupOwner} />
        {builder}
      </>
    );
  }
  return (
    <PageBuilder
      approveImage={setEditorImageApproval.bind(null, siteId)}
      assets={assets}
      designAvailable={designAvailable}
      initial={page}
      loadAction={loadPageDraftAction.bind(null, siteId, pageId)}
      pageId={pageId}
      pages={pages}
      saveAction={savePageDraftAction.bind(null, siteId, pageId)}
      settings={site.settings}
      siteId={siteId}
    />
  );
}
