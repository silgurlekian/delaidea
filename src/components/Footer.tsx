import { Link } from 'react-router';
import { contact } from '../data/contact';
import { asset } from '../data/projects';
import { useLang } from '../i18n';
import { Icon } from './Icon';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <div className="wrap">
        <img src={asset('logo.webp')} width="403" height="134" alt="delaidea" loading="lazy" />
        <p>{t({ es: 'Diseño UX/UI, desarrollo web e identidad. Buenos Aires, Argentina.', en: 'UX/UI design, web development and branding. Buenos Aires, Argentina.' })}</p>
        <nav aria-label={t({ es: 'Pie de página', en: 'Footer' })}>
          <Link to="/proyectos">{t({ es: 'Proyectos', en: 'Projects' })}</Link>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t({ es: 'Volver arriba', en: 'Back to top' })}<Icon to="up" size={16} /></button>
        </nav>
      </div>
    </footer>
  );
}
