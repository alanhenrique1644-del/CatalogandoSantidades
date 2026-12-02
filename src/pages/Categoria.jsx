import { categories, saintsInCategory } from '../data/catalogo';
import CardSanto from '../components/catalogo/CardSanto';
import FaixaCategoria from '../components/catalogo/FaixaCategoria';
import NaoEncontrado from './NaoEncontrado';

export default function Categoria({ id }) {
  const category = categories.find((item) => item.id === id);
  if (!category) return <NaoEncontrado />;
  const profiles = saintsInCategory(id);
  const alternatives = categories
    .filter((item) => item.id !== id && saintsInCategory(item.id).length > 0)
    .slice(0, 3);

  return (
    <div
      className="category-page"
      data-category={id}
      style={{
        '--category-title-font': '"' + category.titleFont + '"',
        '--category-accent': category.accent,
      }}
    >
      <div className="shell category-layout">
        <header className="category-masthead">
          <span className="category-emblem" aria-hidden="true">
            <img src={category.image} alt="" />
          </span>
          <h1>{category.name}</h1>
        </header>
        {profiles.length > 0 ? (
          <section
            className="saint-cards-grid"
            aria-label={'Biografias em ' + category.name}
          >
            {profiles.map((saint) => (
              <CardSanto key={saint.id} saint={saint} />
            ))}
          </section>
        ) : (
          <div className="category-empty">
            <p>Ainda não há biografias nesta categoria.</p>
            <section
              className="available-categories"
              aria-labelledby="outras-categorias"
            >
              <h2 id="outras-categorias">Categorias com biografias</h2>
              <div className="category-grid">
                {alternatives.map((item, index) => (
                  <FaixaCategoria key={item.id} category={item} index={index} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
