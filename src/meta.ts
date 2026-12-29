import { projects } from './data/projects';
import type { Text } from './i18n';

export interface Meta { title: Text; description: Text }

const base: Meta = {
  title: { es: 'delaidea | Diseño UX/UI y desarrollo web', en: 'delaidea | UX/UI design and web development' },
  description: {
    es: 'Diseño UX/UI, desarrollo web e identidad de marca en Buenos Aires. De la idea al sitio terminado.',
    en: 'UX/UI design, web development and branding in Buenos Aires. From the idea to the finished site.',
  },
};

export function metaFor(pathname: string): Meta {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return base;
  if (path === '/proyectos') {
    return {
      title: { es: 'Proyectos | delaidea', en: 'Projects | delaidea' },
      description: { es: `${projects.length} proyectos de diseño UX/UI, desarrollo web e identidad.`, en: `${projects.length} UX/UI, web development and branding projects.` },
    };
  }
  const p = projects.find((x) => path === `/proyectos/${x.slug}`);
  if (p) {
    return {
      title: { es: `${p.name} | delaidea`, en: `${p.name} | delaidea` },
      description: { es: `${p.work.es}. ${p.summary.es}`, en: `${p.work.en}. ${p.summary.en}` },
    };
  }
  return { ...base, title: { es: 'Página no encontrada | delaidea', en: 'Page not found | delaidea' } };
}

export const routes = ['/', '/proyectos', ...projects.map((p) => `/proyectos/${p.slug}`)];
