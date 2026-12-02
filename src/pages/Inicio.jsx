import { BookOpen } from 'lucide-react';
import { href } from '../lib/rotas';
import { categories, saints } from '../data/catalogo';
import CapaInicio from '../components/inicio/CapaInicio';
import CarrosselSantos from '../components/inicio/CarrosselSantos';
import GaleriaPopulares from '../components/inicio/GaleriaPopulares';
import TituloSecao from '../components/layout/TituloSecao';
import FaixaCategoria from '../components/catalogo/FaixaCategoria';
import MosaicoSantos from '../components/catalogo/MosaicoSantos';

export default function Inicio() {
  return (
    <>
      <CapaInicio />
      <section className="section home-mosaic" id="descobrir">
        <div className="shell">
          <TituloSecao
            title="Biografias"
            aside={
              <a className="text-link" href={href('explorar')}>
                Explorar o catálogo <BookOpen size={17} />
              </a>
            }
          />
          <MosaicoSantos list={saints} compact windows />
        </div>
      </section>
      <section className="home-categories section">
        <div className="shell">
          <TituloSecao
            title="Categorias"
            aside={
              <a className="text-link" href={href('categorias')}>
                Ver todas as categorias <BookOpen size={17} />
              </a>
            }
          />
          <div className="category-grid" data-reveal>
            {categories.slice(0, 6).map((c, i) => (
              <FaixaCategoria key={c.id} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CarrosselSantos />
      <GaleriaPopulares />
    </>
  );
}
