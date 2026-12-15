import type { ConstellationDefinition } from '../../../types/constellation';
import { pleiadesContent } from './content';
import { pleiadesGeometry } from './geometry';

export const pleiades: ConstellationDefinition = {
  id: 'pleiades',
  title: 'The Pleiades',
  author: 'Sydney',
  topic: 'The Seventh Generation Principle',
  description:
    'The Pleiades: a cluster of stars close to Orion, the most visible star cluster to the naked eye. Its seven prominent stars echo the Seventh Generation Principle.',
  position: { x: 1350, y: 680 },
  geometry: pleiadesGeometry,
  content: pleiadesContent,
  readingOrder: ['alcyone', 'maia', 'electra', 'taygeta', 'celaeno', 'sterope', 'merope'],
  accentColor: '#bfe3ff',
};
