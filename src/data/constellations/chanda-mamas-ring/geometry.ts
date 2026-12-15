import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * A ring of 9 key stars, standing in for 9 of the 27 nakshatras the Moon
 * visits each month (the other 18 are drawn faintly in the illustration).
 * History/Krittika and Story/Rohini sit side by side, as real neighbouring
 * nakshatras. Coordinates are local to the constellation's centre (y grows downward).
 */
export const ringGeometry: ConstellationGeometry = {
  stars: [
    { id: 'origin-stories', x: 0, y: -140, size: 1.1 },
    { id: 'the-courtyard', x: 90, y: -107 },
    { id: 'just-entertainment', x: 138, y: -24, size: 0.95 },
    { id: 'foundation-stones', x: 121, y: 70, size: 1.05 },
    { id: 'proved-wrong', x: 48, y: 132 },
    { id: 'memory', x: -48, y: 132, size: 1.05 },
    { id: 'history-krittika', x: -121, y: 70, size: 1.1 },
    { id: 'story-rohini', x: -134, y: 40, size: 1.4, brightness: 1 },
    { id: 'going-forward', x: -129, y: -56, size: 1.05 },
  ],
  connections: [
    ['origin-stories', 'the-courtyard'],
    ['the-courtyard', 'just-entertainment'],
    ['just-entertainment', 'foundation-stones'],
    ['foundation-stones', 'proved-wrong'],
    ['proved-wrong', 'memory'],
    ['memory', 'history-krittika'],
    ['history-krittika', 'story-rohini'],
    ['story-rohini', 'going-forward'],
    ['going-forward', 'origin-stories'],
  ],
};
