import { type CSSProperties, memo, useMemo } from 'react';
import { DEFAULT_ACCENT_COLOR } from '../../constants/starAppearance';
import type { ConstellationDefinition } from '../../types/constellation';
import type { ConstellationStatus } from '../../types/exploration';
import { getBounds } from '../../utils/geometry';
import { onActivationKey } from '../../utils/keyboard';
import { Star } from '../star/Star';
import { StarGlowGradient } from '../star/StarGlow';
import { ConstellationHitArea } from './ConstellationHitArea';
import { ConstellationLabel } from './ConstellationLabel';
import { ConstellationLines } from './ConstellationLines';
import { ConstellationOverlay } from './ConstellationOverlay';

interface ConstellationProps {
  definition: ConstellationDefinition;
  status: ConstellationStatus;
  activeStarIndex?: number;
  onSelect: (constellationId: string) => void;
  onSelectStar: (readingIndex: number) => void;
}

/** Renders any constellation from its definition. No constellation needs custom code. */
export const Constellation = memo(function Constellation(props: ConstellationProps) {
  const { definition, status, activeStarIndex, onSelect, onSelectStar } = props;
  const { id, title, author, position, geometry, content, readingOrder } = definition;
  const accent = definition.accentColor ?? DEFAULT_ACCENT_COLOR;
  const bounds = useMemo(() => getBounds(geometry.stars), [geometry.stars]);
  const activeStarId = activeStarIndex === undefined ? undefined : readingOrder[activeStarIndex];
  const selectable = status === 'idle';
  const select = () => onSelect(id);
  const glowId = `star-glow-${id}`;

  return (
    <g
      className={`constellation constellation--${status}${activeStarId ? ' constellation--reading' : ''}`}
      transform={`translate(${position.x} ${position.y})`}
      style={{ '--accent': accent } as CSSProperties}
      role={selectable ? 'button' : undefined}
      tabIndex={selectable ? 0 : undefined}
      aria-label={selectable ? `${title}, by ${author}` : undefined}
      onClick={selectable ? select : undefined}
      onKeyDown={selectable ? onActivationKey(select) : undefined}
    >
      <StarGlowGradient id={glowId} color={accent} />
      <ConstellationHitArea bounds={bounds} />
      {definition.illustration && <ConstellationOverlay illustration={definition.illustration} />}
      <ConstellationLines geometry={geometry} activeStarId={activeStarId} />
      {geometry.stars.map((star) => (
        <Star
          key={star.id}
          star={star}
          readingIndex={readingOrder.indexOf(star.id)}
          title={content[star.id]?.title ?? star.id}
          glowId={glowId}
          interactive={status === 'focused' && !star.decorative}
          active={star.id === activeStarId}
          onSelect={onSelectStar}
        />
      ))}
      <ConstellationLabel title={title} bounds={bounds} />
    </g>
  );
});
