import type { ConstellationGeometry } from '../../../types/constellation';

// Schematic Northern Crown arc: theta, beta, alpha, gamma, delta, epsilon, iota.
// Shape reference: The Celestial Mechanic, May 2024, p. 7 (IAU / Sky & Telescope chart).
// Layout coordinates are for this presentation, not a calibrated sky projection.
export const coronaBorealisGeometry: ConstellationGeometry = {
  stars: [
    { id: 'theta', x: -136, y: -60, size: 0.95 },
    { id: 'beta', x: -132, y: 20, size: 1.1 },
    { id: 'alphecca', x: -72, y: 82, size: 1.45, brightness: 1 },
    { id: 'gamma', x: 14, y: 82, size: 1.05 },
    { id: 'delta', x: 60, y: 60, size: 0.9 },
    { id: 'epsilon', x: 112, y: 38, size: 0.95 },
    { id: 'iota', x: 148, y: -16, size: 0.85 },
  ],
  connections: [
    ['theta', 'beta'],
    ['beta', 'alphecca'],
    ['alphecca', 'gamma'],
    ['gamma', 'delta'],
    ['delta', 'epsilon'],
    ['epsilon', 'iota'],
  ],
};
