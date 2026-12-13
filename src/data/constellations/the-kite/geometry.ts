import type { ConstellationGeometry } from '../../../types/constellation';

/** A kite: a tilted diamond with cross spars and a trailing tail. */
export const kiteGeometry: ConstellationGeometry = {
  stars: [
    { id: 'nose', x: 12, y: -104, size: 1.1 },
    { id: 'left-wing', x: -58, y: -34 },
    { id: 'right-wing', x: 70, y: -22 },
    { id: 'base', x: 2, y: 48, size: 1.15, brightness: 1 },
    { id: 'tail-first', x: 32, y: 92, size: 0.8 },
    { id: 'tail-second', x: -6, y: 128, size: 0.8 },
    { id: 'tail-end', x: 22, y: 166, size: 0.9 },
  ],
  connections: [
    ['nose', 'left-wing'],
    ['left-wing', 'base'],
    ['base', 'right-wing'],
    ['right-wing', 'nose'],
    ['nose', 'base'],
    ['left-wing', 'right-wing'],
    ['base', 'tail-first'],
    ['tail-first', 'tail-second'],
    ['tail-second', 'tail-end'],
  ],
};
