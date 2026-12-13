import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * An hourglass: a frame of top and bottom plates, two glass bulbs meeting
 * at a narrow waist, and a star of fallen sand in the lower bulb.
 * Coordinates are local to the constellation's centre (y grows downward).
 */
export const hourglassGeometry: ConstellationGeometry = {
  stars: [
    { id: 'heart-of-the-sky', x: -72, y: -128, size: 1.05 },
    { id: 'lifetime-of-observation', x: 72, y: -128, size: 1.05 },
    { id: 'seven-generations', x: -46, y: -62 },
    { id: 'foresight-and-patience', x: 46, y: -62 },
    { id: 'tellings-over-a-lifetime', x: 0, y: 0, size: 1.25, brightness: 1 },
    { id: 'reading-again', x: -46, y: 62 },
    { id: 'patience-and-time', x: 46, y: 62 },
    { id: 'revisiting-what-i-learned', x: 0, y: 94, size: 0.9 },
    { id: 'the-long-term-view', x: -72, y: 128, size: 1.05 },
    { id: 'why-an-hourglass', x: 72, y: 128, size: 1.05 },
  ],
  connections: [
    ['heart-of-the-sky', 'lifetime-of-observation'],
    ['heart-of-the-sky', 'seven-generations'],
    ['lifetime-of-observation', 'foresight-and-patience'],
    ['seven-generations', 'tellings-over-a-lifetime'],
    ['foresight-and-patience', 'tellings-over-a-lifetime'],
    ['tellings-over-a-lifetime', 'reading-again'],
    ['tellings-over-a-lifetime', 'patience-and-time'],
    ['tellings-over-a-lifetime', 'revisiting-what-i-learned'],
    ['reading-again', 'the-long-term-view'],
    ['patience-and-time', 'why-an-hourglass'],
    ['the-long-term-view', 'why-an-hourglass'],
  ],
};
