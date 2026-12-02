import Marca from './Marca';
import { href } from '../../lib/rotas';

export default function Rodape() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <Marca />
        <nav aria-label="Navegação do rodapé">
          <a href={href('explorar')}>Explorar</a>
          <a href={href('categorias')}>Categorias</a>
          <a href={href('sobre')}>Sobre o projeto</a>
        </nav>
      </div>
    </footer>
  );
}
