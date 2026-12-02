import { useEffect, useRef } from 'react';
import { popular } from '../../data/catalogo';
import { href } from '../../lib/rotas';

export default function GaleriaSemWebGL() {
  const ref = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const update = () => {
    const root = ref.current;
    if (!root) return;
    const center = root.scrollLeft + root.clientWidth / 2;
    root.querySelectorAll('.curved-item').forEach((card) => {
      const offset =
        (card.offsetLeft + card.offsetWidth / 2 - center) /
        (root.clientWidth * 0.6);
      const turn = Math.max(-18, Math.min(18, offset * 14));
      card.style.transform = `translateY(${Math.min(75, offset * offset * 30)}px) rotate(${turn}deg)`;
    });
  };
  useEffect(() => {
    const centerCard = ref.current.querySelectorAll('.curved-item')[2];
    if (centerCard)
      ref.current.scrollLeft = Math.max(
        0,
        centerCard.offsetLeft -
          (ref.current.clientWidth - centerCard.offsetWidth) / 2,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="curved-gallery"
      ref={ref}
      onScroll={update}
      aria-label="Galeria de santos populares"
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') return;
        drag.current = { x: e.clientX, left: ref.current.scrollLeft };
        moved.current = false;
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const delta = e.clientX - drag.current.x;
        if (Math.abs(delta) > 5) moved.current = true;
        ref.current.scrollLeft = drag.current.left - delta;
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerLeave={() => {
        drag.current = null;
      }}
    >
      {popular.map((s) => (
        <a
          key={s.id}
          className="curved-item"
          href={href(`santo/${s.id}`)}
          onClick={(e) => {
            if (moved.current) {
              e.preventDefault();
              moved.current = false;
            }
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          <img draggable={false} src={s.image} alt={s.name} />
          <span>{s.name}</span>
        </a>
      ))}
    </div>
  );
}
