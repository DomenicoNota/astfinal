import { WORLD_HEIGHT, WORLD_WIDTH } from '../../constants/world';
import type { CameraState } from '../../types/camera';

/** Slow start, slow finish. Input and output range from 0 to 1. */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

/**
 * Blends two camera states. Zoom is blended geometrically so that
 * zooming in and zooming out feel equally smooth.
 */
export function interpolateCamera(from: CameraState, to: CameraState, t: number): CameraState {
  return {
    x: lerp(from.x, to.x, t),
    y: lerp(from.y, to.y, t),
    zoom: from.zoom * (to.zoom / from.zoom) ** t,
  };
}

/** The world-space size visible at a given zoom. */
export function getVisibleSize(zoom: number): { width: number; height: number } {
  return { width: WORLD_WIDTH / zoom, height: WORLD_HEIGHT / zoom };
}

/** Converts a camera state into an SVG viewBox string. */
export function toViewBox(camera: CameraState): string {
  const { width, height } = getVisibleSize(camera.zoom);
  return `${camera.x - width / 2} ${camera.y - height / 2} ${width} ${height}`;
}

/** The largest zoom at which a region of the given size still fits. */
export function getFitZoom(width: number, height: number, padding: number): number {
  return Math.min(WORLD_WIDTH / (width + padding * 2), WORLD_HEIGHT / (height + padding * 2));
}

export function camerasEqual(a: CameraState, b: CameraState): boolean {
  return a.x === b.x && a.y === b.y && a.zoom === b.zoom;
}
