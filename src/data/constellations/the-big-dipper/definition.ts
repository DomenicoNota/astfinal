import type { ConstellationDefinition } from '../../../types/constellation';
import { bigDipperContent } from './content';
import { bigDipperGeometry } from './geometry';

export const theBigDipper: ConstellationDefinition = {
  id: 'the-big-dipper',
  title: 'The Big Dipper',
  author: 'Edith',
  topic: 'Astronomy as a lens for culture, ethics, and responsibility',
  description:
    "Seven stars tracing the Big Dipper's bowl and handle, from a first encounter with astronomy to a deeper sense of the people, culture, and environment behind the science.",
  position: { x: 180, y: 700 },
  geometry: bigDipperGeometry,
  content: bigDipperContent,
  readingOrder: [
    'starting-point',
    'astronomy-and-environment',
    'indigenous-astronomy',
    'archaeoastronomy',
    'ethics-in-astronomy',
    'seven-generations',
    'personal-reflection',
  ],
  accentColor: '#cfe3e8',
};
