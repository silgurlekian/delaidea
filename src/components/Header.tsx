import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { asset } from '../data/projects';
import { useLang } from '../i18n';
import { Icon } from './Icon';

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const { key, pathname } = useLocation();
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burger.current?.focus();
    };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="top">
      <a className="skip" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
      <div className="wrap">
        <Link to="/" className="logo"><img src={asset('logo.webp')} width="403" height="134" alt={t({ es: 'delaidea, inicio', en: 'delaidea, home' })} /></Link>
        <button ref={burger} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? t({ es: 'Cerrar', en: 'Close' }) : t({ es: 'Menú', en: 'Menu' })}
        </button>
        <nav id="menu" className={open ? 'open' : ''} aria-label={t({ es: 'Principal', en: 'Main' })}>
          <Link to="/proyectos" aria-current={/^\/proyectos\/?$/.test(pathname) ? 'page' : undefined}>{t({ es: 'Proyectos', en: 'Projects' })}</Link>
          <Link to="/#servicios">{t({ es: 'Servicios', en: 'Services' })}</Link>
          <Link to="/#sobre-mi">{t({ es: 'Sobre mí', en: 'About' })}</Link>
          <Link to="/#contacto" className="key">{t({ es: 'Contacto', en: 'Contact' })}<Icon size={15} /></Link>
          <button className="lang" lang={lang === 'es' ? 'en' : 'es'} onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
            {lang === 'es' ? 'English' : 'Español'}
          </button>
        </nav>
      </div>
    </header>
  );
}
