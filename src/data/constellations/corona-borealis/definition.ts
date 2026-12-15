import type { ConstellationDefinition } from '../../../types/constellation';
import { coronaBorealisContent } from './content';
import { coronaBorealisGeometry } from './geometry';

export const coronaBorealis: ConstellationDefinition = {
  id: 'corona-borealis',
  title: 'Corona Borealis',
  author: 'Tszhon Shao',
  topic: 'Learning involves generational roles and responsibilities',
  description:
    'A Path Between Generations. I use the Northern Crown’s arc to connect the knowledge I received from my grandmother with what I hope to pass on through astronomy and responsible lunar exploration.',
  position: { x: 1320, y: 160 },
  geometry: coronaBorealisGeometry,
  content: coronaBorealisContent,
  readingOrder: ['theta', 'beta', 'alphecca', 'gamma', 'delta', 'epsilon', 'iota'],
  accentColor: '#f6dfad',
};
