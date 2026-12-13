import type { ConstellationDefinition } from '../../types/constellation';

interface ConstellationHeaderProps {
  constellation: ConstellationDefinition;
  showDescription: boolean;
  onBeginReading: () => void;
}

/** Title, author and topic of the focused constellation. */
export function ConstellationHeader(props: ConstellationHeaderProps) {
  const { constellation, showDescription, onBeginReading } = props;

  return (
    <header className="constellation-header" key={constellation.id}>
      <p className="constellation-header__author">{constellation.author}</p>
      <h2 className="constellation-header__title">{constellation.title}</h2>
      <p className="constellation-header__topic">{constellation.topic}</p>
      {showDescription && (
        <div className="constellation-header__intro">
          <p className="constellation-header__description">{constellation.description}</p>
          <button type="button" className="text-button" onClick={onBeginReading}>
            Begin reading <span aria-hidden="true">→</span>
          </button>
          <span className="constellation-header__hint">or select any star</span>
        </div>
      )}
    </header>
  );
}
