import type { CSSProperties } from 'react';
import { DEFAULT_ILLUSTRATION_OPACITY } from '../../constants/starAppearance';
import type { ConstellationIllustration } from '../../types/constellation';

interface ConstellationOverlayProps {
  illustration: ConstellationIllustration;
}

/**
 * A faint drawing behind the stars, revealed when the constellation is focused.
 * It never receives pointer events, so stars stay clickable.
 */
export function ConstellationOverlay({ illustration }: ConstellationOverlayProps) {
  const { src, x, y, width, height, opacity = DEFAULT_ILLUSTRATION_OPACITY } = illustration;
  const style = { '--overlay-opacity': opacity } as CSSProperties;

  return (
    <image
      className="constellation__overlay"
      href={src}
      x={x}
      y={y}
      width={width}
      height={height}
      preserveAspectRatio="xMidYMid meet"
      style={style}
      aria-hidden="true"
    />
  );
}
