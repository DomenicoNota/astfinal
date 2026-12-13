import { useEffect } from 'react';
import type { ExplorationActions } from '../types/exploration';

/** Escape goes back; the arrow keys step through a constellation's stars. */
export function useKeyboardNavigation(actions: ExplorationActions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const handlers: Record<string, (() => void) | undefined> = {
        Escape: actions.back,
        ArrowRight: actions.next,
        ArrowLeft: actions.previous,
      };
      const handler = handlers[event.key];
      if (!handler) return;
      event.preventDefault();
      handler();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [actions]);
}
