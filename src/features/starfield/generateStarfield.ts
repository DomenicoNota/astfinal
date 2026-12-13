import { createRandom, randomBetween } from '../../utils/random';
import { STARFIELD_CONFIG } from './starfieldConfig';

export interface BackgroundStar {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  /** Present only on stars that twinkle. */
  twinkle?: { duration: number; delay: number };
}

/** Creates the same background stars every time for a given config. */
export function generateStarfield(config = STARFIELD_CONFIG): BackgroundStar[] {
  const random = createRandom(config.seed);
  const { area, radius, opacity, twinkleDuration } = config;

  return Array.from({ length: config.count }, () => {
    const star: BackgroundStar = {
      x: randomBetween(random, area.minX, area.maxX),
      y: randomBetween(random, area.minY, area.maxY),
      // Squaring favours small, faint stars, like a real sky.
      radius: radius.min + random() ** 2 * (radius.max - radius.min),
      opacity: randomBetween(random, opacity.min, opacity.max),
    };
    if (random() < config.twinkleFraction) {
      const duration = randomBetween(random, twinkleDuration.min, twinkleDuration.max);
      star.twinkle = { duration, delay: -random() * duration };
    }
    return star;
  });
}

/** Generated once when the module loads, never on render. */
export const BACKGROUND_STARS = generateStarfield();
