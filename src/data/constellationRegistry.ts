import type { ConstellationDefinition, StarGeometry } from '../types/constellation';
import type { TourStop } from '../types/exploration';
import { assertValidConstellations } from '../utils/validateConstellation';
import { altair } from './constellations/altair/definition';
import { chandaMamasRing } from './constellations/chanda-mamas-ring/definition';
import { coronaBorealis } from './constellations/corona-borealis/definition';
import { pleiades } from './constellations/pleiades/definition';
import { theBigDipper } from './constellations/the-big-dipper/definition';
import { theHourglass } from './constellations/the-hourglass/definition';
import { treeOfBelonging } from './constellations/tree-of-belonging/definition';
import { vega } from './constellations/vega/definition';

/**
 * The single list of constellations in the sky.
 * To add one, import its definition and append it here.
 * The-kite/ is an unregistered template to copy for new constellations.
 */
export const constellations = assertValidConstellations([
  treeOfBelonging,
  theHourglass,
  chandaMamasRing,
  vega,
  altair,
  pleiades,
  coronaBorealis,
  theBigDipper,
]);

const constellationsById = new Map(constellations.map((item) => [item.id, item]));

/** Presentation order: "next" after a constellation's last star goes to the following one. */
export const constellationTour: readonly TourStop[] = constellations.map((item) => ({
  constellationId: item.id,
  starCount: item.readingOrder.length,
  continuesInto: item.continuesInto,
}));

export function getConstellation(id: string): ConstellationDefinition | undefined {
  return constellationsById.get(id);
}

/** The constellation after this one in the tour, if any. */
export function getNextConstellation(id: string): ConstellationDefinition | undefined {
  return constellations[constellations.findIndex((item) => item.id === id) + 1];
}

/** The star at a position in a constellation's reading order. */
export function getStarAt(
  constellation: ConstellationDefinition,
  index: number,
): StarGeometry | undefined {
  const starId = constellation.readingOrder[index];
  return constellation.geometry.stars.find((star) => star.id === starId);
}
