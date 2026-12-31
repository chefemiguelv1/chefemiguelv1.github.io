import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { claimSound } from '../sound.js';
import { SoundIcon, PlayMark } from './icons.jsx';
import { srcset } from '../img.js';

// Hero and the chef's biography.

const VIDEO = 'assets/video/hero-';
// Phones held upright get the vertical cut of the film (9:16, each shot reframed so the chef stays
// centred, as in the wide film). It fills the whole screen under the bar, with the title over it,
// so the chef's section only appears after scrolling. Elsewhere the file is chosen by the real
// pixel width: 720p is enough up to ~1300 device pixels, then 1080p; "save data" always gets 720p.
const portrait = () => matchMedia('(max-aspect-ratio: 4/5)').matches;
const videoSize = () => {
  if (portrait()) return 'vert';
  if (navigator.connection?.saveData) return '720';
  const px = innerWidth * (devicePixelRatio || 1);
  return px > 1300 ? '1080' : '720';
};
const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Browsers only autoplay without sound, so the film starts muted and the button (bottom left)
// turns the sound on. When it cannot start by itself (Safari in low power mode, autoplay turned
// off, or "reduce motion") the whole film is one play button. No autoplay attribute on purpose:
// with it, Safari draws its own play button on top, and that one did not always answer (Melody, 28 dez).
export function Hero() {
  const { t } = useLang();
  const video = useRef(null);
  const [size] = useState(videoSize);
  const [fit] = useState(portrait);
  const [still] = useState(stillMotion);
  const [sound, setSound] = useState(false);
  const [wait, setWait] = useState(still); // stopped, waiting for a click
  const want = useRef(!still); // should it be playing when the hero is on screen
  const start = () => video.current.play()?.catch((e) => { if (e.name === 'NotAllowedError') setWait(true); });

  useEffect(() => {
    const v = video.current;
    v.defaultMuted = true;
    v.muted = true;
    const sync = () => setSound(!v.muted);
    v.addEventListener('volumechange', sync);
    const going = () => setWait(false);
    v.addEventListener('play', going);
    // pause when the hero leaves the screen, play again when it comes back
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && want.current) start();
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    // another film took the sound
    const quiet = (e) => { if (e.detail !== 'hero') v.muted = true; };
    addEventListener('mcs-sound', quiet);
    return () => { io.disconnect(); v.removeEventListener('volumechange', sync); v.removeEventListener('play', going); removeEventListener('mcs-sound', quiet); };
  }, []);

  const toggleSound = () => {
    const v = video.current;
    if (v.muted) {
      v.muted = false;
      want.current = true;
      claimSound('hero');
      v.play().catch(() => { v.muted = true; });
    } else {
      v.muted = true;
      if (still) { want.current = false; v.pause(); setWait(true); }
    }
  };

  const press = () => { want.current = true; if (still) toggleSound(); else start(); };

  const label = t(sound ? 'Desligar som' : 'Ativar som');
  return (
    <section className={'hero hero--video' + (fit ? ' hero--fit' : '')}>
      <div className="hero__frame">
        <video
          ref={video}
          className="hero__video"
          poster={VIDEO + (size === 'vert' ? 'vert-poster.jpg' : 'poster.jpg')}
          muted
          loop
          playsInline
          preload={still ? 'none' : 'auto'}
          aria-label={t('Filme sobre Miguel Castro e Silva: a cozinha, os pratos e os restaurantes')}
        >
          <source src={VIDEO + size + '.webm'} type='video/webm; codecs="av01.0.08M.08, opus"' />
          <source src={VIDEO + size + '.mp4'} type="video/mp4" />
        </video>
        {wait
          ? <button type="button" className="hero__play" onClick={press} aria-label={t('Ver o filme')}><PlayMark /></button>
          : <button type="button" className="sbtn hero__sound" aria-pressed={sound} onClick={toggleSound} aria-label={label} title={label}><SoundIcon on={sound} /></button>}
      </div>
      <h1>{t('Cozinha portuguesa com alma.')}</h1>
    </section>
  );
}

