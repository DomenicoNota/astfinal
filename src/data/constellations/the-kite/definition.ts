import type { ConstellationDefinition } from '../../../types/constellation';
import { kiteContent } from './content';
import { kiteGeometry } from './geometry';

/**
 * A template constellation with no illustration, showing the minimum setup.
 * Not registered in the sky: copy this folder to start a new constellation.
 */
export const theKite: ConstellationDefinition = {
  id: 'the-kite',
  title: 'The Kite',
  author: 'Group Member',
  topic: 'Reflection topic goes here',
  description:
    'A template constellation for the next group member. Replace the geometry, content and details to tell your own story.',
  position: { x: 1110, y: 400 },
  geometry: kiteGeometry,
  content: kiteContent,
  readingOrder: ['nose', 'left-wing', 'right-wing', 'base', 'tail-first', 'tail-second', 'tail-end'],
  accentColor: '#b9d3f5',
};
