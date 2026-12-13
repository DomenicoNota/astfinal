import type { ConstellationGeometry } from '../../../types/constellation';

/**
 * Star positions are local to the constellation's centre (y grows downward).
 * Roots: astronomy's tie to Earth. Trunk: humanity as part of nature.
 * Left branches: science. Right branches: relational learning and responsibility.
 * Crown: applying these lessons for future generations.
 */
export const treeGeometry: ConstellationGeometry = {
  stars: [
    { id: 'where-i-began', x: -80, y: 122, size: 0.9 },
    { id: 'not-alone-in-space', x: 82, y: 116, size: 0.9 },
    { id: 'why-a-tree', x: 0, y: 92, size: 1.1 },
    { id: 'part-of-nature', x: 0, y: 8, size: 1.3, brightness: 1 },
    { id: 'milankovitch-cycles', x: -58, y: -36 },
    { id: 'studying-from-within', x: -120, y: -86, size: 0.95 },
    { id: 'relational-learning', x: 62, y: -44 },
    { id: 'accountable-to-knowledge', x: 116, y: -100, size: 0.95 },
    { id: 'the-bigger-picture', x: -32, y: -130, size: 1.05 },
    { id: 'sustainable-technology', x: 28, y: -124, size: 1.05 },
  ],
  connections: [
    ['why-a-tree', 'where-i-began'],
    ['why-a-tree', 'not-alone-in-space'],
    ['why-a-tree', 'part-of-nature'],
    ['part-of-nature', 'milankovitch-cycles'],
    ['milankovitch-cycles', 'studying-from-within'],
    ['milankovitch-cycles', 'the-bigger-picture'],
    ['part-of-nature', 'relational-learning'],
    ['relational-learning', 'accountable-to-knowledge'],
    ['relational-learning', 'sustainable-technology'],
  ],
};
