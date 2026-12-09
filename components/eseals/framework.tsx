import { Section, Shell } from '@/components/layout/section';
import { DataTable, SectionHeading } from '@/components/eseals/data-table';
import { FRAMEWORK, KRA_LIST, TIMELINE } from '@/lib/eseals';

const h3 = 'font-display-tight text-h3 text-text-primary';
const body = 'mt-3 text-body text-text-secondary';

/**
 * What changed in 2026 — the KRA Multi-Vendor User-Owned eSeals Framework.
 *
 * Two columns from lg: the change and what it means for the reader on the
 * left, KRA's side (vendors, wet cargo, documents, where to check) on the
 * right. Stacked, the reader's half comes first, because that is the half a
 * driver at a yard needs.
 */
export function EsealsFramework() {
  return (
    <Section tone="light" id="what-changed" aria-labelledby="what-changed-heading">
      <Shell>
        <SectionHeading
          id="what-changed-heading"
          eyebrow="What changed in 2026"
          title="The KRA Multi-Vendor User-Owned eSeals Framework"
        >
          <p className="mt-5 text-body-lg text-text-secondary">{FRAMEWORK.intro}</p>
          <p className="mt-4 text-body text-text-secondary">{FRAMEWORK.standard}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div className="space-y-10">
            <div>
              <h3 className={h3}>Why KRA made the change</h3>
              <p className={body}>{FRAMEWORK.why}</p>
            </div>
            <div>
              <h3 className={h3}>Who must comply</h3>
              <p className={body}>{FRAMEWORK.who}</p>
            </div>
            <div>
              <h3 className={h3}>What it means for the transporter</h3>
              <ul className="mt-3 space-y-3">
                {FRAMEWORK.forTransporter.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-brand-signal-ink pl-4 text-body text-text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className={h3}>What KRA requires of vendors</h3>
              <p className={body}>{FRAMEWORK.vendors}</p>
            </div>
            <div>
              <h3 className={h3}>Wet cargo</h3>
              <p className={body}>{FRAMEWORK.wetCargo}</p>
            </div>
            <div>
              <h3 className={h3}>Governing documents</h3>
              <p className={body}>{FRAMEWORK.documents}</p>
            </div>
            <div>
              <h3 className={h3}>Where to find the approved vendor list</h3>
              <p className={body}>
                On{' '}
                <a
                  href={KRA_LIST.site.href}
                  className="text-brand-signal-ink underline underline-offset-4"
                  rel="noopener"
                >
                  {KRA_LIST.site.label}
                </a>
                , by email to{' '}
                <a
                  href={`mailto:${KRA_LIST.email}`}
                  className="text-brand-signal-ink underline underline-offset-4"
                >
                  {KRA_LIST.email}
                </a>
                , or at {KRA_LIST.office}, or any customs office.
              </p>
            </div>
          </div>
        </div>

        <h3 className={`${h3} mt-14`}>How the framework came in</h3>
        <DataTable
          caption="How the KRA multi-vendor eSeals framework came in, oldest first"
          headers={['Date', 'Step']}
          rows={TIMELINE.map((t) => [
            <span key="date" className="whitespace-nowrap font-mono text-mono">
              {t.date}
            </span>,
            t.step,
          ])}
          minWidth="20rem"
        />

        <div className="mt-12 max-w-prose border-t border-border-hairline pt-8">
          <p className="text-body-lg text-text-secondary">{FRAMEWORK.closing[0]}</p>
          <p className="mt-2 text-body-lg font-medium text-text-primary">{FRAMEWORK.closing[1]}</p>
        </div>
      </Shell>
    </Section>
  );
}
