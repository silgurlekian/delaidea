import { Link } from 'react-router';
import { contact } from '../data/contact';
import { asset } from '../data/projects';
import { useLang } from '../i18n';
import { Icon } from './Icon';
import { NewTab } from './NewTab';

export function Footer() {
  const { t } = useLang();
  const toTop = () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' });
    document.getElementById('contenido')?.focus({ preventScroll: true });
  };
  return (
    <footer className="foot">
      <div className="wrap">
        <img src={asset('logo.webp')} width="403" height="134" alt="delaidea" loading="lazy" />
        <p>{t({ es: 'Diseño UX/UI, desarrollo web e identidad. Buenos Aires, Argentina.', en: 'UX/UI design, web development and branding. Buenos Aires, Argentina.' })}</p>
        <nav aria-label={t({ es: 'Pie de página', en: 'Footer' })}>
          <Link to="/proyectos">{t({ es: 'Proyectos', en: 'Projects' })}</Link>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn<NewTab /></a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram<NewTab /></a>
          <button onClick={toTop}>{t({ es: 'Volver arriba', en: 'Back to top' })}<Icon to="up" size={16} /></button>
        </nav>
      </div>
    </footer>
  );
}
