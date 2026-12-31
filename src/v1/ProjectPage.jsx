import { useState } from 'react';
import { sm, srcset } from '../img.js';
import { PROJECTS } from '../data/projects.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';

// A page for each project (#/id), in the same style as the restaurant pages:
// photo, the story, then the pictures with Melody's captions. No "Pratos" tab here.
export default function ProjectPage({ id }) {
  const open = useLightbox();
  const { t } = useLang();
  const [more, setMore] = useState(false);
  const p = PROJECTS.find((x) => x.id === id);
  const FIRST = 6;
  const photos = more ? p.photos : p.photos.slice(0, FIRST);
  const items = p.photos.map((f) => ({ img: f.img, title: f.cap || p.name }));
  const story = p.story || p.cover;

  return (
    <article className="hp hp--proj">
      {/* a brand (NOSTERessencia): its logo at the top instead of the name, then the text in the centre (Melody, 31 dez).
          heroFull: a very wide picture, shown whole on white under the name instead of filling the screen */}
      {p.logo ? (
        <section className="hp__brandpage">
          <h1><img src={p.logo} alt={t(p.name)} /></h1>
          <h2>{t(p.lead)}</h2>
          {p.about.map((x) => <p key={x.slice(0, 24)}>{t(x)}</p>)}
        </section>
      ) : p.heroFull ? (
        <section className="hp__top">
          <p className="label">{t('Projeto')} · {t(p.line)}</p>
          <h1>{t(p.name)}</h1>
          <button type="button" className="hp__zoom" onClick={() => open([{ img: p.heroFull, title: p.name }], 0)} aria-label={t('Ampliar') + ': ' + t(p.name)}>
            <img src={p.heroFull} srcSet={srcset(p.heroFull, true)} sizes="100vw" fetchPriority="high" alt={t(p.name)} />
          </button>
        </section>
      ) : <section className={'hero hp__hero' + (p.heroLow ? ' hp__hero--low' : '')}>
        <img className="hero__img" src={p.hero} srcSet={srcset(p.hero, true)} sizes="100vw" fetchPriority="high" alt={t(p.name)} style={p.heroPos ? { objectPosition: p.heroPos } : undefined} />
        <p className="label">{t('Projeto')} · {t(p.line)}</p>
        <h1>{t(p.name)}</h1>
        {p.link && <div className="hp__btns"><a className="hpb hpb--ghost" href={p.link} target="_blank" rel="noopener">{t(p.linkText)}</a></div>}
      </section>}

      {!p.logo && <section className="hp__story">
        <img className={p.storyFit ? 'hp__story--fit' : ''} src={story} srcSet={srcset(story)} sizes="(max-width: 960px) 100vw, 45vw" alt={t(p.name)} loading="lazy" style={p.storyPos ? { objectPosition: p.storyPos } : undefined} />
        <div>
          <h2>{t(p.lead)}</h2>
          {p.about.map((x) => <p key={x.slice(0, 24)}>{t(x)}</p>)}
          {p.quote && <blockquote>“{t(p.quote)}”<cite>Miguel Castro e Silva</cite></blockquote>}
        </div>
      </section>}

      {p.testimony && (
        <section className="hp__testimony">
          <p className="hp__kicker">{t('Testemunho de Miguel Castro e Silva no livro dos 10 anos')}</p>
          <h2>{t(p.testimony.title)}</h2>
          <div className="hp__cols">{p.testimony.text.map((x) => <p key={x.slice(0, 24)}>{t(x)}</p>)}</div>
          <div className="hp__btns hp__docs">
            {p.docs.map(([label, url]) => <a key={url} className="hpb hpb--dark" href={url} target="_blank" rel="noopener">{t(label)} (PDF)</a>)}
          </div>
        </section>
      )}

      {p.wines && (
        <section className="hp__wines">
          <h2>{t('Os vinhos')}</h2>
          <div className="hp__winelist">
            {p.wines.map((w) => (
              <article key={w.name}>
                <img src={sm(w.img)} alt="" loading="lazy" />
                <p className="wine__region">{t(w.region)}</p>
                <h3>{t(w.name)}</h3>
                <p className="hp__winetext">{t(w.text)}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {p.photos.length > 0 && (
        <section className="hp__space">
          <h2>{t('Fotografias')}</h2>
          <div className="hp__strip hp__strip--caps">
            {photos.map((f, i) => (
              <figure key={f.img}>
                <button type="button" className="hp__zoom" onClick={() => open(items, i)} aria-label={t('Ampliar') + ': ' + t(f.cap || p.name)}>
                  <img src={sm(f.img)} alt="" loading="lazy" style={f.pos ? { objectPosition: f.pos } : undefined} />
                </button>
                {f.cap && <figcaption>{t(f.cap)}</figcaption>}
              </figure>
            ))}
          </div>
          {p.photos.length > FIRST && (
            <button className="hpb hp__all" onClick={() => setMore(!more)}>
              {more ? t('Mostrar menos') : t('Ver todas as fotografias') + ' (' + p.photos.length + ')'}
            </button>
          )}
        </section>
      )}

      <section className="hp__back">
        <a className="hpb" href="#projetos">{t('Todos os projetos e eventos')}</a>
      </section>
    </article>
  );
}
