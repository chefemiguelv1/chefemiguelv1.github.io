import { sm } from '../img.js';
import { useEffect, useRef, useState } from 'react';
import { IG_FEED as F } from '../data/instagram.js';
import { HOUSES } from '../data/houses.js';
import { INSTAGRAM } from '../data/content.js';
import { useLang } from '../i18n.jsx';
import MawebsTag from './MawebsTag.jsx';

const out = { target: '_blank', rel: 'noopener' };
const ICONS = {
  reel: <svg viewBox="0 0 24 24" fill="#fff"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm6 6v6l5-3z" /></svg>,
  album: <svg viewBox="0 0 24 24" fill="#fff"><path d="M8 2h13a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM3 7h2v12h12v2H4a1 1 0 0 1-1-1z" /></svg>
};

// Instagram profile, as in the app; every click opens Instagram.
export function Instagram() {
  const { t } = useLang();
  const [tab, setTab] = useState('all');
  const [all, setAll] = useState(false);
  const profile = 'https://www.instagram.com/' + F.username + '/';
  const items = F.items.filter((p) => tab === 'all' || p.type === tab);
  return (
    <section className="insta" id="instagram">
      <div className="head"><div><p className="label">Instagram</p><h2 className="title">{t('Siga')} <em>{t('o chef')}</em></h2></div></div>
      <div className="igw">
        <div className="igw__top">
          <a className="igw__pic" href={profile} aria-label={t('Instagram de Miguel Castro e Silva')} {...out}><img src={sm(F.avatar)} alt="" width="150" height="150" /></a>
          <div className="igw__info">
            <a className="igw__user" href={profile} {...out}><span>{F.username}</span></a>
            <p className="igw__name">{F.name}</p>
            <p className="igw__bio">{F.bio}</p>
            <a className="igw__site" href={'https://' + F.site} {...out}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg><span>{F.site}</span>
            </a>
          </div>
        </div>
        <div className="igw__btns">
          <a className="blue" href={profile} {...out}>{t('Seguir')}</a>
          <a href={profile} {...out}><span className="igw__long">{t('Enviar mensagem')}</span><span className="igw__short">{t('Mensagem')}</span></a>
          <a href={profile} {...out} aria-label={t('Perfil')}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6" /></svg></a>
        </div>
        <div className="igw__tabs">
          <button type="button" className={tab === 'all' ? 'on' : ''} onClick={() => setTab('all')}><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h5v5H3zM9.5 3h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zM9.5 9.5h5v5h-5zM16 9.5h5v5h-5zM3 16h5v5H3zM9.5 16h5v5h-5zM16 16h5v5h-5z" /></svg>{t('Publicações')}</button>
          <button type="button" className={tab === 'reel' ? 'on' : ''} onClick={() => setTab('reel')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg>Reels</button>
        </div>
        <div className="igw__scroll">
          <div className={'igw__grid' + (all ? '' : ' short')}>
            {items.map((p) => (
              <a key={p.img} href={p.url || profile} {...out} aria-label={p.alt + ', ' + t('ver no Instagram')}>
                <img src={sm(p.img)} alt="" loading="lazy" />{p.badge !== false && ICONS[p.type]}
              </a>
            ))}
          </div>
        </div>
        <div className="igw__end">
          {!all && <button className="igw__more" type="button" onClick={() => setAll(true)}>{t('Ver mais publicações')}</button>}
          <a href={profile} {...out}>{t('Ver mais no Instagram')}</a>
        </div>
      </div>
    </section>
  );
}

// Questions people ask most (from the December meetings). Native details/summary, no script.
const FAQ = [
  ['Como reservo mesa num restaurante?', 'As reservas são feitas diretamente em cada casa. Encontra os contactos de cada uma em Reservas, logo abaixo, ou na página de cada restaurante.'],
  ['O Miguel cozinha em eventos privados?', 'Sim. Jantares, provas de vinho, lançamentos e eventos de empresa, em Portugal e fora. Conte-nos a data, o lugar e o número de pessoas e respondemos com uma proposta.'],
  ['Faz consultoria?', 'Faz. Abertura e revisão de cartas, formação de equipas e consultoria em restauração coletiva e hospitalar, como as que faz para a Sonae e para o Itaú.'],
  ['Sou jornalista. Com quem falo?', 'Use o formulário e diga-nos o que precisa. Fotografias e informação para imprensa são enviadas a pedido.'],
  ['Onde compro os livros?', 'Os livros estão nas livrarias e nas lojas online habituais. Em Livros, os títulos à venda têm uma ligação para onde os encontrar.']
];

export function Faq() {
  const { t } = useLang();
  return (
    <section className="faq" id="faq">
      <div className="head"><div><p className="label">{t('Questões')}</p><h2 className="title">{t('Perguntas')} <em>{t('frequentes')}</em></h2></div></div>
      <div className="faq__list">
        {FAQ.map(([q, a]) => (
          <details key={q}><summary>{t(q)}<span aria-hidden="true">+</span></summary><p>{t(a)}</p></details>
        ))}
      </div>
    </section>
  );
}

// Simple form, no request types (as agreed in the meeting).
// Sent by contacto.php on the final hosting. Where PHP is not available (the
// preview on GitHub Pages) it opens the visitor's email app with the message filled in.
const FORM_TO = 'cook@decastro.pt';
export function Contact() {
  const { t, en } = useLang();
  const [state, setState] = useState('idle');
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);
  const now = HOUSES.filter((h) => h.group === 'now');
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = new FormData(form);
    data.set('t', String(Date.now() - opened.current));
    setState('sending');
    let res = null;
    try { res = await fetch('contacto.php', { method: 'POST', body: data }); } catch { res = null; }
    if (res && res.ok) { setState('sent'); form.reset(); return; }
    if (res && res.status === 429) { setState('limit'); return; }
    if (!res || res.status === 404 || res.status === 405) {
      const body = data.get('mensagem') + '\n\n' + data.get('nome') + (data.get('telefone') ? '\n' + data.get('telefone') : '');
      window.location.href = 'mailto:' + FORM_TO + '?subject=' + encodeURIComponent(t('Mensagem do site')) + '&body=' + encodeURIComponent(body);
      setState('mail'); return;
    }
    setState('error');
  };
  return (
    <section className="contact" id="contactos">
      <div>
        <h2 className="title">{t('Contactos')}</h2>
        <p className="contact__note">{t('Para reservar mesa, fale diretamente com o restaurante. Para eventos, consultoria, imprensa ou outro assunto, use o formulário de contacto.')}</p>
        <h3 className="contact__sub">{t('Reservas')}</h3>
        <ul className="contact__res">
          {now.map((h) => (
            <li key={h.id}><a href={h.link} {...out}>{h.name}</a><small>{t(h.place)}</small></li>
          ))}
          <li><a href="https://www.hotel.quintadeventozelo.pt/m/hotel-overview.html" {...out}>Quinta de Ventozelo</a><small>Douro</small></li>
        </ul>
        <p className="contact__social">
          <a href={INSTAGRAM} {...out}><svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>Instagram</a>
        </p>
      </div>
      <form className="cform" onSubmit={submit} noValidate>
        <div className="cform__head">
          <h3 className="contact__sub">{t('Formulário de contacto')}</h3>
          <p>{t('Preencha os campos e respondemos por email, normalmente em dois dias úteis.')}</p>
        </div>
        <div className="cform__row">
          <label className="field flabel">{t('Nome')}<input type="text" name="nome" autoComplete="name" placeholder={t('O seu nome')} required /></label>
          <label className="field flabel">Email<input type="email" name="email" autoComplete="email" placeholder={en ? 'name@example.com' : 'nome@exemplo.pt'} required /></label>
        </div>
        <label className="field flabel">{t('Telefone (opcional)')}<input type="tel" name="telefone" autoComplete="tel" placeholder="+351" /></label>
        <label className="field flabel">{t('Mensagem')}<textarea name="mensagem" rows="4" placeholder={t('Conte-nos o que tem em mente')} required /></label>
        <label className="cform__trap" aria-hidden="true">Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="consent"><input type="checkbox" name="rgpd" required /><span>{t('Li a')} <a href="privacidade.html" target="_blank">{t('política de privacidade')}</a> {t('e aceito que os meus dados sejam usados apenas para responder a esta mensagem.')}</span></label>
        <button className="send" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t('A enviar') : t('Enviar mensagem')}</button>
        <p className="sent" role="status">
          {state === 'sent' && t('Obrigado. Respondemos em breve.')}
          {state === 'mail' && t('Abrimos o seu programa de email com a mensagem. Basta enviar.')}
          {(state === 'error' || state === 'limit') && <>{t(state === 'limit' ? 'Já enviou várias mensagens. Tente mais tarde ou escreva para' : 'Não foi possível enviar. Escreva para')} <a href={'mailto:' + FORM_TO}>{FORM_TO}</a>.</>}
        </p>
      </form>
    </section>
  );
}

