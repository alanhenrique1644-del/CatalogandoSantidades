import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { popular } from '../../data/catalogo';
import { href, go } from '../../lib/rotas';
import CircularGallery from '../react-bits/CircularGallery';
import TituloSecao from '../layout/TituloSecao';
import GaleriaSemWebGL from './GaleriaSemWebGL';
const galleryItems = popular.map((saint) => ({
  image: saint.image,
  text: saint.name,
  alt: saint.name,
  id: saint.id,
}));

export default function GaleriaPopulares() {
  const [supported] = useState(() => {
    try {
      return Boolean(document.createElement('canvas').getContext('webgl2'));
    } catch {
      return false;
    }
  });
  return (
    <section className="popular-section">
      <div className="shell">
        <TituloSecao
          title="Santos populares"
          aside={
            <a className="text-link" href={href('explorar')}>
              Conhecer todos <BookOpen size={17} />
            </a>
          }
        />
      </div>
      {supported ? (
        <div className="popular-gallery">
          <CircularGallery
            items={galleryItems}
            bend={2.5}
            itemSize={0.73}
            itemAspect={0.75}
            wave={0.3}
            gap={0.22}
            borderRadius={0.035}
            textColor="#eee6d7"
            font={'22px "STIX Two Text"'}
            fontUrl=""
            openOnClick={false}
            onItemClick={(item) => go(`santo/${item.id}`)}
            aria-label="Galeria de santos populares"
          />
        </div>
      ) : (
        <GaleriaSemWebGL />
      )}
      <div className="popular-caption">
        <span className="swipe-line" />
        <p>Arraste para explorar</p>
        <span className="swipe-line" />
      </div>
      <div className="popular-links">
        {popular.map((s) => (
          <a key={s.id} href={href(`santo/${s.id}`)}>
            {s.short}
          </a>
        ))}
      </div>
    </section>
  );
}
