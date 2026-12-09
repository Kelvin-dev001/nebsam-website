import { Section, Shell } from '@/components/layout/section';
import { DataTable, SectionHeading } from '@/components/eseals/data-table';
import { CONTACTS, DO_DONT, INCIDENTS, RULES, RULES_INTRO } from '@/lib/eseals';

const h3 = 'font-display-tight text-h3 text-text-primary';

/**
 * Transporter obligations — three rules, do and don't, and what happens when
 * something goes wrong.
 *
 * The three rules are the part a driver must remember, so they are set large
 * and numbered (they are the brief's ordered list). Do / don't is a two-column
 * table, so each "do" sits beside the "don't" it pairs with; the brief wrote
 * it that way and the pairing is the information. The words "Do" and "Don't"
 * carry the meaning; no colour is asked to.
 */
export function EsealsTransporterRules() {
  return (
    <Section tone="light" id="transporter-rules" aria-labelledby="transporter-rules-heading">
      <Shell>
        <SectionHeading
          id="transporter-rules-heading"
          eyebrow="Rules for drivers and transporters"
          title="Transporter obligations"
        >
          <p className="mt-5 text-body-lg text-text-secondary">{RULES_INTRO}</p>
        </SectionHeading>

        <h3 className={`${h3} mt-12`}>Three rules to remember</h3>
        <ol className="mt-6 grid gap-8 border-t border-border-strong pt-8 md:grid-cols-3">
          {RULES.map((rule, i) => (
            <li key={rule.title}>
              <span aria-hidden="true" className="font-mono text-mono text-brand-signal-ink">
                Rule {i + 1}
              </span>
              <p className="mt-2 font-display-tight text-h3 text-text-primary">{rule.title}</p>
              <p className="mt-2 text-body text-text-secondary">{rule.text}</p>
            </li>
          ))}
        </ol>

        <h3 className={`${h3} mt-16`}>Do and don&rsquo;t</h3>
        <DataTable
          caption="Do and don't for drivers and transporters"
          headers={['Do', "Don't"]}
          rows={DO_DONT.map((r) => [r.do, r.dont])}
          minWidth="32rem"
        />

        <h3 className={`${h3} mt-16`}>When something goes wrong</h3>
        <DataTable
          caption="When something goes wrong: what happens and how fast"
          headers={['Situation', 'What happens', 'Response time']}
          rows={INCIDENTS.map((r) => [r.situation, r.happens, r.time])}
          minWidth="44rem"
        />

        <h3 className={`${h3} mt-16`}>Who to contact</h3>
        <DataTable
          caption="Who to contact in each situation"
          headers={['Situation', 'Contact']}
          rows={CONTACTS.map((r) => [r.situation, r.contact])}
          minWidth="28rem"
        />
      </Shell>
    </Section>
  );
}
