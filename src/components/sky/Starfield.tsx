import { memo } from 'react';
import { BACKGROUND_STARS } from '../../features/starfield/generateStarfield';

/** Faint, decorative background stars. Rendered once and never updated. */
export const Starfield = memo(function Starfield() {
  return (
    <g className="starfield" aria-hidden="true">
      {BACKGROUND_STARS.map((star, index) => (
        <circle
          key={index}
          className={star.twinkle ? 'starfield__star starfield__star--twinkle' : 'starfield__star'}
          cx={star.x}
          cy={star.y}
          r={star.radius}
          opacity={star.opacity}
          style={
            star.twinkle && {
              animationDuration: `${star.twinkle.duration}s`,
              animationDelay: `${star.twinkle.delay}s`,
            }
          }
        />
      ))}
    </g>
  );
});
