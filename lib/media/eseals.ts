import type { BandPhoto } from '@/lib/media/types';
import crossBorderPortrait from '@/assets/photos/industries/cross-border-transport-portrait.jpg';
import crossBorderWide from '@/assets/photos/industries/cross-border-transport-wide.jpg';

/**
 * PHOTOGRAPHS: the /eseals hero.
 *
 * Its own module, not an import of INDUSTRY_PHOTOS: Next bundles every image a
 * page's code imports, so taking one photo from the industries registry would
 * make /eseals carry all thirteen (see lib/media/industries.ts).
 *
 * THE PHOTO IS THE CROSS-BORDER INDUSTRY SCENE, REUSED (Kelvin, 15 Dec 2026):
 * a container truck at a border post. Same files, same review
 * (manifest.json, industry-cross-border-transport). Chosen over the e-seal
 * blog cover because that one shows an AI-drawn seal, which on this page
 * would be read as Nebsam's own eSeal while no seal photo exists (V106). Over
 * the "Cargo tracking (ECTS)" source in the Drive folder too: it shows a
 * CUSTOMS uniform and gantry, a shipping line's name and a mock platform
 * panel, each ruled out by brief 3.6.
 */
export const ESEALS_HERO_PHOTO: BandPhoto = {
  wide: crossBorderWide,
  portrait: crossBorderPortrait,
  alt: 'A container truck stopped at a border post under a Kenyan flag, with officials checking its papers.',
};
