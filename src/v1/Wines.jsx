import { sm, srcset } from '../img.js';
import { WINES, WINES_INTRO } from '../data/wines.js';
import { useLightbox } from '../lightbox.jsx';
import { COLLAB } from '../data/content.js';

// Projetos e Eventos (dez 2026, replaces the Vinhos section). For now: the wine, his first
// continuous project, and the collaborations moved here from Restaurants. Canteen, Ventozelo,
// Noster, Tomate Coração de Boi and the events come in next (plan point 5).
export default function Wines() {
  const open = useLightbox();
  const items = WINES.map((w) => ({ img: w.img, title: w.name, place: w.region }));
  return (
    <section className="wines" id="projetos">
      <div className="head">
        <div><p className="label">Projetos e Eventos</p><h2 className="title">Lotes com a <em>sua assinatura</em></h2></div>
      </div>
      <div className="wines__top">
        <img src={WINES_INTRO.img} srcSet={srcset(WINES_INTRO.img)} sizes="(max-width: 900px) 100vw, 50vw" alt="Os vinhos de Miguel Castro e Silva" loading="lazy" />
        <blockquote className="wines__quote">“{WINES_INTRO.quote}”<cite>Miguel Castro e Silva</cite></blockquote>
      </div>
      <div className="wines__list">
        {WINES.map((w, i) => (
          <article className="wine" key={w.name}>
            <button type="button" className="wine__img" onClick={() => open(items, i)} aria-label={w.name}>
              <img src={sm(w.img)} alt="" loading="lazy" />
            </button>
            <p className="wine__region">{w.region}</p>
            <h3>{w.name}</h3>
            <p className="wine__text">{w.text}</p>
          </article>
        ))}
      </div>

      <div className="collab">
        <p className="label">Colaborações</p>
        <ul>{COLLAB.map((c) => <li key={c.b}><b>{c.b}</b><span>{c.s}</span></li>)}</ul>
      </div>
    </section>
  );
}
