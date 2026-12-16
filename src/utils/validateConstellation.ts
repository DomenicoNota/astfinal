import type { ConstellationDefinition } from '../types/constellation';

function findDuplicates(values: readonly string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

/** Lists every broken reference inside one constellation. */
export function validateConstellation(definition: ConstellationDefinition): string[] {
  const { geometry, content, readingOrder } = definition;
  const starIds = geometry.stars.map((star) => star.id);
  const known = new Set(starIds);
  const problems: string[] = [];

  findDuplicates(starIds).forEach((id) => problems.push(`duplicate star id "${id}"`));
  findDuplicates(readingOrder).forEach((id) => problems.push(`"${id}" appears twice in readingOrder`));

  geometry.connections.flat().forEach((id) => {
    if (!known.has(id)) problems.push(`connection uses unknown star "${id}"`);
  });
  readingOrder.forEach((id) => {
    if (!known.has(id)) problems.push(`readingOrder uses unknown star "${id}"`);
  });
  const decorativeIds = new Set(geometry.stars.filter((star) => star.decorative).map((star) => star.id));

  starIds.forEach((id) => {
    if (decorativeIds.has(id)) {
      if (content[id]) problems.push(`decorative star "${id}" has content`);
      if (readingOrder.includes(id)) problems.push(`decorative star "${id}" appears in readingOrder`);
      return;
    }
    if (!content[id]) problems.push(`star "${id}" has no content`);
    if (!readingOrder.includes(id)) problems.push(`star "${id}" is missing from readingOrder`);
  });
  Object.keys(content).forEach((id) => {
    if (!known.has(id)) problems.push(`content exists for unknown star "${id}"`);
  });

  return problems.map((problem) => `[${definition.id}] ${problem}`);
}

/** Throws a readable error if any constellation is misconfigured. */
export function assertValidConstellations(
  definitions: readonly ConstellationDefinition[],
): readonly ConstellationDefinition[] {
  const ids = definitions.map((definition) => definition.id);
  const problems = [
    ...findDuplicates(ids).map((id) => `duplicate constellation id "${id}"`),
    ...definitions.flatMap(validateConstellation),
  ];
  if (problems.length > 0) {
    throw new Error(`Invalid constellation configuration:\n- ${problems.join('\n- ')}`);
  }
  return definitions;
}
