import { ProgressIndicator } from '../navigation/ProgressIndicator';

interface ReadingControlsProps {
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  /** Where "next" leads after the last star, e.g. the next constellation. */
  upcomingLabel?: string;
}

/** Previous and next arrows around the reading progress. */
export function ReadingControls(props: ReadingControlsProps) {
  const { index, total, onPrevious, onNext, upcomingLabel } = props;
  const nextLabel = upcomingLabel ?? 'Next star';
  return (
    <nav className="reading-controls" aria-label="Reflection navigation">
      <button
        type="button"
        className="reading-controls__button"
        onClick={onPrevious}
        disabled={index === 0}
        aria-label="Previous star"
        aria-keyshortcuts="ArrowLeft"
      >
        ‹
      </button>
      {upcomingLabel ? (
        <span className="reading-controls__upcoming">{upcomingLabel}</span>
      ) : (
        <ProgressIndicator current={index + 1} total={total} />
      )}
      <button
        type="button"
        className="reading-controls__button"
        onClick={onNext}
        aria-label={nextLabel}
        title={nextLabel}
        aria-keyshortcuts="ArrowRight"
      >
        ›
      </button>
    </nav>
  );
}
