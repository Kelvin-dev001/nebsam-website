import { Section, Shell } from '@/components/layout/section';
import { DataTable, SectionHeading } from '@/components/eseals/data-table';
import { COMPARISON, ECTS, RECTS } from '@/lib/eseals';

const h3 = 'font-display-tight text-h3 text-text-primary';

/**
 * RECTS and ECTS — the platform and the service, then side by side.
 *
 * Written as two definitions and a comparison table rather than two matching
 * cards: the point is the contrast between them, and a table is the honest
 * shape for a contrast. The table is the brief's six rows, unchanged.
 */
export function EsealsRectsEcts() {
  return (
    <Section tone="paper" id="rects-ects" aria-labelledby="rects-ects-heading">
      <Shell>
        <SectionHeading
          id="rects-ects-heading"
          eyebrow="RECTS and ECTS"
          title="RECTS and ECTS explained"
        >
          <p className="mt-5 text-body-lg text-text-secondary">{ECTS.summary}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className={h3}>What RECTS is</h3>
            <p className="mt-3 text-body text-text-secondary">{RECTS.definition}</p>
            <dl className="mt-6 border-t border-border-hairline">
              {RECTS.facts.map((fact) => (
                <div key={fact.label} className="border-b border-border-hairline py-4">
                  <dt className="text-body font-medium text-text-primary">{fact.label}</dt>
                  <dd className="mt-1 text-body text-text-secondary">{fact.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-body-lg font-medium text-text-primary">{RECTS.summary}</p>
          </div>

          <div>
            <h3 className={h3}>What ECTS is</h3>
            <p className="mt-3 text-body text-text-secondary">{ECTS.definition}</p>
            <h4 className="mt-8 text-body-lg font-medium text-text-primary">The eSeal device</h4>
            <p className="mt-2 text-body text-text-secondary">{ECTS.device}</p>
          </div>
        </div>

        <h3 className={`${h3} mt-14`}>Side by side</h3>
        <DataTable
          caption="RECTS and ECTS compared"
          headers={['', 'RECTS', 'ECTS']}
          rows={COMPARISON.map((r) => [r.row, r.rects, r.ects])}
          scroll
        />
      </Shell>
    </Section>
  );
}
