// Projetos e Eventos (Melody, reuniões de 10 dez 2026): os projetos contínuos que não são
// restaurantes, cada um com a sua página (#/id), e os eventos com as legendas que ela escreveu.
import { WINES, WINES_INTRO } from './wines.js';

const P = 'assets/img/projetos/';
const C = 'assets/img/casas/';
// [ficheiro, legenda, enquadramento na miniatura (opcional)]
const pics = (dir, list) => list.map(([f, cap, pos]) => ({ img: dir + f + '.jpg', cap, pos }));

export const PROJECTS = [
  {
    id: 'cantina', name: 'Projeto Cantina', line: 'Cantinas de empresa, desde 2022',
    text: 'Refeitórios de empresa pensados de outra forma. Não estão abertos ao público.',
    cover: P + 'cantina/cantina-worten.jpg', hero: P + 'cantina/cantina-worten.jpg',
    lead: 'Comida de cantina pode ser boa.',
    about: [
      'Em 2022 Miguel Castro e Silva criou com Pedro Sá a primeira cantina, uma forma diferente de fazer um refeitório de empresa. O modelo ganhou adeptos e foi levado a outras empresas.',
      'São cantinas privadas, só para quem lá trabalha, e por isso não estão abertas ao público.',
      'Em vez da linha de self-service, um atendimento próximo: propostas diárias variadas, pratos à carta, wraps, sandes e quiches, e um pequeno-almoço com panquecas, granola e bolos à fatia.'
    ],
    story: C + 'cantina-incomum/MCS_Cantina_002.jpg', // Cantina Sonae, Maia (Melody 21 dez)
    photos: [
      { img: P + 'cantina/cantina-worten.jpg', cap: 'Cantina Worten' },
      ...pics(C + 'cantina-incomum/', [['MCS_Cantina_002', 'Cantina Sonae, Maia'], ['MCS_Cantina_8', 'Cantina Worten'], ['MCS_Cantina_003', 'Copa da Cantina Worten']]),
      ...pics(C + 'cantina-incomum/', [['MCS_Cantina_001'], ['MCS_Cantina_005'], ['MCS_Cantina_006'], ['MCS_Cantina_007'], ['MCS_Cantina_004'], ['MCS_Cantina_009'], ['MCS_Cantina_1'], ['MCS_Cantina_3'], ['MCS_Cantina_008']])
    ]
  },
  {
    id: 'ventozelo', name: 'Quinta de Ventozelo', line: 'Douro, desde 2015',
    text: 'A cozinha e a horta de uma das maiores quintas do Douro, pensadas de raiz.',
    cover: C + 'cantina-ventozelo/Cantina_de_Ventozelo_06.jpg', hero: 'assets/img/hero-casas/ventozelo.webp',
    lead: 'O Douro numa quinta.',
    about: [
      'Miguel esteve no projeto da Quinta de Ventozelo desde o início. Com Jorge Dias, da Gran Cruz, pensou a cozinha, a cantina e a horta de uma das maiores e mais antigas quintas do Douro.',
      'Durante mais de um ano recolheu receituários do Douro e de Trás-os-Montes, em livros antigos e a falar com as pessoas. A cozinha é de proximidade: legumes, azeite e vinho da própria quinta, raças autóctones como a maronesa e o bísaro, e fornecedores vizinhos.',
      'Em 2021 o Ventozelo Hotel & Quinta ficou entre os três melhores Gourmet Getaway dos National Geographic Traveller Hotel Awards. Ao fim de sete anos, Miguel passou a cozinha a um chef parceiro, que continua o trabalho.'
    ],
    quote: 'Quem vai passar uns dias numa quinta tão rica como Ventozelo deve levar consigo um pouco da história gastronómica do Douro.',
    story: P + 'ventozelo/vz-quinta.jpg',
    link: 'https://www.hotel.quintadeventozelo.pt/m/hotel-overview.html', linkText: 'Visitar a quinta',
    photos: [
      ...pics(P + 'ventozelo/', [['vz-national-geographic', 'National Geographic Traveller Hotel Awards 2021'], ['vz-maos-buda', 'Mãos de Buda da quinta'], ['vz-pickles', 'Pickles feitos com os legumes da horta'], ['vz-alcatra', 'Alcatra barrosã com arroz de tomate'], ['vz-assado-vitela', 'Assado de vitela'], ['vz-cabrito', 'Cabrito com arroz de forno']]),
      ...pics(C + 'cantina-ventozelo/', [['Cantina_de_Ventozelo_01', 'Ensopada de bacalhau com grão e beringelada'], ['Cantina_de_Ventozelo_03'], ['Cantina_de_Ventozelo_10'], ['Cantina_de_Ventozelo_02'], ['Cantina_de_Ventozelo_04'], ['Cantina_de_Ventozelo_05'], ['Cantina_de_Ventozelo_07']])
    ]
  },
  {
    id: 'noster', name: 'NOSTERessencia', line: 'Marca própria, desde 2010',
    text: 'Uma gama de produtos criada pelo chef, que vai chegar ao take-away.',
    logo: 'assets/img/logos/noster.svg', logoLight: 'assets/img/logos/noster-branco.svg',
    lead: 'Uma marca com a assinatura do chef.',
    about: [
      'Em 2010 Miguel Castro e Silva criou e registou a marca NOSTERessencia, uma gama de produtos criada pelo chef.',
      'A marca vai agora crescer para o take-away: refeições cozinhadas e embaladas, para levar para casa.'
    ],
    photos: []
  },
  {
    id: 'vinho', name: 'Vinho', line: 'Lotes próprios, desde 2003',
    text: 'Lotes com a sua assinatura, no Douro, no Dão e em Portalegre.',
    cover: P + 'vinho/vinho-chef.jpg', hero: WINES_INTRO.img,
    lead: 'Lotes com a sua assinatura.',
    about: [
      'Desde 2003 Miguel Castro e Silva cria os seus próprios lotes de vinho, primeiro no Douro e depois também no Dão e em Portalegre.',
      'Em provas e jantares, junta os vinhos à cozinha portuguesa e à sua história.'
    ],
    quote: WINES_INTRO.quote,
    story: P + 'vinho/vinho-alijo.jpg', storyPos: '50% 18%', // a cara do Miguel e o rótulo da barrica
    wines: WINES,
    photos: pics(P + 'vinho/', [['vinho-chef', 'Miguel e o seu vinho'], ['vinho-prova-js1', 'Prova de vinhos no Simon Says Studio'], ['vinho-prova-js5', 'Prova de vinhos no Simon Says Studio']])
  },
  {
    id: 'tomate', name: 'Tomate Coração de Boi', line: 'Douro, 11 anos de festival',
    text: 'Miguel faz parte do júri do concurso desde a primeira edição.',
    cover: P + 'tcb/tcb-livro-capa.jpg', coverFit: 'contain', hero: P + 'tcb/tcb-celeste-pereira.jpg', heroPos: '45% 4%', heroLow: true, // Miguel e Celeste Pereira
    lead: 'A outra riqueza do Vale Mágico.',
    about: [
      // texto da Melody (email de dez 2026): o crédito é da Celeste Pereira
      'Miguel faz parte do júri desde a primeira edição e é apoiante do empenho de Celeste Pereira, uma das fundadoras, em dar continuidade ao evento.'
    ],
    story: P + 'tcb/tcb-livro-capa.jpg', storyFit: 'contain',
    testimony: {
      title: 'Uma festa de gentes do Douro',
      text: [
        'Lembro-me de, em 2015, na minha primeira ida à Quinta de Ventozelo, ter degustado em grande quantidade o tomate coração de boi, oriundo da pequena horta acarinhada pelo feitor da quinta. Foi um ano de qualidade incrível, aliás como nos vinhos.',
        'Quando, no ano seguinte, me desafiaram a participar como membro do júri no concurso, foi com entusiasmo que aceitei, e assim continua. Em 2019, tive o gosto de participar na organização da festa que todos os anos encerra o Concurso Tomate Coração de Boi do Douro, nesse ano, na Quinta de Ventozelo.',
        'Este encontro rapidamente passou a ser maior do que o propósito inicial de valorização deste produto de excelência. Vejo-o hoje também como um reunir das gentes do Douro, em convívio e partilha. Representa ainda um renascer das hortas, que tanta fama tinham num passado já distante.',
        'Por último, uma recomendação: não confundam a excelência deste produto produzido no Douro, na sua época, entre julho e setembro, com muitos que por aí estão à venda todo o ano.'
      ]
    },
    docs: [['Ler o testemunho no livro', 'assets/projetos/tcb-testemunho.pdf'], ['Ver as quatro receitas', 'assets/projetos/tcb-receitas.pdf']],
    photos: pics(P + 'tcb/', [['tcb-2026-chef', 'Tomate Coração de Boi 2026', '50% 8%'], ['tcb-2026-melody', 'No Tomate Coração de Boi 2026, com Melody Rae e clientes', '50% 30%'], ['tcb-2025-mesa', 'Os tomates a concurso, 2025'], ['tcb-2024-tomates', 'Os tomates a concurso, 2024'], ['tcb-chef-prato', 'Um prato do chef, no Douro'], ['tcb-celeste', 'Tomate coração de boi'], ['tcb-2018', 'Tomate Coração de Boi 2018'], ['tcb-2017-juri', 'No júri do concurso, 2017']])
  },
  {
    id: 'vista-alegre', name: 'Vista Alegre', line: 'Louça para restauração, 2006',
    text: 'A linha Gourmet, desenhada em parceria com a equipa de design da Vista Alegre.',
    cover: P + 'vista-alegre/vista-alegre-prato.jpg', // a montra inteira em cima, sem cortes (Melody 21 dez: ver o Miguel à esquerda e o prato à direita)
    heroFull: P + 'vista-alegre/vista-alegre-montra-full.jpg',
    lead: 'A linha Gourmet.',
    about: [
      'Em 2006 Miguel Castro e Silva desenhou com a equipa de design da Vista Alegre uma linha de louça para restauração, o Gourmet.',
      'Formas contemporâneas, pensadas para servir bem cada prato e para a apresentação da cozinha à mesa.'
    ],
    story: P + 'vista-alegre/vista-alegre-prato.jpg',
    photos: []
  }
];

