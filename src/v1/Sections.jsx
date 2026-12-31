import { sm } from '../img.js';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { TIMELINE, BOOKS, AWARDS, CLIPS } from '../data/content.js';
import { GALLERY, FILMS } from '../data/gallery.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';
import AutoFilm from './AutoFilm.jsx';
import { LIGHT } from '../data/galleryLight.js';
import { wall } from '../wall.js';

// Melody (21 dez): bigger pictures, shown on phones too, and each one opens in the lightbox.
export function Path() {
  const { t, en } = useLang();
  const zoom = useLightbox();
  const pics = TIMELINE.filter((s) => s.img).map((s) => ({ img: s.img, title: s.y + ' · ' + t(s.t), place: t(s.where) }));
  const [open, setOpen] = useState(false);
  const FIRST = 6;
  const list = open ? TIMELINE : TIMELINE.slice(0, FIRST);
  const toggle = () => {
    if (open) document.getElementById('percurso')?.scrollIntoView({ behavior: 'smooth' });
    setOpen(!open);
  };
  return (
    <section className="path" id="percurso">
      <div className="head"><div><p className="label">{t('Percurso')}</p><h2 className="title">{t('Do Porto para o')} <em>{t('mundo')}</em></h2></div></div>
      <ul className={'path__list' + (open ? '' : ' is-short')}>
        {list.map((s) => (
          <li key={s.y + s.t}>
            <b>{s.y}</b><h3>{t(s.t)}<small>{t(s.where)}</small></h3>
            <ul className="path__items">{s.items.map((x) => <li key={x}>{t(x)}</li>)}</ul>
            {s.img
              ? <button type="button" className="path__pic" onClick={() => zoom(pics, pics.findIndex((x) => x.img === s.img))} aria-label={t('Ampliar') + ': ' + s.y + ', ' + t(s.t)}>
                  <img className={s.logo ? 'path__logo' : s.fit ? 'path__fit' : s.tall ? 'path__tall' : undefined} src={sm(s.img)} alt="" loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} />
                </button>
              : <span className="path__nopic" />}
          </li>
        ))}
      </ul>
      <div className="path__more">
        <button type="button" onClick={toggle} aria-expanded={open}>
          {t(open ? 'Mostrar menos' : 'Ver percurso completo')}
        </button>
        {!open && <small>{en ? (TIMELINE.length - FIRST) + ' more milestones, from ' + TIMELINE[FIRST].y + ' to ' : 'Mais ' + (TIMELINE.length - FIRST) + ' momentos, de ' + TIMELINE[FIRST].y + ' a '}{TIMELINE[TIMELINE.length - 1].y}</small>}
      </div>
    </section>
  );
}

