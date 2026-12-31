import { sm, srcset } from '../img.js';
import { useState } from 'react';
import { HOUSES } from '../data/houses.js';
import { HOUSE_PAGES } from '../data/housePages.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';

const KIND = { now: 'Restaurante', project: 'Projeto', archive: 'Casa anterior', out: 'Casa anterior' };

// A page for each restaurant (#/id), the same layout for all of them:
// the photo from the restaurant's own site, then where it is and how to book,
// the story, the dishes and the space (the story comes before the dishes: Melody, 31 dez).
export default function HousePage({ id }) {
  const open = useLightbox();
  const { t } = useLang();
  const [all, setAll] = useState(false);
  const [moreSpace, setMoreSpace] = useState(false);
  const h = HOUSES.find((x) => x.id === id);
  const p = HOUSE_PAGES[id] || { about: [h.text], facts: [], spaces: [] };
  const now = h.group === 'now';
  const place = h.name + ' · ' + h.place;

  // named dishes first, so the four on show always have a name under them; desserts always last
  const rank = (d) => (d.sweet ? 2 : d.name ? 0 : 1);
  const sorted = [...h.dishes].sort((a, b) => rank(a) - rank(b));
  const shown = all ? sorted : sorted.slice(0, 4);
  const plates = sorted.map((d) => ({ img: d.img, title: d.name, place }));
  // a photo of the house can be just the file or { img, cap }
  const spaces = p.spaces.map((s) => ({ img: s.img || s, cap: s.cap, title: s.cap || h.name, place: h.place }));
  const storyImg = p.story || (spaces[0] || sorted[4] || sorted[0]).img;
  const spaceShown = moreSpace ? spaces : spaces.slice(0, 3);
  const address = (p.facts.find(([k]) => k === 'Morada') || [])[1];
  const facts = p.facts.length ? p.facts : [['Onde', h.place], ['Ano', h.years]].filter(([, v]) => v);

  const toDishes = () => document.getElementById('pratos').scrollIntoView({ behavior: 'smooth' });
  const value = (k, v) => k === 'Telefone' ? <a href={'tel:' + v.replace(/\s/g, '')}>{v}</a>
    : k === 'Email' ? <a href={'mailto:' + v}>{v}</a>
    // uma linha por grupo de dias; "12h30 às 16h" nunca parte a meio
    : k === 'Horário' ? t(v).replace(/(\d\S*) (às|to) (?=\d)/g, '$1\u00a0$2\u00a0').split(' · ').map((x) => <span key={x} className="hp__hours">{x}</span>) : t(v);

  return (
    <article className="hp">
      <section className="hero hp__hero">
        <img className="hero__img" src={h.hero || h.cover} srcSet={srcset(h.hero || h.cover, true)} sizes="100vw" fetchPriority="high" alt={h.name} style={h.heroPos ? { objectPosition: h.heroPos } : undefined} />
        <p className="label">{[KIND[h.group], h.place, h.years].filter(Boolean).map(t).join(' · ')}</p>
        <h1>{h.name}</h1>
        <div className="hp__btns">
          {h.link && <a className="hpb hpb--ghost" href={h.link} target="_blank" rel="noopener">{t(now ? 'Reservar mesa' : 'Visitar site')}</a>}
          <button className="hpb hpb--ghost" onClick={toDishes}>{t('Ver pratos')}</button>
        </div>
      </section>

      <section className="hp__info">
        <dl className={{ 3: 'is-three', 4: 'is-four' }[facts.length]}>
          {facts.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{value(k, v)}</dd></div>)}
        </dl>
        {(h.link || address) && (
          <div className="hp__btns">
            {h.link && <a className="hpb" href={h.link} target="_blank" rel="noopener">{t(now ? 'Reservar mesa' : 'Visitar site')}</a>}
            {address && <a className="hpb" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)} target="_blank" rel="noopener">{t('Como chegar')}</a>}
          </div>
        )}
      </section>

      {!h.noStory && <section className="hp__story">
        <img src={storyImg} srcSet={srcset(storyImg)} sizes="(max-width: 960px) 100vw, 45vw" alt={h.name} loading="lazy" style={p.storyPos ? { objectPosition: p.storyPos } : undefined} />
        <div>
          {h.logo && <img className="hp__brand" src={h.logo} alt={t('Logótipo') + ' ' + h.name} loading="lazy" />}
          {p.lead && <h2>{t(p.lead)}</h2>}
          {p.about.map((x) => <p key={x.slice(0, 24)}>{t(x)}</p>)}
          {p.quote && <blockquote>“{t(p.quote)}”<cite>Miguel Castro e Silva</cite></blockquote>}
        </div>
      </section>}

      <section className="hp__menu" id="pratos">
        <h2>{t('Pratos')}</h2>
        <div className="hp__plates">
          {shown.map((d, i) => (
            <figure key={d.img}>
              <button type="button" className="hp__zoom" onClick={() => open(plates, i)} aria-label={t('Ampliar') + ': ' + t(d.name || h.name)}>
                <img src={sm(d.img)} alt="" loading="lazy" style={d.pos ? { objectPosition: d.pos } : undefined} />
              </button>
              {d.name && <figcaption>{t(d.name)}</figcaption>}
            </figure>
          ))}
        </div>
        {sorted.length > 4 && (
          <button className="hpb hp__all" onClick={() => setAll(!all)}>
            {all ? t('Mostrar menos') : t('Ver todos os pratos') + ' (' + sorted.length + ')'}
          </button>
        )}
      </section>

      {spaces.length > 1 && (
        <section className="hp__space">
          <h2>{t(p.spacesTitle || 'O espaço')}</h2>
          <div className="hp__strip hp__strip--caps">
            {spaceShown.map((s, i) => (
              <figure key={s.img}>
                <button type="button" className="hp__zoom" onClick={() => open(spaces, i)} aria-label={t('Ampliar foto') + ' ' + (i + 1) + ', ' + t(s.title)}>
                  <img src={sm(s.img)} alt="" loading="lazy" />
                </button>
                {s.cap && <figcaption>{t(s.cap)}</figcaption>}
              </figure>
            ))}
          </div>
          {spaces.length > 3 && (
            <button className="hpb hp__all" onClick={() => setMoreSpace(!moreSpace)}>
              {moreSpace ? t('Mostrar menos') : t('Ver mais fotos') + ' (' + spaces.length + ')'}
            </button>
          )}
        </section>
      )}
    </article>
  );
}
