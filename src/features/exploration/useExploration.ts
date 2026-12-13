import { useMemo, useReducer } from 'react';
import { constellationTour, getConstellation } from '../../data/constellationRegistry';
import type { ExplorationActions } from '../../types/exploration';
import { createExplorationReducer, initialExplorationState } from './explorationReducer';

const explorationReducer = createExplorationReducer(constellationTour);

/** Holds the current view and exposes stable commands to change it. */
export function useExploration() {
  const [state, dispatch] = useReducer(explorationReducer, initialExplorationState);
  const constellation =
    state.view === 'overview' ? undefined : getConstellation(state.constellationId);

  const actions = useMemo<ExplorationActions>(
    () => ({
      selectConstellation: (constellationId) => {
        const target = getConstellation(constellationId);
        if (!target) return;
        dispatch({
          type: 'selectConstellation',
          constellationId,
          starCount: target.readingOrder.length,
        });
      },
      selectStar: (starIndex) => dispatch({ type: 'selectStar', starIndex }),
      next: () => dispatch({ type: 'next' }),
      previous: () => dispatch({ type: 'previous' }),
      back: () => dispatch({ type: 'back' }),
    }),
    [],
  );

  return { state, constellation, actions };
}
