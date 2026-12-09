import { Section, Shell } from '@/components/layout/section';
import { SectionHeading } from '@/components/eseals/data-table';
import { ESEAL_STATIONS, telHref } from '@/lib/company';

/**
 * Station coverage — who to call at each station.
 *
 * TWO COLUMNS, so it fits a 360px phone without scrolling sideways: the
 * station with its type beneath, and the officer with the number beneath. The
 * number is what a driver at the yard needs, so it is never off-screen. One
 * real <table> at every width, rather than a table on desktop and a second
 * copy as cards on a phone: one DOM, one thing for a crawler to read.
 *
 * Every number is a tel: link. Rwanda (+250) and Uganda (+256) numbers keep
 * their international form, because a Kenyan phone dials them that way.
 *
 * Rows the brief still marks "[name]" / "[phone]" are absent from
 * ESEAL_STATIONS (register V105). These are officers at stations, not offices.
 */
export function EsealsStations() {
  return (
    <Section tone="paper" id="stations" aria-labelledby="stations-heading">
      <Shell>
        <SectionHeading id="stations-heading" eyebrow="Station coverage" title="Station contacts">
          <p className="mt-5 text-body-lg text-text-secondary">
            The Nebsam officer at each station, with their phone or WhatsApp number.
          </p>
        </SectionHeading>

        <div className="mt-8 max-w-3xl">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Nebsam eSeal station contacts</caption>
            <thead>
              <tr className="border-b border-border-strong">
                <th
                  scope="col"
                  className="py-3 pr-4 font-mono text-label uppercase tracking-[0.08em] text-text-secondary"
                >
                  Station
                </th>
                <th
                  scope="col"
                  className="py-3 font-mono text-label uppercase tracking-[0.08em] text-text-secondary"
                >
                  Nebsam officer
                </th>
              </tr>
            </thead>
            <tbody>
              {ESEAL_STATIONS.map((s) => (
                <tr key={s.station} className="border-b border-border-hairline align-top">
                  <th scope="row" className="py-3.5 pr-4 font-normal">
                    <span className="block text-body font-medium text-text-primary">
                      {s.station}
                    </span>
                    <span className="mt-0.5 block text-body-sm text-text-secondary">{s.type}</span>
                  </th>
                  <td className="py-3.5">
                    <span className="block text-body text-text-primary">{s.officer}</span>
                    <span className="flex flex-col">
                      {s.phones.map((phone) => (
                        <a
                          key={phone.e164}
                          href={telHref(phone)}
                          className="inline-flex min-h-11 items-center whitespace-nowrap font-mono text-mono text-brand-signal-ink underline underline-offset-4"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Shell>
    </Section>
  );
}
