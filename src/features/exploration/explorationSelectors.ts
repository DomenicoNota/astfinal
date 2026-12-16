import { getConstellation, getNextConstellation } from '../../data/constellationRegistry';
import type { ConstellationStatus, ExplorationState } from '../../types/exploration';

/** Whether a constellation is selectable, the focus, or in the background. */
export function getConstellationStatus(
  state: ExplorationState,
  constellationId: string,
): ConstellationStatus {
  if (state.view === 'overview') return 'idle';
  return state.constellationId === constellationId ? 'focused' : 'dimmed';
}

/** The reading index of the open star in a constellation, if any. */
export function getActiveStarIndex(
  state: ExplorationState,
  constellationId: string,
): number | undefined {
  if (state.view !== 'star' || state.constellationId !== constellationId) return undefined;
  return state.starIndex;
}

/** On a constellation's last star, says where "next" leads; otherwise undefined. */
export function getUpcomingLabel(state: ExplorationState): string | undefined {
  if (state.view !== 'star' || state.starIndex < state.starCount - 1) return undefined;
  const current = getConstellation(state.constellationId);
  const upcoming = current?.continuesInto
    ? getConstellation(current.continuesInto)
    : getNextConstellation(state.constellationId);
  return upcoming ? `Next: ${upcoming.title}` : 'Back to the night sky';
}
