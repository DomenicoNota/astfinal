interface ProgressIndicatorProps {
  current: number;
  total: number;
}

/** A quiet "3 of 8" marker so the presenter knows where they are. */
export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  return (
    <span className="progress" aria-live="polite">
      {current} <span className="progress__of">of</span> {total}
    </span>
  );
}
