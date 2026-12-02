import { useEffect, useRef, useState } from 'react';
import { BookOpen, Bookmark, Check, ChevronLeft } from 'lucide-react';
import { asset } from '../lib/assets';
import { saints } from '../data/catalogo';
import CapaSanto from '../components/leitura/CapaSanto';

import EtiquetasCategoria from '../components/catalogo/EtiquetasCategoria';

export default function Biografia({ saint, saved, onSave }) {
  const book = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const { top, height } = book.current.getBoundingClientRect();
      setProgress(
        Math.max(
          0,
          Math.min(
            1,
            (90 - top) / Math.max(1, height - window.innerHeight + 90),
          ),
        ),
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const chapters = [...saint.sections];
  if (saint.quotes?.length) chapters.push({ id: 'frases', title: 'Frases' });
  if (saint.prayer) chapters.push({ id: 'oracao', title: 'Oração' });
  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({ block: 'start' });

  return (
    <>
      <div
        className="reading-progress"
        aria-hidden="true"
        style={{ width: progress * 100 + '%' }}
      />
      <CapaSanto saint={saint} />
      <div className="original-paper">
        <div className="reader-tools">
          <div className="reader-options">
            <button
              className="save-reading"
              aria-pressed={saved}
              onClick={() => onSave(saint.id)}
            >
              {saved ? <Check size={16} /> : <Bookmark size={16} />}
              {saved ? 'História salva' : 'Salvar história'}
            </button>
            <details className="chapter-index">
              <summary>Capítulos</summary>
              <nav aria-label="Capítulos">
                {chapters.map((ch) => (
                  <button
                    key={ch.id}
                    onClick={(event) => {
                      event.currentTarget.closest('details').open = false;
                      jump(ch.id);
                    }}
                  >
                    {ch.title}
                  </button>
                ))}
              </nav>
            </details>
          </div>
          <EtiquetasCategoria
            tags={saint.tags}
            categoryIds={saint.categories}
            className="reading-tags"
          />
        </div>
        <article className="original-reader" ref={book}>
          <h2 className="reading-title">
            {saint.readingTitle
              ? saint.readingTitle.map((line) => <span key={line}>{line}</span>)
              : saint.subtitle}
          </h2>
          {saint.sections.map((section, sectionIndex) => (
            <section
              className="reading-chapter"
              key={section.id}
              id={section.id}
            >
              {section.artwork && (
                <img
                  className={
                    'margin-art margin-' +
                    section.id +
                    (sectionIndex % 2 ? ' margin-right' : ' margin-left')
                  }
                  src={asset(section.artwork)}
                  alt=""
                  loading="lazy"
                />
              )}
              <h3>{section.title}</h3>
              {section.inlineImage && (
                <img
                  className="mission-art"
                  src={asset(section.inlineImage.file)}
                  alt={section.inlineImage.alt}
                  loading="lazy"
                />
              )}
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </section>
          ))}
          {saint.quotes?.length > 0 && (
            <section className="reading-chapter" id="frases">
              <h3>Frases</h3>
              <p>{saint.quoteIntro}</p>
              <div className="original-quotes">
                {saint.quotes.map((quote, index) => (
                  <blockquote key={index}>{quote}</blockquote>
                ))}
              </div>
            </section>
          )}
          {saint.prayer && (
            <section
              className="reading-chapter original-prayer"
              id="oracao"
              aria-label="Oração"
            >
              <img
                src={asset(saint.prayer.image)}
                alt={saint.prayer.alt}
                loading="lazy"
              />
            </section>
          )}
          <footer className="reading-sources">
            <p>
              {saint.years} · {saint.place}. Memória litúrgica em {saint.feast}.
            </p>
            <h3>Fontes</h3>
            {saint.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {source.label}
              </a>
            ))}
            {saint.banner.credit && <p>{saint.banner.credit}</p>}
            {saint.banner.source && (
              <a href={saint.banner.source} target="_blank" rel="noreferrer">
                Referência da frase da capa
              </a>
            )}
          </footer>
        </article>
      </div>
      <section className="section shell related-section">
        <div className="section-heading">
          <h2>Outras biografias</h2>
          <a className="text-link" href="#/explorar">
            <ChevronLeft size={16} />
            Voltar ao catálogo
          </a>
        </div>
        <div className="related-grid">
          {saints
            .filter((s) => s.id !== saint.id)
            .slice(0, 3)
            .map((s) => (
              <a href={'#/santo/' + s.id} key={s.id}>
                <img src={s.image} alt="" loading="lazy" />
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.tags.join(' · ')}</p>
                </div>
                <BookOpen size={18} />
              </a>
            ))}
        </div>
      </section>
    </>
  );
}
