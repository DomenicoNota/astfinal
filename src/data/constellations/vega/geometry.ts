import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * Vega at the apex, with the small parallelogram of Lyra hanging below it.
 * 'upper-right' is the corner nearest the Milky Way gap to Altair.
 * Coordinates are local to the constellation's centre (y grows downward).
 */
export const vegaGeometry: ConstellationGeometry = {
  stars: [
    { id: 'vega', x: -55, y: -133, size: 1.5, brightness: 1 },
    { id: 'upper-right', x: 19, y: -55, size: 0.9 },
    { id: 'upper-left', x: -85, y: -9, size: 0.9 },
    { id: 'lower-right', x: 110, y: 70, size: 0.9 },
    { id: 'lower-left', x: 11, y: 127, size: 0.9 },
  ],
  connections: [
    ['vega', 'upper-right'],
    ['vega', 'upper-left'],
    ['upper-right', 'upper-left'],
    ['upper-right', 'lower-right'],
    ['lower-right', 'lower-left'],
    ['lower-left', 'upper-left'],
  ],
};
