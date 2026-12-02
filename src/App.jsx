import { useEffect, useRef, useState } from 'react';
import { Check, ChevronUp } from 'lucide-react';
import { categories, saints } from './data/catalogo';
import { go, SITE_NAME } from './lib/rotas';
import useRoute from './hooks/useRoute';
import useReveal from './hooks/useReveal';
import useFavoritos from './hooks/useFavoritos';
import Cabecalho from './components/layout/Cabecalho';
import Rodape from './components/layout/Rodape';
import Inicio from './pages/Inicio';
import Explorar from './pages/Explorar';
import Categorias from './pages/Categorias';
import Categoria from './pages/Categoria';
import Biografia from './pages/Biografia';
import Sobre from './pages/Sobre';
import NaoEncontrado from './pages/NaoEncontrado';

const titles = {
  explorar: 'Explorar biografias',
  categorias: 'Categorias',
  sobre: 'Sobre o projeto',
};

export default function App() {
  const route = useRoute();
  const [section, id, extra] = route.split('/');
  const saint = section === 'santo' && saints.find((item) => item.id === id);
  const category =
    section === 'categoria' && categories.find((item) => item.id === id);
  const { favorites, toggle } = useFavoritos();
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const timer = useRef(null);
  const pendingSearch = useRef(false);
  const previousRoute = useRef(route);
  const main = useRef(null);
  useReveal(route);

  useEffect(() => {
    const title = saint?.name || category?.name || titles[route];
    document.title = title ? title + ' · ' + SITE_NAME : SITE_NAME;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (pendingSearch.current && route === 'explorar') {
      document.getElementById('saint-search')?.focus({ preventScroll: true });
      pendingSearch.current = false;
    } else if (previousRoute.current !== route) {
      main.current?.focus({ preventScroll: true });
    }
    previousRoute.current = route;
  }, [route, saint, category]);
  useEffect(() => () => clearTimeout(timer.current), []);

  function search() {
    if (route === 'explorar') document.getElementById('saint-search')?.focus();
    else {
      pendingSearch.current = true;
      go('explorar');
    }
  }
  function save(id) {
    setToast(toggle(id) ? 'História salva.' : 'História removida dos salvos.');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  }
  let page;
  if (route === '') page = <Inicio />;
  else if (route === 'explorar')
    page = <Explorar query={query} setQuery={setQuery} favorites={favorites} />;
  else if (route === 'categorias') page = <Categorias />;
  else if (section === 'categoria' && category && !extra)
    page = <Categoria id={id} />;
  else if (section === 'santo' && saint && !extra)
    page = (
      <Biografia saint={saint} saved={favorites.includes(id)} onSave={save} />
    );
  else if (route === 'sobre') page = <Sobre />;
  else page = <NaoEncontrado />;

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Pular para o conteúdo
      </a>
      <Cabecalho route={route} onSearch={search} />
      <main
        id="main"
        className="page-enter"
        ref={main}
        tabIndex={-1}
        key={route}
      >
        {page}
      </main>
      <Rodape />
      {toast && (
        <div className="toast" role="status">
          <Check size={18} />
          {toast}
        </div>
      )}
      <button
        type="button"
        className="back-top"
        aria-label="Voltar ao topo"
        onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
      >
        <ChevronUp size={17} />
      </button>
    </>
  );
}
