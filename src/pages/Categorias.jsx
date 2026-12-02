import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { categories, normalize } from '../data/catalogo';
import FaixaCategoria from '../components/catalogo/FaixaCategoria';

export default function Categorias() {
  const [query, setQuery] = useState('');
  const list = categories.filter((category) =>
    normalize(category.name).includes(normalize(query)),
  );
  return (
    <>
      <section className="categories-hero">
        <div className="shell">
          <h1>Categorias</h1>
          <label className="search-field category-search">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar categoria"
              aria-label="Buscar categoria"
            />
            {query && (
              <button aria-label="Limpar busca" onClick={() => setQuery('')}>
                <X size={17} />
              </button>
            )}
          </label>
        </div>
      </section>
      <section
        className="shell categories-body"
        aria-label="Categorias de santos"
      >
        {query && list.length > 0 && (
          <p className="result-count" role="status">
            {list.length}{' '}
            {list.length === 1
              ? 'categoria encontrada'
              : 'categorias encontradas'}
          </p>
        )}
        {list.length > 0 ? (
          <div className="category-grid">
            {list.map((category, index) => (
              <FaixaCategoria
                key={category.id}
                category={category}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="category-no-results" role="status">
            Nenhuma categoria encontrada.
          </p>
        )}
      </section>
    </>
  );
}
