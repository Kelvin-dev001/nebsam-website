import { Section, Shell } from '@/components/layout/section';
import { SectionHeading } from '@/components/eseals/data-table';
import {
  ARMING,
  ARMING_NOTE,
  DISARMING,
  DISARMING_NOTE,
  PROCESS_INTRO,
  STAGES,
  type Step,
} from '@/lib/eseals';

/**
 * How it works — five stages, then the arming and disarming steps.
 *
 * Numbered markers are allowed here and only here on the page: every list in
 * this section IS a sequence (CLAUDE.md §6 bans them where it is not). The
 * stages are a horizontal route from lg — release on the left, disarm on the
 * right, like the truck's own journey — and a vertical list on a phone.
 *
 * Dark ground, mono numerals: the one instrument-like surface on the page.
 */
function StepList({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className="mt-5 space-y-5">
      {steps.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
          <span aria-hidden="true" className="pt-0.5 font-mono text-mono text-brand-signal">
            {String(i + 1).padStart(2, '0')}
          </span>
          <p className="text-body text-text-secondary-inverse">
            <span className="font-medium text-text-inverse">{step.title}</span> {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function EsealsProcess() {
  return (
    <Section tone="dark" id="how-it-works" aria-labelledby="how-it-works-heading">
      <Shell>
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="How it works"
          title="How the eSeal process works"
        >
          <p className="mt-5 text-body-lg text-text-secondary-inverse">{PROCESS_INTRO}</p>
        </SectionHeading>

        <h3 className="sr-only">The five stages</h3>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-data border border-border-hairline-inverse bg-border-hairline-inverse lg:grid-cols-5">
          {STAGES.map((stage, i) => (
            <li key={stage.title} className="bg-brand-navy-raised p-5">
              <p className="font-mono text-label uppercase tracking-[0.08em] text-brand-signal">
                Stage {i + 1}
              </p>
              <p className="mt-2 font-display-tight text-h3 text-text-inverse">{stage.title}</p>
              <p className="mt-2 text-body-sm text-text-secondary-inverse">{stage.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="font-display-tight text-h3 text-text-inverse">
              Arming at the departure station
            </h3>
            <StepList steps={ARMING} label="Arming steps" />
            <p className="mt-6 border-l-2 border-state-warn pl-4 text-body text-text-secondary-inverse">
              {ARMING_NOTE}
            </p>
          </div>
          <div>
            <h3 className="font-display-tight text-h3 text-text-inverse">
              Disarming and hand-over at the exit or destination station
            </h3>
            <StepList steps={DISARMING} label="Disarming steps" />
            <p className="mt-6 border-l-2 border-state-warn pl-4 text-body text-text-secondary-inverse">
              {DISARMING_NOTE}
            </p>
          </div>
        </div>
      </Shell>
    </Section>
  );
}
