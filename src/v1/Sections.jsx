import { sm } from '../img.js';
import { useEffect, useRef, useState } from 'react';
import { TIMELINE, BOOKS, AWARDS, CLIPS } from '../data/content.js';
import { GALLERY, FILMS } from '../data/gallery.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';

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
          {t(open ? 'Mostrar menos' : 'Ver percurso completo')} <span aria-hidden="true">{open ? '↑' : '↓'}</span>
        </button>
        {!open && <small>{en ? (TIMELINE.length - FIRST) + ' more milestones, from ' + TIMELINE[FIRST].y + ' to ' : 'Mais ' + (TIMELINE.length - FIRST) + ' momentos, de ' + TIMELINE[FIRST].y + ' a '}{TIMELINE[TIMELINE.length - 1].y}</small>}
      </div>
    </section>
  );
}

export function Books() {
  const open = useLightbox();
  const { t } = useLang();
  return (
    <section className="books" id="livros">
      <div className="head"><div><p className="label">{t('Livros')}</p><h2 className="title">{t('A cozinha,')} <em>{t('por escrito')}</em></h2></div></div>
      <div className="shelf">
        {BOOKS.map((b) => (
          <figure id={b.id} key={b.id}>
            {b.launch
              ? <button type="button" className="shelf__open" onClick={() => open(b.launch, 0)} aria-label={t('Ver o lançamento de') + ' ' + b.title}><img src={sm(b.img)} alt={b.title} loading="lazy" /></button>
              : <img src={sm(b.img)} alt={b.title} loading="lazy" />}
            <p className="y">{b.year}</p><h3>{b.title}</h3><p className="shelf__note">{t(b.note)}</p>
            {b.launch
              ? <button type="button" className="shelf__buy" onClick={() => open(b.launch, 0)}>{t('Ver o lançamento')}</button>
              : <a className="shelf__buy" href={b.buy} target="_blank" rel="noopener">{t('Onde encontrar ↗')}</a>}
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
  const clips = all ? CLIPS : CLIPS.slice(0, 5);
  const shown = AWARDS.filter((a) => a.img).map((a) => ({ img: a.img, title: a.t, place: t(a.s) + ', ' + t(a.y) }));
  return (
    <section className="press" id="imprensa">
      <div className="head"><div><p className="label">{t('Imprensa')}</p><h2 className="title">{t('Distinções')} <em>{t('e media')}</em></h2></div></div>
      <button type="button" className="press__film" onClick={() => open([{ video: 'xBet9sDm69s', title: 'Entrevista' }], 0)}>
        <span className="film__img"><img src={sm('assets/img/yt_intro.jpg')} alt="" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i></span>
        <span className="press__filmtxt"><small>{t('Entrevista')}</small>{t('Miguel Castro e Silva fala da sua cozinha, do Porto e do caminho até aqui.')}</span>
      </button>
      <h3 className="press__sub">{t('Prémios')}</h3>
      <ul className="prizes">
        {AWARDS.map((a) => (
          <li key={a.y + a.t} className={a.img ? "has-img" : undefined}>
            {a.img && <button type="button" className="prizes__img" onClick={() => open(shown, shown.findIndex((x) => x.img === a.img))} aria-label={t('Ver') + ' ' + t(a.t)}><img src={sm(a.img)} alt="" loading="lazy" /></button>}
            <b>{t(a.y)}</b><span>{t(a.t)}</span><small>{t(a.s)}</small>
          </li>
        ))}
      </ul>
      <h3 className="press__sub">{t('Na imprensa')}</h3>
      <div className={'clips' + (all ? ' clips--all' : '')}>
        {clips.map((c) => (
          <a key={c.name} href={c.url} target="_blank" rel="noopener"><figure><img src={sm(c.img)} alt={t('Artigo') + ': ' + c.name} loading="lazy" /><figcaption>{c.name}<span>{t('Ler artigo ↗')}</span></figcaption></figure></a>
        ))}
      </div>
      <div className="path__more">
        <button type="button" onClick={() => { if (all) document.getElementById('imprensa')?.scrollIntoView({ behavior: 'smooth' }); setAll(!all); }} aria-expanded={all}>
          {t(all ? 'Mostrar menos' : 'Ver mais artigos')} <span aria-hidden="true">{all ? '↑' : '↓'}</span>
        </button>
      </div>
    </section>
  );
}

const TABS = [['all', 'Todos'], ['pratos', 'Gastronomia'], ['espacos', 'Espaços'], ['videos', 'Vídeos']];

// Gallery: one clean strip of photos (all the same height, dragged sideways),
// then the films. The tabs choose what the strip shows.
export function Gallery() {
  const [f, setF] = useState('all');
  const open = useLightbox();
  const { t } = useLang();
  const strip = useRef(null);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });
  const photos = f === 'videos' ? [] : GALLERY.filter((g) => f === 'all' || g.c === f);
  const films = f === 'all' || f === 'videos' ? FILMS : [];
  const items = photos.map((g) => ({ img: g.img, title: g.cap.split(' · ')[0], place: g.cap.split(' · ')[1] || '' }));

  useEffect(() => { if (strip.current) strip.current.scrollLeft = 0; }, [f]);
  const move = (d) => strip.current && strip.current.scrollBy({ left: d * strip.current.clientWidth * .8, behavior: 'smooth' });
  // press and drag with a mouse; fingers and trackpads already scroll it
  const down = (e) => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, moved: false, x: e.clientX, left: strip.current.scrollLeft }; };
  const over = (e) => {
    const d = drag.current; if (!d.down) return;
    const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) < 5) return;
    d.moved = true; strip.current.classList.add('is-dragging'); strip.current.scrollLeft = d.left - dx;
  };
  const up = () => { drag.current.down = false; strip.current && strip.current.classList.remove('is-dragging'); };
  const click = (i) => { if (drag.current.moved) { drag.current.moved = false; return; } open(items, i); };

  return (
    <section className="gallery" id="galeria" data-tone="dark">
      <div className="head">
        <div><h2 className="label gallery__label">{t('Galeria')}</h2></div>
      </div>
      <div className="gbar">
        <div className="tabs">
          {TABS.map(([k, label]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{t(label)}</button>)}
        </div>
        {photos.length > 0 && (
          <div className="gstrip__nav">
            <button type="button" aria-label={t('Anterior')} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label={t('Seguinte')} onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      {photos.length > 0 && (
        <div className="gstrip">
          <div className="gstrip__track" ref={strip} onPointerDown={down} onPointerMove={over} onPointerUp={up} onPointerLeave={up}>
            {photos.map((g, i) => (
              <button type="button" key={g.img} className="gstrip__shot" onClick={() => click(i)} aria-label={t(g.cap)}>
                <img src={sm(g.img)} alt="" loading="lazy" draggable="false" />
              </button>
            ))}
          </div>
        </div>
      )}
      {films.length > 0 && (
        <div className="films">
          {films.map((v) => (
            <button key={v.id} type="button" className="film" onClick={() => open([{ video: v.id, title: v.title }], 0)}>
              <span className="film__img"><img src={sm(v.thumb)} alt="" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i></span>
              <span className="film__t">{t(v.title)}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
