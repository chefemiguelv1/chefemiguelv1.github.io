// Gallery: the signature dishes first, then dishes and spaces from the houses, plus the films.
// c: 'pratos' (Gastronomia), 'espacos' (Espaços) or 'chef' (only under Todos).
const C = 'assets/img/casas/';
const A = 'assets/img/';
const S = A + 'pratos/assinatura/';
const PJ = A + 'projetos/';

export const GALLERY = [
  { c: 'pratos', img: S + 'robalo-marinado.jpg', cap: 'Robalo marinado · Pratos de assinatura' },
  { c: 'pratos', img: S + 'arroz-robalo-ameijoas.jpg', cap: 'Arroz de robalo com amêijoas · Pratos de assinatura' },
  { c: 'pratos', img: S + 'bacalhau-migas-poejo.jpg', cap: 'Bacalhau assado com migas de poejo · Pratos de assinatura' },
  { c: 'pratos', img: S + 'filetes-sardinha.jpg', cap: 'Filetes de sardinha marinados · Pratos de assinatura' },
  { c: 'pratos', img: S + 'garoupa-uvas.jpg', cap: 'Garoupa com uvas e molho de peixe · Pratos de assinatura' },
  { c: 'pratos', img: S + 'risotto-rucula-berbigao.jpg', cap: 'Risotto de rúcula com berbigão · Pratos de assinatura' },
  { c: 'pratos', img: S + 'salada-lulas.jpg', cap: 'Salada tépida de lulas · Pratos de assinatura' },
  { c: 'pratos', img: S + 'sardinhas.jpg', cap: 'Sardinhas · Pratos de assinatura' },
  { c: 'pratos', img: S + 'tartaro-carapau.jpg', cap: 'Tártaro de carapau · Pratos de assinatura' },
  { c: 'pratos', img: S + 'terrina-polvo.jpg', cap: 'Terrina de polvo · Pratos de assinatura' },
  { c: 'espacos', img: C + 'casario/Casario_01.jpg', cap: 'Casario · Ribeira, Porto' },
  { c: 'pratos', img: C + 'casario/Casario_vieira_acafrao.jpg', cap: 'Vieira com açafrão · Casario' },
  { c: 'espacos', img: C + 'decastro-gaia/gaia-edificio-1.jpg', cap: 'deCastro Gaia · Vila Nova de Gaia' },
  { c: 'pratos', img: C + 'decastro-gaia/de_castro_arroz_marisco.jpg', cap: 'Arroz de marisco · deCastro Gaia' },
  { c: 'espacos', img: C + 'time-out-market/tom-balcao-2025.jpg', cap: 'Time Out Market · Lisboa' },
  { c: 'pratos', img: C + 'time-out-market/2025_MCS_Mercado_Bacalhau_bras_peq.jpg', cap: 'Bacalhau à Brás · Time Out Market' },
  { c: 'espacos', img: PJ + 'ventozelo/vz-quinta.jpg', cap: 'Quinta de Ventozelo · Douro' },
  { c: 'pratos', img: C + 'cantina-ventozelo/Cantina_Ventozelo_Almoco_Alcatra-Barosa-Arroz-Tomate.jpg', cap: 'Alcatra barrosã · Cantina de Ventozelo' },
  { c: 'chef', img: A + 'MCS_projetos-0x0.jpg', cap: 'Na cozinha' },
  { c: 'espacos', img: PJ + 'cantina/cantina-worten.jpg', cap: 'Projeto Cantina' },
  { c: 'pratos', img: C + 'lumni/lumni-eat-art.jpg', cap: 'Lumni' },
  { c: 'espacos', img: C + 'less/less-sala.jpg', cap: 'Less · Lisboa' },
  { c: 'pratos', img: C + 'casario/Casario_polvo_agriao.jpg', cap: 'Polvo com batata doce e agrião · Casario' },
  { c: 'espacos', img: C + 'cantina-ventozelo/Cantina_de_Ventozelo_05.jpg', cap: 'Cantina de Ventozelo · Douro' },
  { c: 'pratos', img: C + 'decastro-gaia/de_castro_camarao_alho.jpg', cap: 'Camarão com malagueta e alho · deCastro Gaia' },
  { c: 'espacos', img: C + 'decastro-gaia/gaia-edificio-2.jpg', cap: 'deCastro Gaia · Vila Nova de Gaia' },
  { c: 'pratos', img: C + 'largo/Largo_002.jpg', cap: 'Largo · Lisboa' },
  { c: 'espacos', img: C + 'largo/Largo_001.jpg', cap: 'Largo · Chiado, Lisboa' },
  { c: 'chef', img: A + 'MCS_imprensa-0x0.jpg', cap: 'Ao fogão' },
  { c: 'pratos', img: C + 'less/MCS_LESS_04.jpg', cap: 'Less · Lisboa' },
  { c: 'espacos', img: C + 'decastro-gaia/de_castro_espa_01.jpg', cap: 'Esplanada do deCastro Gaia' },
  { c: 'pratos', img: C + 'decastro-lisboa/deCastro_08.jpg', cap: 'deCastro · Lisboa' },
  { c: 'espacos', img: C + 'time-out-market/MerRib_10.jpg', cap: 'Time Out Market · Lisboa' },
  { c: 'pratos', img: C + 'ideias-soltas/MCS_Ideias_Soltas_05.jpg', cap: 'Ideias Soltas' },
  { c: 'espacos', img: A + 'restaurantes/bull-bear.jpg', cap: 'Bull & Bear · Porto' },
  { c: 'pratos', img: C + 'ideias-soltas/MCS_Ideias_Soltas_11_A.jpg', cap: 'Ideias Soltas' },
  { c: 'espacos', img: C + 'cantina-ventozelo/Cantina_de_Ventozelo_02.jpg', cap: 'Cantina de Ventozelo' },
  { c: 'pratos', img: C + 'ideias-soltas/MCS_Ideias_Soltas_06.jpg', cap: 'Ideias Soltas' },
  { c: 'chef', img: A + 'MCS_bio_003.jpg', cap: 'Miguel Castro e Silva' }
];

// Films (YouTube). The interview now opens the Imprensa section.
export const FILMS = [
  { id: 'OEja3sMxw6c', title: 'Biografia', thumb: 'assets/img/yt_bio.jpg' },
  { id: 'uLcBi9lGy9I', title: 'Peixe em Lisboa 2013', thumb: 'assets/img/videos/uLcBi9lGy9I.jpg' },
  { id: 'RU4MEFackg4', title: 'Robalo marinado com ervas frescas', thumb: 'assets/img/videos/RU4MEFackg4.jpg' },
  { id: '8MUEAVa2fOs', title: 'Bacalhau 80º', thumb: 'assets/img/videos/8MUEAVa2fOs.jpg' },
  { id: '89fNmKyPJpc', title: 'Ensopado de grão', thumb: 'assets/img/videos/89fNmKyPJpc.jpg' }
];
