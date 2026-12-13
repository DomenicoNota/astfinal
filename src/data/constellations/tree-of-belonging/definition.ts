import type { ConstellationDefinition } from '../../../types/constellation';
import treeIllustration from '../../../assets/illustrations/tree-of-belonging.svg';
import { treeContent } from './content';
import { treeGeometry } from './geometry';

export const treeOfBelonging: ConstellationDefinition = {
  id: 'tree-of-belonging',
  title: 'The Tree of Belonging',
  author: 'Domenico Nota',
  topic: "Humanity's place within nature",
  description:
    'A tree representing belonging and interconnectedness: roots in our need for nature, a trunk of humanity as part of nature, branches of knowledge and responsibility, and leaves reaching toward future generations.',
  position: { x: 500, y: 430 },
  geometry: treeGeometry,
  content: treeContent,
  readingOrder: [
    'where-i-began',
    'not-alone-in-space',
    'milankovitch-cycles',
    'studying-from-within',
    'relational-learning',
    'accountable-to-knowledge',
    'why-a-tree',
    'the-bigger-picture',
    'sustainable-technology',
    'part-of-nature',
  ],
  illustration: {
    src: treeIllustration,
    x: -150,
    y: -160,
    width: 300,
    height: 310,
    opacity: 0.62,
  },
  accentColor: '#f3d89a',
};
