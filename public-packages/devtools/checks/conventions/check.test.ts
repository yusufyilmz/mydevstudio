import { describe, expect, it } from "vitest";

import { checkFile, checkFolder, checkImport, selectViolations } from "./check.ts";
import { suggestedName } from "./fix.ts";

const source = "packages/ui/src/button/Button.tsx";
const files = new Set([source]);
describe("conventions", () => {
  it("accepts matching companions", () => {
    expect(checkFile("packages/ui/src/button/Button.fixtures.ts", files, false)).toEqual([]);
  });
  it("reports legacy fixture names", () => {
    expect(
      checkFile("packages/ui/src/button/Button.examples.ts", files, false).map(
        (issue) => issue.rule,
      ),
    ).toContain("fixture-naming");
  });
  it("reports incorrect module and component names", () => {
    expect(checkFile("packages/ui/src/getRandom.ts", files, false)).toHaveLength(1);
    expect(checkFile("packages/ui/src/button.tsx", files, true)).toHaveLength(1);
  });
  it("allows framework names", () => {
    expect(checkFile("apps/site/src/app/[id]/page.tsx", files, true)).toEqual([]);
  });
  it("allows framework names in an app at the repository root", () => {
    for (const file of [
      "src/app/[locale]/(shop)/[...rest]/page.tsx",
      "src/app/[locale]/@header/default.tsx",
      "src/app/[locale]/@auth/(.)sign-in/page.tsx",
      "src/app/feed/@modal/(..)(..)photo/page.tsx",
      "src/app/feed/@modal/(...)photo/page.tsx",
      "src/app/events/calendar.ics/route.ts",
    ])
      expect(checkFile(file, files, file.endsWith("x"))).toEqual([]);
    expect(checkFile("src/app/[locale]/Bad_Name.ts", files, false)).toHaveLength(1);
    expect(checkFile("src/features/[id]/page.tsx", files, true)).toHaveLength(2);
    expect(checkFile("packages/ui/src/app/[id]/page.tsx", files, true)).toHaveLength(2);
  });
  it("checks files under a listed source root that has no src folder", () => {
    const rules = (file: string) =>
      checkFile(file, files, false, false, ["tools/kit"]).map((issue) => issue.rule);
    expect(rules("tools/kit/checks/Bad_Name.ts")).toEqual(["file-naming"]);
    expect(rules("tools/kit/tool.config.ts")).toEqual([]);
    expect(rules("tools/other/Bad_Name.ts")).toEqual([]);
    expect(rules("tools/kit/testing/next.config.ts")).toEqual([]);
    expect(checkFile("packages/ui/src/next.config.ts", files, false)).toHaveLength(1);
  });
  it("rejects production fixture imports", () => {
    expect(checkImport(source, "./Button.fixtures")).toHaveLength(1);
    expect(checkImport("Button.stories.tsx", "./Button.fixtures")).toEqual([]);
  });
});

describe("valid standalone and qualified files", () => {
  for (const file of [
    "apps/site/src/app/cv.pdf/route.ts",
    "packages/ui/src/Card.accent.figma.ts",
    "packages/ui/src/Button.figma.helpers.ts",
    "packages/ui/src/Activity.figma.batch.ts",
    "packages/ui/src/PageLayout.navigation.test.tsx",
    "packages/ui/src/boundaries.test.ts",
    "packages/ui/src/database.generated.ts",
    "packages/ui/src/NavigationReview.fixtures.tsx",
    "packages/ui/src/foundations.stories.tsx",
    "packages/ui/src/index.tsx",
  ]) {
    it(`accepts ${file}`, () => expect(checkFile(file, files, false)).toEqual([]));
  }
  it("rejects duplicated extensions", () =>
    expect(checkFile("packages/ui/src/google-calendar.ts.test.ts", files, false)[0]?.severity).toBe(
      "error",
    ));
  it("rejects singular fixture suffix", () =>
    expect(checkFile("packages/ui/src/DesignBuilder.fixture.ts", files, false)[0]?.rule).toBe(
      "fixture-naming",
    ));
});

