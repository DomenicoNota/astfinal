import type { ConstellationContent } from '../../../types/constellation';

// TEMPLATE: a second group member replaces these entries with their reflection.
const placeholder = (section: string) =>
  `Replace this text with the ${section} of your reflection. Each star holds one idea, argument or experience.\n\nA blank line inside the text starts a new paragraph.`;

export const kiteContent: ConstellationContent = {
  nose: { title: 'Where the Wind Begins', text: placeholder('opening idea') },
  'left-wing': { title: 'First Wing', text: placeholder('first main argument') },
  'right-wing': { title: 'Second Wing', text: placeholder('second main argument') },
  base: { title: 'Holding the Line', text: placeholder('central connection') },
  'tail-first': { title: 'A Lived Experience', text: placeholder('personal experience') },
  'tail-second': { title: 'Carrying It Forward', text: placeholder('lesson learned') },
  'tail-end': { title: 'Into the Open Sky', text: placeholder('conclusion') },
};
