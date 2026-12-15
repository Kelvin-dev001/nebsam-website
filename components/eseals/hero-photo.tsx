import { getImageProps } from 'next/image';
import { AfterLoad } from '@/components/ui/after-load';
import { ESEALS_HERO_PHOTO } from '@/lib/media/eseals';

/**
 * The /eseals hero photograph (Sprint 17, Kelvin 15 Dec 2026). The Home hero's
 * composition (components/home/hero-photo.tsx), without its telemetry panel:
 *
 *   below lg   in the flow, UNDER the hero text: the H1 is read first and stays
 *              the LCP element, and no text ever sits on the photo.
 *   lg and up  behind the whole hero, with the solid navy scrim over the text
 *              column (`.hero-scrim`, `.hero-copy` in components/ui/media.css),
 *              so every ratio on the hero is the plain one on brand-navy.
 *
 * Art-directed: 4:5 for phones, 3:2 from 640px, so a phone never downloads the
 * landscape. Rendered after `load` (AfterLoad, ADR-0009 §4): it is not the
 * point of the page, and the navy ground stands in until it arrives, into a
 * box that already has its size.
 */
export function EsealsHeroPhoto() {
  const common = { alt: ESEALS_HERO_PHOTO.alt, sizes: '100vw' };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: ESEALS_HERO_PHOTO.wide });
  const {
    props: { srcSet: portraitSrcSet, ...img },
  } = getImageProps({ ...common, src: ESEALS_HERO_PHOTO.portrait });

  return (
    <div className="relative aspect-[4/5] sm:aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
      <AfterLoad fallback={null}>
        <picture>
          <source media="(min-width: 640px)" srcSet={wideSrcSet} sizes="100vw" />
          <img
            {...img}
            srcSet={portraitSrcSet}
            alt={ESEALS_HERO_PHOTO.alt}
            decoding="async"
            className="h-full w-full object-cover object-[72%_55%] lg:object-[85%_60%]"
          />
        </picture>
      </AfterLoad>

      {/* Scrim: decorative, no text is ever on an unscreened part of the photo. */}
      <div aria-hidden="true" className="hero-scrim absolute inset-0" />
    </div>
  );
}
