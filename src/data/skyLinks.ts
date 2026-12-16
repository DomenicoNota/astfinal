import type { SkyLink } from '../types/link';
import { assertValidSkyLinks } from '../utils/validateSkyLinks';
import { constellations } from './constellationRegistry';

/**
 * Faint connections drawn between stars of different constellations,
 * shown only in the whole-sky overview. To add one, append it here.
 */
export const skyLinks: readonly SkyLink[] = assertValidSkyLinks(
  [
    {
      from: { constellationId: 'vega', starId: 'upper-right' },
      to: { constellationId: 'altair', starId: 'crossing-point' },
    },
  ],
  constellations,
);