describe("severity selection", () => {
  it("selects only the requested severity or all by default", () => {
    const error = checkFile("packages/ui/src/getRandom.ts", files, false)[0]!;
    const warning = checkFile("packages/ui/src/missing.types.ts", files, false)[0]!;
    const info = checkFile("packages/ui/src/story-helpers/helper.ts", files, false)[0]!;
    expect(info?.severity).toBe("info");
    expect(selectViolations([error, warning, info], "info")).toEqual([info]);
    expect(error.severity).toBe("error");
    expect(warning.severity).toBe("warning");
    expect(selectViolations([error, warning], "error")).toEqual([error]);
    expect(selectViolations([error, warning], "warning")).toEqual([warning]);
    expect(selectViolations([error, warning, info])).toEqual([error, warning, info]);
  });
});

describe("hook naming", () => {
  it("preserves camelCase hook names and companions", () => {
    for (const name of [
      "useOutsideClick.ts",
      "useMediaQuery.tsx",
      "useOutsideClick.test.ts",
      "useOutsideClick.fixtures.ts",
    ]) {
      expect(checkFile(`packages/ui/src/hooks/${name}`, files, false)).toEqual([]);
    }
  });
  it("reports legacy kebab-case hook modules when detected", () => {
    expect(
      checkFile("packages/ui/src/hooks/use-outside-click.ts", files, false, true)[0]?.rule,
    ).toBe("hook-naming");
  });
  it("still rejects ordinary camelCase modules", () => {
    expect(checkFile("packages/ui/src/fetchTimeout.ts", files, false)[0]?.rule).toBe("file-naming");
  });
});

describe("role naming", () => {
  it("accepts hyphenated roles and their companions", () => {
    for (const name of ["chat-store.ts", "chat-context.ts", "chat-store.test.ts", "types.ts"]) {
      expect(checkFile(`packages/ui/src/chat/${name}`, files, false)).toEqual([]);
    }
  });
  it("suggests a hyphen for dotted roles", () => {
    const [issue] = checkFile("packages/ui/src/chat/chat.store.ts", files, false);
    expect(issue?.rule).toBe("file-naming");
    expect(suggestedName(issue!)).toBe("chat-store.ts");
  });
});

describe("companion basenames", () => {
  const component = "packages/ui/src/billing/AccountOverview.tsx";
  const hook = "packages/ui/src/billing/useDraft.ts";
  const sources = new Set([component, hook]);

  it("suggests the source basename for a mismatched companion", () => {
    const [test] = checkFile("packages/ui/src/billing/account-overview.test.tsx", sources, false);
    expect(test).toMatchObject({ rule: "companion-basename", severity: "error" });
    expect(suggestedName(test!)).toBe("AccountOverview.test.tsx");
    const [hookTest] = checkFile("packages/ui/src/billing/use-draft.test.tsx", sources, false);
    expect(suggestedName(hookTest!)).toBe("useDraft.test.tsx");
  });
  it("ignores similar sources in other folders", () => {
    expect(checkFile("packages/ui/src/account-overview.test.tsx", sources, false)).toEqual([]);
  });
  it("prefers an exact source over a similar one", () => {
    const both = new Set([component, "packages/ui/src/billing/account-overview.ts"]);
    expect(checkFile("packages/ui/src/billing/account-overview.test.ts", both, false)).toEqual([]);
  });
});

describe("source folders", () => {
  const allowed = { "packages/pages/src": ["editor", "renderer"] };

  it("reports a folder that is not listed", () => {
    expect(checkFolder("packages/pages/src/helpers/text.css", allowed)).toEqual([
      {
        file: "packages/pages/src/helpers/text.css",
        message:
          "Folder helpers is not allowed. Put this in one of these folders: editor, renderer. See docs/conventions.md",
        rule: "source-folders",
        severity: "error",
      },
    ]);
  });
  it.each([
    "packages/pages/src/editor/shared/Page.tsx",
    "packages/pages/src/__mocks__/image.ts",
    "packages/pages/src/index.ts",
    "packages/pages-other/src/helpers/text.ts",
  ])("accepts %s", (file) => {
    expect(checkFolder(file, allowed)).toEqual([]);
  });
});
