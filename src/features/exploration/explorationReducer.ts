import type { ExplorationAction, ExplorationState, TourStop } from '../../types/exploration';

export const initialExplorationState: ExplorationState = { view: 'overview' };

function clampIndex(index: number, count: number): number {
  return Math.min(Math.max(index, 0), count - 1);
}

/** After the last star: a linked constellation's first star, the next constellation, or the whole sky at the end. */
function advancePastLastStar(tour: readonly TourStop[], constellationId: string): ExplorationState {
  const position = tour.findIndex((stop) => stop.constellationId === constellationId);
  const current = tour[position];
  if (current?.continuesInto) {
    const linked = tour.find((stop) => stop.constellationId === current.continuesInto);
    if (linked) return { view: 'star', constellationId: linked.constellationId, starCount: linked.starCount, starIndex: 0 };
  }
  const upcoming = tour[position + 1];
  return upcoming ? { view: 'constellation', ...upcoming } : initialExplorationState;
}

/**
 * Builds the pure state machine for overview, constellation and star views.
 * `tour` is the presentation order of constellations.
 * Invalid actions for the current view return the state unchanged,
 * so rapid or repeated input can never corrupt it.
 */
export function createExplorationReducer(tour: readonly TourStop[]) {
  return function explorationReducer(
    state: ExplorationState,
    action: ExplorationAction,
  ): ExplorationState {
    switch (action.type) {
      case 'selectConstellation':
        if (state.view !== 'overview') return state;
        return {
          view: 'constellation',
          constellationId: action.constellationId,
          starCount: action.starCount,
        };
      case 'selectStar':
        if (state.view === 'overview') return state;
        return { ...state, view: 'star', starIndex: clampIndex(action.starIndex, state.starCount) };
      case 'next':
        if (state.view === 'overview') return state;
        if (state.view === 'constellation') return { ...state, view: 'star', starIndex: 0 };
        if (state.starIndex >= state.starCount - 1) {
          return advancePastLastStar(tour, state.constellationId);
        }
        return { ...state, starIndex: state.starIndex + 1 };
      case 'previous':
        if (state.view !== 'star') return state;
        return { ...state, starIndex: clampIndex(state.starIndex - 1, state.starCount) };
      case 'back':
        if (state.view === 'star') {
          const { constellationId, starCount } = state;
          return { view: 'constellation', constellationId, starCount };
        }
        return initialExplorationState;
    }
  };
}
