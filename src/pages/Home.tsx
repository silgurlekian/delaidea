import { Link } from 'react-router';
import { Contact } from '../components/Contact';
import { Logos } from '../components/Logos';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { FEATURED, projects, type Category } from '../data/projects';
import { useLang, type Text } from '../i18n';

const services: { cat: Category; name: Text; text: Text; more: Text }[] = [
  {
    cat: 'ux',
    name: { es: 'Diseño UX/UI', en: 'UX/UI design' },
    text: { es: 'Llevá tu marca al día. Desde el diseño de tu sitio hasta la elaboración de métricas que validen los resultados.', en: 'Bring your brand up to date. From designing your site to defining the metrics that prove it works.' },
    more: { es: 'Ver proyectos de UX/UI', en: 'See UX/UI projects' },
  },
  {
    cat: 'web',
    name: { es: 'Desarrollo web', en: 'Web development' },
    text: { es: 'Un sitio bien hecho recibe a tus clientes las 24 horas y desde cualquier dispositivo. Lo creo desde cero o mejoro el que ya tenés.', en: 'A well-made site welcomes your clients around the clock, on any device. I build it from scratch or improve the one you have.' },
    more: { es: 'Ver sitios desarrollados', en: 'See websites' },
  },
  {
    cat: 'brand',
    name: { es: 'Identidad corporativa', en: 'Brand identity' },
    text: { es: 'La marca no es solo un logotipo. Es lo que la gente dice, siente y piensa de tu producto o servicio.', en: 'A brand is more than a logo. It is what people say, feel and think about your product or service.' },
    more: { es: 'Ver identidad y editorial', en: 'See branding and editorial' },
  },
];

export function Home() {
  const { t } = useLang();
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="say">
            <h1>{t({ es: 'De la idea al sitio terminado', en: 'From the idea to the finished site' })}</h1>
            <p className="lead">{t({ es: 'Diseñadora UX y web en Buenos Aires. Diseño, desarrollo e identidad de marca, con creatividad, puntualidad y entrega.', en: 'UX and web designer in Buenos Aires. Design, development and branding, creative and always on time.' })}</p>
            <div className="actions">
              <Link className="btn" to="/proyectos">{t({ es: 'Ver proyectos', en: 'See projects' })}</Link>
              <Link className="btn ghost" to="/#contacto">{t({ es: 'Contame tu idea', en: 'Tell me your idea' })}</Link>
            </div>
          </div>
          <Reveal />
        </div>
      </section>

      <section className="about">
        <div className="wrap">
          <p>{t({ es: 'Brindo soluciones reales y completas a las distintas necesidades de comunicación en los espacios digitales.', en: 'I deliver real, complete solutions to every kind of communication need across digital spaces.' })}</p>
        </div>
      </section>

      <section className="wrap block" aria-labelledby="h-proyectos">
        <div className="head">
          <h2 id="h-proyectos">{t({ es: 'Proyectos', en: 'Projects' })}</h2>
          <Link to="/proyectos" className="more">{t({ es: `Ver los ${projects.length} proyectos`, en: `See all ${projects.length} projects` })}</Link>
        </div>
        <div className="grid">
          {projects.slice(0, FEATURED).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section className="wrap block" id="servicios">
        <h2>{t({ es: 'Soluciones reales', en: 'Real solutions' })}</h2>
        <ul className="services">
          {services.map((s) => (
            <li key={s.cat}>
              <h3>{t(s.name)}</h3>
              <p>{t(s.text)}</p>
              <Link to={`/proyectos?tipo=${s.cat}`} className="more">{t(s.more)}</Link>
            </li>
          ))}
        </ul>
        <Logos />
      </section>

      <Contact />
    </>
  );
}
