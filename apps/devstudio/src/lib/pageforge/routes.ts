export const sitesPath = "/studio/sites";
export const sitePath = (siteId: string) => `${sitesPath}/${siteId}`;
export const pagePath = (siteId: string, pageId: string) => `${sitePath(siteId)}/pages/${pageId}`;
export const audiencePath = (siteId: string, pageId: string) =>
  `${pagePath(siteId, pageId)}/audience`;
export const previewPath = (siteId: string, pageId: string) =>
  `${pagePath(siteId, pageId)}/preview`;
export const newSitePath = `${sitesPath}/new`;
/** The simple editor's setup screen for one design. */
export const starterSetupPath = (starter: string) =>
  `${sitesPath}/templates?starter=${starter}&editor=simple`;
export const newPagePath = (siteId: string) => `${sitePath(siteId)}/pages/new`;

export const siteAppsPath = (siteId: string) => `${sitePath(siteId)}/apps`;
export const releasePath = (siteId: string) => `${sitePath(siteId)}/release`;
export const publicSitePath = (handle: string, path = "") => `/${handle}${path ? `/${path}` : ""}`;
export const draftAssetPath = (siteId: string, id: string) =>
  `/api/studio/sites/${siteId}/assets/${id}`;
export const publicAssetPath = (handle: string, id: string) =>
  `/api/pageforge/media/${handle}/${id}`;

export function collectionsPath(
  siteId: string,
  collection?: string,
  entry?: string,
  result?: string,
) {
  const params = new URLSearchParams();
  if (collection) params.set("collection", collection);
  if (entry) params.set("entry", entry);
  if (result) params.set("result", result);
  return `${sitePath(siteId)}/collections${params.size ? `?${params}` : ""}`;
}

export function siteAssistantPath(siteId: string, pageId?: string) {
  const base = `${sitePath(siteId)}/assistant`;
  return pageId ? `${base}?${new URLSearchParams({ pageId })}` : base;
}

export const pageForgeAssistantPath = `${sitesPath}/assistant`;

export function pageForgeSectionAssistantPath(siteId: string, pageId: string, placementId: string) {
  return `${pageForgeAssistantPath}?${new URLSearchParams({ pageId, placementId, siteId })}`;
}
