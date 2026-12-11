import { useEffect, useRef, useState } from 'react';
import { srcset } from '../img.js';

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
    <section className="hero hero--video">
      <video
        ref={video}
        className="hero__video"
        poster={VIDEO + (size === 'vert' ? 'vert-poster.jpg' : 'poster.jpg')}
        autoPlay={!still}
        muted
        loop
        playsInline
        preload={still ? 'none' : 'auto'}
        aria-label="Filme sobre Miguel Castro e Silva: a cozinha, os pratos e os restaurantes"
      >
        <source src={VIDEO + size + '.webm'} type='video/webm; codecs="av01.0.08M.08, opus"' />
        <source src={VIDEO + size + '.mp4'} type="video/mp4" />
      </video>
      <h1>Cozinha portuguesa com alma.</h1>
      <button type="button" className="hero__sound" aria-pressed={sound} onClick={toggleSound}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {still && !sound
            ? <path className="spk" d="M8 5.5v13l10.5-6.5z" />
            : <path className="spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />}
          {sound && <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />}
          {!sound && !still && <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
        <span>{sound ? 'Desligar som' : still ? 'Ver o filme' : 'Ativar som'}</span>
      </button>
    </section>
  );
}

export function Chef() {
  return (
    <section className="chef" id="chef">
      <figure className="chef__photo">
        <img src="assets/img/hero_miguel_frigideira.jpg" srcSet={srcset("assets/img/hero_miguel_frigideira.jpg")} sizes="(max-width: 900px) 100vw, 45vw" loading="lazy" alt="Miguel Castro e Silva a cozinhar no Casario" />
        <figcaption>Na cozinha do Casario, Porto</figcaption>
      </figure>
      <div>
        <p className="label">O Chef</p>
        <h2 className="statement">Chegou à cozinha depois da música, da biologia e da indústria têxtil. <em>Nunca mais saiu dela.</em></h2>
        <div className="chef__text">
          <p>Miguel Castro e Silva nasceu no Porto em 1961. Antes de cozinhar tocou piano, depois baixo, e trabalhou alguns anos como técnico de som. Foi estudar Biologia para a Alemanha, curso que deixou a meio, e pagou as contas com turnos em restaurantes. De regresso ao Porto, passou pela indústria têxtil como diretor de produto.</p>
          <p>Em 1992 mudou de vida e abriu o primeiro restaurante, numa quinta da Maia. Dois anos depois chegou à Foz com o Restaurante do Miguel e, em 1997, ao edifício da Bolsa, com o Bull &amp; Bear.</p>
          <p>Foi dos primeiros a mexer no receituário português quando isso ainda soava a desrespeito, e dos primeiros no país a cozinhar a baixa temperatura. Deu aulas na escola Ferrandi, em Paris, tem três receitas no Larousse Gastronomique e cozinhou por Portugal na China, em França, na Bélgica, na Hungria e no Brasil.</p>
          <p>Em 2009 mudou-se para Lisboa, onde abriu o deCastro e esteve à frente do Largo e do Less. Hoje a sua cozinha está no Casario, no deCastro Gaia, no Time Out Market e na Cantina de Ventozelo.</p>
        </div>
        <div className="facts">
          <div><b>1992</b><span>Primeiro restaurante</span></div>
          <div><b>4</b><span>Casas abertas hoje</span></div>
          <div><b>3</b><span>Livros publicados</span></div>
          <div><b>2017</b><span>Prémio de carreira</span></div>
        </div>
      </div>
    </section>
  );
}
