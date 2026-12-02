import { href } from '../../lib/rotas';

export default function FaixaCategoria({ category, index = 0 }) {
  const style = {
    '--tile-ink': category.ink,
    '--delay': (index % 6) * 40 + 'ms',
  };
  return (
    <a
      className="category-button"
      href={href('categoria/' + category.id)}
      style={style}
    >
      <img src={category.image} alt="" loading="lazy" decoding="async" />
      <span>{category.name}</span>
    </a>
  );
}
