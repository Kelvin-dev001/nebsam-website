import { Eyebrow, Section, Shell } from '@/components/layout/section';
import { Breadcrumbs, type Crumb } from '@/components/layout/breadcrumbs';
import { OnThisPage, type TocItem } from '@/components/layout/on-this-page';
import { ContactButtons } from '@/components/eseals/contact-buttons';
import { HERO } from '@/lib/eseals';

/**
 * Hero — the brief's eyebrow, H1, subheading, two actions and trust strip.
 *
 * The action row carries `id="eseal-actions"`: the phone call bar
 * (call-bar.tsx) opens once this row has scrolled above the screen, so the
 * reader is never without a way to call, and never sees the same buttons twice.
 */
export function EsealsHero({ trail, contents }: { trail: Crumb[]; contents: TocItem[] }) {
  return (
    <Section tone="dark" bleed>
      <Shell className="pb-12 pt-10 md:pb-16 md:pt-14">
        <Breadcrumbs trail={trail} />

        <Eyebrow className="mt-8">{HERO.eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-[18ch] font-display text-h1 text-text-inverse md:text-md-display">
          {HERO.title}
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-text-secondary-inverse">
          {HERO.subheading}
        </p>

        <ContactButtons id="eseal-actions" context="hero" />

        {/* The trust strip: three facts, not badges. Stacked at every width:
            the first is a long line, and run together with separators it
            wrapped mid-item and stranded the dots (seen at 1536px). */}
        <ul className="mt-8 flex max-w-prose flex-col gap-1.5 border-l-2 border-state-warn pl-4 text-body-sm text-text-secondary-inverse">
          {HERO.trust.map((item, i) => (
            <li key={item} className={i === 0 ? 'font-medium text-text-inverse' : undefined}>
              {item}
            </li>
          ))}
        </ul>

        <OnThisPage items={contents} variant="inline" />
      </Shell>
    </Section>
  );
}
