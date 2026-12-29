import { useLang } from '../i18n';

/** Aviso para lectores de pantalla en los enlaces que abren otra pestaña. */
export function NewTab() {
  const { t } = useLang();
  return <span className="sr"> {t({ es: '(se abre en otra pestaña)', en: '(opens in a new tab)' })}</span>;
}
