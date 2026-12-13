import type { ConstellationGeometry } from '../../types/constellation';

interface ConstellationLinesProps {
  geometry: ConstellationGeometry;
  activeStarId?: string;
}

/** Thin lines joining connected stars. Lines touching the open star are highlighted. */
export function ConstellationLines({ geometry, activeStarId }: ConstellationLinesProps) {
  const starsById = new Map(geometry.stars.map((star) => [star.id, star]));

  return (
    <g className="constellation__lines" aria-hidden="true">
      {geometry.connections.map(([fromId, toId]) => {
        const from = starsById.get(fromId);
        const to = starsById.get(toId);
        if (!from || !to) return null;
        const touchesActive = activeStarId === fromId || activeStarId === toId;
        return (
          <line
            key={`${fromId}-${toId}`}
            className={touchesActive ? 'constellation__line constellation__line--active' : 'constellation__line'}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </g>
  );
}
