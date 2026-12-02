import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { saints } from '../../data/catalogo';
import { go } from '../../lib/rotas';
import CircularCarousel from '../react-bits/CircularCarousel';
import TituloSecao from '../layout/TituloSecao';
const carouselItems = saints.map((saint) => ({
  src: saint.image,
  title: saint.name,
  subtitle: saint.tags.join(' · '),
  alt: saint.name,
  id: saint.id,
}));

export default function CarrosselSantos() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="carousel-section">
      <div className="shell">
        <TituloSecao
          title="Carrossel de santos"
          aside={
            <button
              className="circle-control"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Retomar carrossel' : 'Pausar carrossel'}
              aria-pressed={paused}
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
          }
        />
      </div>
      <div className={`carousel-window ${paused ? 'is-paused' : ''}`}>
        <CircularCarousel
          items={carouselItems}
          preset="cylinder"
          intro="rise"
          cardWidth={218}
          aspectRatio={0.76}
          gap={36}
          curve={0.5}
          tilt={-7}
          speed={9}
          autoplay={paused ? 'off' : 'drift'}
          pauseOnHover
          captions={true}
          fadeColor="#10110f"
          cornerRadius={10}
          onItemClick={(item) => go(`santo/${item.id}`)}
        />
      </div>
      <p className="gallery-hint">
        <span className="desktop-hint">
          Passe o mouse para pausar e revelar as cores.
        </span>
        <span className="touch-hint">
          Arraste para descobrir. Toque em uma imagem para ler.
        </span>
      </p>
    </section>
  );
}
