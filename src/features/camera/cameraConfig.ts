import { WORLD_CENTER } from '../../constants/world';
import type { CameraState } from '../../types/camera';

/** The view that shows the whole night sky. */
export const OVERVIEW_CAMERA: CameraState = { ...WORLD_CENTER, zoom: 1 };

/** Length of every camera transition, in milliseconds. */
export const CAMERA_DURATION_MS = 1500;

/** Length of a long trip that zooms out and back in, in milliseconds. */
export const TRAVEL_DURATION_MS = 2600;

/** At the middle of a long trip, the view spans this many times the distance travelled. */
export const TRAVEL_VIEW_SPAN = 2.1;

/** Empty space kept around a focused constellation, in world units. */
export const CONSTELLATION_PADDING = 70;

/** Upper limit so small constellations are not magnified too much. */
export const MAX_CONSTELLATION_ZOOM = 2.6;

/** How much closer the camera moves when a star is selected. */
export const STAR_ZOOM_FACTOR = 1.2;

/**
 * Shifts a focused star away from the reading panel,
 * as a fraction of the visible width or height.
 */
export const PANEL_OFFSET = { right: 0.21, bottom: 0.2 } as const;
