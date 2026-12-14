import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { EN } from './data/en.js';

// Portuguese or English (dez 2026). The site is written in Portuguese; t() swaps each text for
// its English version from data/en.js. Texts joined with " · " are translated part by part.
// The choice is kept in the browser and can be forced with ?lang=en in the link.
const toEn = (s) => {
  if (typeof s !== 'string') return s;
  if (s in EN) return EN[s];
  return s.includes(' · ') ? s.split(' · ').map((p) => (p in EN ? EN[p] : p)).join(' · ') : s;
};

const first = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'pt') return q;
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'pt'; } catch { return 'pt'; }
};

const LangContext = createContext({ lang: 'pt', en: false, t: (s) => s, setLang: () => {} });
export const useLang = () => useContext(LangContext);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(first);
  const en = lang === 'en';
  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch { /* private mode */ }
  }, []);
  useEffect(() => { document.documentElement.lang = en ? 'en' : 'pt-PT'; }, [en]);
  const t = useCallback((s) => (en ? toEn(s) : s), [en]);
  return <LangContext.Provider value={{ lang, en, t, setLang }}>{children}</LangContext.Provider>;
}
