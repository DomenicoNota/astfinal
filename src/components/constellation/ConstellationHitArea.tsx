import { HIT_AREA_PADDING } from '../../constants/starAppearance';
import type { Bounds } from '../../types/geometry';
import { expandBounds } from '../../utils/geometry';

interface ConstellationHitAreaProps {
  bounds: Bounds;
}

/**
 * An invisible rectangle around the stars, so hovering the gaps
 * between them still counts as hovering the constellation.
 */
export function ConstellationHitArea({ bounds }: ConstellationHitAreaProps) {
  const area = expandBounds(bounds, HIT_AREA_PADDING);
  return (
    <rect
      className="constellation__hit-area"
      x={area.minX}
      y={area.minY}
      width={area.maxX - area.minX}
      height={area.maxY - area.minY}
    />
  );
}
