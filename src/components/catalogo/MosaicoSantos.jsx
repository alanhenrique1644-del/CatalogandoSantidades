import Masonry from '../react-bits/Masonry';
import { go } from '../../lib/rotas';

export default function MosaicoSantos({
  list,
  compact = false,
  windows = false,
}) {
  const items = list.map((s) => ({
    id: s.id,
    img: s.image,
    alt: s.name,
    title: s.name,
    width: 320,
    height: compact ? Math.round(s.height * 1.1) : s.height,
  }));
  return (
    <Masonry
      className={windows ? 'saint-masonry mosaic-windows' : 'saint-masonry'}
      items={items}
      columnWidth={compact ? 285 : 255}
      gap={22}
      radius={12}
      lightbox={false}
      draggable={false}
      captions="always"
      hoverEffect={windows ? 'none' : 'zoom'}
      blurToFocus
      revealOnScroll
      stagger={0.065}
      onItemClick={(item) => go(`santo/${item.id}`)}
    />
  );
}
