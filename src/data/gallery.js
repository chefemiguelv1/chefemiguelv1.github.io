// Gallery (Melody, 21 dez 2026): only food, no people and no spaces, with every dish photo
// on the site: the signature dishes, the dishes of each restaurant, Ventozelo and the event dishes.
import { HOUSES } from './houses.js';
import { EVENTS } from './projects.js';

const A = 'assets/img/';
const S = A + 'pratos/assinatura/';
const PJ = A + 'projetos/';
const C = A + 'casas/';

const SIGNATURE = [
  ['robalo-marinado', 'Robalo marinado'],
  ['arroz-robalo-ameijoas', 'Arroz de robalo com amêijoas'],
  ['bacalhau-migas-poejo', 'Bacalhau assado com migas de poejo'],
  ['filetes-sardinha', 'Filetes de sardinha marinados'],
  ['garoupa-uvas', 'Garoupa com uvas e molho de peixe'],
  ['risotto-rucula-berbigao', 'Risotto de rúcula com berbigão'],
  ['salada-lulas', 'Salada tépida de lulas'],
  ['sardinhas', 'Sardinhas'],
  ['tartaro-carapau', 'Tártaro de carapau'],
  ['terrina-polvo', 'Terrina de polvo']
].map(([f, name]) => ({ img: S + f + '.jpg', title: name, place: 'Pratos de assinatura' }));

// the restaurants open today first, then the former houses
const ORDER = ['now', 'archive', 'out'];
const HOUSE_DISHES = HOUSES
  .filter((h) => ORDER.includes(h.group))
  .sort((a, b) => ORDER.indexOf(a.group) - ORDER.indexOf(b.group))
  .flatMap((h) => h.dishes.map((d) => ({ img: d.img, title: d.name || h.name, place: d.name ? h.name : '' })));

const VENTOZELO = [
  [PJ + 'ventozelo/vz-pickles.jpg', 'Pickles feitos com os legumes da horta'],
  [PJ + 'ventozelo/vz-alcatra.jpg', 'Alcatra barrosã com arroz de tomate'],
  [PJ + 'ventozelo/vz-assado-vitela.jpg', 'Assado de vitela'],
  [PJ + 'ventozelo/vz-cabrito.jpg', 'Cabrito com arroz de forno'],
  [C + 'cantina-ventozelo/Cantina_de_Ventozelo_01.jpg', 'Ensopada de bacalhau com grão e beringelada'],
  [C + 'cantina-ventozelo/Cantina_Ventozelo_Almoco_Alcatra-Barosa-Arroz-Tomate.jpg', 'Alcatra barrosã']
].map(([img, name]) => ({ img, title: name, place: 'Quinta de Ventozelo' }));

// event dishes: the Ideias Soltas photos and the dishes moved from the restaurants
const EVENT_DISHES = EVENTS
  .filter((e) => /ideias-soltas\/MCS_Ideias_Soltas_(0[1-7]|1[01]_)|gaia-2015-maca/.test(e.img))
  .map((e) => ({ img: e.img, title: e.cap, place: '' }));

const seen = new Set();
export const GALLERY = [...SIGNATURE, ...HOUSE_DISHES, ...VENTOZELO, ...EVENT_DISHES]
  .filter((g) => !seen.has(g.img) && seen.add(g.img));

// Films. The biography (cut, without the photo at 1:20) plays from the site; the others are on
// YouTube. "Peixe em Lisboa" is with the event photos. The interview opens the Imprensa section.
export const FILMS = [
  { file: 'assets/video/biografia-v2.mp4', title: 'Biografia', thumb: 'assets/img/yt_bio.jpg' },
  { id: 'RU4MEFackg4', title: 'Robalo marinado com ervas frescas', thumb: 'assets/img/videos/RU4MEFackg4.jpg' },
  { id: '8MUEAVa2fOs', title: 'Bacalhau 80º', thumb: 'assets/img/videos/8MUEAVa2fOs.jpg' },
  { id: '89fNmKyPJpc', title: 'Ensopado de grão', thumb: 'assets/img/videos/89fNmKyPJpc.jpg' }
];
