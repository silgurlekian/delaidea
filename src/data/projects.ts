import type { Text } from '../i18n';
import media from './media.json';

export type Category = 'ux' | 'web' | 'shop' | 'brand';

export interface Project {
  slug: string;
  name: string;
  categories: Category[];
  /** Qué se hizo */
  work: Text;
  summary: Text;
  client?: string;
  tech?: string;
  year?: string;
  challenges?: Text[];
  outcomes?: Text[];
  link?: { href: string; label: Text };
  /** Color de fondo de la tarjeta. Sin capturas en media.json, la tarjeta muestra el nombre en grande. */
  color: string;
  /** Cómo se muestra la portada: ventana (por defecto), teléfono o foto a sangre */
  frame?: 'phone' | 'photo';
}

export const categories: { id: Category; label: Text }[] = [
  { id: 'ux', label: { es: 'Diseño UX/UI', en: 'UX/UI design' } },
  { id: 'web', label: { es: 'Desarrollo web', en: 'Web development' } },
  { id: 'shop', label: { es: 'Tiendas y catálogos', en: 'Shops and catalogues' } },
  { id: 'brand', label: { es: 'Identidad y editorial', en: 'Branding and editorial' } },
];

const W = {
  full: { es: 'Diseño y desarrollo web', en: 'Web design and development' },
  dev: { es: 'Desarrollo web', en: 'Web development' },
  build: { es: 'Desarrollo y maquetado web', en: 'Web development and layout' },
  shop: { es: 'Diseño y desarrollo de tienda online', en: 'Online shop design and development' },
  invite: { es: 'Diseño y desarrollo de invitación online', en: 'Online invitation design and development' },
} satisfies Record<string, Text>;

const site = (href: string) => ({ href, label: { es: 'Visitar sitio', en: 'Visit site' } });

/** El orden es el orden en que se muestran. Los primeros `FEATURED` salen en el inicio. */
export const FEATURED = 6;

