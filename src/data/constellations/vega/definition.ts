import type { ConstellationDefinition } from '../../../types/constellation';
import { vegaContent } from './content';
import { vegaGeometry } from './geometry';

export const vega: ConstellationDefinition = {
  id: 'vega',
  title: 'Vega · 织女',
  author: 'Hannah',
  topic: 'Traditional stories preserve astronomical knowledge',
  description:
    "Growing up in China with stories of the Cowherd and the Weaver Girl, I'm learning to see traditional and scientific knowledge as the same sky.",
  position: { x: 230, y: 200 },
  geometry: vegaGeometry,
  content: vegaContent,
  readingOrder: ['vega', 'upper-right', 'lower-right', 'lower-left', 'upper-left'],
  accentColor: '#dce6ff',
  continuesInto: 'altair',
};
