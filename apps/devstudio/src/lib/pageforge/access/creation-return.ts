import { pageForgeIdSchema } from "@internal/types";

import { appConfig } from "@/config/app";

import { newPagePath, newSitePath, starterSetupPath } from "../routes";

export const pageForgeReturnCookie = appConfig.cookies.pageForgeReturn.name;

export function pageForgeCreationReturn(value: string | undefined) {
  if (value === newSitePath) return value;
  const starter = value?.match(/\/templates\?starter=([a-z0-9-]{1,60})&editor=simple$/)?.[1];
  // Only the exact path built here is accepted, so nothing else can ride along.
  if (starter && value === starterSetupPath(starter)) return value;
  const siteId = value?.match(/^\/studio\/sites\/([^/]+)\/pages\/new$/)?.[1];
  const parsed = pageForgeIdSchema.safeParse(siteId);
  return parsed.success ? newPagePath(parsed.data) : undefined;
}

export function pageForgeCreationLogin(path: string) {
  return `/login?next=${encodeURIComponent(path)}`;
}
