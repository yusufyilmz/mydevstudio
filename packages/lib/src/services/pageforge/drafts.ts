import { createHash } from "node:crypto";

import type { PageForgeEditRequest } from "@internal/pageforge/pages/edits";
import type { PageForgePageScope } from "@internal/types";

import { PageForgeDraftRepository } from "../../repositories/pageforge/drafts";
import { savePageForgeEdits } from "./save-page";
import { requirePageForgeSession } from "./session";

export { PageForgePersistenceError } from "../../repositories/pageforge/errors";

/** Draft workspace for the confirmed owner of the current session. */
export async function getPageForgeDrafts() {
  const { client, user } = await requirePageForgeSession();
  const drafts = new PageForgeDraftRepository(client, user.id);
  return {
    applyTemplate: drafts.applyTemplate.bind(drafts),
    claimHandle: drafts.claimHandle.bind(drafts),
    createFirstPage: drafts.createFirstPage.bind(drafts),
    createSite: drafts.createSite.bind(drafts),
    createTitledPage: drafts.createTitledPage.bind(drafts),
    listPages: drafts.listPages.bind(drafts),
    listPresets: drafts.listPresets.bind(drafts),
    listSites: drafts.listSites.bind(drafts),
    manageDefinition: drafts.manageDefinition.bind(drafts),
    managePage: drafts.managePage.bind(drafts),
    readBuilderRecord: drafts.readBuilderRecord.bind(drafts),
    readPage: drafts.readPage.bind(drafts),
    readPreview: drafts.readPreview.bind(drafts),
    readSite: drafts.readSite.bind(drafts),
    // A tab-local namespace only. Authorization remains on the owner-filtered reads and writes.
    recoveryOwner: createHash("sha256")
      .update(JSON.stringify(["page-recovery", user.id, user.last_sign_in_at]))
      .digest("hex"),
    restorePage: drafts.restorePage.bind(drafts),
    saveBuilderRecord: drafts.saveBuilderRecord.bind(drafts),
    saveEdits: (scope: PageForgePageScope, edit: PageForgeEditRequest, source?: "companion") =>
      savePageForgeEdits(drafts, scope, edit, source),
    saveStarterDesign: drafts.saveStarterDesign.bind(drafts),
    // The same across sign-ins, so unfinished setup choices survive one. Tab-local as well.
    setupOwner: createHash("sha256")
      .update(JSON.stringify(["page-setup", user.id]))
      .digest("hex"),
    updateSiteSettings: drafts.updateSiteSettings.bind(drafts),
    usage: drafts.usage.bind(drafts),
  };
}
