/** Where the camera looks: a world-space centre and a zoom factor. */
export interface CameraState {
  x: number;
  y: number;
  /** 1 shows the whole world; 2 shows half its width; and so on. */
  zoom: number;
}

/** Where the reading panel sits, which shifts the star-focus framing. */
export type PanelSide = 'right' | 'bottom';
