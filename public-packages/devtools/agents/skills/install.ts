import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { generateInstalledCatalog, skillCatalogs } from "../../generators/catalog/installed.ts";
import { formatError } from "../../shared/helpers.ts";
import { logError, logInfo } from "../../shared/logger/log.ts";

/** Skills other apps can install, with the files that work outside this repository. */
export const sharedSkills: Record<string, readonly string[]> = {
  "compact-context": ["SKILL.md"],
  "create-plan": [
    "SKILL.md",
    "references/plan-template.md",
    "scripts/mark-task.mjs",
    "workflows/plan-and-execute.md",
  ],
  "create-skill": [
    "SKILL.md",
    "references/authoring-standards.md",
    "references/testing-skills.md",
    "workflows/create-and-evaluate.md",
  ],
  "create-subagent": [
    "SKILL.md",
    "references/claude-agent-format.md",
    "scripts/scaffold-agent.mjs",
    "workflows/create-and-review.md",
  ],
  "design-implementation": [
    "SKILL.md",
    "agents/openai.yaml",
    "workflows/build-from-figma.md",
    "workflows/code-connect.md",
    "workflows/compare-and-sync.md",
  ],
  "design-review": [
    "SKILL.md",
    "agents/openai.yaml",
    "references/figma-craft.md",
    "references/library-organization.md",
    "references/property-sheet.md",
    "references/review-receipt.md",
    "references/visual-quality.md",
    "workflows/component-review.md",
    "workflows/create-component.md",
    "workflows/finishing-pass.md",
    "workflows/page-art-direction.md",
    "workflows/plan-work.md",
    "workflows/sections.md",
    "workflows/token-effect-audit.md",
    "workflows/variable-migration.md",
  ],
  "developing-page": [
    "SKILL.md",
    "references/app-layout.md",
    "references/backgrounds-and-effects.md",
    "workflows/generic-page.md",
  ],
  "repo-development": ["SKILL.md", "agents/openai.yaml"],
  "repo-pr": ["SKILL.md"],
  "repo-review": ["SKILL.md"],
  "repo-storybook": ["SKILL.md"],
  "repo-ui": ["SKILL.md", "references/rendered-review.md"],
  "repo-workflow": ["SKILL.md"],
  "repository-lookup": ["SKILL.md", "references/commands.md", "workflows/search-and-stop.md"],
  "save-tokens": ["SKILL.md"],
  "using-mystudio-services": [
    "SKILL.md",
    "references/auth.md",
    "references/billing.md",
    "references/limits-and-cache.md",
    "references/notifications.md",
    "references/storage-and-user.md",
  ],
  "using-mystudio-ui": [
    "SKILL.md",
    "references/cards-and-buttons.md",
    "references/categories.md",
    "references/sections-and-layout.md",
    "references/theme.md",
    "workflows/change-theme-preference.md",
    "workflows/choose-control.md",
    "workflows/fix-missing-styles.md",
    "workflows/scope-preview.md",
  ],
};

function sourceDir() {
  // The npm package carries copies. In this repository the originals are the source.
  const packed = fileURLToPath(new URL("./shared/", import.meta.url));
  return fs.existsSync(packed)
    ? packed
    : fileURLToPath(new URL("../../../../.agents/skills/", import.meta.url));
}

/** The named skills and every shared skill their files link to, directly or through another one. */
function withLinkedSkills(source: string, names: string[]) {
  const all = new Set(names);
  // A Set iterates over entries added during the loop, so this follows links to any depth.
  for (const name of all)
    for (const file of sharedSkills[name] ?? []) {
      const content = fs.readFileSync(path.join(source, name, file), "utf8");
      for (const [, linked = ""] of content.matchAll(/\]\((?:\.\.\/)+([a-z0-9-]+)\//g))
        if (linked in sharedSkills) all.add(linked);
    }
  return [...all];
}

/**
 * Copy the named shared skills, and the ones they link to, into `.agents/skills` and write each skill's catalog from the installed
 * package. An app can keep its own notes in
 * `references/host.md`, which is never touched. A skill with local edits is left whole unless `force`
 * is set.
 */
export function installSkills(
  rootDir: string,
  names: string[],
  { dryRun = false, force = false }: { dryRun?: boolean; force?: boolean } = {},
): number {
  const available = Object.keys(sharedSkills);
  if (!names.length) throw new Error(`Name a skill to install. Available: ${available.join(", ")}`);
  const unknown = names.filter((name) => !available.includes(name));
  if (unknown.length)
    throw new Error(`Unknown skill: ${unknown.join(", ")}. Available: ${available.join(", ")}`);

  const root = fs.realpathSync(rootDir);
  const source = sourceDir();
  let needsDesign = false;
  let failed = false;

  const selected = withLinkedSkills(source, names);
  const linked = selected.filter((name) => !names.includes(name));
  if (linked.length)
    logInfo(`Also installing ${linked.join(", ")}: the named skills link to them.`);

  for (const name of selected) {
    const target = path.join(root, ".agents", "skills", name);
    const relative = path.relative(root, target);
    const changed: { content: string; file: string }[] = [];
    const edited: string[] = [];
    for (const file of sharedSkills[name] ?? []) {
      const content = fs.readFileSync(path.join(source, name, file), "utf8");
      const current = path.join(target, file);
      needsDesign ||= content.includes("/DESIGN.md)");
      if (!fs.existsSync(current)) changed.push({ content, file });
      else if (fs.readFileSync(current, "utf8") !== content) {
        changed.push({ content, file });
        edited.push(file);
      }
    }
    if (edited.length && !force) {
      logError(
        `Kept ${relative}: ${edited.join(", ")} differs from the shared version. Move local notes to references/host.md, then use --force.`,
      );
      failed = true;
      continue;
    }
    if (!changed.length) logInfo(`Up to date: ${relative}`);
    for (const { content, file } of changed) {
      logInfo(`${dryRun ? "Would write" : "Wrote"} ${path.join(relative, file)}`);
      if (dryRun) continue;
      const destination = path.join(target, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, content);
    }
    const catalog = skillCatalogs[name];
    if (!catalog) continue;
    try {
      const { stale } = generateInstalledCatalog(root, catalog, dryRun);
      for (const file of stale) logInfo(`${dryRun ? "Would write" : "Wrote"} ${file}`);
    } catch (error) {
      logError(`No catalog for ${name}. ${formatError(error)}`);
      failed = true;
    }
  }
  if (needsDesign && !fs.existsSync(path.join(root, "DESIGN.md")))
    logInfo("The skills link to DESIGN.md at the project root. Add this app's design guide there.");
  return failed ? 1 : 0;
}
