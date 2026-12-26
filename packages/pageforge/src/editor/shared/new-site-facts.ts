// Tab-local, so the owner's facts never enter a URL or the database.
const key = (pageId: string) => `pageforge-new-site-facts:${pageId}`;

export function rememberNewSiteFacts(pageId: string, facts: readonly string[]) {
  try {
    if (facts.length) window.sessionStorage.setItem(key(pageId), JSON.stringify(facts));
  } catch {
    // The list is a reminder. A blocked store must not stop the new site from opening.
  }
}

export function readNewSiteFacts(pageId: string): string[] {
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem(key(pageId)) ?? "[]");
    return Array.isArray(stored) ? stored.filter((fact) => typeof fact === "string") : [];
  } catch {
    return [];
  }
}

export function forgetNewSiteFacts(pageId: string) {
  try {
    window.sessionStorage.removeItem(key(pageId));
  } catch {
    // Nothing to clear when storage is blocked.
  }
}
