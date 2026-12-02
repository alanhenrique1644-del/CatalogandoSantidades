import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { href } from '../../lib/rotas';
import Marca from './Marca';

const links = [
  { path: '', label: 'Início' },
  { path: 'explorar', label: 'Explorar' },
  { path: 'categorias', label: 'Categorias' },
  { path: 'sobre', label: 'Sobre' },
];

function currentSection(route) {
  if (route.startsWith('categoria/')) return 'categorias';
  if (route.startsWith('santo/')) return 'explorar';
  return route;
}

export default function Cabecalho({ route, onSearch }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const header = useRef(null);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
      if (
        event.type === 'pointerdown' &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="header-inner">
        <Marca />
        <nav
          id="menu-principal"
          className={'main-nav' + (open ? ' open' : '')}
          aria-label="Navegação principal"
        >
          {links.map(({ path, label }) => (
            <a
              key={label}
              href={href(path)}
              onClick={() => setOpen(false)}
              aria-current={
                route === path
                  ? 'page'
                  : currentSection(route) === path
                    ? 'location'
                    : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            aria-label="Buscar um santo"
            onClick={() => {
              setOpen(false);
              onSearch();
            }}
          >
            <Search size={18} strokeWidth={1.65} />
            <span>Buscar</span>
          </button>
          <button
            type="button"
            className="menu-button"
            ref={trigger}
            aria-controls="menu-principal"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
