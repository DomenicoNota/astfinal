import type { ConstellationDefinition } from '../types/constellation';
import type { SkyLink, SkyLinkEndpoint } from '../types/link';

function describeEndpoint(endpoint: SkyLinkEndpoint): string {
  return `${endpoint.constellationId}/${endpoint.starId}`;
}

function findProblem(
  endpoint: SkyLinkEndpoint,
  constellations: readonly ConstellationDefinition[],
): string | undefined {
  const constellation = constellations.find((item) => item.id === endpoint.constellationId);
  if (!constellation) return `unknown constellation "${endpoint.constellationId}"`;
  const hasStar = constellation.geometry.stars.some((star) => star.id === endpoint.starId);
  return hasStar ? undefined : `unknown star "${endpoint.starId}" in "${endpoint.constellationId}"`;
}

/** Throws a readable error if any sky link points at an unknown constellation or star. */
export function assertValidSkyLinks(
  links: readonly SkyLink[],
  constellations: readonly ConstellationDefinition[],
): readonly SkyLink[] {
  const problems = links.flatMap((link) => {
    const endpointProblems = [findProblem(link.from, constellations), findProblem(link.to, constellations)]
      .filter((problem): problem is string => problem !== undefined);
    return endpointProblems.map(
      (problem) => `sky link ${describeEndpoint(link.from)} → ${describeEndpoint(link.to)}: ${problem}`,
    );
  });
  if (problems.length > 0) {
    throw new Error(`Invalid sky link configuration:\n- ${problems.join('\n- ')}`);
  }
  return links;
}
