import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LangProvider, useLang } from './i18n';
import { metaFor } from './meta';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectPage } from './pages/ProjectPage';
import { Projects } from './pages/Projects';

function PageEffects() {
  const { pathname, hash, key } = useLocation();
  const nav = useNavigationType();
  const { t } = useLang();

  useEffect(() => {
    document.title = t(metaFor(pathname).title);
  }, [pathname, t]);

  // Al cambiar de página, el foco pasa al contenido para que el lector de pantalla lo anuncie.
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    document.getElementById('contenido')?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    // Al volver atrás el navegador ya restaura la posición.
    if (hash) {
      const calm = nav === 'POP' || matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
    } else if (nav !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, nav]);

  return null;
}

export function App() {
  return (
    <LangProvider>
      <PageEffects />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/proyectos/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LangProvider>
  );
}
