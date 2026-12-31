// Restaurants and projects, with the dishes that were born in each one.
// Photos and dish names come from miguelcastrosilva.com (media library and the
// restaurant pages). Addresses and phones are the ones on that site, to confirm.

const C = 'assets/img/casas/';

// Each dish: [file, name, more]. "more" is SWEET for a dessert (desserts close every list: Melody,
// 31 dez) or { pos } to frame the round picture.
const SWEET = { sweet: true };
function dishes(dir, list) {
  return list.map(([file, name, more]) => ({ img: C + dir + '/' + file + '.jpg', name: name || '', ...more }));
}

export const HOUSES = [
  {
    id: 'casario', group: 'now', name: 'Casario', place: 'Ribeira, Porto', logo: 'assets/img/logos/casario-preto.png',
    text: 'Desde 2018, a quatro mãos com José Guedes.',
    cover: 'assets/img/restaurantes/casario-rio.jpg', // fotos atualizadas da Melody (email de dez 2026)
    link: 'https://www.grancruzhouse.pt/restaurant',
    hero: 'assets/img/hero-casas/casario-rio.jpg', heroPos: '32% 50%',
    info: 'Praça da Ribeira, Viela do Buraco 19, Porto · +351 227 662 270',
    // dez 2026: pratos de 2022 a 2025 da pasta da Melody primeiro
    dishes: dishes('casario', [
      ['cas-2025-vieiras', 'Vieiras, arroz de limão e açafrão, ovas'],
      ['cas-2025-robalo', 'Robalo com laranja, funcho e cuscuz'],
      ['cas-2025-cavala', 'Cavala com citrinos'],
      ['cas-2025-pudim-peixe', 'Pudim de peixe com fricassé de acelga'],
      ['cas-2022-bacalhau', 'Bacalhau à Gomes de Sá'],
      ['cas-2022-lirio', 'Lírio curado'],
      ['cas-2022-lollipop', 'Lollipop de lula e camarão'],
      ['cas-2023-beterraba', 'Beterraba'],
      ['cas-polvo', 'Polvo'],
      ['Casario_polvo_agriao', 'Polvo com batata doce e agrião'],
      ['Casario_rodovalho', 'Rodovalho com arroz de algas'],
      ['Casario_terrina_sapateira', 'Terrina de sapateira e maçã verde'],
      ['Casario_novilho', 'Novilho com molho à marrar e gratinado de batata'],
      ['Casario_04', 'Vitela barrosã com ensopado de grão e trompetas'],
      // Melody 31 dez: das duas montagens de três pratos saíram o lollipop e o bacalhau; cada prato tem agora a sua foto
      ['cas-pure-trufado', 'Puré de batata trufado com gema, espargo e queijo dos Açores', { pos: '50% 40%' }],
      ['cas-carpaccio', 'Carpaccio de novilho'],
      ['cas-barriga-bisaro', 'Barriga de porco bísaro, couve', { pos: '50% 90%' }],
      ['cas-novilho-legumes', 'Novilho, legumes assados e molho de vinho'],
      ['Casario_06_prato', 'Robalo & Lagostim com arroz de açafrão e limão'],
      ['Casario_leite_creme', 'Leite-creme de anis e laranja, amêndoa e figo', SWEET],
      ['Casario_tartelete_choco', 'Tartelete de chocolate com frutos tropicais', SWEET],
      ['Casario_09', 'Pudim Abade de Priscos · Mil-folhas de maçã assada com creme mascarpone · Mousse de chocolate', SWEET],
      ['cas-panqueca', 'Panqueca com maçã caramelizada', SWEET] // a última de todas (Melody, resposta de 31 dez)
    ])
  },
  {
    id: 'gaia', group: 'now', name: 'deCastro Gaia', place: 'Vila Nova de Gaia', logo: 'assets/img/logos/decastro-preto.svg',
    text: 'No Espaço Porto Cruz, desde 2012.',
    cover: 'assets/img/restaurantes/decastro-gaia-2026.jpg',
    link: 'https://www.espacoportocruz.pt/espaco/restaurante-decastro-gaia',
    hero: 'assets/img/hero-casas/gaia-2026.jpg',
    info: 'Espaço Porto Cruz, Vila Nova de Gaia · +351 910 553 559',
    // dez 2026: pratos da pasta da Melody primeiro. Os três de 2015 são do Jantar Essência: estão nos Eventos (Melody 31 dez)
    dishes: dishes('decastro-gaia', [
      ['gaia-2026-arroz-camarao', 'Arroz de camarão e açafrão'],
      ['gaia-costela', 'Costela mendinha com milhos e couve'],
      ['gaia-lula', 'Lula'],
      ['de_castro_arroz_marisco', 'Arroz de marisco'],
      ['de_castro_camarao_alho', 'Camarão com malagueta e alho'],
      ['de_castro_bacalhau_bras', 'Bacalhau à Brás'],
      ['de_castro_dourada', 'Filetes de dourada sobre escabeche ligeiro'],
      ['de_castro_raia', 'Raia de alhada e esmagada de batata doce'],
      ['de_castro_bisaro_arroz_cog', 'Porco bísaro com arroz cremoso de cogumelos'],
      ['de_castro_feijao_tripas', 'Feijão com tripas'],
      ['de_castro_morcela', 'Morcela da Beira com maçã'],
      ['de_castro_franguinho', 'Franguinho recheado com sabores portugueses'],
      ['de_castro_entrecote', 'Entrecôte à portuguesa com presunto'],
      ['de_castro_rosbife', 'Rosbife, frutos frescos'],
      ['de_castro_espagos_presunto', 'Espargo verde, presunto e gorgonzola'],
      ['de_castro_cog_ovo', 'Cogumelos com ovo escalfado e tosta'],
      ['de_castro_pudim_alho_frances', 'Pudim de alho-francês e pão, molho de manteiga'],
      ['deCastro_Gaia_03'], ['deCastro_Gaia_12'], ['deCastro_Gaia_13'], ['deCastro_Gaia_14'],
      ['gaia-pudim-mel', 'Pudim de mel, requeijão e compota de abóbora', SWEET],
      ['gaia-gratinado-maca', 'Gratinado de maçã com molho de baunilha', SWEET],
      ['gaia-tarte-tatin', 'Tarte tatin de figo', SWEET],
      ['gaia-toucinho', 'Toucinho do céu', SWEET],
      ['de_castro_tarte_queijo', 'Tarte de queijo no forno, conserva de fruta', SWEET],
      ['de_castro_leite_creme', 'Leite-creme “Gran Cruz” queimado com sorvete de tangerina', SWEET],
      ['de_castro_bolo_choco', 'Bolo de chocolate sem farinha, pralinê de avelã', SWEET]
    ])
  },
  {
    id: 'tom', group: 'now', name: 'Time Out Market', place: 'Lisboa',
    text: 'Ao balcão, no Mercado da Ribeira, desde 2014.',
    // dez 2026: o balcão mudou; foto "Updated TimeOut" da Melody. Pratos dela primeiro.
    cover: 'assets/img/restaurantes/time-out-market-2025.jpg',
    link: 'https://www.timeoutmarket.com/lisboa/',
    hero: 'assets/img/hero-casas/tom-2025.jpg',
    info: 'Mercado da Ribeira, loja 10, Av. 24 de Julho 49, Lisboa',
    dishes: dishes('time-out-market', [
      ['tom-2025-bacalhau-bras', 'Bacalhau à Brás, o clássico'],
      ['tom-2025-arroz-cachaco', 'Arroz de enchidos e cogumelos com cachaço de porco'],
      ['tom-2025-caldo-verde', 'Caldo verde'],
      ['tom-francesinha', 'Francesinha'],
      ['tom-lulinhas-fritas', 'Lulinhas fritas'],
      ['tom-perna-frango', 'Perna de frango assada'],
      ['tom-tartaro-atum', 'Tártaro de atum'],
      ['tom-iscas-bacalhau', 'Iscas de bacalhau com milhos de tomate'],
      ['MCS_Mercado_TO_2025_03_lombo_bacalhau', 'Lombo de bacalhau fresco com feijoca'],
      ['MCS_Mercado_TO_2025_01_lula', 'Lula grelhada e arroz negro, molho de manteiga'],
      ['MCS_Mercado_TO_2025_04_vitela', 'Vitela em vinho tinto com puré de batata trufado'],
      ['MCS_Mercado_TO_2025_07_burger', 'Hambúrguer em pão de Mafra, chèvre, mostarda e mel'],
      ['MCS_Mercado_TO_2025_08_asa_frango', 'Coxa e asa de frango assada com batata frita'],
      ['Mercado_Ribeira_02', 'Francesinha de carnes assadas e paio de porco alentejano'],
      ['Mercado_Ribeira_03', 'Camarão e lulas salteadas com arroz de manjericão'],
      ['MerRib_17', 'Lulas recheadas com arroz de limão e guisado de alho-francês'],
      ['MerRib_19', 'Sandes de porco com queijo de São Miguel'],
      ['MerRib_15', 'Cachaço de porco com arroz cremoso de enchidos'],
      ['MerRib_16', 'Lombelo de vitela em vinho tinto com puré de batata trufado'],
      ['MerRib_18', 'Coxa de pato no forno com feijão branco'],
      ['Mercado_Ribeira_05', 'Costela mendinha de vitela maronesa com arroz de forno'],
      ['Mercado_Ribeira_04', 'Lascas de bacalhau com batata-doce e espinafre'],
      ['tom-toucinho-ceu', 'Toucinho do céu', SWEET],
      ['MerRib_12', 'Bolo de chocolate sem farinha', SWEET]
    ])
  },
  {
    // Madeira: ainda sem página, só a caixa "Em breve" com o desenho do edifício (Melody, dez 2026)
    id: 'funchal', group: 'soon', name: 'deCastro Funchal', place: 'Funchal, Madeira', logo: 'assets/img/logos/decastro-curto.svg',
    cover: 'assets/img/restaurantes/funchal-desenho.jpg',
    text: 'Abertura prevista para abril de 2027, com a Justino’s Madeira Wine Company.',
    dishes: []
  },
  {
    id: 'bullbear', group: 'archive', name: 'Bull & Bear', place: 'Porto', years: '1997 a 2008',
    text: 'Garfo de Ouro, três Sóis Repsol e um dos 25 melhores da Europa para o Financial Times.',
    cover: 'assets/img/restaurantes/bull-bear.jpg',
    dishes: dishes('bull-bear', [
      ['BB_002', 'Filetes de sardinha marinados · Salada tépida de lulas · Tártaro de carapau'],
      ['BB_003', 'Arroz de robalo e amêijoas · Terrina de polvo · Robalo marinado'],
      ['BB_004', 'Risotto de rúcula e berbigão · Bacalhau assado e migas de poejo · Garoupa com uvas'],
      ['BB_005_pratos', 'Pudim, mel, requeijão e compota de abóbora · Gratinado de maçã com molho de baunilha', SWEET]
    ])
  },
  {
    id: 'largo', group: 'archive', name: 'Largo', place: 'Chiado, Lisboa', years: '2010 a 2015',
    text: 'Nos antigos claustros do Convento da Igreja dos Mártires.',
    cover: C + 'largo/Largo_001.jpg',
    dishes: dishes('largo', [
      ['Largo_002', 'Vieiras, ovas de avruga e endívias'],
      ['Largo_003', 'Linguado e vieira sobre alho-francês e espargos'],
      ['Largo_004', 'Robalo e berbigão'],
      ['Largo_005', 'Pescada crostada sobre rúcula'],
      ['Largo_006', 'Risotto de bacalhau'],
      ['Largo_007', 'Risotto de cepes e morilles'],
      ['Largo_008', 'Magret e risotto de espargos verdes'],
      ['Largo_009_mousse', 'Mousse de chocolate', SWEET]
    ])
  },
  {
    id: 'less', group: 'archive', name: 'Less', place: 'Príncipe Real, Lisboa', years: '2015 a 2019',
    text: 'Fine dining descontraído, no palacete da Embaixada.',
    cover: C + 'less/less-sala.jpg',
    dishes: dishes('less', [
      ['less-cevada-camarao', 'Cevada com camarão'],
      ['less-gyoza', 'Gyoza de bochecha'],
      ['less-pr-13'], ['less-pr-23'],
      ['MCS_LESS_01', 'Lula recheada com arroz de limão'],
      ['MCS_LESS_07', 'Lollipop de lula e camarão'],
      ['MCS_LESS_03', 'Puré de batata doce com cavala fumada'],
      ['MCS_LESS_04', 'Tártaro de robalo com pesto de beterraba e noz'],
      ['MCS_LESS_05', 'Arroz de açafroa e limão com vieira e ovas avruga'],
      ['MCS_LESS_06', 'Lulas salteadas'],
      ['MCS_LESS_08', 'Marquise de chocolate · Mousse de chocolate', SWEET],
      ['MCS_LESS_02', 'Mil-folhas de maçã assada com creme mascarpone', SWEET]
    ])
  },
  {
    // Lumni (2017, CV). Só pratos: a Melody não tem fotos do espaço (R2 3:52).
    id: 'lumni', group: 'archive', name: 'Lumni', place: '', years: '2017',
    text: 'Restaurante aberto em 2017.',
    noStory: true, // Melody 21 dez: sai a última coluna (prato com o texto)
    cover: C + 'lumni/lumni-vieiras.jpg',
    dishes: [
      ...dishes('lumni', [
        ['lumni-vieiras', 'Vieiras com açafrão'],
        ['lumni-linguado-carabineiro', 'Linguado com carabineiro'],
        ['lumni-linguado-vieira', 'Linguado e vieira com molho de alho-francês'],
        ['lumni-bacalhau', 'Bacalhau com mão de vitela'],
        ['lumni-tartaro', 'Tártaro de tomate coração-de-boi'],
        ['lumni-xerem', 'Xerém de berbigão']
      ]),
      // Melody 31 dez: seis pratos que estavam nos Eventos e são do Lumni. O sexto, o linguado e vieira,
      // é a mesma fotografia que já estava aqui em cima e ficou com o nome completo.
      ...dishes('ideias-soltas', [
        ['MCS_Ideias_Soltas_01', 'Rodovalho com arroz de lingueirão'],
        ['MCS_Ideias_Soltas_02', 'Lula recheada com toucinho alentejano'],
        ['MCS_Ideias_Soltas_04', 'Bife do lombo com espinafres e queijo da serra'],
        ['MCS_Ideias_Soltas_05', 'Risotto de rúcula com berbigão'],
        ['MCS_Ideias_Soltas_06', 'Borrego em duas texturas com ensopado alentejano']
      ]),
      ...dishes('lumni', [['lumni-eat-art'], ['lumni-mousse', 'Mousse de chocolate a 0 ºC', SWEET]])
    ]
  },
  {
    // dez 2026: sai das casas anteriores (já está no Percurso). A página #/decastro continua a abrir.
    id: 'decastro', group: 'out', name: 'deCastro', place: 'Lisboa', logo: 'assets/img/logos/decastro-sem-gaia-preto.svg', years: '2009 a 2014',
    text: 'A cultura da mesa portuguesa, dos petiscos às sobremesas.',
    cover: C + 'decastro-lisboa/deCastro_03.jpg',
    dishes: dishes('decastro-lisboa', [
      ['deCastro_05', 'Ervilhas guisadas com ovo de codorniz'],
      ['deCastro_02', 'Trouxa de espinafres e alheira · Empada de pato com trompetas · Creme de coentros'],
      ['deCastro_03', 'Lascas de bacalhau'],
      ['deCastro_04', 'Filetes de polvo com açorda de tomate'],
      ['deCastro_10', 'Sopa de cação'],
      ['deCastro_12', 'Raia de alhada'],
      ['deCastro_11', 'Pernil de borrego com ensopado de grão'],
      ['deCastro_01', 'Pica-pau de vitela'],
      ['deCastro_07', 'Toucinho do céu', SWEET],
      ['deCastro_08', 'Tartelete de chocolate branco com framboesas', SWEET],
      ['deCastro_09', 'Pão de ló com compota de limão', SWEET]
    ])
  }
];
