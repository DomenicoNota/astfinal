import { WORLD_WIDTH } from '../../constants/world';
import type { CameraState } from '../../types/camera';
import { CAMERA_DURATION_MS, TRAVEL_DURATION_MS, TRAVEL_VIEW_SPAN } from './cameraConfig';
import { interpolateCamera } from './cameraMath';

/** A planned camera move: how long it takes and where the camera is at each moment. */
export interface CameraPath {
  duration: number;
  /** Camera state at progress t, from 0 to 1. */
  at: (t: number) => CameraState;
}

/** The zoom at which both the start and the end of a trip are on screen together. */
function getOverviewZoom(from: CameraState, to: CameraState): number {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  return distance === 0 ? Infinity : WORLD_WIDTH / (distance * TRAVEL_VIEW_SPAN);
}

/**
 * Short moves pan and zoom directly. Long moves, such as flying to another
 * constellation, pull back mid-flight so both ends are visible, then zoom in.
 */
export function planCameraPath(from: CameraState, to: CameraState): CameraPath {
  const direct = (t: number) => interpolateCamera(from, to, t);
  const directMidZoom = direct(0.5).zoom;
  const overviewZoom = getOverviewZoom(from, to);
  if (overviewZoom >= directMidZoom) {
    return { duration: CAMERA_DURATION_MS, at: direct };
  }

  // Scale the zoom down along a smooth arch that reaches overviewZoom at t = 0.5.
  const dip = overviewZoom / directMidZoom;
  return {
    duration: TRAVEL_DURATION_MS,
    at: (t) => {
      const camera = direct(t);
      return { ...camera, zoom: camera.zoom * dip ** Math.sin(Math.PI * t) };
    },
  };
}
