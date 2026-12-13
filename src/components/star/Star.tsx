import {
  DEFAULT_STAR_BRIGHTNESS,
  STAR_CORE_RADIUS,
  STAR_GLOW_RADIUS,
  STAR_HIT_RADIUS,
} from '../../constants/starAppearance';
import type { StarGeometry } from '../../types/constellation';
import { onActivationKey } from '../../utils/keyboard';
import { StarGlow } from './StarGlow';

interface StarProps {
  star: StarGeometry;
  /** Position in the constellation's reading order. */
  readingIndex: number;
  title: string;
  glowId: string;
  interactive: boolean;
  active: boolean;
  onSelect: (readingIndex: number) => void;
}

/** One constellation star: an invisible hit area, a glow and a bright core. */
export function Star({ star, readingIndex, title, glowId, interactive, active, onSelect }: StarProps) {
  const size = star.size ?? 1;
  const select = () => onSelect(readingIndex);
  const className = ['star', interactive && 'star--interactive', active && 'star--active']
    .filter(Boolean)
    .join(' ');

  return (
    <g
      className={className}
      transform={`translate(${star.x} ${star.y})`}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? `Star ${readingIndex + 1}: ${title}` : undefined}
      aria-current={active ? 'step' : undefined}
      onClick={interactive ? select : undefined}
      onKeyDown={interactive ? onActivationKey(select) : undefined}
    >
      {interactive && <title>{title}</title>}
      <circle className="star__hit-area" r={STAR_HIT_RADIUS} />
      <StarGlow gradientId={glowId} radius={STAR_GLOW_RADIUS * size} />
      <circle
        className="star__core"
        r={STAR_CORE_RADIUS * size}
        opacity={star.brightness ?? DEFAULT_STAR_BRIGHTNESS}
      />
    </g>
  );
}
