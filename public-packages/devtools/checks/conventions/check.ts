import { basename, dirname, join } from "node:path";

export const ruleNames = [
  "companion-basename",
  "companion-colocation",
  "companion-naming",
  "deep-relative-import",
  "directory-naming",
  "file-naming",
  "fixture-imports",
  "fixture-naming",
  "hook-naming",
  "parse-error",
  "relative-import",
  "source-folders",
  "support-organization",
  "wildcard-export",
] as const;

export type Rule = (typeof ruleNames)[number];

export type Violation = {
  file: string;
  rule: Rule;
  message: string;
  severity: "error" | "warning" | "info";
  /** Filename that resolves the issue, when it cannot be derived from the current name. */
  suggestion?: string;
};
const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const hookName = /^use[A-Z][A-Za-z0-9]*$/;
const pascal = /^[A-Z][A-Za-z0-9]*$/;
const support = /(?:^|\/)(?:__mocks__|__fixtures__|__test-utils__|__storybook__)(?:\/|$)/;
const companion =
  /\.(test|spec|stories|figma|fixtures|fixture|types|examples)(?:\.(?:helpers|batch))?$/;
const extension = /\.(?:tsx?|jsx?|mts|cts)$/;
const framework =
  /^(?:page|layout|template|loading|error|global-error|not-found|default|route|actions|middleware|proxy|instrumentation|instrumentation-client|sitemap|robots|manifest|icon|apple-icon|opengraph-image|twitter-image)$/;

/** Finds a source beside the file whose name differs only in case or hyphens. */
function similarSource(
  folder: string,
  owner: string,
  files: ReadonlySet<string>,
): string | undefined {
  const normalize = (value: string) => value.replaceAll("-", "").toLowerCase();
  const target = normalize(owner);
  for (const file of files) {
    if (!file.startsWith(`${folder}/`) || dirname(file) !== folder || !extension.test(file))
      continue;
    const stem = basename(file).replace(extension, "");
    if (normalize(stem) === target) return stem;
  }
  return undefined;
}

export function isSupport(file: string): boolean {
  return (
    support.test(file) ||
    /\.(?:test|spec|stories|figma|fixtures|fixture|examples)(?:\.|$)/.test(file)
  );
}

/** Counts the path segments above the source code of a file, or returns -1 for other files. */
export function sourceDepth(file: string, sourceRoots: readonly string[] = []): number {
  const parts = file.split("/");
  const src = parts.indexOf("src");
  if (src >= 0) return src + 1;
  // A listed root without src/ keeps its tool configs at the top, so only its folders are source.
  const root = sourceRoots.find((item) => file.startsWith(`${item}/`));
  const depth = root?.split("/").length ?? 0;
  return root && parts.length > depth + 1 ? depth : -1;
}

