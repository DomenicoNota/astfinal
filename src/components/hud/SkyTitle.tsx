import { SITE_HINT, SITE_SUBTITLE, SITE_TITLE } from '../../constants/site';

interface SkyTitleProps {
  visible: boolean;
}

/** The opening title, shown only on the overview of the sky. */
export function SkyTitle({ visible }: SkyTitleProps) {
  return (
    <header className={visible ? 'sky-title' : 'sky-title sky-title--hidden'} aria-hidden={!visible}>
      <h1 className="sky-title__heading">{SITE_TITLE}</h1>
      <p className="sky-title__subtitle">{SITE_SUBTITLE}</p>
      <p className="sky-title__hint">{SITE_HINT}</p>
    </header>
  );
}
