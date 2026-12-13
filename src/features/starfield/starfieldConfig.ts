/**
 * The background starfield extends well beyond the world rectangle,
 * so the sky still looks full on tall or very wide screens.
 */
export const STARFIELD_CONFIG = {
  seed: 310,
  count: 900,
  area: { minX: -500, minY: -700, maxX: 2100, maxY: 1600 },
  radius: { min: 0.35, max: 1.2 },
  opacity: { min: 0.18, max: 0.6 },
  /** Fraction of background stars that gently twinkle. */
  twinkleFraction: 0.16,
  /** Twinkle cycle length range, in seconds. */
  twinkleDuration: { min: 4, max: 9 },
} as const;
