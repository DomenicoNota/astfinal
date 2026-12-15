import { constellations } from '../../data/constellationRegistry';
import { getCameraTarget } from '../../features/camera/cameraTargets';
import {
  getActiveStarIndex,
  getConstellationStatus,
} from '../../features/exploration/explorationSelectors';
import type { PanelSide } from '../../types/camera';
import type { ExplorationActions, ExplorationState } from '../../types/exploration';
import { Constellation } from '../constellation/Constellation';
import { SkyLinks } from './SkyLinks';
import { SkyViewport } from './SkyViewport';
import { Starfield } from './Starfield';

interface NightSkyProps {
  state: ExplorationState;
  actions: ExplorationActions;
  panelSide: PanelSide;
  reducedMotion: boolean;
}

/** The whole sky: background stars plus every registered constellation. */
export function NightSky({ state, actions, panelSide, reducedMotion }: NightSkyProps) {
  return (
    <SkyViewport
      className={`sky sky--${state.view}`}
      camera={getCameraTarget(state, panelSide)}
      reducedMotion={reducedMotion}
    >
      <Starfield />
      <SkyLinks visible={state.view === 'overview'} />
      {constellations.map((definition) => (
        <Constellation
          key={definition.id}
          definition={definition}
          status={getConstellationStatus(state, definition.id)}
          activeStarIndex={getActiveStarIndex(state, definition.id)}
          onSelect={actions.selectConstellation}
          onSelectStar={actions.selectStar}
        />
      ))}
    </SkyViewport>
  );
}
