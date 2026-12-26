export const publishIssueKinds = [
  "imageDescription",
  "placeholder",
  "heading",
  "heavyImage",
] as const;
export type PublishIssue = (typeof publishIssueKinds)[number];

type Placement = { sectionId: string; visible?: boolean };
type CheckedPage = {
  document: {
    groups?: readonly { slots: readonly { placements: readonly Placement[] }[] }[];
    placements?: readonly Placement[];
  };
  sections: readonly { id: string; document: unknown }[];
};

const vagueHeadings = new Set(["heading", "home", "section title", "untitled", "welcome"]);
const longestHeading = 90;
const heavyBytes = 1_000_000;
const placeholders = /example\.(com|org|net)|lorem ipsum/i;

function shown({ document }: CheckedPage) {
  const placements =
    document.groups?.flatMap(({ slots }) => slots.flatMap((slot) => slot.placements)) ??
    document.placements ??
    [];
  return new Set(placements.filter((p) => p.visible !== false).map((p) => p.sectionId));
}

/** Every object and string in a section, leaving out switched-off parts. */
function* values(value: unknown): Generator<unknown> {
  if (!value || typeof value !== "object") {
    yield value;
    return;
  }
  if ("enabled" in value && value.enabled === false) return;
  yield value;
  for (const child of Object.values(value)) yield* values(child);
}

function vague(heading: unknown) {
  if (typeof heading !== "string") return false;
  const text = heading.trim();
  return text.length > longestHeading || vagueHeadings.has(text.toLowerCase());
}

type Node = {
  alt?: unknown;
  assetId?: unknown;
  heading?: unknown;
  header?: unknown;
  title?: unknown;
};

function headerTitle(node: Node) {
  return (node.header as { title?: unknown } | undefined)?.title;
}

function valueIssues(value: unknown, heavy: ReadonlySet<string>): PublishIssue[] {
  if (typeof value === "string") return placeholders.test(value) ? ["placeholder"] : [];
  if (!value || typeof value !== "object") return [];
  const node = value as Node;
  const issues: PublishIssue[] = [];
  if (vague(node.heading) || vague(headerTitle(node))) issues.push("heading");
  if (typeof node.assetId !== "string") return issues;
  if (typeof node.alt === "string" && !node.alt.trim()) issues.push("imageDescription");
  if (heavy.has(node.assetId)) issues.push("heavyImage");
  return issues;
}

/** Plain rules the owner can act on. Nothing is sent anywhere and nothing is changed. */
export function publishIssues(
  page: CheckedPage,
  assets: readonly { id: string; bytes: number }[],
): PublishIssue[] {
  const visible = shown(page);
  const heavy = new Set(
    assets.filter((asset) => asset.bytes > heavyBytes).map((asset) => asset.id),
  );
  const found = new Set(
    page.sections
      .filter(({ id }) => visible.has(id))
      .flatMap(({ document }) => [...values(document)])
      .flatMap((value) => valueIssues(value, heavy)),
  );
  return publishIssueKinds.filter((kind) => found.has(kind));
}