// Footer organised like Noma's: columns on the right, MA Webs on top.
export function Footer() {
  const { t, en } = useLang();
  const now = HOUSES.filter((h) => h.group === 'now');
  return (
    <footer className="sitefoot">
      <a className="sitefoot__up" href="#top" >{t('Voltar ao topo')}</a>
      <div className="sitefoot__cols">
        <div><h3>{t('Contactos')}</h3><p>Miguel Castro e Silva</p><p>{t('Cozinheiro e consultor')}</p><a href="#contactos">{t('Enviar mensagem')}</a></div>
        <div><h3>{t('Restaurantes')}</h3>{now.map((h) => <a key={h.id} href={"#/" + h.id}>{h.name}</a>)}</div>
        <div><h3>{t('O Chef')}</h3><a href="#chef">{t('Biografia')}</a><a href="#percurso">{t('Percurso')}</a><a href="#projetos">{t('Projetos e Eventos')}</a><a href="#livros">{t('Livros')}</a><a href="#imprensa">{t('Imprensa')}</a><a href="#galeria">{t('Galeria')}</a></div>
        <div><h3>{t('Informação legal')}</h3><a href="privacidade.html">{t('Política de privacidade')}</a><a href="cookies.html">{t('Política de cookies')}</a><a href="termos.html">{t('Termos de utilização')}</a><a href="termos.html#litigios">{t('Resolução de litígios')}</a><a href="https://www.livroreclamacoes.pt" {...out}>{t('Livro de Reclamações')}</a></div>
        <div><h3>{t('Seguir')}</h3><a href={INSTAGRAM} {...out}>Instagram</a></div>
      </div>
      <p className="sitefoot__copy">{t('© 2026 Miguel Castro e Silva. Todos os direitos reservados.')}<span className="sitefoot__credit">{t('Coordenado por: Melody Rae, da MLiving - Notas Originais')}</span><span className="sitefoot__credit">{t('Música do filme:')} “Dreams Become Real”, {t('de Kevin MacLeod')} (<a href="https://incompetech.com" {...out}>incompetech.com</a>), {t('licença')} <a href={en ? 'https://creativecommons.org/licenses/by/3.0/' : 'https://creativecommons.org/licenses/by/3.0/deed.pt'} {...out}>CC BY 3.0</a>.</span></p>
      <div className="sitefoot__badge">
        <MawebsTag />
      </div>
    </footer>
  );
}
