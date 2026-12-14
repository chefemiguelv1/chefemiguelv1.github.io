import { useEffect, useRef, useState } from 'react';
import { srcset } from '../img.js';
import { useLightbox } from '../lightbox.jsx';
import { useLang } from '../i18n.jsx';

// Hero and the chef's biography.

const VIDEO = 'assets/video/hero-';
// portrait screens (phones) get the vertical cut; small or "save data" screens 720p; everyone else 1080p
const videoSize = () => {
  if (matchMedia('(max-aspect-ratio: 4/5)').matches) return 'vert';
  return matchMedia('(max-width: 900px)').matches || navigator.connection?.saveData ? '720' : '1080';
};
const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Browsers only autoplay without sound, so the film starts muted and the button turns the sound on.
// With "reduce motion" it does not start by itself: the button plays it with sound.
export function Hero() {
  const { t } = useLang();
  const video = useRef(null);
  const [size] = useState(videoSize);
  const [still] = useState(stillMotion);
  const [sound, setSound] = useState(false);
  const want = useRef(!still); // should it be playing when the hero is on screen
  const heard = useRef(false); // the first time the sound is turned on, start from the beginning

  useEffect(() => {
    const v = video.current;
    v.defaultMuted = true;
    v.muted = true;
    const sync = () => setSound(!v.muted);
    v.addEventListener('volumechange', sync);
    // pause when the hero leaves the screen, play again when it comes back
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && want.current) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener('volumechange', sync); };
  }, []);

  const toggleSound = () => {
    const v = video.current;
    if (v.muted) {
      if (!heard.current) { heard.current = true; v.currentTime = 0; }
      v.muted = false;
      want.current = true;
      v.play().catch(() => { v.muted = true; });
    } else {
      v.muted = true;
      if (still) { want.current = false; v.pause(); }
    }
  };

  return (
    <section className="hero hero--video" data-tone="dark">
      <video
        ref={video}
        className="hero__video"
        poster={VIDEO + (size === 'vert' ? 'vert-poster.jpg' : 'poster.jpg')}
        autoPlay={!still}
        muted
        loop
        playsInline
        preload={still ? 'none' : 'auto'}
        aria-label={t('Filme sobre Miguel Castro e Silva: a cozinha, os pratos e os restaurantes')}
      >
        <source src={VIDEO + size + '.webm'} type='video/webm; codecs="av01.0.08M.08, opus"' />
        <source src={VIDEO + size + '.mp4'} type="video/mp4" />
      </video>
      <h1>{t('Cozinha portuguesa com alma.')}</h1>
      <button type="button" className="hero__sound" aria-pressed={sound} onClick={toggleSound}
        aria-label={t(sound ? 'Desligar som' : still ? 'Ver o filme' : 'Ativar som')} title={t(sound ? 'Desligar som' : still ? 'Ver o filme' : 'Ativar som')}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {still && !sound
            ? <path className="spk" d="M8 5.5v13l10.5-6.5z" />
            : <path className="spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />}
          {sound && <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />}
          {!sound && !still && <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
      </button>
    </section>
  );
}

export function Chef() {
  const open = useLightbox();
  const { t, en } = useLang();
  return (
    <section className="chef" id="chef">
      <figure className="chef__photo">
        <span className="chef__media">
          <img src="assets/img/hero_miguel_frigideira.jpg" srcSet={srcset("assets/img/hero_miguel_frigideira.jpg")} sizes="(max-width: 900px) 100vw, 45vw" loading="lazy" alt={t('Miguel Castro e Silva a cozinhar no Casario')} />
        <button type="button" className="chef__play" onClick={() => open([{ video: 'OEja3sMxw6c', title: 'Biografia' }], 0)}>
          <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i>{t('Ver o filme')}
          </button>
        </span>
        <figcaption>{t('Na cozinha do Casario, Porto')}</figcaption>
      </figure>
      <div>
        <p className="label">{t('O Chef')}</p>
        <h2 className="statement">{t('Chegou à cozinha depois da música, do mar e da indústria têxtil.')} <em>{t('Nunca mais saiu dela.')}</em></h2>
        <div className="chef__text">
          {/* Bio curta do CV novo (PT v4 e EN v3, última página), com os países que a Melody juntou a 10 dez */}
          {en
            ? ['bio1', 'bio2', 'bio3', 'bio4'].map((k) => <p key={k}>{t(k)}</p>)
            : <>
          <p>Miguel Castro e Silva nasceu no Porto em 1961. Antes da cozinha houve a música, primeiro o piano e depois o baixo, e a vela. Estudou na Alemanha, sem concluir, e foi nas cozinhas de Munique, depois de um curso de cozinha no Algarve, que aprendeu o rigor do ofício. De volta ao Porto, trabalhou cinco anos no setor têxtil.</p>
          <p>Em 1992 abriu o primeiro restaurante, a Quinta do Vales, na Maia. Seguiram-se o Restaurante do Miguel, na Foz, em 1994, e o Bull &amp; Bear, no edifício da Bolsa do Porto, em 1997: 3 Sóis no guia Repsol, Garfo de Ouro do Expresso e um dos 25 melhores restaurantes da Europa para o Financial Times. Desde 2003 cria os seus próprios lotes de vinho, no Douro, no Dão e em Portalegre.</p>
          <p>Em 2009 mudou-se para Lisboa e abriu o deCastro, cozinha de petiscos portugueses que deu origem a outras casas, em Gaia, na Praça das Flores e no Time Out Market, e ao LESS, no Príncipe Real. Em 2017 abriu o Lumni e, em 2018, o Casario, no Porto, com o chef José Guedes. Hoje a sua cozinha está no Casario, no deCastro Gaia e no Time Out Market, e em abril de 2027 abre o deCastro Funchal, com a Justino’s Madeira Wine Company.</p>
          <p>Pioneiro do sous vide em Portugal, é consultor na restauração coletiva e hospitalar. Cozinheiro do Ano pela Academia Portuguesa de Gastronomia, recebeu o prémio de carreira David Lopes Ramos em 2017 e o Prémio Especial Cutipol da Mesa Marcada em 2021. Levou a cozinha portuguesa à Hungria, ao Brasil, à Bélgica, à China, ao Reino Unido, a Itália, a França, à Alemanha, a Espanha, a Doha, a Hong Kong e a Macau.</p>
            </>}
        </div>
        <div className="facts">
          <div><b>1992</b><span>{t('Primeiro restaurante')}</span></div>
          <div><b>3</b><span>{t('Casas abertas hoje')}</span></div>
          <div><b>4</b><span>{t('Livros publicados')}</span></div>
          <div><b>2017</b><span>{t('Prémio de carreira')}</span></div>
        </div>
      </div>
    </section>
  );
}
