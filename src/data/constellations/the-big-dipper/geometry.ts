import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * The Big Dipper's real asterism shape: a four-star bowl (dubhe, merak,
 * phecda, megrez) trailing into a three-star handle (alioth, mizar, alkaid).
 * Coordinates are local to the constellation's centre (y grows downward).
 */
export const bigDipperGeometry: ConstellationGeometry = {
  stars: [
    { id: 'starting-point', x: -20, y: -160, size: 1.1, brightness: 1 },
    { id: 'astronomy-and-environment', x: -70, y: -60 },
    { id: 'indigenous-astronomy', x: 30, y: -30 },
    { id: 'archaeoastronomy', x: 60, y: -120, size: 1.05 },
    { id: 'ethics-in-astronomy', x: 140, y: -90 },
    { id: 'seven-generations', x: 210, y: -40 },
    { id: 'personal-reflection', x: 270, y: 30, size: 1.1 },
  ],
  connections: [
    ['starting-point', 'astronomy-and-environment'],
    ['astronomy-and-environment', 'indigenous-astronomy'],
    ['indigenous-astronomy', 'archaeoastronomy'],
    ['archaeoastronomy', 'starting-point'],
    ['archaeoastronomy', 'ethics-in-astronomy'],
    ['ethics-in-astronomy', 'seven-generations'],
    ['seven-generations', 'personal-reflection'],
  ],
};