export function Chef() {
  const { t, en } = useLang();
  return (
    <section className="chef" id="chef">
      <div className="chef__head">
        <p className="label">{t('O Chef')}</p>
        <h2 className="statement">{t('Chegou à cozinha depois da música, do mar e da indústria têxtil.')} <em>{t('Nunca mais saiu dela.')}</em></h2>
      </div>
      {/* Melody (21 dez): a foto do Miguel de jaleca, como antes; o filme da biografia está na Galeria */}
      <figure className="chef__photo">
        <img src="assets/img/hero_miguel_frigideira.jpg" srcSet={srcset('assets/img/hero_miguel_frigideira.jpg')} sizes="(max-width: 900px) 100vw, 45vw" loading="lazy" alt={t('Miguel Castro e Silva a cozinhar no Casario')} />
      </figure>
      <div className="chef__body">
        <div className="chef__text">
          {/* Bio curta do CV novo (PT v4 e EN v3, última página), com os países que a Melody juntou a 10 dez
              e os parágrafos que ela pediu a 31 dez */}
          {en
            ? ['bio1', 'bio2', 'bio3', 'bio4', 'bio5', 'bio6', 'bio7', 'bio8', 'bio9'].map((k) => <p key={k}>{t(k)}</p>)
            : <>
          <p>Miguel Castro e Silva nasceu no Porto em 1961. Antes da cozinha houve a música, primeiro o piano e depois o baixo, e a vela. Estudou na Alemanha, sem concluir, e foi nas cozinhas de Munique, depois de um curso de cozinha no Algarve, que aprendeu o rigor do ofício. De volta ao Porto, trabalhou cinco anos no setor têxtil.</p>
          <p>Em 1992 abriu o primeiro restaurante, a Quinta do Vales, na Maia. Seguiram-se o Restaurante do Miguel, na Foz, em 1994, e o Bull &amp; Bear, no edifício da Bolsa do Porto, em 1997: 3 Sóis no guia Repsol, Garfo de Ouro do Expresso e um dos 25 melhores restaurantes da Europa para o Financial Times.</p>
          <p>Desde 2003 cria os seus próprios lotes de vinho, no Douro, no Dão e em Portalegre.</p>
          <p>Em 2009 mudou-se para Lisboa e abriu o deCastro, cozinha de petiscos portugueses que deu origem a outras casas, em Gaia, na Praça das Flores e no Time Out Market, e ao LESS, no Príncipe Real.</p>
          <p>Em 2017 abriu o Lumni e, em 2018, o Casario, no Porto, com o chef José Guedes.</p>
          <p>Hoje a sua cozinha está no Casario, no deCastro Gaia e no Time Out Market, e em abril de 2027 abre o deCastro Funchal, com a Justino’s Madeira Wine Company.</p>
          <p>Pioneiro do sous vide em Portugal, é consultor na restauração coletiva e hospitalar.</p>
          <p>Cozinheiro do Ano pela Academia Portuguesa de Gastronomia, recebeu o prémio de carreira David Lopes Ramos em 2017 e o Prémio Especial Cutipol da Mesa Marcada em 2021.</p>
          <p>Levou a cozinha portuguesa à Hungria, ao Brasil, à Bélgica, à China, ao Reino Unido, a Itália, a França, à Alemanha, a Espanha, a Doha, a Hong Kong e a Macau.</p>
            </>}
        </div>
        <div className="facts">
          <div><b>1992</b><span>{t('Primeiro restaurante')}</span></div>
          <div><b>3+5</b><span>{t('Restaurantes + cantinas abertos hoje')}</span></div>
          <div><b>4</b><span>{t('Livros publicados')}</span></div>
          <div><b>2017</b><span>{t('Primeiro prémio de carreira')}</span></div>
        </div>
      </div>
    </section>
  );
}
