import { type PageForgeLookId, pageForgeLooks } from "../../catalog/templates/looks";

/**
 * The choices of a site that is not created yet. They stay in this browser tab, so a reload or
 * a sign-in in between does not lose them.
 */
export type UnfinishedStart = {
  starter: string;
  title: string;
  handle: string;
  look: PageForgeLookId;
  pages: string[];
  /** Set once the form was sent. Sending it unchanged again returns the same site. */
  requestId?: string;
};

const key = (owner: string) => `pageforge.start.${owner}`;

function isStart(value: unknown): value is UnfinishedStart {
  if (!value || typeof value !== "object") return false;
  const { handle, look, pages, requestId, starter, title } = value as Record<string, unknown>;
  return (
    typeof starter === "string" &&
    typeof title === "string" &&
    typeof handle === "string" &&
    pageForgeLooks.some(({ id }) => id === look) &&
    Array.isArray(pages) &&
    pages.every((page) => typeof page === "string") &&
    (requestId === undefined || typeof requestId === "string")
  );
}

/** Storage can be blocked or hold an old shape; then there is simply nothing to resume. */
export function readStart(owner: string): UnfinishedStart | null {
  try {
    const value: unknown = JSON.parse(window.sessionStorage.getItem(key(owner)) ?? "null");
    return isStart(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveStart(owner: string, start: UnfinishedStart) {
  try {
    window.sessionStorage.setItem(key(owner), JSON.stringify(start));
  } catch {
    // Creating still works; only resuming is lost.
  }
}

export function clearStart(owner: string) {
  try {
    window.sessionStorage.removeItem(key(owner));
  } catch {
    // Nothing was stored.
  }
}
