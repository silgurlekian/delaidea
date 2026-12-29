import { Link } from 'react-router';
import { useLang } from '../i18n';

export function NotFound() {
  const { t } = useLang();
  return (
    <section className="wrap page lost">
      <h1>{t({ es: 'Esta página no existe', en: 'This page does not exist' })}</h1>
      <p className="lead">{t({ es: 'Puede que el enlace sea viejo o tenga un error.', en: 'The link may be old or mistyped.' })}</p>
      <div className="actions"><Link className="btn" to="/proyectos">{t({ es: 'Ver proyectos', en: 'See projects' })}</Link></div>
    </section>
  );
}
