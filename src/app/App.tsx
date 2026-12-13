import { NARROW_LAYOUT_QUERY, REDUCED_MOTION_QUERY } from '../constants/site';
import { useExploration } from '../features/exploration/useExploration';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ExplorationHud } from '../components/hud/ExplorationHud';
import { NightSky } from '../components/sky/NightSky';

/** Connects exploration state to the sky and the on-screen controls. */
export function App() {
  const { state, constellation, actions } = useExploration();
  const isNarrow = useMediaQuery(NARROW_LAYOUT_QUERY);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  useKeyboardNavigation(actions);

  return (
    <main className="app">
      <NightSky
        state={state}
        actions={actions}
        panelSide={isNarrow ? 'bottom' : 'right'}
        reducedMotion={reducedMotion}
      />
      <ExplorationHud state={state} constellation={constellation} actions={actions} />
    </main>
  );
}
