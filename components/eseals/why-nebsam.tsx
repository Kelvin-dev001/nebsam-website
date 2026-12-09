import { Section, Shell } from '@/components/layout/section';
import { DataTable, SectionHeading } from '@/components/eseals/data-table';
import { NEBSAM_INTRO, SERVICES, WHY_NEBSAM } from '@/lib/eseals';

const h3 = 'font-display-tight text-h3 text-text-inverse';

/**
 * Why Nebsam, and the services — the brief's "Nebsam as an ECTS vendor".
 *
 * The seven reasons are a ruled two-column list, not a card grid: they are
 * read, not compared or acted on one by one (ADR-0008). The services are a
 * table because each row pairs a service with what the customer gets.
 */
export function EsealsWhyNebsam() {
  return (
    <Section tone="dark" id="why-nebsam" aria-labelledby="why-nebsam-heading">
      <Shell>
        <SectionHeading
          id="why-nebsam-heading"
          eyebrow="Nebsam as an ECTS vendor"
          title="Why choose Nebsam"
        >
          <p className="mt-5 text-body-lg text-text-secondary-inverse">{NEBSAM_INTRO}</p>
        </SectionHeading>

        <ul className="mt-10 grid gap-x-16 border-t border-border-hairline-inverse md:grid-cols-2">
          {WHY_NEBSAM.map((item) => (
            <li key={item.title} className="border-b border-border-hairline-inverse py-5">
              <p className="text-body-lg font-medium text-text-inverse">{item.title}</p>
              <p className="mt-1 text-body text-text-secondary-inverse">{item.text}</p>
            </li>
          ))}
        </ul>

        <h3 className={`${h3} mt-16`}>Our eSeal services</h3>
        <DataTable
          caption="Nebsam eSeal services and what the customer gets"
          headers={['Service', 'What you get']}
          rows={SERVICES.map((s) => [s.service, s.gets])}
          minWidth="30rem"
        />

        {/*
          SEAL MODELS AND KEY FEATURES — GOES HERE.
          The brief's table (dry cargo eSeal / e-fuel seal: model, used on,
          battery life, position reporting, tamper alerts, photo) is still all
          placeholders, so it is left out rather than published half-filled.
          Register V106. Add it once Nebsam supplies the model names, features
          and photos; every model meets KRA's technical standard and
          integrates with EAC RECTS.
        */}
      </Shell>
    </Section>
  );
}
