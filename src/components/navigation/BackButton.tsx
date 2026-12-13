interface BackButtonProps {
  label: string;
  onBack: () => void;
}

/** A small, unobtrusive way back up one level. Escape does the same. */
export function BackButton({ label, onBack }: BackButtonProps) {
  return (
    <button type="button" className="back-button" onClick={onBack} aria-keyshortcuts="Escape">
      <span aria-hidden="true">←</span> {label}
    </button>
  );
}
