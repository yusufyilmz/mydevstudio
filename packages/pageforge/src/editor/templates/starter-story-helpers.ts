import type { PageForgeSettings } from "@internal/types/page";

import { pageForgeLookAppearance } from "../../catalog/templates/looks";
import { pageForgeStarters } from "../../catalog/templates/templates";

/** Looks up a current starter for a story, failing loudly if the catalog changes. */
export function currentStarter(id: string) {
  const starter = pageForgeStarters.find((entry) => entry.id === id);
  if (!starter) throw new Error(`Starter ${id} is not in the catalog`);
  return starter;
}

const homeId = "20000000-0000-4000-8000-000000000001";

/** A fictional existing site, for adding a page to it. */
export const addPageSite: PageForgeSettings = {
  appearance: pageForgeLookAppearance("warm"),
  homePageId: homeId,
  language: "en",
  navigation: [homeId],
  schemaVersion: 1,
  theme: "system",
  title: "Fictional Table",
};

export const addPagePages = [{ id: homeId, title: "Home" }];
