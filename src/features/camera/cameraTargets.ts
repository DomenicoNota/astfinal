import { getConstellation, getStarAt } from '../../data/constellationRegistry';
import type { CameraState, PanelSide } from '../../types/camera';
import type { ConstellationDefinition } from '../../types/constellation';
import type { ExplorationState } from '../../types/exploration';
import type { Point } from '../../types/geometry';
import { getBounds, getBoundsCenter, getBoundsSize, toWorldPoint } from '../../utils/geometry';
import {
  CONSTELLATION_PADDING,
  MAX_CONSTELLATION_ZOOM,
  OVERVIEW_CAMERA,
  PANEL_OFFSET,
  STAR_ZOOM_FACTOR,
} from './cameraConfig';
import { getFitZoom, getVisibleSize } from './cameraMath';

/** Frames a whole constellation in the centre of the screen. */
export function getConstellationCamera(constellation: ConstellationDefinition): CameraState {
  const bounds = getBounds(constellation.geometry.stars);
  const { width, height } = getBoundsSize(bounds);
  const center = toWorldPoint(constellation.position, getBoundsCenter(bounds));
  const zoom = Math.min(getFitZoom(width, height, CONSTELLATION_PADDING), MAX_CONSTELLATION_ZOOM);
  return { ...center, zoom };
}

/** Frames a single star, leaving room for the reading panel. */
export function getStarCamera(star: Point, baseZoom: number, panelSide: PanelSide): CameraState {
  const zoom = baseZoom * STAR_ZOOM_FACTOR;
  const visible = getVisibleSize(zoom);
  if (panelSide === 'right') {
    return { x: star.x + visible.width * PANEL_OFFSET.right, y: star.y, zoom };
  }
  return { x: star.x, y: star.y + visible.height * PANEL_OFFSET.bottom, zoom };
}

/** Chooses where the camera should be for the current exploration state. */
export function getCameraTarget(state: ExplorationState, panelSide: PanelSide): CameraState {
  if (state.view === 'overview') return OVERVIEW_CAMERA;
  const constellation = getConstellation(state.constellationId);
  if (!constellation) return OVERVIEW_CAMERA;

  const constellationCamera = getConstellationCamera(constellation);
  if (state.view === 'constellation') return constellationCamera;

  const star = getStarAt(constellation, state.starIndex);
  if (!star) return constellationCamera;
  const worldStar = toWorldPoint(constellation.position, star);
  return getStarCamera(worldStar, constellationCamera.zoom, panelSide);
}
