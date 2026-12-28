import { useEffect, useState } from 'react';
import { HOUSES } from '../data/houses.js';
import { BOOKS, INSTAGRAM } from '../data/content.js';
import { useLang } from '../i18n.jsx';

const Chevron = ({ w = 1.8 }) => (
  <svg viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth={w} /></svg>
);
const CURRENT = HOUSES.filter((h) => h.group === 'now');


function Dropdown({ label, children }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const shut = () => setOpen(false);
    document.addEventListener('click', shut);
    return () => document.removeEventListener('click', shut);
  }, []);
  const hover = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover)').matches;
  return (
    <div className={'dd' + (open ? ' open' : '')}
      onMouseEnter={hover ? () => setOpen(true) : undefined}
      onMouseLeave={hover ? () => setOpen(false) : undefined}>
      <button className="dd__btn" type="button" aria-expanded={open}
        onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>{label} <Chevron /></button>
      <div className="dd__menu" onClick={() => setOpen(false)}>{children}</div>
    </div>
  );
}

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(null);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    // the page can change (home or a restaurant), so look for its hero each time
    // on an upright phone the home film sits under a white bar, so the bar is solid from the start
    const onScroll = () => { const hero = document.querySelector('.hero'); setSolid(!hero || hero.classList.contains('hero--fit') || (hero.classList.contains('hp__hero--low') && matchMedia('(max-width: 760px)').matches) || scrollY > hero.offsetHeight - 90); };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('hashchange', onScroll); onScroll();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('hashchange', onScroll); };
  }, []);
  useEffect(() => {
    document.body.classList.toggle('locked', menu);
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menu]);

  const Lang = () => (
    <div className="lang" role="group" aria-label={t('Língua')}>
      {['pt', 'en'].map((l) => <button key={l} type="button" lang={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
    </div>
  );
  const close = () => setMenu(false);

  return (
    <>
      <header className={'bar' + (solid ? ' solid' : '')}>
        <a className="bar__mark" href="#top"><img className="bar__logo" src="assets/img/logo.png" alt="" width="36" height="36" /><b>Miguel Castro e Silva</b></a>
        <div className="bar__right">
          <nav className="bar__nav">
            <a href="#chef">{t('O Chef')}</a>
            <a href="#percurso">{t('Percurso')}</a>
            <Dropdown label={t('Restaurantes')}>
              {CURRENT.map((h) => <a key={h.id} href={'#/' + h.id}>{h.name}<small>{t(h.place)}</small></a>)}
            </Dropdown>
            <a href="#projetos">{t('Projetos e Eventos')}</a>
            <Dropdown label={t('Livros')}>
              {BOOKS.map((b) => <a key={b.id} href={'#' + b.id}>{t(b.title)}<small>{b.year}</small></a>)}
            </Dropdown>
            <a href="#imprensa">{t('Imprensa')}</a>
            <a href="#galeria">{t('Galeria')}</a>
            <a href="#contactos">{t('Contactos')}</a>
          </nav>
          <Lang />
          <button className="bar__burger" type="button" aria-label={t('Abrir menu')} aria-expanded={menu} onClick={() => setMenu(true)}>
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M0 1h20M0 7h20M0 13h20" /></svg><span>Menu</span>
          </button>
        </div>
      </header>

      <div className={'mnav' + (menu ? ' open' : '')} aria-hidden={!menu}>
        <div className="mnav__top">
          <span className="bar__mark"><img className="bar__logo" src="assets/img/logo.png" alt="" width="36" height="36" /><b>Miguel Castro e Silva</b></span>
          <button className="mnav__close" type="button" onClick={close}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 2l12 12M14 2L2 14" /></svg>{t('Fechar')}
          </button>
        </div>
        <nav className="mnav__list">
          <a href="#chef" onClick={close}>{t('O Chef')}</a>
          <a href="#percurso" onClick={close}>{t('Percurso')}</a>
          <div className={'mnav__sub' + (sub === 'r' ? ' open' : '')}>
            <button type="button" onClick={() => setSub(sub === 'r' ? null : 'r')}>{t('Restaurantes')} <Chevron w={1.6} /></button>
            <div>{CURRENT.map((h) => <a key={h.id} href={'#/' + h.id} onClick={close}>{h.name}</a>)}</div>
          </div>
          <a href="#projetos" onClick={close}>{t('Projetos e Eventos')}</a>
          <div className={'mnav__sub' + (sub === 'l' ? ' open' : '')}>
            <button type="button" onClick={() => setSub(sub === 'l' ? null : 'l')}>{t('Livros')} <Chevron w={1.6} /></button>
            <div>{BOOKS.map((b) => <a key={b.id} href={'#' + b.id} onClick={close}>{t(b.title)}</a>)}</div>
          </div>
          <a href="#imprensa" onClick={close}>{t('Imprensa')}</a>
          <a href="#galeria" onClick={close}>{t('Galeria')}</a>
          <a href="#contactos" onClick={close}>{t('Contactos')}</a>
        </nav>
        <div className="mnav__foot"><a className="mnav__iglink" href={INSTAGRAM} target="_blank" rel="noopener" aria-label={t('Instagram de Miguel Castro e Silva')}><svg className="mnav__ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg><span>Instagram</span></a></div>
      </div>
    </>
  );
}
