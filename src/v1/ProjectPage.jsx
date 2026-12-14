import { useState } from 'react';
import { sm, srcset } from '../img.js';
import { PROJECTS } from '../data/projects.js';
import { useLightbox } from '../lightbox.jsx';

// A page for each project (#/id), in the same style as the restaurant pages:
// photo, the story, then the pictures with Melody's captions. No "Pratos" tab here.
export default function ProjectPage({ id }) {
  const open = useLightbox();
  const [more, setMore] = useState(false);
  const p = PROJECTS.find((x) => x.id === id);
  const FIRST = 6;
  const photos = more ? p.photos : p.photos.slice(0, FIRST);
  const items = p.photos.map((f) => ({ img: f.img, title: f.cap || p.name }));
  const story = p.story || p.cover;

  return (
    <article className="hp hp--proj">
      <section className={'hero hp__hero' + (p.logo ? ' hp__hero--logo' : '')}>
        {!p.logo && <img className="hero__img" src={p.hero} srcSet={srcset(p.hero, true)} sizes="100vw" fetchPriority="high" alt={p.name} />}
        <p className="label">Projeto · {p.line}</p>
        <h1>{p.name}</h1>
        {p.link && <div className="hp__btns"><a className="hpb hpb--light" href={p.link} target="_blank" rel="noopener">{p.linkText} ↗</a></div>}
      </section>

      <section className="hp__story">
        {p.logo
          ? <div className="hp__logobox"><img src={p.logo} alt={p.name} /></div>
          : <img className={p.storyFit ? 'hp__story--fit' : ''} src={story} srcSet={srcset(story)} sizes="(max-width: 960px) 100vw, 45vw" alt={p.name} loading="lazy" />}
        <div>
          <h2>{p.lead}</h2>
          {p.about.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          {p.quote && <blockquote>“{p.quote}”<cite>Miguel Castro e Silva</cite></blockquote>}
        </div>
      </section>

      {p.testimony && (
        <section className="hp__testimony">
          <p className="hp__kicker">Testemunho de Miguel Castro e Silva no livro dos 10 anos</p>
          <h2>{p.testimony.title}</h2>
          <div className="hp__cols">{p.testimony.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</div>
          <div className="hp__btns hp__docs">
            {p.docs.map(([label, url]) => <a key={url} className="hpb hpb--dark" href={url} target="_blank" rel="noopener">{label} (PDF) ↗</a>)}
          </div>
        </section>
      )}

      {p.wines && (
        <section className="hp__wines">
          <h2>Os vinhos</h2>
          <div className="hp__winelist">
            {p.wines.map((w) => (
              <article key={w.name}>
                <img src={sm(w.img)} alt="" loading="lazy" />
                <p className="wine__region">{w.region}</p>
                <h3>{w.name}</h3>
                <p className="hp__winetext">{w.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {p.photos.length > 0 && (
        <section className="hp__space">
          <h2>Fotografias</h2>
          <div className="hp__strip hp__strip--caps">
            {photos.map((f, i) => (
              <figure key={f.img}>
                <button type="button" className="hp__zoom" onClick={() => open(items, i)} aria-label={'Ampliar: ' + (f.cap || p.name)}>
                  <img src={sm(f.img)} alt="" loading="lazy" />
                </button>
                {f.cap && <figcaption>{f.cap}</figcaption>}
              </figure>
            ))}
          </div>
          {p.photos.length > FIRST && (
            <button className="hpb hp__all" onClick={() => setMore(!more)}>
              {more ? 'Mostrar menos' : 'Ver todas as fotografias (' + p.photos.length + ')'}
            </button>
          )}
        </section>
      )}

      <section className="hp__back">
        <a className="hpb" href="#projetos">← Todos os projetos e eventos</a>
      </section>
    </article>
  );
}
