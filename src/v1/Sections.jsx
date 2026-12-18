import { sm } from '../img.js';
import { useState } from 'react';
import { TIMELINE, BOOKS, AWARDS, CLIPS } from '../data/content.js';
import { GALLERY, FILMS } from '../data/gallery.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';
import AutoFilm from './AutoFilm.jsx';
import { LIGHT } from '../data/galleryLight.js';

export function Path() {
  const { t, en } = useLang();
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
              ? <img className={s.logo ? 'path__logo' : s.fit ? 'path__fit' : undefined} src={sm(s.img)} alt="" loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} />
              : <span />}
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
  const shown = AWARDS.filter((a) => a.img).map((a) => ({ img: a.img, title: a.t, place: t(a.s) + ', ' + t(a.y) }));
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
            {a.img && <button type="button" className={'prizes__img' + (a.photo ? ' prizes__img--photo' : '')} onClick={() => open(shown, shown.findIndex((x) => x.img === a.img))} aria-label={t('Ver') + ' ' + t(a.t)}><img src={sm(a.img)} alt="" loading="lazy" /></button>}
            {a.logo && <span className="prizes__img prizes__img--logo"><img src={a.logo} alt="" loading="lazy" /></span>}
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

const TABS = [['all', 'Todos'], ['pratos', 'Gastronomia'], ['espacos', 'Espaços']];
const light = (g) => (LIGHT[g.img] ? LIGHT[g.img][0] : -1);
const ratio = (g) => (LIGHT[g.img] ? LIGHT[g.img][1] : 1);

// Gallery: "Fotos", a wall of whole photos (rows of the same height) that goes from the lightest
// photo to the darkest, with the filters; then "Vídeos".
export function Gallery() {
  const [f, setF] = useState('all');
  const [more, setMore] = useState(false);
  const open = useLightbox();
  const { t } = useLang();
  const FIRST = 14;
  const photos = GALLERY.filter((g) => f === 'all' || g.c === f).sort((a, b) => light(b) - light(a));
  const shown = more ? photos : photos.slice(0, FIRST);
  const items = photos.map((g) => ({ img: g.img, title: g.cap.split(' · ')[0], place: g.cap.split(' · ')[1] || '' }));
  const pick = (k) => { setF(k); setMore(false); };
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
        <div className="tabs">
          {TABS.map(([k, label]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => pick(k)}>{t(label)}</button>)}
        </div>
      </div>
      <div className="gwall">
        {shown.map((g, i) => (
          <button type="button" key={g.img} className="gwall__shot" style={{ '--r': ratio(g) }} onClick={() => open(items, i)} aria-label={t(g.cap)}>
            <img src={sm(g.img)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {photos.length > FIRST && (
        <div className="path__more">
          <button type="button" onClick={toggle} aria-expanded={more}>
            {more ? t('Mostrar menos') : t('Ver todas as fotos') + ' (' + photos.length + ')'}
          </button>
        </div>
      )}

      <h3 className="subhead">{t('Vídeos')}</h3>
      <div className="films">
        {FILMS.map((v) => (
          <button key={v.id} type="button" className="film" onClick={() => open([{ video: v.id, title: v.title }], 0)}>
            <span className="film__img"><img src={sm(v.thumb)} alt="" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i></span>
            <span className="film__t">{t(v.title)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
