import type { KeyboardEvent } from 'react';

/** Runs the action when Enter or Space is pressed, like a native button. */
export function onActivationKey(action: () => void) {
  return (event: KeyboardEvent) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.stopPropagation();
    action();
  };
}
