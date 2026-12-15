import type { ConstellationDefinition } from '../../../types/constellation';
import ringIllustration from '../../../assets/illustrations/chanda-mamas-ring.svg';
import { ringContent } from './content';
import { ringGeometry } from './geometry';

export const chandaMamasRing: ConstellationDefinition = {
  id: 'chanda-mamas-ring',
  title: "Chanda Mama's Ring",
  author: 'Shubham Mohta',
  topic: 'Learning is embedded in memory, history, and story',
  description:
    'A ring of 27 stars, one for every nakshatra the Moon visits in a month: origin stories that turn out to carry real astronomical knowledge.',
  position: { x: 810, y: 610 },
  geometry: ringGeometry,
  content: ringContent,
  readingOrder: [
    'origin-stories',
    'the-courtyard',
    'just-entertainment',
    'foundation-stones',
    'proved-wrong',
    'memory',
    'history-krittika',
    'story-rohini',
    'going-forward',
  ],
  illustration: {
    src: ringIllustration,
    x: -170,
    y: -170,
    width: 340,
    height: 340,
    opacity: 0.55,
  },
  accentColor: '#cbb8ea',
};
