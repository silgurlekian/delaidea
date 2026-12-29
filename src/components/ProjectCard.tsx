import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { asset, shots, type Project } from '../data/projects';
import { useLang } from '../i18n';

export function ProjectCard({ project: p }: { project: Project }) {
  const { t } = useLang();
  const cover = shots(p.slug)[0];
  const [w, h] = cover ?? [1, 1];
  // Las capturas largas se recorren más despacio que las cortas.
  const pan = `${Math.max(0.8, Math.min((h / w) * 1.3, 4.5)).toFixed(1)}s`;
  // Las capturas apaisadas se ven enteras; las largas se recortan y se recorren al pasar el mouse.
  const frame = p.frame ?? (!cover ? 'title' : h / w < 0.8 ? 'wide' : 'window');
  return (
    <Link to={`/proyectos/${p.slug}`} className="card" style={{ '--c': p.color, '--pan': pan } as CSSProperties}>
      <span className={`stage ${frame}`}>
        {cover
          ? <img src={asset(`work/${p.slug}-thumb.webp`)} alt="" loading="lazy" decoding="async" />
          : <span aria-hidden="true">{p.name}</span>}
      </span>
      <strong>{p.name}</strong>
      <span className="what">{t(p.work)}</span>
    </Link>
  );
}