// Eventos: as fotos da Melody com as legendas dela, o lançamento do livro do Club Portuense
// e o que antes estava em "Ideias Soltas".
const E = P + 'eventos/';
const I = C + 'ideias-soltas/';
export const EVENTS = [
  ...pics(E, [
    ['cport-lancamento-1', 'Lançamento do livro À Mesa do Club Portuense'],
    ['cport-lancamento-2', 'Lançamento de À Mesa do Club Portuense, com Jorge Dias'],
    ['ev-selo-de-mar-c', 'Encontro de Gerações, Selo de Mar no deCastro Gaia'],
    ['ev-almoco-setecentista', 'Um Almoço Setecentista, no deCastro Gaia'],
    ['ev-arrebita', 'No Arrebita, com Jorge Simões'],
    ['ev-rock-in-rio', 'Chefs Stage, no Rock in Rio'],
    ['ev-prova-gaia', 'Prova de vinhos no deCastro Gaia, com Jorge Dias e José Manuel Sousa Soares'],
    ['ev-pacheca', 'Evento na Quinta da Pacheca'],
    ['ev-seixo', 'Evento na Quinta do Seixo'],
    ['ev-ventozelo', 'Evento na Quinta de Ventozelo'],
    ['ev-ventozelo-melody', 'Evento na Quinta de Ventozelo, com Melody Rae', '50% 12%'],
    ['ev-jantar-ventozelo', 'Jantar especial na Quinta de Ventozelo'],
    ['ev-trofeu-portugal', 'Júri do Troféu Portugal'],
    ['ev-ferrugem', 'No Ferrugem, com Renato Cunha'],
    ['ev-casario-pb', 'No Casario']
  ]),
  // Jantar Essência: um prato por fotografia, em vez das duas montagens com três pratos cortados
  { img: C + 'decastro-gaia/gaia-2015-ourico.jpg', cap: 'Ouriço do mar e ovo, Jantar Essência' },
  { img: C + 'decastro-gaia/gaia-2015-bacalhau.jpg', cap: 'Bacalhau com mão de vitela, Jantar Essência' },
  { img: C + 'decastro-gaia/gaia-2015-risotto.jpg', cap: 'Risotto de cogumelos, Jantar Essência' },
  { img: 'assets/img/pratos/galeria/essencia-carne.jpg', cap: 'Jantar Essência' },
  { img: 'assets/img/pratos/galeria/essencia-sobremesa.jpg', cap: 'Jantar Essência' },
  ...pics(I, [
    ['MCS_Ideias_Soltas_10_A', 'Patanisca com enguia assada e mel, Última Ceia, Canal História'],
    ['MCS_Ideias_Soltas_10_B', 'Truta salmonada com laranja e funcho, Última Ceia, Canal História'],
    ['MCS_Ideias_Soltas_10_C', 'Codorniz recheada, Última Ceia, Canal História'],
    ['MCS_Ideias_Soltas_10_D', 'Sericaia com chutney de figo e noz, Última Ceia, Canal História'],
    ['MCS_Ideias_Soltas_11_A', 'Polvo com migas de broa, 10’ Fest - Açores'],
    ['MCS_Ideias_Soltas_11_B', 'Lombo açoriano, batata-doce e espinafres, 10’ Fest - Açores'],
    ['MCS_Ideias_Soltas_11_C', 'Pudim de mel de ananás com curcuma, 10’ Fest - Açores'],
    ['MCS_Ideias_Soltas_01', 'Rodovalho com arroz de lingueirão'],
    ['MCS_Ideias_Soltas_02', 'Lula recheada com toucinho alentejano'],
    ['MCS_Ideias_Soltas_03', 'Linguado e vieira com molho de alho-francês'],
    ['MCS_Ideias_Soltas_04', 'Bife do lombo com espinafres e queijo da serra'],
    ['MCS_Ideias_Soltas_05', 'Risotto de rúcula com berbigão'],
    ['MCS_Ideias_Soltas_06', 'Borrego em duas texturas com ensopado alentejano'],
    ['MCS_Ideias_Soltas_07', 'Mousse de chocolate com pralinê de avelã']
  ]),
  // sai dos pratos do deCastro Gaia: é um prato de eventos (Melody 21 dez)
  { img: C + 'decastro-gaia/gaia-2015-maca.jpg', cap: 'Maçã com sabayon' }
];

// O vídeo de eventos fica junto das fotos (Melody 21 dez); o "Cozinha no campo" continua na Galeria.
export const EVENT_FILMS = [
  { id: 'uLcBi9lGy9I', title: 'Showcooking no Peixe em Lisboa 2013', thumb: 'assets/img/videos/uLcBi9lGy9I.jpg' }
];
