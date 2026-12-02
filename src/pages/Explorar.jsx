import { useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { saints, normalize } from '../data/catalogo';
import EstadoVazio from '../components/catalogo/EstadoVazio';
import MosaicoSantos from '../components/catalogo/MosaicoSantos';

export default function Explorar({ query, setQuery, favorites }) {
  const [filter, setFilter] = useState('todos');
  const [savedOnly, setSavedOnly] = useState(false);
  const list = saints.filter(
    (s) =>
      (filter === 'todos' || s.categories.includes(filter)) &&
      (!savedOnly || favorites.includes(s.id)) &&
      normalize([s.name, s.description, ...s.tags].join(' ')).includes(
        normalize(query),
      ),
  );
  return (
    <div className="explore-page shell">
      <div className="page-intro">
        <h1>Explorar biografias</h1>
      </div>
      <div className="explore-toolbar">
        <label className="search-field">
          <Search size={20} />
          <input
            id="saint-search"
            type="search"
            placeholder="Busque por nome ou história…"
            aria-label="Buscar santos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Limpar busca" onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          )}
        </label>
        <button
          className={`button secondary saved-filter ${savedOnly ? 'selected' : ''}`}
          aria-pressed={savedOnly}
          onClick={() => setSavedOnly(!savedOnly)}
        >
          <Bookmark size={17} />
          Salvos {favorites.length > 0 && <span>{favorites.length}</span>}
        </button>
      </div>
      <div className="filter-row" aria-label="Filtrar histórias">
        {[
          ['todos', 'Todos'],
          ['jovens', 'Jovens'],
          ['martires', 'Mártires'],
          ['doutores', 'Doutores'],
          ['religiosos', 'Religiosos'],
        ].map(([id, label]) => (
          <button
            key={id}
            className={filter === id ? 'filter active' : 'filter'}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {list.length}{' '}
        {list.length === 1 ? 'história encontrada' : 'histórias encontradas'}
      </p>
      {list.length ? (
        <MosaicoSantos list={list} />
      ) : (
        <EstadoVazio
          title={
            savedOnly
              ? 'Nenhuma história salva para estes filtros.'
              : 'Nenhuma biografia encontrada.'
          }
          text={
            savedOnly
              ? 'Abra uma biografia e toque em Salvar história para encontrá-la aqui.'
              : 'Tente outro nome ou escolha uma categoria diferente.'
          }
          onReset={() => {
            setQuery('');
            setFilter('todos');
            setSavedOnly(false);
          }}
        />
      )}
    </div>
  );
}
