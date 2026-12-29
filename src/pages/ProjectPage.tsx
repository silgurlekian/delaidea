import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router';
import { Contact } from '../components/Contact';
import { Icon } from '../components/Icon';
import { NewTab } from '../components/NewTab';
import { numberOf, ProjectCard } from '../components/ProjectCard';
import { asset, projects, shots } from '../data/projects';
import { useLang, type Text } from '../i18n';
import { NotFound } from './NotFound';

export function ProjectPage() {
  const { slug } = useParams();
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const index = projects.findIndex((p) => p.slug === slug);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    d.querySelector('.view')?.scrollTo(0, 0);
  }, [open]);

  if (index < 0) return <NotFound />;
  const p = projects[index];
  const images = shots(p.slug);
  const next = [1, 2, 3].map((n) => projects[(index + n) % projects.length]);
  const move = (by: number) => setOpen((o) => (o === null ? o : (o + by + images.length) % images.length));
  const alt = (i: number) => {
    const n = t({ es: `${p.name}, captura ${i + 1} de ${images.length}`, en: `${p.name}, screenshot ${i + 1} of ${images.length}` });
    return i ? n : `${n}. ${t(p.summary)}`;
  };

  const column = (title: Text, items: Text[]) => (
    <section>
      <h2>{t(title)}</h2>
      <ul>{items.map((x) => <li key={x.es}>{t(x)}</li>)}</ul>
    </section>
  );

  return (
    <>
      <article key={p.slug}>
        <header className="wrap page intro">
          <Link to="/proyectos" className="more"><Icon to="left" size={16} />{t({ es: 'Todos los proyectos', en: 'All projects' })}</Link>
          <p className="eyebrow">{numberOf(p)} / {t(p.work)}</p>
          <h1>{p.name}</h1>
          <p className="lead">{t(p.summary)}</p>
          <dl>
            {p.client && <div><dt>{t({ es: 'Cliente', en: 'Client' })}</dt><dd>{p.client}</dd></div>}
            {p.year && <div><dt>{t({ es: 'Año', en: 'Year' })}</dt><dd>{p.year}</dd></div>}
            {p.tech && <div><dt>{t({ es: 'Herramientas', en: 'Tools' })}</dt><dd>{p.tech}</dd></div>}
          </dl>
          {p.link && <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">{t(p.link.label)}<NewTab /><Icon /></a>}
        </header>
        {p.challenges && p.outcomes && (
          <div className="story" style={{ '--c': p.color } as CSSProperties}>
            <div className="wrap">
              {column({ es: 'Desafíos', en: 'Challenges' }, p.challenges)}
              {column({ es: 'Resultados', en: 'Outcomes' }, p.outcomes)}
            </div>
          </div>
        )}
        {images.length > 0 && <div className={`gallery ${p.frame ?? ''} ${images.length === 1 ? 'one' : ''}`} style={{ '--c': p.color } as CSSProperties}>
          <div className="wrap">
            {images.map(([w, h], i) => (
              <button key={i} onClick={() => setOpen(i)} aria-label={t({ es: `Ampliar. ${alt(i)}`, en: `Enlarge. ${alt(i)}` })}>
                <img src={asset(`work/${p.slug}-${i + 1}.webp`)} width={w} height={h} alt="" loading={i ? 'lazy' : 'eager'} />
              </button>
            ))}
          </div>
        </div>}
      </article>

      <dialog ref={dialog} onClose={() => setOpen(null)} aria-label={p.name}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}>
        <div className="bar">
          <span role="status">{open !== null && `${open + 1} / ${images.length}`}</span>
          {images.length > 1 && <button onClick={() => move(-1)}>{t({ es: 'Anterior', en: 'Previous' })}</button>}
          {images.length > 1 && <button onClick={() => move(1)}>{t({ es: 'Siguiente', en: 'Next' })}</button>}
          <button onClick={() => setOpen(null)}>{t({ es: 'Cerrar', en: 'Close' })}</button>
        </div>
        <div className="view" tabIndex={0} role="group" aria-label={t({ es: 'Imagen ampliada', en: 'Enlarged image' })} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          {open !== null && <img src={asset(`work/${p.slug}-${open + 1}.webp`)} width={images[open][0]} height={images[open][1]} alt={alt(open)} />}
        </div>
      </dialog>

      <section className="wash"><div className="wrap block">
        <h2>{t({ es: 'Seguir mirando', en: 'Keep looking' })}<b>.</b></h2>
        <div className="grid">{next.map((n) => <ProjectCard key={n.slug} project={n} />)}</div>
      </div></section>
      <Contact />
    </>
  );
}
