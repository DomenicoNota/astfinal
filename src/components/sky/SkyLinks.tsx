import { getConstellation } from '../../data/constellationRegistry';
import { skyLinks } from '../../data/skyLinks';
import type { SkyLinkEndpoint } from '../../types/link';
import type { Point } from '../../types/geometry';
import { toWorldPoint } from '../../utils/geometry';

function resolveWorldPoint(endpoint: SkyLinkEndpoint): Point | undefined {
  const constellation = getConstellation(endpoint.constellationId);
  if (!constellation) return undefined;
  const star = constellation.geometry.stars.find((item) => item.id === endpoint.starId);
  return star ? toWorldPoint(constellation.position, star) : undefined;
}

interface SkyLinksProps {
  visible: boolean;
}

/** Faint dashed lines between stars of different constellations, overview only. */
export function SkyLinks({ visible }: SkyLinksProps) {
  const className = visible ? 'sky-link-group' : 'sky-link-group sky-link-group--hidden';

  return (
    <g className={className} aria-hidden="true">
      {skyLinks.map((link, index) => {
        const from = resolveWorldPoint(link.from);
        const to = resolveWorldPoint(link.to);
        if (!from || !to) return null;
        return (
          <line
            key={index}
            className="sky-link"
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
