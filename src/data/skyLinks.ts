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
    {
      from: { constellationId: 'corona-borealis', starId: 'theta' },
      to: { constellationId: 'chanda-mamas-ring', starId: 'the-courtyard' },
    },
    {
      from: { constellationId: 'corona-borealis', starId: 'alphecca' },
      to: { constellationId: 'the-hourglass', starId: 'the-long-term-view' },
    },
    {
      from: { constellationId: 'corona-borealis', starId: 'gamma' },
      to: { constellationId: 'tree-of-belonging', starId: 'accountable-to-knowledge' },
    },
    {
      from: { constellationId: 'corona-borealis', starId: 'epsilon' },
      to: { constellationId: 'pleiades', starId: 'electra' },
    },
  ],
  constellations,
);
