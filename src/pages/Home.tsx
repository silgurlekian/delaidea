import { useState } from 'react';
import { Link } from 'react-router';
import { Contact } from '../components/Contact';
import { Contours } from '../components/Contours';
import { byCategory, Filters } from '../components/Filters';
import { Icon } from '../components/Icon';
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

const skills = ['UX/UI', 'Figma', 'React', 'TypeScript', 'WordPress', 'HTML / CSS'];

export function Home() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Category>();
  const shown = byCategory(filter).slice(0, FEATURED);
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="badge">{t({ es: 'Disponible para proyectos', en: 'Available for projects' })}</p>
          <h1>{t({ es: 'Diseño digital.', en: 'Digital design.' })} <em>{t({ es: 'Código con criterio.', en: 'Thoughtful code.' })}</em></h1>
          <p className="lead">{t({ es: 'Diseñadora UX y desarrolladora web en Buenos Aires. Creo experiencias digitales claras, accesibles y pensadas para las personas.', en: 'UX designer and web developer in Buenos Aires. I create digital experiences that are clear, accessible and made for people.' })}</p>
          <Link className="btn" to="/#proyectos">{t({ es: 'Ver proyectos', en: 'See projects' })}<Icon to="down" size={16} /></Link>
        </div>
        <figure className="contours">
          <Contours />
          <figcaption><span>FIG. 01</span><span>{t({ es: 'Diseño × Código', en: 'Design × Code' })}</span></figcaption>
        </figure>
      </section>

      <section className="wash" id="proyectos">
        <div className="wrap block">
          <p className="eyebrow">01 / Portfolio</p>
          <div className="head">
            <h2>{t({ es: 'Proyectos seleccionados', en: 'Selected projects' })}<b>.</b></h2>
            <Filters active={filter} onPick={setFilter} />
          </div>
          <p className="sr" role="status">{t({ es: `${shown.length} proyectos`, en: `${shown.length} projects` })}</p>
          <div className="grid">{shown.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          <Link to="/proyectos" className="btn line all">{t({ es: `Ver los ${projects.length} proyectos`, en: `See all ${projects.length} projects` })}<Icon /></Link>
        </div>
      </section>

      <section className="wrap block" id="servicios">
        <p className="eyebrow">02 / {t({ es: 'Servicios', en: 'Services' })}</p>
        <h2>{t({ es: 'Soluciones', en: 'Real' })} <em>{t({ es: 'reales.', en: 'solutions.' })}</em></h2>
        <ul className="services">
          {services.map((s) => (
            <li key={s.cat}>
              <h3>{t(s.name)}</h3>
              <p>{t(s.text)}</p>
              <Link to={`/proyectos?tipo=${s.cat}`} className="more">{t(s.more)}<Icon size={16} /></Link>
            </li>
          ))}
        </ul>
        <Logos />
      </section>

      <section className="wash" id="sobre-mi">
        <div className="wrap block about">
          <div>
            <p className="eyebrow">03 / {t({ es: 'Sobre mí', en: 'About' })}</p>
            <h2>{t({ es: 'Del primer boceto', en: 'From the first sketch' })} <em>{t({ es: 'al navegador.', en: 'to the browser.' })}</em></h2>
            <p className="lead">{t({ es: 'Brindo soluciones reales y completas a las distintas necesidades de comunicación en los espacios digitales. Trabajo con creatividad, puntualidad y entrega, desde el boceto y el prototipo hasta el sitio publicado.', en: 'I deliver real, complete solutions to every kind of communication need across digital spaces. I work creatively and on time, from sketch and prototype to the published site.' })}</p>
            <ul className="chips" aria-label={t({ es: 'Herramientas y especialidades', en: 'Tools and skills' })}>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <Reveal />
        </div>
      </section>

      <Contact />
    </>
  );
}