export const projects: Project[] = [
  {
    slug: 'contatto', name: 'Contatto', client: 'Contatto', categories: ['web', 'shop', 'ux'], work: W.shop, tech: 'WordPress', color: '#3E5560',
    summary: { es: 'Catálogo y tienda online de mobiliario para espacios de trabajo.', en: 'Catalogue and online shop for workplace furniture.' },
    link: site('https://www.contatto.cl/'),
  },
  {
    slug: 'soberania-educar', name: 'Soberanía', client: 'Educ.ar', categories: ['web'], work: W.dev, tech: 'HTML / CSS', color: '#E5175C',
    summary: { es: 'Especial interactivo sobre las idas y vueltas de la Vuelta de Obligado.', en: 'Interactive feature on the history of the Battle of Vuelta de Obligado.' },
  },
  {
    slug: 'mancha-stampa', name: 'Mancha Stampa', client: 'Mancha Stampa', categories: ['web', 'shop', 'ux'], work: W.full, tech: 'WordPress', color: '#9FD3CD',
    summary: { es: 'Sitio de sublimación textil con catálogo de estampas y de telas.', en: 'Textile printing site with a catalogue of patterns and fabrics.' },
    link: site('https://lamancha.com.ar/'),
  },
  {
    slug: 'alphacast', name: 'Alphacast', client: 'Alphacast', categories: ['ux'], work: { es: 'Diseño y prototipado UX/UI', en: 'UX/UI design and prototyping' }, color: '#1F7FAE',
    summary: { es: 'Paneles de datos con mapas y gráficos, y el prototipo del recorrido entre pantallas.', en: 'Data dashboards with maps and charts, plus a prototype of the flow between screens.' },
  },
  {
    slug: 'melanie-waingarten', name: 'Melanie Waingarten', client: 'Melanie Waingarten', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#FF8A00',
    summary: { es: 'Portfolio de una arquitecta y artista plástica, con la obra como protagonista.', en: 'Portfolio for an architect and visual artist that puts the work first.' },
  },
  {
    slug: 'conicet', name: 'App para Conicet', client: 'Conicet', categories: ['ux'], work: { es: 'Diseño y prototipo de aplicación', en: 'App design and prototype' }, color: '#8FE0D6', frame: 'phone',
    summary: { es: 'Aplicación para practicar lectura por niveles, con ayudas y recompensas.', en: 'Reading practice app with levels, hints and rewards.' },
  },
  {
    slug: 'design-system-reencuentro', name: 'Design System: Reencuentro', client: 'Reencuentro (proyecto interno)', categories: ['ux', 'web'], color: '#5A2FC2',
    work: { es: 'Diseño de producto y desarrollo frontend', en: 'Product design and frontend development' }, tech: 'Figma, React, TypeScript, Tailwind CSS, Storybook', year: '2025',
    summary: { es: 'Design System creado desde cero para unificar la identidad visual y la experiencia en todos los productos de la empresa: marca, librería de componentes, documentación y tokens que conectan diseño y código.', en: 'Design System built from scratch to unify visual identity and experience across all company products: brand, component library, documentation, and tokens that connect design and code.' },
    challenges: [
      { es: 'Migrar productos heredados a la nueva librería sin interrupciones ni regresiones visuales.', en: 'Migrating legacy products to the new library without interruptions or visual regressions.' },
      { es: 'Definir un versionado semántico (SemVer) claro y un flujo de publicación para comunicar los cambios a los equipos de desarrollo.', en: 'Setting up clear semantic versioning (SemVer) and a release workflow to communicate changes to development teams.' },
      { es: 'Crear un sistema de tokens que sea la única fuente de verdad para diseño (Figma) y desarrollo (código).', en: 'Creating a token system that is the single source of truth for design (Figma) and development (code).' },
      { es: 'Capacitar a los equipos en el uso del Design System y en la importancia de la consistencia y la accesibilidad.', en: 'Training teams to use the Design System and on why consistency and accessibility matter.' },
    ],
    outcomes: [
      { es: 'Paleta, tipografías, espaciado y sombras centralizados y documentados, con una consistencia del 100 % en todos los productos.', en: 'Palette, typography, spacing and shadows centralised and documented, with 100% consistency across all products.' },
      { es: 'Una librería de más de 50 componentes React, que redujo un 35 % el tiempo de desarrollo de nuevas funciones.', en: 'A library of more than 50 React components, which cut development time for new features by 35%.' },
      { es: 'Documentación interactiva en Storybook, el principal recurso de colaboración entre diseño y desarrollo.', en: 'Interactive Storybook documentation, the main resource for collaboration between design and development.' },
      { es: 'Pruebas visuales y de accesibilidad en CI/CD, para cumplir las pautas WCAG y prevenir regresiones.', en: 'Visual and accessibility tests in CI/CD, to meet WCAG guidelines and prevent regressions.' },
    ],
  },
  {
    slug: 'pago-con-qr', name: 'Pago con QR', client: 'Banco Santander', categories: ['ux'], work: { es: 'Ejercicio de diseño UX/UI', en: 'UX/UI design exercise' }, tech: 'Figma', color: '#EC0000',
    summary: { es: 'Investigación, benchmark y prototipo de una función de pago con código QR.', en: 'Research, benchmark and prototype for a QR code payment feature.' },
    link: { href: 'https://www.figma.com/file/uKZRwzvYftHN1D4FK78T4i/Ejercicio-Santander?node-id=59%3A49349', label: { es: 'Ver en Figma', en: 'View in Figma' } },
  },
  {
    slug: 'bumeran', name: 'Bumeran', categories: ['ux'], work: { es: 'Boceto y prototipo UX/UI', en: 'UX/UI wireframe and prototype' }, color: '#1C7FBC',
    summary: { es: 'Panel de estadísticas de búsquedas laborales, del boceto a la pantalla final.', en: 'Statistics dashboard for job postings, from wireframe to final screen.' },
  },
  {
    slug: 'real-billion', name: 'Real Billion', client: 'Real Billion', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#36B6EA',
    summary: { es: 'Sitio de desarrollos e inversiones inmobiliarias.', en: 'Site for property developments and investments.' },
  },
  {
    slug: 'libros-cuarto-menguante', name: 'Cuarto Menguante', client: 'Cuarto Menguante', categories: ['brand'], work: { es: 'Diseño de tapa y edición', en: 'Cover and book design' }, color: '#C9803A', frame: 'photo',
    summary: { es: 'Tapas e interior de dos libros de la editorial.', en: 'Covers and interiors for two of the publisher’s books.' },
  },
  {
    slug: 'tolomania', name: 'Tolomania', client: 'Tolomania', categories: ['web', 'shop', 'ux'], work: W.full, tech: 'WordPress', color: '#FFD21F',
    summary: { es: 'Tienda de repisas para coleccionistas.', en: 'Shop selling display shelves for collectors.' },
    link: site('https://tolomania.com/'),
  },
  {
    slug: 'caretta', name: 'Caretta', client: 'Caretta', categories: ['web'], work: W.build, tech: 'HTML5 / CSS3', color: '#F2A51E',
    summary: { es: 'Sitio de una constructora de obras corporativas.', en: 'Site for a corporate construction company.' },
  },
  {
    slug: 'spare-rooms-ba', name: 'SpareRooms BA', client: 'SpareRooms BA', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#D6003C',
    summary: { es: 'Alquiler de habitaciones en Buenos Aires.', en: 'Room rentals in Buenos Aires.' },
    link: site('https://www.spareroomsba.com/'),
  },
  {
    slug: 'malvado-colibri', name: 'Malvado Colibrí', client: 'Malvado Colibrí', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#B4231F',
    summary: { es: 'Escuela de teatro, clown, máscaras y música.', en: 'School of theatre, clowning, masks and music.' },
  },
  {
    slug: 'ariana-werber', name: 'Ariana Werber', client: 'Ariana Werber', categories: ['web'], work: W.dev, tech: 'HTML5 / CSS3', color: '#6D7F63',
    summary: { es: 'Portfolio con galería de obras y publicaciones.', en: 'Portfolio with a gallery of projects and press.' },
    link: site('https://www.arianawerber.com.ar/'),
  },
  {
    slug: 'algodonera-gh', name: 'Algodonera GH', client: 'Algodonera GH', categories: ['web', 'ux'], work: W.full, tech: 'WordPress', color: '#A9B9C9',
    summary: { es: 'Sitio de una empresa familiar que produce estopa y trapos para la industria.', en: 'Site for a family business making cotton waste and rags for industry.' },
    link: site('http://algodoneragh.com/'),
  },
  {
    slug: 'piso-compartido', name: 'Piso Compartido', client: 'Piso Compartido', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#F5A21B',
    summary: { es: 'Habitaciones en casas compartidas para estudiantes en Buenos Aires.', en: 'Rooms in shared houses for students in Buenos Aires.' },
    link: site('https://www.pisocompartido.com.ar/'),
  },
  {
    slug: 'oex', name: 'Outsourcing Express', client: 'Outsourcing Express', categories: ['web', 'ux'], work: W.full, tech: 'HTML5 / CSS', color: '#2C5FB3',
    summary: { es: 'Sitio institucional de una empresa de servicios.', en: 'Corporate site for a services company.' },
  },
  {
    slug: 'stagefix', name: 'StageFix', client: 'StageFix', categories: ['web', 'ux'], work: { es: 'Diseño web', en: 'Web design' }, color: '#2F86C9',
    summary: { es: 'Servicio técnico de sonido, iluminación, video y efectos para el mundo del espectáculo.', en: 'Repair service for sound, lighting, video and effects equipment in the entertainment industry.' },
  },
  {
    slug: 'clap-capacitacion', name: 'Clap Capacitación', client: 'Clap Capacitación', categories: ['web'], work: W.dev, tech: 'HTML5 / CSS3', color: '#17875A',
    summary: { es: 'Programas y workshops de capacitación para empresas.', en: 'Training programmes and workshops for companies.' },
  },
  {
    slug: 'bella-ulla', name: 'Bella Ulla', client: 'Bella Ulla', categories: ['web', 'shop', 'ux'], work: W.shop, tech: 'WordPress', color: '#C8475B',
    summary: { es: 'Colección de carteras y bolsos con venta mayorista.', en: 'Handbag collection with wholesale orders.' },
  },
  {
    slug: 'lorenzo-zetti', name: 'Lorenzo Zetti', client: 'Lorenzo Zetti', categories: ['web'], work: W.build, tech: 'HTML / CSS', color: '#E07B1A',
    summary: { es: 'Sitio de un personaje de estética steampunk.', en: 'Site for a character with a steampunk look.' },
  },
  {
    slug: 'ferreyra-propiedades', name: 'Ferreyra Propiedades', client: 'Ferreyra Propiedades', categories: ['web'], work: W.dev, tech: 'WordPress', color: '#C3D500',
    summary: { es: 'Inmobiliaria con buscador y fichas de propiedades.', en: 'Estate agent site with property search and listings.' },
  },
  {
    slug: 'hector-pacheco', name: 'Héctor Pacheco', client: 'Héctor Pacheco', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#7A1F14',
    summary: { es: 'Portfolio de grabados, pinturas y figuras.', en: 'Portfolio of prints, paintings and figures.' },
  },
  {
    slug: 'cfp-sica', name: 'CFP SICA', client: 'SICA', categories: ['web'], work: W.dev, tech: 'HTML5 / CSS3', color: '#1B1B1B',
    summary: { es: 'Centro de formación en oficios del cine, con cursos e inscripciones.', en: 'Training centre for film trades, with courses and enrolment.' },
  },
  {
    slug: 'sica', name: 'SICA APMA', client: 'SICA', categories: ['web'], work: W.build, tech: 'HTML5 / CSS', color: '#7C1A12',
    summary: { es: 'Sitio del Sindicato de la Industria Cinematográfica Argentina.', en: 'Site for the Argentine film industry union.' },
  },
  {
    slug: 'houses-ba', name: 'Houses BA', client: 'Houses BA', categories: ['web'], work: W.dev, tech: 'HTML / CSS', color: '#EE8A2B',
    summary: { es: 'Casas compartidas en Buenos Aires.', en: 'Shared houses in Buenos Aires.' },
  },
  {
    slug: 'crd-producciones', name: 'CRD Producciones', client: 'CRD Producciones', categories: ['web', 'ux'], work: W.full, tech: 'HTML5 / CSS3', color: '#5B7A3A',
    summary: { es: 'Productora de eventos deportivos.', en: 'Sports events producer.' },
  },
  {
    slug: 'antonina-fierro', name: 'Antonina Fierro', client: 'Antonina Fierro', categories: ['web', 'ux'], work: W.full, tech: 'HTML5 / CSS3', color: '#C2298F',
    summary: { es: 'Sitio de servicios de cosmetología.', en: 'Site for cosmetology services.' },
  },
  {
    slug: 'fajitas-buey', name: 'Fajitas Buey', categories: ['web'], work: { es: 'Sitio web', en: 'Website' }, color: '#F26A1B',
    summary: { es: 'Delivery de comida mexicana.', en: 'Mexican food delivery.' },
  },
  {
    slug: 'busco-pintor', name: 'Busco Pintor', client: 'Busco Pintor', categories: ['web'], work: W.dev, tech: 'HTML5 / CSS3', color: '#6A9A2D',
    summary: { es: 'Página para que pintores consigan trabajo.', en: 'Landing page that helps painters find work.' },
  },
  {
    slug: 'invitacion-maru-y-mati', name: 'Maru y Mati', categories: ['web', 'ux'], work: W.invite, tech: 'HTML5 / CSS3', color: '#EF7F78',
    summary: { es: 'Invitación de casamiento con mapa y confirmación.', en: 'Wedding invitation with map and RSVP.' },
  },
  {
    slug: 'invitacion-paula-y-luis', name: 'Paula y Luis', categories: ['web', 'ux'], work: W.invite, tech: 'HTML5 / CSS3', color: '#CDBD9A',
    summary: { es: 'Invitación de casamiento con mapa y confirmación.', en: 'Wedding invitation with map and RSVP.' },
  },
];

export const logos = [
  { file: 'logo-praxis', name: 'Praxis Movimiento' },
  { file: 'logo-audioround', name: 'Audio Round' },
  { file: 'logo-cocotoys', name: 'Cocotoys' },
  { file: 'logo-healthy', name: 'Healthy Lifestyle Product' },
  { file: 'logo-infoceli', name: 'InfoCeli' },
];

/** Tamaños [ancho, alto] de cada captura en public/work/<slug>-<n>.webp */
export const shots = (slug: string) => (media as unknown as Record<string, [number, number][]>)[slug] ?? [];

export const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;
