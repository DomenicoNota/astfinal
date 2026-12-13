/**
 * The night sky is drawn in a fixed world-coordinate system.
 * Constellation positions use these units, never screen pixels,
 * so resizing or zooming the window never breaks alignment.
 */
export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

export const WORLD_CENTER = {
  x: WORLD_WIDTH / 2,
  y: WORLD_HEIGHT / 2,
} as const;
