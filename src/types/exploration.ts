/** The three viewing states of the night sky. */
export type ExplorationState =
  | { view: 'overview' }
  | { view: 'constellation'; constellationId: string; starCount: number }
  | {
      view: 'star';
      constellationId: string;
      starCount: number;
      /** Position of the star within the constellation's reading order. */
      starIndex: number;
    };

export type ExplorationAction =
  | { type: 'selectConstellation'; constellationId: string; starCount: number }
  | { type: 'selectStar'; starIndex: number }
  | { type: 'next' }
  | { type: 'previous' }
  | { type: 'back' };

/** Commands exposed to components. */
export interface ExplorationActions {
  selectConstellation: (constellationId: string) => void;
  /** Selects a star by its position in the reading order. */
  selectStar: (starIndex: number) => void;
  next: () => void;
  previous: () => void;
  back: () => void;
}

/** One constellation in the presentation order. */
export interface TourStop {
  constellationId: string;
  starCount: number;
  /** If set, "next" past this stop's last star opens this constellation's first star directly. */
  continuesInto?: string;
}

/** How a constellation should appear given the current view. */
export type ConstellationStatus = 'idle' | 'focused' | 'dimmed';
