import { WizardStepper } from "@mystudio/ui/wizard-stepper";

import type { StartLabels } from "./start-messages";

/** The three setup steps as a plain bar: no card around it and no written step count. */
export function SetupSteps({
  backHref,
  current,
  labels,
}: {
  current: 1 | 2;
  labels: StartLabels;
  /** Lets the second step return to the first. */
  backHref?: string;
}) {
  return (
    <WizardStepper
      className="mx-auto w-full max-w-xl border-0 bg-transparent p-0 text-center shadow-none [&>p]:sr-only [&_li>span]:whitespace-normal"
      current={current}
      label={current === 1 ? labels.stepChoose : labels.stepMake}
      steps={[
        { href: backHref, title: `1 ${labels.stepChoose}` },
        { title: `2 ${labels.stepMake}` },
        { title: labels.stepDraft },
      ]}
    />
  );
}
