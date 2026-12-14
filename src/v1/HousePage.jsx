import { sm, srcset } from '../img.js';
import { useState } from 'react';
import { HOUSES } from '../data/houses.js';
import { HOUSE_PAGES } from '../data/housePages.js';
import { useLightbox } from '../lightbox.jsx';

const KIND = { now: 'Restaurante', project: 'Projeto', archive: 'Casa anterior', out: 'Casa anterior' };

// A page for each restaurant (#/id), the same layout for all of them:
// the photo from the restaurant's own site, then where it is and how to book,
// the dishes, the story and the space.
export default function HousePage({ id }) {
  const open = useLightbox();
  const [all, setAll] = useState(false);
  const [moreSpace, setMoreSpace] = useState(false);
  const h = HOUSES.find((x) => x.id === id);
  const p = HOUSE_PAGES[id] || { about: [h.text], facts: [], spaces: [] };
  const now = h.group === 'now';
  const place = h.name + ' · ' + h.place;

  // named dishes first, so the four on show always have a name under them
  const sorted = [...h.dishes.filter((d) => d.name), ...h.dishes.filter((d) => !d.name)];
  const shown = all ? sorted : sorted.slice(0, 4);
  const plates = sorted.map((d) => ({ img: d.img, title: d.name, place }));
  const spaces = p.spaces.map((img) => ({ img, title: h.name, place: h.place }));
  const storyImg = p.story || p.spaces[0] || (sorted[4] || sorted[0]).img;
  const spaceShown = moreSpace ? spaces : spaces.slice(0, 3);
  const address = (p.facts.find(([k]) => k === 'Morada') || [])[1];
  const facts = p.facts.length ? p.facts : [['Onde', h.place], ['Ano', h.years]].filter(([, v]) => v);

  const toDishes = () => document.getElementById('pratos').scrollIntoView({ behavior: 'smooth' });
  const value = (k, v) => k === 'Telefone' ? <a href={'tel:' + v.replace(/\s/g, '')}>{v}</a>
    : k === 'Email' ? <a href={'mailto:' + v}>{v}</a> : v;

  return (
    <article className="hp">
      <section className="hero hp__hero">
        <img className="hero__img" src={h.hero || h.cover} srcSet={srcset(h.hero || h.cover, true)} sizes="100vw" fetchPriority="high" alt={h.name} />
        <p className="label">{[KIND[h.group], h.place, h.years].filter(Boolean).join(' · ')}</p>
        <h1>{h.name}</h1>
        <div className="hp__btns">
          {h.link && <a className="hpb hpb--light" href={h.link} target="_blank" rel="noopener">{now ? 'Reservar mesa' : 'Visitar site'} ↗</a>}
          <button className="hpb hpb--ghost" onClick={toDishes}>Ver pratos</button>
        </div>
      </section>

      <section className="hp__info">
        <dl>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{value(k, v)}</dd></div>)}
        </dl>
        {(h.link || address) && (
          <div className="hp__btns">
            {h.link && <a className="hpb hpb--dark" href={h.link} target="_blank" rel="noopener">{now ? 'Reservar mesa' : 'Visitar site'} ↗</a>}
            {address && <a className="hpb" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)} target="_blank" rel="noopener">Como chegar ↗</a>}
          </div>
        )}
      </section>

      <section className="hp__menu" id="pratos">
        <h2>Pratos</h2>
        <div className="hp__plates">
          {shown.map((d, i) => (
            <figure key={d.img}>
              <button type="button" className="hp__zoom" onClick={() => open(plates, i)} aria-label={"Ampliar: " + (d.name || h.name)}>
                <img src={sm(d.img)} alt="" loading="lazy" />
              </button>
              {d.name && <figcaption>{d.name}</figcaption>}
            </figure>
          ))}
        </div>
        {sorted.length > 4 && (
          <button className="hpb hp__all" onClick={() => setAll(!all)}>
            {all ? 'Mostrar menos' : 'Ver todos os pratos (' + sorted.length + ')'}
          </button>
        )}
      </section>

      <section className="hp__story">
        <img src={storyImg} srcSet={srcset(storyImg)} sizes="(max-width: 960px) 100vw, 45vw" alt={h.name} loading="lazy" />
        <div>
          {h.logo && <img className="hp__brand" src={h.logo} alt={'Logótipo ' + h.name} loading="lazy" />}
          {p.lead && <h2>{p.lead}</h2>}
          {p.about.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          {p.quote && <blockquote>“{p.quote}”<cite>Miguel Castro e Silva</cite></blockquote>}
        </div>
      </section>

      {spaces.length > 1 && (
        <section className="hp__space">
          <h2>O espaço</h2>
          <div className="hp__strip">
            {spaceShown.map((s, i) => (
              <button key={s.img} type="button" className="hp__zoom" onClick={() => open(spaces, i)} aria-label={"Ampliar foto " + (i + 1) + " de " + h.name}>
                <img src={sm(s.img)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          {spaces.length > 3 && (
            <button className="hpb hp__all" onClick={() => setMoreSpace(!moreSpace)}>
              {moreSpace ? 'Mostrar menos' : 'Ver mais fotos (' + spaces.length + ')'}
            </button>
          )}
        </section>
      )}
    </article>
  );
}
