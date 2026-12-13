import { LABEL_OFFSET } from '../../constants/starAppearance';
import type { Bounds } from '../../types/geometry';
import { getBoundsCenter } from '../../utils/geometry';

interface ConstellationLabelProps {
  title: string;
  bounds: Bounds;
}

/** The constellation's name, centred beneath its lowest star. */
export function ConstellationLabel({ title, bounds }: ConstellationLabelProps) {
  return (
    <text
      className="constellation__label"
      x={getBoundsCenter(bounds).x}
      y={bounds.maxY + LABEL_OFFSET}
      textAnchor="middle"
      aria-hidden="true"
    >
      {title}
    </text>
  );
}
