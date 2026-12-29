import { useSearchParams } from 'react-router';
import { Contact } from '../components/Contact';
import { Logos } from '../components/Logos';
import { ProjectCard } from '../components/ProjectCard';
import { categories, projects, type Category } from '../data/projects';
import { useLang, type Text } from '../i18n';

const all: Text = { es: 'Todos', en: 'All' };

export function Projects() {
  const { t, ready } = useLang();
  const [params, setParams] = useSearchParams();
  const wanted = ready ? params.get('tipo') : null;
  const active = categories.find((c) => c.id === wanted)?.id;
  const shown = active ? projects.filter((p) => p.categories.includes(active)) : projects;

  const tab = (id: Category | undefined, label: Text, count: number) => (
    <button key={id ?? 'all'} aria-pressed={active === id}
      onClick={() => setParams(id ? { tipo: id } : {}, { replace: true, preventScrollReset: true })}>
      {t(label)} <small>{count}</small>
    </button>
  );

  return (
    <>
      <section className="wrap page">
        <h1>{t({ es: 'Proyectos', en: 'Projects' })}</h1>
        <div className="filters" role="group" aria-label={t({ es: 'Filtrar por tipo', en: 'Filter by type' })}>
          {tab(undefined, all, projects.length)}
          {categories.map((c) => tab(c.id, c.label, projects.filter((p) => p.categories.includes(c.id)).length))}
        </div>
        <p className="sr" role="status">{t({ es: `${shown.length} proyectos`, en: `${shown.length} projects` })}</p>
        <div className="grid">{shown.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        {(!active || active === 'brand') && (
          <div className="marks">
            <h2>{t({ es: 'Logotipos', en: 'Logos' })}</h2>
            <Logos />
          </div>
        )}
      </section>
      <Contact />
    </>
  );
}
