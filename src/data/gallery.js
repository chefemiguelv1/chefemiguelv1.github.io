// Gallery (Melody, 21 dez 2026): only food, no people and no spaces, with every dish photo
// we have: signature dishes, the dishes of each restaurant, Ventozelo, the cantinas, the events and
// the "Flores & gallery" folder she sent. Each photo once: the Bull & Bear montages are out because
// their dishes are already here one by one, and so are the photos that repeat a Lumni dish.
import { HOUSES } from './houses.js';
import { EVENT_DISHES } from './projects.js';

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
  .flatMap((h) => h.dishes.map((d) => ({ img: d.img, title: d.name || h.name, place: d.name ? h.name : '' })))
  .filter((g) => !/bull-bear\//.test(g.img));

const VENTOZELO = [
  [PJ + 'ventozelo/vz-pickles.jpg', 'Pickles feitos com os legumes da horta'],
  [PJ + 'ventozelo/vz-alcatra.jpg', 'Alcatra barrosã com arroz de tomate'],
  [PJ + 'ventozelo/vz-assado-vitela.jpg', 'Assado de vitela'],
  [PJ + 'ventozelo/vz-cabrito.jpg', 'Cabrito com arroz de forno'],
  [C + 'cantina-ventozelo/Cantina_de_Ventozelo_01.jpg', 'Ensopada de bacalhau com grão e beringelada'],
  [A + 'pratos/galeria/ventozelo-peixe-forno.jpg', '']
].map(([img, name]) => ({ img, title: name || 'Quinta de Ventozelo', place: name ? 'Quinta de Ventozelo' : '' }));

// dishes from Melody's "Flores & gallery" folder and others that were not on the site; only the
// names that came with the photos are used
const G = A + 'pratos/galeria/';
const EXTRA = [
  [G + 'flores-arroz-negro.jpg', 'deCastro Flores'],
  [G + 'flores-milho-frito.jpg', 'deCastro Flores'],
  [G + 'bacalhau.jpg', 'Bacalhau'],
  [G + 'barbo.jpg', 'Barbo'],
  [G + 'favas.jpg', 'Favas'],
  [G + 'pato.jpg', 'Pato'],
  [G + 'ameijoas-feijao.jpg', 'Amêijoas com feijão-manteiga'],
  [G + 'pudim-peixe.jpg', 'Pudim de peixe'],
  [G + 'raia-frita.jpg', 'Raia frita'],
  [G + 'mercado-petiscos.jpg', ''],
  [G + 'mercado-arroz.jpg', ''],
  [G + 'mel.jpg', ''],
  [G + 'leite-creme-figos.jpg', 'Leite-creme com figos e pinhões', 'Casario'],
  [C + 'casario/Casario_robalo.jpg', 'Robalo', 'Casario'],
  [C + 'casario/Casario_vieira_acafrao.jpg', 'Vieira com açafrão', 'Casario'],
  [C + 'time-out-market/MerRib_13.jpg', 'Toucinho do céu', 'Time Out Market'],
  [C + 'time-out-market/Mercado_Ribeira_06.jpg', 'Bolo de chocolate sem farinha', 'Time Out Market'],
  // from the 2016 book, without the person
  // from the picture that was in the 2001 book by mistake: it is the cover photo of the 2007 one (Melody, 21 dez)
  [G + 'food-cogumelos.jpg', 'The Food & Cooking of Portugal'],
  [G + 'food-lulas.jpg', ''],
  [G + 'food-biscoitos.jpg', ''],
  [G + 'livro-raia.jpg', 'Na Cozinha de Miguel Castro e Silva', 'Fotografias de Jorge Simão'],
  [G + 'livro-enchido.jpg', 'Na Cozinha de Miguel Castro e Silva', 'Fotografias de Jorge Simão'],
  ...['001', '004', '005', '006', '007', '008', '009', '1', '3'].map((n) => [C + 'cantina-incomum/MCS_Cantina_' + n + '.jpg', 'Projeto Cantina'])
].map(([img, title, place]) => ({ img, title, place: place || '' }));

// the dishes of the events, with the name of the event
const FROM_EVENTS = EVENT_DISHES.flatMap((e) => e.dishes.map((d) => ({ img: d.img, title: d.cap || e.name, place: d.cap ? e.name : '' })));

// Melody (31 dez): dishes the gallery showed twice. These photos stay only on the restaurant pages.
const TWICE = [
  C + 'less/MCS_LESS_07.jpg',
  C + 'decastro-gaia/de_castro_bacalhau_bras.jpg',
  C + 'decastro-gaia/gaia-toucinho.jpg',
  C + 'time-out-market/tom-toucinho-ceu.jpg'
];
// Melody (31 dez): the sardines bigger than the rest, the wraps smaller (see wall.js)
const SIZE = { [S + 'sardinhas.jpg']: 'big', [C + 'cantina-incomum/MCS_Cantina_004.jpg']: 'small' };

const seen = new Set(TWICE);
export const GALLERY = [...SIGNATURE, ...HOUSE_DISHES, ...VENTOZELO, ...EXTRA, ...FROM_EVENTS]
  .filter((g) => !seen.has(g.img) && seen.add(g.img))
  .map((g) => ({ ...g, size: SIZE[g.img] }));

// Films. The biography (cut, without the photo at 1:20) plays from the site; the others are on
// YouTube. "Peixe em Lisboa" is with the event photos. The interview opens the Imprensa section.
export const FILMS = [
  { file: 'assets/video/biografia-v2.mp4', title: 'Biografia', thumb: 'assets/img/yt_bio.jpg' },
  { id: 'RU4MEFackg4', title: 'Robalo marinado com ervas frescas', thumb: 'assets/img/videos/RU4MEFackg4.jpg' },
  { id: '8MUEAVa2fOs', title: 'Bacalhau 80º', thumb: 'assets/img/videos/8MUEAVa2fOs.jpg' },
  { id: '89fNmKyPJpc', title: 'Ensopado de grão', thumb: 'assets/img/videos/89fNmKyPJpc.jpg' }
];
