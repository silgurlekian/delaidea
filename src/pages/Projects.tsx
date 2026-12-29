import { useSearchParams } from 'react-router';
import { Contact } from '../components/Contact';
import { byCategory, Filters } from '../components/Filters';
import { Logos } from '../components/Logos';
import { ProjectCard } from '../components/ProjectCard';
import { categories } from '../data/projects';
import { useLang } from '../i18n';

export function Projects() {
  const { t, ready } = useLang();
  const [params, setParams] = useSearchParams();
  const wanted = ready ? params.get('tipo') : null;
  const active = categories.find((c) => c.id === wanted)?.id;
  const shown = byCategory(active);

  return (
    <>
      <section className="wash">
        <div className="wrap block">
          <p className="eyebrow">Portfolio</p>
          <div className="head">
            <h1>{t({ es: 'Todos los proyectos', en: 'All projects' })}<b>.</b></h1>
            <Filters active={active} onPick={(id) => setParams(id ? { tipo: id } : {}, { replace: true, preventScrollReset: true })} />
          </div>
          <p className="sr" role="status">{t({ es: `${shown.length} proyectos`, en: `${shown.length} projects` })}</p>
          <div className="grid">{shown.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          {(!active || active === 'brand') && (
            <div className="marks">
              <h2>{t({ es: 'Logotipos', en: 'Logos' })}<b>.</b></h2>
              <Logos />
            </div>
          )}
        </div>
      </section>
      <Contact />
    </>
  );
}
