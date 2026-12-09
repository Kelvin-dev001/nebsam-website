import { Eyebrow, Section, Shell } from '@/components/layout/section';
import { ContactButtons } from '@/components/eseals/contact-buttons';
import { CLOSING } from '@/lib/eseals';

/** The closing call to action — the brief's wording, both actions again. */
export function EsealsClosing() {
  return (
    <Section tone="dark" aria-labelledby="closing-heading">
      <Shell>
        <div className="max-w-prose">
          <Eyebrow>24/7 eSeal desk</Eyebrow>
          <h2
            id="closing-heading"
            className="mt-4 font-display text-h2 text-text-inverse md:text-md-h2"
          >
            {CLOSING.title}
          </h2>
          <p className="mt-5 text-body-lg text-text-secondary-inverse">{CLOSING.text}</p>
        </div>
        <ContactButtons context="closing" />
      </Shell>
    </Section>
  );
}
