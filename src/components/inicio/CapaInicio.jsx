import { categories, saints } from '../../data/catalogo';
import { asset } from '../../lib/assets';
import { href } from '../../lib/rotas';

export default function CapaInicio() {
  return (
    <section className="hero">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>
            Catalogando
            <br />
            <em>Santidades</em>
          </h1>
          <dl className="collection-counts">
            <div className="count-square count-saints">
              <dt>Santos</dt>
              <dd>{saints.length}</dd>
            </div>
            <div className="count-square count-categories">
              <dt>Categorias</dt>
              <dd>{categories.length}</dd>
            </div>
          </dl>
          <nav className="hero-actions" aria-label="Acessar o catálogo">
            <a
              className="illustrated-action action-explore"
              href={href('explorar')}
            >
              <img src={asset('miguel')} alt="" />
              <span>Explorar</span>
            </a>
            <a
              className="illustrated-action action-categories"
              href={href('categorias')}
            >
              <img src={asset('pedro')} alt="" />
              <span>Ver categorias</span>
            </a>
          </nav>
        </div>
        <div
          className="hero-art"
          aria-label="Retratos de São Miguel Arcanjo, Carlo Acutis e Sandra Sabattini"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="hero-star star-one">✧</span>
          <span className="hero-star star-two">✦</span>
          <a href={href('santo/miguel-arcanjo')} className="art-main">
            <img
              src={asset('miguel')}
              alt="São Miguel Arcanjo, pintura de Guido Reni"
            />
            <span>São Miguel Arcanjo</span>
          </a>
          <a href={href('santo/carlo-acutis')} className="art-small art-carlo">
            <img src={asset('carlo')} alt="São Carlo Acutis" />
            <span>São Carlo Acutis</span>
          </a>
          <a
            href={href('santo/sandra-sabattini')}
            className="art-small art-sandra"
          >
            <img src={asset('sandra')} alt="Beata Sandra Sabattini" />
            <span>Beata Sandra Sabattini</span>
          </a>
        </div>
      </div>
    </section>
  );
}
