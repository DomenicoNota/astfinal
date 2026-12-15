import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * A tight knot of seven stars, Alcyone brightest at the centre with the
 * other six gathered close around it. 'electra' faces toward chanda-mamas-ring.
 * Coordinates are local to the constellation's centre (y grows downward).
 */
export const pleiadesGeometry: ConstellationGeometry = {
  stars: [
    { id: 'alcyone', x: 0, y: 0, size: 1.4, brightness: 1 },
    { id: 'maia', x: -35, y: -45 },
    { id: 'electra', x: -55, y: -10 },
    { id: 'taygeta', x: -30, y: 30 },
    { id: 'celaeno', x: 20, y: -50 },
    { id: 'sterope', x: 45, y: -15 },
    { id: 'merope', x: 35, y: 35 },
  ],
  connections: [
    ['alcyone', 'maia'],
    ['alcyone', 'electra'],
    ['alcyone', 'taygeta'],
    ['alcyone', 'celaeno'],
    ['alcyone', 'sterope'],
    ['alcyone', 'merope'],
  ],
};
