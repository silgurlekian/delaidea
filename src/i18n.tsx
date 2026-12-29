import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'es' | 'en';
export type Text = Record<Lang, string>;

interface Value {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (text: Text) => string;
  /** false durante el prerender y el primer render, para que la hidratación coincida */
  ready: boolean;
}

const Ctx = createContext<Value | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>('es');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('lang') === 'en') set('en');
    } catch { /* almacenamiento bloqueado */ }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<Value>(() => ({
    lang,
    ready,
    setLang: (l) => {
      set(l);
      try { localStorage.setItem('lang', l); } catch { /* almacenamiento bloqueado */ }
    },
    t: (text) => text[lang],
  }), [lang, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLang necesita LangProvider');
  return v;
}
