import type { ConstellationDefinition } from '../../../types/constellation';
import hourglassIllustration from '../../../assets/illustrations/the-hourglass.svg';
import { hourglassContent } from './content';
import { hourglassGeometry } from './geometry';

export const theHourglass: ConstellationDefinition = {
  id: 'the-hourglass',
  title: 'The Hourglass',
  author: 'Aynsley Anderson',
  topic: 'Learning involves patience and time',
  description:
    'A very physical representation of time: an hourglass lets you see the whole picture, the time that has passed and what is coming next.',
  position: { x: 1110, y: 420 },
  geometry: hourglassGeometry,
  content: hourglassContent,
  readingOrder: [
    'heart-of-the-sky',
    'lifetime-of-observation',
    'seven-generations',
    'foresight-and-patience',
    'tellings-over-a-lifetime',
    'reading-again',
    'patience-and-time',
    'revisiting-what-i-learned',
    'the-long-term-view',
    'why-an-hourglass',
  ],
  illustration: {
    src: hourglassIllustration,
    x: -110,
    y: -160,
    width: 220,
    height: 320,
    opacity: 0.6,
  },
  accentColor: '#b9d3f5',
};
