import { useState } from 'react';
import { sm } from '../img.js';
import { useLightbox } from '../lightbox.jsx';
import { PROJECTS, EVENTS, EVENT_FILMS, EVENT_DISHES } from '../data/projects.js';
import { useLang } from '../i18n.jsx';

// Projetos e Eventos (dez 2026, replaces the Vinhos section): the continuous projects, each
// with its own page (#/id), then the events with Melody's captions. The event film sits with
// the photos (Melody, 21 dez); the collaborations came out. Under them, the dishes of each event
// with the name of the event (Melody, 31 dez).
export default function Wines() {
  const open = useLightbox();
  const { t } = useLang();
  const [all, setAll] = useState(false);
  const FIRST = 8;
  const LIST = [...EVENT_FILMS.map((v) => ({ img: v.thumb, cap: v.title, video: v.id })), ...EVENTS];
  const shown = all ? LIST : LIST.slice(0, FIRST);
  const items = LIST.map((e) => (e.video ? { video: e.video, title: e.cap } : { img: e.img, title: e.cap }));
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
              <button type="button" className={'hp__zoom' + (e.video ? ' events__film' : '')} onClick={() => open(items, i)} aria-label={t(e.video ? 'Ver o filme' : 'Ampliar') + ': ' + t(e.cap)}>
                <img src={sm(e.img)} alt="" loading="lazy" style={e.pos ? { objectPosition: e.pos } : undefined} />
                {e.video && <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i>}
              </button>
              <figcaption>{t(e.cap)}</figcaption>
            </figure>
          ))}
        </div>
        <div className="path__more">
          <button type="button" onClick={toggle} aria-expanded={all}>
            {all ? t('Mostrar menos') : t('Ver todos os eventos') + ' (' + LIST.length + ')'}
          </button>
        </div>

        {EVENT_DISHES.map((e) => {
          const plates = e.dishes.map((d) => ({ img: d.img, title: d.cap || e.name, place: d.cap ? e.name : '' }));
          return (
            <div className="events__dishes" key={e.name}>
              <h4>{t(e.name)}</h4>
              <div className="events__grid">
                {e.dishes.map((d, i) => (
                  <figure key={d.img}>
                    <button type="button" className="hp__zoom" onClick={() => open(plates, i)} aria-label={t('Ampliar') + ': ' + t(d.cap || e.name)}>
                      <img src={sm(d.img)} alt="" loading="lazy" />
                    </button>
                    {d.cap && <figcaption>{t(d.cap)}</figcaption>}
                  </figure>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
