import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/json-ld';
import type { TocItem } from '@/components/layout/on-this-page';
import { SolutionFaqs } from '@/components/solution/solution-faqs';
import { EsealsHero } from '@/components/eseals/hero';
import { EsealsNotice } from '@/components/eseals/notice';
import { EsealsFramework } from '@/components/eseals/framework';
import { EsealsRectsEcts } from '@/components/eseals/rects-ects';
import { EsealsProcess } from '@/components/eseals/process';
import { EsealsTransporterRules } from '@/components/eseals/transporter-rules';
import { EsealsWhyNebsam } from '@/components/eseals/why-nebsam';
import { EsealsStations } from '@/components/eseals/stations';
import { EsealsClosing } from '@/components/eseals/closing-cta';
import { EsealsCallBar } from '@/components/eseals/call-bar';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema, faqSchema, jsonLdGraph, serviceSchema } from '@/lib/seo/schema';
import { ROUTES } from '@/lib/constants';
import { FAQS, HERO, META, NEBSAM_INTRO } from '@/lib/eseals';

/**
 * eSEALS — KRA customs eSeals under the Multi-Vendor User-Owned eSeals
 * Framework (Sprint 17). Source: the eSeal content brief, Kelvin, 9 Dec 2026.
 *
 * Static: every word is in lib/eseals.ts and lib/company.ts, nothing reads the
 * database, so the page is prerendered at build and needs no revalidation.
 *
 * Section order is the brief's "suggested page structure", as Kelvin set it:
 * hero, notice, what changed, RECTS vs ECTS, how it works, transporter rules,
 * why Nebsam and services, station coverage, FAQs, closing call to action.
 *
 * This page replaced /solutions/container-e-seal, which 301s here, as does the
 * old site's /services/electronic-cargo-tracking-system (next.config.mjs).
 */

export const metadata: Metadata = buildMetadata({
  title: META.title,
  description: META.description,
  path: ROUTES.eseals,
});

const TRAIL = [
  { name: 'Home', path: ROUTES.home },
  { name: 'eSeals', path: ROUTES.eseals },
];

const CONTENTS: TocItem[] = [
  { id: 'what-changed', label: 'What changed' },
  { id: 'rects-ects', label: 'RECTS and ECTS' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'transporter-rules', label: 'Transporter rules' },
  { id: 'why-nebsam', label: 'Why Nebsam' },
  { id: 'stations', label: 'Station contacts' },
  { id: 'questions', label: 'Questions' },
];

export default function EsealsPage() {
  // Schema from the same constants the page renders: markup that contradicts
  // the visible page is worse than none.
  const graph = jsonLdGraph([
    serviceSchema({
      name: 'ECTS eSeal services',
      serviceType: 'Electronic cargo tracking seals (eSeals) for cargo under customs control',
      description: `${HERO.subheading} ${NEBSAM_INTRO}`,
      path: ROUTES.eseals,
      areaServed: [
        { '@type': 'Country', name: 'Kenya' },
        { '@type': 'Place', name: 'Northern Corridor' },
      ],
    }),
    breadcrumbSchema(TRAIL),
    faqSchema(FAQS),
  ]);

  return (
    <main id="main">
      <JsonLd json={graph} />
      <EsealsHero trail={TRAIL} contents={CONTENTS} />
      <EsealsNotice />
      <EsealsFramework />
      <EsealsRectsEcts />
      <EsealsProcess />
      <EsealsTransporterRules />
      <EsealsWhyNebsam />
      <EsealsStations />
      <SolutionFaqs faqs={FAQS} />
      <EsealsClosing />
      <EsealsCallBar />
    </main>
  );
}
