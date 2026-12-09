import { Eyebrow, Section, Shell } from '@/components/layout/section';
import { NOTICE } from '@/lib/eseals';

/**
 * The notice banner — the change every reader on this page has to know first.
 *
 * Amber is signal in this palette (CLAUDE.md §6), and this is a change of
 * state, so the rule and the dot are amber. The TEXT stays text-primary on
 * paper: amber as text on a light ground fails (2.90:1).
 */
export function EsealsNotice() {
  return (
    <Section tone="paper" bleed aria-labelledby="notice-heading">
      <Shell className="py-8 md:py-10">
        <div className="max-w-prose border-l-4 border-state-warn pl-5">
          <Eyebrow dot>
            <span id="notice-heading">Notice</span>
          </Eyebrow>
          <p className="mt-3 text-body-lg font-medium text-text-primary">{NOTICE}</p>
        </div>
      </Shell>
    </Section>
  );
}
