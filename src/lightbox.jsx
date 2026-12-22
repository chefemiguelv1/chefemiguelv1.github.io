import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLang } from './i18n.jsx';

// One enlarged view for the whole page: photos (dishes, gallery) and films.
const LightboxContext = createContext(() => {});
export const useLightbox = () => useContext(LightboxContext);

export function LightboxProvider({ children }) {
  const { t } = useLang();
  const [state, setState] = useState(null); // { items, at }
  const open = useCallback((items, at) => setState({ items, at }), []);
  const close = () => setState(null);
  const step = (d) => setState((s) => ({ ...s, at: (s.at + d + s.items.length) % s.items.length }));

  useEffect(() => {
    document.body.classList.toggle('locked', !!state);
    if (!state) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [state]);

  const it = state && state.items[state.at];
  return (
    <LightboxContext.Provider value={open}>
      {children}
      <div className={'lb' + (state ? ' open' : '')} aria-hidden={!state} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <button className="lb__x" type="button" onClick={close}>{t('Fechar')}</button>
        {state && state.items.length > 1 && <button className="lb__p" type="button" aria-label={t('Anterior')} onClick={() => step(-1)}><svg className="lb__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>}
        {it && (it.file
          ? <div className="lb__film"><video src={it.file} controls autoPlay playsInline /></div>
          : it.video
          ? <div className="lb__film"><iframe src={'https://www.youtube-nocookie.com/embed/' + it.video + '?autoplay=1&rel=0'} title={t(it.title)} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>
          : <img src={it.img} alt={t(it.title) || ''} />)}
        {state && state.items.length > 1 && <button className="lb__n" type="button" aria-label={t('Seguinte')} onClick={() => step(1)}><svg className="lb__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>}
        <div className="lb__cap"><b>{it && t(it.title)}</b><span>{it && t(it.place)}</span></div>
      </div>
    </LightboxContext.Provider>
  );
}
