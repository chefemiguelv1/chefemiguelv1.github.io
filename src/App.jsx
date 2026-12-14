import { useEffect, useState } from 'react';
import Header from './v1/Header.jsx';
import { startReveal } from './reveal.js';
import { startTone } from './tone.js';
import { Hero, Chef } from './v1/Intro.jsx';
import Restaurants from './v1/Restaurants.jsx';
import Wines from './v1/Wines.jsx';
import { Path, Books, Press, Gallery } from './v1/Sections.jsx';
import { Instagram, Faq, Contact, Footer } from './v1/Closing.jsx';
import HousePage from './v1/HousePage.jsx';
import ProjectPage from './v1/ProjectPage.jsx';
import { HOUSES } from './data/houses.js';
import { PROJECTS } from './data/projects.js';
import { LightboxProvider } from './lightbox.jsx';
import { LangProvider, useLang } from './i18n.jsx';
import './styles/v1.css';
import './styles/extra.css';
import './styles/system.css';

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

export default function App() {
  return <LangProvider><Site /></LangProvider>;
}

function Site() {
  const { t } = useLang();
  const [house, setHouse] = useState(houseFromHash);

  useEffect(() => {
    const onHash = () => setHouse(houseFromHash());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  // after each page change: go to the top (or to the section asked for) and start the entrances
  useEffect(() => {
    const target = !house && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView(); else scrollTo(0, 0);
    const stopReveal = startReveal();
    const stopTone = startTone();
    return () => { stopReveal?.(); stopTone?.(); };
  }, [house]);
  useEffect(() => {
    document.title = house ? t(pageName(house)) + ' · Miguel Castro e Silva' : t('Miguel Castro e Silva · Cozinheiro');
  }, [house, t]);

  return (
    <LightboxProvider>
      <Header />
      <main id="top">
        {house ? (isProject(house) ? <ProjectPage key={house} id={house} /> : <HousePage key={house} id={house} />) : (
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
            <Faq />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </LightboxProvider>
  );
}
