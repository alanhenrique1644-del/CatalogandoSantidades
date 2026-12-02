import { BookOpen } from 'lucide-react';
import TiltedCard from '../react-bits/TiltedCard';
import EtiquetasCategoria from './EtiquetasCategoria';
import { asset } from '../../lib/assets';
import { href } from '../../lib/rotas';

export default function CardSanto({ saint }) {
  return (
    <TiltedCard
      className="saint-tilted"
      containerHeight="auto"
      containerWidth="100%"
      imageWidth="100%"
      imageHeight="100%"
      rotateAmplitude={8}
      scaleOnHover={1.025}
      glare={0.24}
      radius={14}
      showTooltip={false}
      gyroscope={false}
      intro={false}
    >
      <article className="saint-card" style={{ '--card-accent': saint.color }}>
        <a
          href={href(`santo/${saint.id}`)}
          className="saint-card-link"
          aria-label={`Ler a biografia de ${saint.name}`}
        >
          <div className="card-portrait">
            <img
              className="portrait-default"
              src={saint.image}
              alt={saint.name}
              loading="lazy"
            />
            {saint.hover && (
              <img
                className="portrait-hover"
                src={saint.hover}
                alt=""
                loading="lazy"
              />
            )}
            <span className="portrait-corner">
              <img src={asset('thurible.svg')} alt="" />
            </span>
          </div>
          <h2>{saint.name}</h2>
        </a>
        <EtiquetasCategoria
          tags={saint.tags}
          categoryIds={saint.categories}
          className="card-tags"
        />
        <p>{saint.description}</p>
        <a className="card-read" href={href(`santo/${saint.id}`)}>
          Conhecer sua história <BookOpen size={15} />
        </a>
      </article>
    </TiltedCard>
  );
}
