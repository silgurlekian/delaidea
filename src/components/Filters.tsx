import { categories, projects, type Category } from '../data/projects';
import { useLang } from '../i18n';

export const byCategory = (c?: Category) => (c ? projects.filter((p) => p.categories.includes(c)) : projects);

export function Filters({ active, onPick }: { active?: Category; onPick: (c?: Category) => void }) {
  const { t } = useLang();
  return (
    <div className="filters" role="group" aria-label={t({ es: 'Filtrar proyectos', en: 'Filter projects' })}>
      {[{ id: undefined, label: { es: 'Todos', en: 'All' } }, ...categories].map((c) => (
        <button key={c.id ?? 'all'} aria-pressed={active === c.id} onClick={() => onPick(c.id)}>{t(c.label)}</button>
      ))}
    </div>
  );
}
