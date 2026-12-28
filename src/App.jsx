import { useEffect, useState } from 'react';
import Header from './v1/Header.jsx';
import { startReveal } from './reveal.js';
import { Hero, Chef } from './v1/Intro.jsx';
import Restaurants from './v1/Restaurants.jsx';
import Wines from './v1/Wines.jsx';
import { Path, Books, Press, Gallery } from './v1/Sections.jsx';
import { Instagram, Contact, Footer } from './v1/Closing.jsx';
import HousePage from './v1/HousePage.jsx';
import ProjectPage from './v1/ProjectPage.jsx';
import { HOUSES } from './data/houses.js';
import { PROJECTS } from './data/projects.js';
import { LightboxProvider } from './lightbox.jsx';
import { LangProvider, useLang } from './i18n.jsx';
import './styles/v1.css';
import './styles/extra.css';
import './styles/system.css';
import './styles/sections.css';

// "#/casario" opens that restaurant's page, "#/vinho" a project page; any other hash is a
// section of the home page. Old links from before dez 2026 still land in the right place.
const OLD = { incomum: '#/cantina', ideias: '#eventos' };
const houseFromHash = () => {
  const m = location.hash.match(/^#\/([\w-]+)/);
  if (m && OLD[m[1]]) { history.replaceState(null, '', OLD[m[1]]); return houseFromHash(); }
  if (m && PROJECTS.some((p) => p.id === m[1])) return m[1];
  return m && HOUSES.some((h) => h.id === m[1] && h.group !== 'soon') ? m[1] : null;
};
const isProject = (id) => PROJECTS.some((p) => p.id === id);
const pageName = (id) => (PROJECTS.find((p) => p.id === id) || HOUSES.find((h) => h.id === id)).name;

// Melody (21 dez): coming back from a restaurant or project page lands exactly where the visitor
// was on the home page. The place is kept when a subpage is opened from the home page, and used
// again when the visitor comes back to the same address (the "Voltar" button or the browser's back).
const BACK = 'mcs-volta';
const readBack = () => { try { return JSON.parse(sessionStorage.getItem(BACK)); } catch { return null; } };

function Back({ project }) {
  const { t } = useLang();
  const go = () => {
    if (readBack()) history.back();
    else location.hash = project ? '#projetos' : '#restaurantes';
  };
  return <button type="button" className="back" onClick={go}>{t('Voltar')}</button>;
}

export default function App() {
  return <LangProvider><Site /></LangProvider>;
}

function Site() {
  const { t } = useLang();
  const [house, setHouse] = useState(houseFromHash);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const onHash = () => setHouse(houseFromHash());
    // opening a subpage from the home page: remember where we were
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#/"]');
      if (a && !houseFromHash()) sessionStorage.setItem(BACK, JSON.stringify({ y: scrollY, hash: location.hash }));
    };
    addEventListener('hashchange', onHash);
    addEventListener('click', onClick, true);
    return () => { removeEventListener('hashchange', onHash); removeEventListener('click', onClick, true); };
  }, []);

  // after each page change: go to the top (or to the section asked for) and start the entrances
  useEffect(() => {
    const back = !house && readBack();
    if (back && back.hash === location.hash) {
      sessionStorage.removeItem(BACK);
      const stop = startReveal();
      // twice: once now, once more after the photos above have taken their place
      const jump = () => scrollTo({ top: back.y, behavior: 'instant' });
      jump();
      const later = setTimeout(jump, 120);
      return () => { clearTimeout(later); if (stop) stop(); };
    }
    if (!house && back) sessionStorage.removeItem(BACK);
    const target = !house && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView(); else scrollTo({ top: 0, behavior: 'instant' });
    return startReveal();
  }, [house]);
  // the bar (white or see-through) depends on the page just drawn, so ask it to look again
  useEffect(() => { dispatchEvent(new Event('scroll')); }, [house]);
  useEffect(() => {
    document.title = house ? t(pageName(house)) + ' · Miguel Castro e Silva' : t('Miguel Castro e Silva · Cozinheiro');
  }, [house, t]);

  return (
    <LightboxProvider>
      <Header />
      {/* the home page stays mounted (hidden) under a subpage, so lists opened with "Ver mais" are
          still open when the visitor comes back */}
      <main id="top" className={house ? 'is-sub' : undefined}>
        {house && <Back project={isProject(house)} />}
        {house && (isProject(house) ? <ProjectPage key={house} id={house} /> : <HousePage key={house} id={house} />)}
        {(
          <>
            <Hero />
            <Chef />
            <Path />
            <Restaurants />
            <Wines />
            <Books />
            <Press />
            <Gallery />
            <Instagram />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </LightboxProvider>
  );
}
