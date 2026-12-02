import { BookOpen } from 'lucide-react';
import { href } from '../../lib/rotas';

export default function EstadoVazio({ title, text, onReset }) {
  return (
    <div className="empty-state">
      <BookOpen size={32} strokeWidth={1} />
      <h2>{title}</h2>
      <p>{text}</p>
      {onReset ? (
        <button className="button secondary" onClick={onReset}>
          Limpar filtros
        </button>
      ) : (
        <a className="button primary" href={href('explorar')}>
          Explorar o catálogo
        </a>
      )}
    </div>
  );
}
