// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { type DescribePhoto, SimplePhotoText } from "./SimplePhotoText";

const assetId = "20000000-0000-4000-8000-000000000009";
const section = pageForgeSectionDraftSchema.parse({
  document: {
    content: [
      {
        id: "20000000-0000-4000-8000-000000000002",
        kind: "media",
        media: { alt: "", assetId, crop: "fit" },
      },
    ],
    kind: "composition",
    schemaVersion: 2,
  },
  id: "20000000-0000-4000-8000-000000000001",
});

const described = (alt: string) => ({
  ...section,
  document: {
    ...section.document,
    content: [expect.objectContaining({ media: { alt, assetId, crop: "fit" } })],
  },
});

function show(describePhoto?: DescribePhoto) {
  const onApply = vi.fn();
  render(
    <SimplePhotoText
      assetUrl={(id) => `/assets/${id}`}
      describe={describePhoto}
      onApply={onApply}
      section={section}
    />,
  );
  return onApply;
}

describe("Simple photo descriptions", () => {
  afterEach(cleanup);

  it("changes only the description that is typed, and offers no AI unless it is passed", () => {
    const onApply = show();

    fireEvent.change(screen.getByLabelText("Photo description"), {
      target: { value: "A map" },
    });

    expect(onApply).toHaveBeenCalledExactlyOnceWith(described("A map"));
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("says where the photo goes and applies a suggestion only when it is used", async () => {
    const describePhoto = vi.fn<DescribePhoto>(async () => ({ description: "A map on a table" }));
    const onApply = show(describePhoto);
    expect(screen.getByText(/sends this photo to OpenAI/i)).toBeTruthy();
    const ask = () => fireEvent.click(screen.getByRole("button", { name: "Describe with AI" }));

    ask();
    await screen.findByText("A map on a table");
    fireEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(onApply).not.toHaveBeenCalled();

    ask();
    await screen.findByText("A map on a table");
    fireEvent.click(screen.getByRole("button", { name: "Use description" }));

    expect(describePhoto).toHaveBeenCalledWith(assetId, expect.any(String));
    expect(onApply).toHaveBeenCalledExactlyOnceWith(described("A map on a table"));
  });

  it("explains a refused request", async () => {
    show(async () => ({ error: "quota" }));

    fireEvent.click(screen.getByRole("button", { name: "Describe with AI" }));

    expect((await screen.findByRole("alert")).textContent).toContain("AI allowance");
  });
});
