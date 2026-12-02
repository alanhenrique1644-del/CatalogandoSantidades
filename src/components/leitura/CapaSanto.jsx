import { asset } from '../../lib/assets';

// O retrato e os textos da capa vêm do arquivo de cada santo.
export default function CapaSanto({ saint }) {
  const { subtitle, quote, portrait, focalPoint } = saint.banner;

  return (
    <header className="saint-banner">
      <div className="banner-photo" aria-hidden="true">
        <img
          src={portrait ? asset(portrait) : saint.image}
          style={{ objectPosition: focalPoint || '50% 25%' }}
          alt=""
          fetchPriority="high"
        />
      </div>
      <div className="banner-layout">
        <div className="banner-copy">
          <h1>{saint.name}</h1>
          <span className="banner-rule" aria-hidden="true" />
          <p className="banner-subtitle">{subtitle}</p>
          <blockquote>“{quote}”</blockquote>
        </div>
      </div>
    </header>
  );
}
