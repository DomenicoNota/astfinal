import { getUpcomingLabel } from '../../features/exploration/explorationSelectors';
import type { ConstellationDefinition } from '../../types/constellation';
import type { ExplorationActions, ExplorationState } from '../../types/exploration';
import { BackButton } from '../navigation/BackButton';
import { ReadingPanel } from '../reading/ReadingPanel';
import { ConstellationHeader } from './ConstellationHeader';
import { SkyTitle } from './SkyTitle';

interface ExplorationHudProps {
  state: ExplorationState;
  constellation?: ConstellationDefinition;
  actions: ExplorationActions;
}

/** All on-screen text and controls layered above the sky. */
export function ExplorationHud({ state, constellation, actions }: ExplorationHudProps) {
  const starId =
    state.view === 'star' && constellation ? constellation.readingOrder[state.starIndex] : undefined;
  const starContent = starId && constellation ? constellation.content[starId] : undefined;

  return (
    <>
      <SkyTitle visible={state.view === 'overview'} />
      {constellation && (
        <>
          <BackButton
            label={state.view === 'star' ? constellation.title : 'Night sky'}
            onBack={actions.back}
          />
          <ConstellationHeader
            constellation={constellation}
            showDescription={state.view === 'constellation'}
            onBeginReading={actions.next}
          />
        </>
      )}
      {state.view === 'star' && starId && starContent && (
        <ReadingPanel
          starId={starId}
          content={starContent}
          index={state.starIndex}
          total={state.starCount}
          onPrevious={actions.previous}
          onNext={actions.next}
          upcomingLabel={getUpcomingLabel(state)}
        />
      )}
    </>
  );
}
