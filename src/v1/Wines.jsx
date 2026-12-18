import { useState } from 'react';
import { sm } from '../img.js';
import { useLightbox } from '../lightbox.jsx';
import { COLLAB } from '../data/content.js';
import { PROJECTS, EVENTS, EVENT_FILMS } from '../data/projects.js';
import { useLang } from '../i18n.jsx';

// Projetos e Eventos (dez 2026, replaces the Vinhos section): the continuous projects, each
// with its own page (#/id), then the events with Melody's captions, the event videos and
// the collaborations.
export default function Wines() {
  const open = useLightbox();
  const { t } = useLang();
  const [all, setAll] = useState(false);
  const FIRST = 8;
  const shown = all ? EVENTS : EVENTS.slice(0, FIRST);
  const items = EVENTS.map((e) => ({ img: e.img, title: e.cap }));
  const toggle = () => {
    if (all) document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' });
    setAll(!all);
  };

  return (
    <section className="wines" id="projetos">
      <div className="head">
        <div><p className="label">{t('Projetos e Eventos')}</p><h2 className="title">{t('Projetos')} <em>{t('e eventos')}</em></h2></div>
        <p className="head__aside">{t('Para lá dos restaurantes: projetos que continuam e os eventos onde leva a sua cozinha.')}</p>
      </div>

      <div className="houses houses--proj">
        {PROJECTS.map((p) => (
          <a className="house" href={'#/' + p.id} key={p.id}>
            <div className={'house__img' + (p.logo ? ' house__img--logo' : '') + (p.coverFit ? ' house__img--fit' : '')}>
              {p.logo
                ? <img src={p.logo} alt="" loading="lazy" />
                : <img src={sm(p.cover)} alt="" loading="lazy" style={p.coverPos ? { objectPosition: p.coverPos } : undefined} />}
            </div>
            <h3>{t(p.name)}</h3>
            <p>{t(p.line)}</p>
            <small>{t(p.text)}</small>
            <span className="house__go">{t('Ver projeto')}</span>
          </a>
        ))}
      </div>

      <div className="events" id="eventos">
        <h3 className="subhead">{t('Eventos')}</h3>
        <div className="events__grid">
          {shown.map((e, i) => (
            <figure key={e.img}>
              <button type="button" className="hp__zoom" onClick={() => open(items, i)} aria-label={t('Ampliar') + ': ' + t(e.cap)}>
                <img src={sm(e.img)} alt="" loading="lazy" />
              </button>
              <figcaption>{t(e.cap)}</figcaption>
            </figure>
          ))}
        </div>
        <div className="path__more">
          <button type="button" onClick={toggle} aria-expanded={all}>
            {all ? t('Mostrar menos') : t('Ver todos os eventos') + ' (' + EVENTS.length + ')'}
          </button>
        </div>

      </div>

      <div className="events-films">
        <h3 className="subhead">{t('Vídeos')}</h3>
        <div className="films films--events">
          {EVENT_FILMS.map((v) => (
            <button key={v.id} type="button" className="film" onClick={() => open([{ video: v.id, title: v.title }], 0)}>
              <span className="film__img"><img src={sm(v.thumb)} alt="" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i></span>
              <span className="film__t">{t(v.title)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="collab">
        <h3 className="subhead">{t('Colaborações')}</h3>
        <ul>{COLLAB.map((c) => <li key={c.b}>{c.logo && <img className="collab__logo" src={c.logo} alt="" loading="lazy" />}<div><b>{t(c.b)}</b><span>{t(c.s)}</span></div></li>)}</ul>
      </div>
    </section>
  );
}
