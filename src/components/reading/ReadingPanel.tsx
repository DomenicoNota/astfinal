import type { StarContent } from '../../types/constellation';
import { ReadingControls } from './ReadingControls';

interface ReadingPanelProps {
  starId: string;
  content: StarContent;
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  upcomingLabel?: string;
}

/** The translucent panel showing the open star's section of the reflection. */
export function ReadingPanel(props: ReadingPanelProps) {
  const { starId, content, index, total, onPrevious, onNext, upcomingLabel } = props;
  const paragraphs = content.text.split(/\n\s*\n/);

  return (
    <aside className="reading-panel" aria-label="Reflection">
      {/* Keyed by star so each new star's text fades in. */}
      <article key={starId} className="reading-panel__content" aria-live="polite">
        <h2 className="reading-panel__title">{content.title}</h2>
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex} className="reading-panel__text">
            {paragraph}
          </p>
        ))}
      </article>
      <ReadingControls
        index={index}
        total={total}
        onPrevious={onPrevious}
        onNext={onNext}
        upcomingLabel={upcomingLabel}
      />
    </aside>
  );
}