export function checkFile(
  file: string,
  files: ReadonlySet<string>,
  component: boolean,
  hook = false,
  sourceRoots: readonly string[] = [],
): Violation[] {
  const issues: Violation[] = [];
  const add = (rule: Rule, message: string, severity: Violation["severity"] = "error") =>
    issues.push({ file, message, rule, severity });
  const parts = file.split("/");
  const depth = sourceDepth(file, sourceRoots);
  if (depth < 0 || !extension.test(file)) return issues;
  // A Next.js app lives in apps/<name>/src/app or, in a single-app repository, in src/app.
  const app = parts[depth] === "app" && (parts[0] === "apps" || depth === 1);
  for (const folder of parts.slice(depth, -1)) {
    // Includes Next.js intercepting folders, such as (.)sign-in and (..)(..)photo.
    const routeSegment =
      app &&
      /^(?:\[.*\]|\(.*\)|(?:\(\.{1,3}\))+[a-z0-9-]+|@.+|_.*|[a-z0-9-]+(?:\.[a-z0-9-]+)+)$/.test(
        folder,
      );
    if (!kebab.test(folder) && !support.test(folder) && !routeSegment) {
      add("directory-naming", `Use kebab-case for folder: ${folder}`);
    }
  }
  const name = basename(file).replace(extension, "");
  // Outside src/, a .config module is a tool preset. Its name can be a public export path.
  const preset = name.endsWith(".config") && !parts.includes("src");
  if (name.endsWith(".generated") || name === "index" || preset || (app && framework.test(name)))
    return issues;
  if (parts.slice(depth, -1).includes("story-helpers")) {
    add("support-organization", "Consider __storybook__ for shared story-only helpers", "info");
  }
  const role = name.match(companion)?.[1];
  const base = name.replace(companion, "");
  if (role === "examples" || role === "fixture")
    add("fixture-naming", "Use .fixtures for fixture modules");
  if (role) {
    const [owner, ...qualifiers] = base.split(".");
    if (
      !owner ||
      (!kebab.test(owner) && !pascal.test(owner) && !hookName.test(owner)) ||
      qualifiers.some((part) => !kebab.test(part) || /^(?:ts|tsx|js|jsx|mts|cts)$/.test(part))
    ) {
      add("companion-naming", "Use a valid source basename and optional kebab-case qualifiers");
    }
    const siblings = ["ts", "tsx", "js", "jsx", "mts", "cts"].map((ext) =>
      join(dirname(file), `${owner}.${ext}`),
    );
    const hasSource = siblings.some((candidate) => files.has(candidate));
    const similar = owner && !hasSource ? similarSource(dirname(file), owner, files) : undefined;
    // Shared fixtures, domain tests, stories and Code Connect mappings can stand alone.
    if (similar) {
      issues.push({
        file,
        message: `Match the source basename: ${similar}`,
        rule: "companion-basename",
        severity: "error",
        suggestion: similar + basename(file).slice(owner?.length),
      });
    } else if (role === "types" && !hasSource) {
      add(
        "companion-colocation",
        `No source matches ${basename(file)}. Use types.ts for domain types`,
        "warning",
      );
    }
  } else if (hook || hookName.test(name)) {
    if (!hookName.test(name))
      add("hook-naming", "Use camelCase with the use prefix for React hooks");
  } else if (
    !component &&
    name.includes(".") &&
    name.split(".").every((part) => kebab.test(part))
  ) {
    const suggestion = basename(file).replace(name, name.replaceAll(".", "-"));
    issues.push({
      file,
      message: `Use a hyphen for module roles: ${suggestion}`,
      rule: "file-naming",
      severity: "error",
      suggestion,
    });
  } else if (component ? !pascal.test(name) : !kebab.test(name)) {
    add(
      "file-naming",
      component ? "Use PascalCase for React components" : "Use kebab-case for modules",
    );
  }
  return issues;
}

/** Keeps the top folders of a source root to the list in repo-cli.json. */
export function checkFolder(
  file: string,
  sourceFolders: Readonly<Record<string, readonly string[]>>,
): Violation[] {
  for (const [root, allowed] of Object.entries(sourceFolders)) {
    if (!file.startsWith(`${root}/`)) continue;
    const [folder, ...rest] = file.slice(root.length + 1).split("/");
    if (!folder || !rest.length || allowed.includes(folder) || support.test(`${folder}/`)) continue;
    return [
      {
        file,
        message: `Folder ${folder} is not allowed. Put this in one of these folders: ${allowed.join(", ")}. See docs/conventions.md`,
        rule: "source-folders",
        severity: "error",
      },
    ];
  }
  return [];
}

export function checkImport(file: string, specifier: string): Violation[] {
  if (isSupport(file) || !isSupport(specifier)) return [];
  return [
    {
      file,
      message: `Production module imports test support: ${specifier}`,
      rule: "fixture-imports",
      severity: "error",
    },
  ];
}

/** Select the same diagnostics for reporting, exit status and autofix. */
export function selectViolations(
  issues: Violation[],
  severity?: Violation["severity"],
): Violation[] {
  return severity ? issues.filter((issue) => issue.severity === severity) : issues;
}
