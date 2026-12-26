import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft, PageForgeSectionTheme } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { SlidersHorizontal } from "@mystudio/ui/icons";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";

import { sectionName } from "../../document/pages/editor";
import { layoutChoices } from "../../document/sections/layout-choices";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { ServiceLayoutFields } from "../section-builder/ServiceLayoutFields";
import { SimpleAskAi, SimpleAskAiText } from "./SimpleAskAi";
import { type DescribePhoto, SimplePhotoText } from "./SimplePhotoText";

type Section = PageForgePageDraft["sections"][number];

function Layouts({
  section,
  preview,
}: {
  section: Section;
  preview: SimpleSectionPanelProps["preview"];
}) {
  const t = useMessages().studio.sectionTools.simpleEditor;
  const choices =
    section.document.kind === "composition"
      ? layoutChoices({ document: section.document, id: section.id })
      : [];
  if (!choices.length) return null;
  return (
    <fieldset className="flex flex-wrap gap-xs">
      <legend className="mb-xs">{t.layout}</legend>
      {choices.map((choice) => (
        <Button
          aria-pressed={choice.current}
          key={choice.id}
          onClick={() => !choice.current && preview(choice.section)}
          size="sm"
          variant={choice.current ? "default" : "outline"}
        >
          {t.layouts[choice.id]}
        </Button>
      ))}
    </fieldset>
  );
}

export type SimpleSectionPanelProps = {
  section?: Section;
  visible: boolean;
  setVisible: (visible: boolean) => void;
  preview: (section: Section) => void;
  assistant?: SectionAssistant;
  revision: number;
  theme?: PageForgeSectionTheme;
  assetUrl?: (id: string) => string;
  /** Present only where photos may be sent to the AI provider. */
  describePhoto?: DescribePhoto;
  /** Opens every other setting of the section. */
  more: () => void;
};

/** The few things most owners change, beside the page. */
export function SimpleSectionPanel(props: SimpleSectionPanelProps) {
  const { section, visible, setVisible, preview, assistant, revision, more } = props;
  const { assetUrl, describePhoto } = props;
  const t = useMessages().studio.sectionTools.simpleEditor;
  if (!section)
    return (
      <section aria-label={t.options} data-simple-panel="">
        <p>{t.hint}</p>
      </section>
    );
  const draft = structuredClone(section);
  const doc = draft.document;
  const refresh = () => preview(draft);
  const composed = doc.kind === "composition" ? doc : undefined;
  // The first button with its own text, in the header or else the footer.
  const button = [composed?.header, composed?.footer]
    .flatMap((region) => region?.actions ?? [])
    .flatMap((item) => (item.kind === "studio-button" ? [item] : []))[0];
  const group = composed?.content.find((node) => node.kind === "group");
  return (
    <section aria-label={t.options} data-simple-panel="">
      <h2>{sectionName(section)}</h2>
      {composed && (
        <>
          <TextField
            label={t.heading}
            onChange={(event) => {
              composed.header = {
                ...composed.header,
                title: event.currentTarget.value || undefined,
              };
              refresh();
            }}
            value={composed.header?.title ?? ""}
          />
          {assistant && (
            <SimpleAskAi
              assistant={assistant}
              key={`${section.id}-title`}
              onApply={preview}
              revision={revision}
              section={{ document: composed, id: section.id }}
            />
          )}
          <TextField
            label={t.intro}
            onChange={(event) => {
              composed.header = { ...composed.header, description: event.currentTarget.value };
              refresh();
            }}
            rows={3}
            textarea
            value={composed.header?.description ?? ""}
          />
          {assistant && (
            <SimpleAskAi
              assistant={assistant}
              field="description"
              key={`${section.id}-description`}
              onApply={preview}
              revision={revision}
              section={{ document: composed, id: section.id }}
            />
          )}
          {button && (
            <TextField
              label={t.button}
              onChange={(event) => {
                button.label = event.currentTarget.value;
                refresh();
              }}
              value={button.label}
            />
          )}
          {group && (
            <ServiceLayoutFields
              group={group}
              onChange={(collection) => {
                group.collection = collection;
                refresh();
              }}
            />
          )}
          {assetUrl && (
            <SimplePhotoText
              assetUrl={assetUrl}
              describe={describePhoto}
              onApply={preview}
              section={{ document: composed, id: section.id }}
            />
          )}
          <Layouts preview={preview} section={section} />
        </>
      )}
      <div className="flex items-center justify-between gap-sm">
        <span aria-hidden="true">{t.show}</span>
        <Switch aria-label={t.show} checked={visible} onCheckedChange={setVisible} />
      </div>
      {assistant && composed && (
        <SimpleAskAiText
          assistant={assistant}
          onApply={preview}
          revision={revision}
          section={{ document: composed, id: section.id }}
        />
      )}
      <Button onClick={more} variant="outline">
        <SlidersHorizontal />
        {t.more}
      </Button>
    </section>
  );
}
