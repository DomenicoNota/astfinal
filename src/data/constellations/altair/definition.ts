import type { ConstellationDefinition } from '../../../types/constellation';
import { altairContent } from './content';
import { altairGeometry } from './geometry';

export const altair: ConstellationDefinition = {
  id: 'altair',
  title: 'Altair · 牛郎',
  author: 'Hannah',
  topic: 'Constellations as relationships, not just patterns',
  description:
    'From the Big Dipper to the Stone Circles Project, this half of my reflection traces how I learned to see constellations as relationships, and to bring that lens back to mathematics.',
  position: { x: 820, y: 220 },
  geometry: altairGeometry,
  content: altairContent,
  readingOrder: ['upper-companion', 'altair', 'lower-companion', 'crossing-point', 'tail'],
  accentColor: '#fff3dd',
};
