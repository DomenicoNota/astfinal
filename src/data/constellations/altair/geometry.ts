import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * Altair flanked by two companions, with a hub star carrying the tail.
 * 'crossing-point' is the corner nearest the Milky Way gap to Vega.
 * Coordinates are local to the constellation's centre (y grows downward).
 */
export const altairGeometry: ConstellationGeometry = {
  stars: [
    { id: 'altair', x: -43, y: -38, size: 1.5, brightness: 1 },
    { id: 'upper-companion', x: -71, y: -85, size: 0.85 },
    { id: 'lower-companion', x: -14, y: 9, size: 0.85, decorative: true },
    { id: 'crossing-point', x: 32, y: -56, size: 0.95 },
    { id: 'tail', x: -15, y: 119, size: 0.85 },
  ],
  connections: [
    ['altair', 'upper-companion'],
    ['altair', 'lower-companion'],
    ['altair', 'crossing-point'],
    ['crossing-point', 'tail'],
  ],
};
