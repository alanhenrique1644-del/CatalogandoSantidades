import { asset } from '../lib/assets';
import { href, SITE_NAME } from '../lib/rotas';

export default function Sobre() {
  return (
    <section className="shell about-page">
      <h1>Sobre o projeto</h1>
      <div className="about-grid">
        <img
          src={asset('marca/mosaico-completo')}
          alt="Retrato da Beata Sandra Sabattini em mosaico colorido, usado na marca do catálogo"
        />
        <div>
          <p>
            O {SITE_NAME} reúne biografias de santos e beatos católicos. Você
            pode escolher uma categoria, procurar alguém pelo nome e guardar
            suas leituras neste navegador.
          </p>
          <a className="text-link" href={href('categorias')}>
            Ver categorias
          </a>
        </div>
      </div>
    </section>
  );
}
