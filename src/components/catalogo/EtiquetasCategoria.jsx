import { categories } from '../../data/catalogo';
import { href } from '../../lib/rotas';
import { asset } from '../../lib/assets';

export default function EtiquetasCategoria({
  tags,
  categoryIds,
  className = '',
}) {
  const links = tags.flatMap((label) => {
    const category = categories.find(
      (item) =>
        categoryIds.includes(item.id) &&
        (item.name === label || item.labels?.includes(label)),
    );
    return category ? [{ category, label }] : [];
  });

  if (!links.length) return null;

  return (
    <div className={'category-tags ' + className}>
      {links.map(({ category, label }) => (
        <a
          key={category.id}
          className="category-tag"
          href={href('categoria/' + category.id)}
          style={{
            '--tag-background': category.tagBackground,
            '--tag-ink': category.tagInk,
            '--tag-border': category.accent,
          }}
        >
          <img
            className="category-tag-icon"
            src={asset(category.tagIcon)}
            alt=""
          />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
