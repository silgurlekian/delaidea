import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { asset, projects, shots, type Project } from '../data/projects';
import { useLang } from '../i18n';
import { Icon } from './Icon';

export const numberOf = (p: Project) => String(projects.indexOf(p) + 1).padStart(2, '0');

export function ProjectCard({ project: p }: { project: Project }) {
  const { t } = useLang();
  const cover = shots(p.slug)[0];
  const ratio = cover ? cover[1] / cover[0] : 1;
  // Las capturas largas se recorren más despacio que las cortas.
  const pan = `${Math.max(0.8, Math.min(ratio * 1.3, 4.5)).toFixed(1)}s`;
  const img = cover && <img src={asset(`work/${p.slug}-thumb.webp`)} alt="" loading="lazy" decoding="async" />;
  return (
    <Link to={`/proyectos/${p.slug}`} className="card" style={{ '--c': p.color, '--pan': pan } as CSSProperties}>
      <span className={`stage ${p.frame ?? 'window'}`}>
        {p.frame ? img : (
          <span className="pane" aria-hidden="true">
            <span className="chrome"><span>{p.name}</span><i /><i /></span>
            <span className="shot">{img ?? <span className="headline">{t({ es: 'Diseño y código, un solo sistema.', en: 'Design and code, one system.' })}</span>}</span>
          </span>
        )}
      </span>
      <span className="info">
        <span className="tag">{numberOf(p)} / {t(p.work)}</span>
        <span className="go"><Icon /></span>
        <strong>{p.name}</strong>
        <span className="what">{t(p.summary)}</span>
      </span>
    </Link>
  );
}