// Each book: the cover opens a preview (cover, jacket, pages, launch), as the line above the shelf
// says; the underlined title searches for the book on Google.
export function Books() {
  const open = useLightbox();
  const { t } = useLang();
  return (
    <section className="books" id="livros">
      <div className="head"><div><p className="label">{t('Livros')}</p><h2 className="title">{t('A cozinha,')} <em>{t('por escrito')}</em></h2></div></div>
      <p className="shelf__hint"><span className="shelf__hint--touch">{t('Toque numa capa para folhear o livro.')}</span><span className="shelf__hint--mouse">{t('Clique numa capa para folhear o livro.')}</span></p>
      <div className="shelf">
        {BOOKS.map((b) => (
          <figure id={b.id} key={b.id}>
            <button type="button" className="shelf__open" onClick={() => open(b.preview, 0)} aria-label={t('Folhear') + ': ' + b.title}>
              <img src={sm(b.img)} alt={b.title} loading="lazy" />
              <span className="shelf__peek" aria-hidden="true">{t('Folhear')}</span>
            </button>
            <p className="y">{b.year}</p><h3><a className="shelf__title" href={b.buy} target="_blank" rel="noopener">{b.title}</a></h3><p className="shelf__note">{t(b.note)}</p>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Press() {
  const [all, setAll] = useState(false);
  const open = useLightbox();
  const { t } = useLang();
  const clips = all ? CLIPS : CLIPS.slice(0, 8);
  // every award picture opens in the lightbox, logos too (Melody, 21 dez: bigger, and open in large)
  const shown = AWARDS.filter((a) => a.img || a.logo).map((a) => ({ img: a.img || a.logo, title: a.t, place: t(a.s) + ', ' + t(a.y) }));
  return (
    <section className="press" id="imprensa">
      <div className="head"><div><p className="label">{t('Imprensa')}</p><h2 className="title">{t('Distinções')} <em>{t('e media')}</em></h2></div></div>
      <h3 className="subhead subhead--first">{t('Entrevista')}</h3>
      <div className="press__film">
        <AutoFilm src="assets/video/entrevista.mp4" title="Entrevista" poster="assets/img/yt_intro.jpg" />
        <p className="press__filmtxt">{t('Miguel Castro e Silva fala da sua cozinha, do Porto e do caminho até aqui.')}</p>
      </div>
      <h3 className="subhead">{t('Prémios')}</h3>
      <ul className="prizes">
        {AWARDS.map((a) => (
          <li key={a.y + a.t} className={a.img || a.logo ? 'has-img' : undefined}>
            {(a.img || a.logo) && <button type="button" className={'prizes__img' + (a.photo ? ' prizes__img--photo' : '') + (a.logo ? ' prizes__img--logo' : '')} onClick={() => open(shown, shown.findIndex((x) => x.img === (a.img || a.logo)))} aria-label={t('Ver') + ' ' + t(a.t)}><img src={a.logo || sm(a.img)} alt="" loading="lazy" /></button>}
            <b>{t(a.y)}</b><span>{t(a.t)}</span><small>{t(a.s)}</small>
          </li>
        ))}
      </ul>
      <h3 className="subhead">{t('Na imprensa')}</h3>
      <div className={'clips' + (all ? ' clips--all' : '')}>
        {clips.map((c) => (
          <a key={c.name} href={c.url} target="_blank" rel="noopener"><figure><img src={sm(c.img)} alt={t('Artigo') + ': ' + c.name} loading="lazy" /><figcaption><b>{c.name.split(' · ')[0]}</b><small>{c.name.split(' · ')[1]}</small><span>{t('Ler artigo')}</span></figcaption></figure></a>
        ))}
      </div>
      <div className="path__more">
        <button type="button" onClick={() => { if (all) document.getElementById('imprensa')?.scrollIntoView({ behavior: 'smooth' }); setAll(!all); }} aria-expanded={all}>
          {t(all ? 'Mostrar menos' : 'Ver mais artigos')}
        </button>
      </div>
    </section>
  );
}

// every photo with its brightness and its shape, from the lightest to the darkest
const PHOTOS = GALLERY
  .map((g) => ({ ...g, light: LIGHT[g.img] ? LIGHT[g.img][0] : -1, r: LIGHT[g.img] ? LIGHT[g.img][1] : 1 }))
  .sort((a, b) => b.light - a.light);

// the width of an element; before it is on the page (or while it is hidden), the width it will have
function useWidth(ref) {
  const [width, setWidth] = useState(() => Math.floor(document.documentElement.clientWidth - 2 * Math.min(72, Math.max(20, innerWidth * 0.045))));
  useLayoutEffect(() => {
    const read = () => { const w = Math.floor(ref.current.getBoundingClientRect().width); if (w) setWidth(w); };
    read();
    const watch = new ResizeObserver(read);
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

// Gallery: "Fotos", a wall of whole dish photos that goes from the lightest photo to the darkest;
// then "Vídeos", one under the other (Melody, 21 dez).
export function Gallery() {
  const [more, setMore] = useState(false);
  const open = useLightbox();
  const { t } = useLang();
  const box = useRef(null);
  const width = useWidth(box);
  const FIRST = 14;
  const plan = useMemo(() => wall(PHOTOS, width, Math.min(290, Math.max(140, width * 0.26)), width < 560 ? 6 : 10), [width]);
  // closed, it ends with a complete row
  const last = more ? plan.rows[plan.rows.length - 1] : plan.rows.find((x) => x.end >= FIRST);
  const shown = PHOTOS.slice(0, last.end);
  const items = PHOTOS.map((g) => ({ img: g.img, title: g.title, place: g.place }));
  const toggle = () => {
    if (more) document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' });
    setMore(!more);
  };

  return (
    <section className="gallery" id="galeria">
      <div className="head">
        <div><h2 className="label gallery__label">{t('Galeria')}</h2></div>
      </div>
      <div className="gbar">
        <h3 className="subhead subhead--first">{t('Fotos')}</h3>
      </div>
      <div className="gwall" ref={box} style={{ height: last.bottom }}>
        {shown.map((g, i) => {
          const { x, y, w, h } = plan.boxes[i];
          return (
            <button type="button" key={g.img} className="gwall__shot" style={{ left: x, top: y, width: w, height: h }} onClick={() => open(items, i)} aria-label={t('Ampliar') + (g.title ? ': ' + t(g.title) : '')}>
              <img src={sm(g.img)} alt="" loading="lazy" />
            </button>
          );
        })}
      </div>
      {PHOTOS.length > FIRST && (
        <div className="path__more">
          <button type="button" onClick={toggle} aria-expanded={more}>
            {more ? t('Mostrar menos') : t('Ver todas as fotos') + ' (' + PHOTOS.length + ')'}
          </button>
        </div>
      )}

      <h3 className="subhead">{t('Vídeos')}</h3>
      <div className="films films--stack">
        {FILMS.map((v) => (
          <button key={v.id || v.file} type="button" className="film" onClick={() => open([{ video: v.id, file: v.file, title: v.title }], 0)}>
            <span className="film__img"><img src={sm(v.thumb)} alt="" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i></span>
            <span className="film__t">{t(v.title)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
