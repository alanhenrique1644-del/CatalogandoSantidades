import { asset } from '../../lib/assets';
import { href, SITE_NAME } from '../../lib/rotas';

export default function Marca() {
  return (
    <a className="brand" href={href()} aria-label={SITE_NAME + ', início'}>
      <img
        className="brand-portrait"
        src={asset('marca/sandra-mosaico')}
        width="50"
        height="50"
        alt=""
      />
      <span className="brand-name">
        Catalogando <em>Santidades</em>
      </span>
    </a>
  );
}
