import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { hasGesture, claimSound } from '../sound.js';
import { SoundIcon, FullIcon, PlayMark } from './icons.jsx';

// A film that plays by itself, like a preview, while it is on screen (and pauses when it leaves).
// The file is served by the site, so no player buttons or logos from anyone else appear on it.
// It starts without sound, because browsers require it; once the visitor has touched the page
// the music comes on. Buttons: sound (bottom left) and full screen (bottom right). If the browser
// does not let it start (Safari in low power mode), a play sign shows and a click anywhere plays it.
export default function AutoFilm({ src, title, poster, className = '' }) {
  const { t } = useLang();
  const box = useRef(null);
  const vid = useRef(null);
  const st = useRef({ seen: false, userMuted: false });
  const [near, setNear] = useState(false);
  const [sound, setSoundState] = useState(false);
  const [isFull, setFull] = useState(false);
  const [wait, setWait] = useState(false);

  const play = () => { const p = vid.current?.play(); if (p) p.catch((e) => { if (e.name === 'NotAllowedError') setWait(true); }); };
  const setSound = (on) => {
    const v = vid.current;
    if (!v) return;
    if (!on) { v.muted = true; setSoundState(false); return; }
    v.muted = false; v.volume = 1;
    setSoundState(true);
    claimSound(src);
    const back = () => { v.muted = true; setSoundState(false); play(); };
    const p = v.play();
    if (p) p.catch(back);
    // Safari may stop a film whose sound was turned on without a tap: then keep it playing silent
    setTimeout(() => { if (st.current.seen && v.paused) back(); }, 400);
  };
  const wake = () => {
    if (!st.current.seen) return;
    play();
    if (hasGesture() && !st.current.userMuted && vid.current?.muted) setSound(true);
  };

  useEffect(() => {
    const el = box.current;
    // load a little before it shows, play once a good part of it is on screen
    const pre = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); pre.disconnect(); } }, { rootMargin: '600px 0px' });
    const io = new IntersectionObserver(([e]) => {
      st.current.seen = e.isIntersecting;
      if (e.isIntersecting) { setNear(true); wake(); } else vid.current?.pause();
    }, { threshold: 0.35 });
    pre.observe(el); io.observe(el);
    const onOther = (e) => { if (e.detail !== src && vid.current && !vid.current.muted) { vid.current.muted = true; setSoundState(false); } };
    const onGesture = () => wake();
    const onFull = () => setFull((document.fullscreenElement || document.webkitFullscreenElement) === el);
    addEventListener('mcs-sound', onOther);
    addEventListener('mcs-gesture', onGesture);
    document.addEventListener('fullscreenchange', onFull);
    document.addEventListener('webkitfullscreenchange', onFull);
    return () => {
      pre.disconnect(); io.disconnect();
      removeEventListener('mcs-sound', onOther); removeEventListener('mcs-gesture', onGesture);
      document.removeEventListener('fullscreenchange', onFull); document.removeEventListener('webkitfullscreenchange', onFull);
    };
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSound = () => { const on = !sound; st.current.userMuted = !on; setSound(on); };
  const full = () => {
    const el = box.current, v = vid.current;
    if (isFull) { (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); return; }
    st.current.userMuted = false;
    setSound(true);
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) req.call(el);
    else if (v?.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone: the film's own full screen
  };

  return (
    <div ref={box} className={'afilm' + (isFull ? ' is-full' : '') + (className ? ' ' + className : '')}
      onClick={(e) => { if (e.target === e.currentTarget || e.target === vid.current) toggleSound(); }}>
      <video ref={vid} src={near ? src : undefined} poster={poster} muted loop playsInline preload={near ? 'auto' : 'none'}
        aria-label={t(title)} onLoadedData={wake} onPlay={() => setWait(false)} />
      {wait && <PlayMark />}
      <button type="button" className="sbtn afilm__sound" aria-pressed={sound} onClick={toggleSound}
        aria-label={t(sound ? 'Desligar som' : 'Ativar som')} title={t(sound ? 'Desligar som' : 'Ativar som')}><SoundIcon on={sound} /></button>
      <button type="button" className="sbtn afilm__full" onClick={full}
        aria-label={t(isFull ? 'Sair do ecrã inteiro' : 'Ver em ecrã inteiro')} title={t(isFull ? 'Sair do ecrã inteiro' : 'Ver em ecrã inteiro')}><FullIcon /></button>
    </div>
  );
}
