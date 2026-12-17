import { sm } from '../img.js';
import { HOUSES } from '../data/houses.js';
import { useLang } from '../i18n.jsx';

// The restaurants on the home page (Melody, dez 2026): the three open today, the
// Madeira one as "Em breve", then the former houses. Each card opens that house's page (#/id).
// Cantinas, Ventozelo and the collaborations moved to Projetos e Eventos.
const line = (h) => [h.place, h.years].filter(Boolean).join(' · ');

export default function Restaurants() {
  const { t } = useLang();
  const Card = ({ h }) => (
    <a className={'house' + (h.group !== 'now' ? ' house--old' : '')} href={'#/' + h.id}>
      <div className="house__img"><img src={sm(h.cover)} alt="" loading="lazy" /></div>
      <h3>{h.name}</h3>
      <p>{t(line(h))}</p>
      <small>{t(h.text)}</small>
      <span className="house__go">{t('Ver restaurante →')}</span>
    </a>
  );
  const Soon = ({ h }) => (
    <div className="house house--soon">
      <div className="house__img soon" aria-hidden="true">
        <span className="soon__year">2027</span>
        <span className="soon__mid">
          <span className="soon__word">{t('Em breve')}</span>
          {h.logo && <img className="soon__logo" src={h.logo} alt="" loading="lazy" />}
        </span>
        <span className="soon__tag">{t('Abril 2027')}</span>
      </div>
      <h3>{h.name}</h3>
      <p>{t(line(h))}</p>
      <small>{t(h.text)}</small>
    </div>
  );

  return (
    <section className="projects" id="restaurantes">
      <div className="head">
        <div><p className="label">{t('Restaurantes')}</p><h2 className="title">{t('Encontre a cozinha do Miguel')} <em>{t('em cada restaurante')}</em></h2></div>
        <p className="head__aside">{t('Escolha uma casa para conhecer o espaço, a história e os pratos.')}</p>
      </div>
      <div className="houses">
        {HOUSES.filter((h) => h.group === 'now').map((h) => <Card key={h.id} h={h} />)}
        {HOUSES.filter((h) => h.group === 'soon').map((h) => <Soon key={h.id} h={h} />)}
      </div>

      <div className="archive">
        <p className="label">{t('Casas anteriores')}</p>
        <div className="houses houses--old">
          {HOUSES.filter((h) => h.group === 'archive').map((h) => <Card key={h.id} h={h} />)}
        </div>
      </div>
    </section>
  );
}
