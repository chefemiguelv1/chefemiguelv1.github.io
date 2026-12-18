// Texts follow the biography and pages of miguelcastrosilva.com, to be reviewed with Miguel.
const A = 'assets/img/';
const P = 'assets/imprensa/';
const q = (s) => 'https://www.google.com/search?q=' + encodeURIComponent(s);

// Percurso: cronologia do CV novo (MCS_Bio_e_Percurso_v4, dez 2026), várias atividades por ano.
// Imagens por ano segundo o email da Melody de 9 dez; os anos sem imagem ficam só com texto.
const PJ = A + 'projetos/';
export const TIMELINE = [
  { y: '1992', t: 'Quinta do Vales', where: 'Maia', items: ['Abre a Quinta do Vales, na Maia, o seu primeiro restaurante.'] },
  { y: '1994', t: 'Restaurante do Miguel', where: 'Foz do Porto', items: ['Abre o Restaurante do Miguel, na Foz, um dos 12 melhores do país para a revista Exame.'] },
  { y: '1997', t: 'Bull & Bear', where: 'Porto', items: ['Abre o Bull & Bear na Bolsa do Porto: 3 Sóis Repsol, Garfo de Ouro do Expresso e Centurião Amex.', 'Restaurante e Café-Concerto do Rivoli, até 2002.'], img: A + 'restaurantes/bull-bear.jpg' },
  { y: '2001', t: 'Cozinheiro do Ano', where: 'Porto · Paris', items: ['Cozinheiro do Ano 2000 pela Academia Portuguesa de Gastronomia.', 'Publica Uma Cozinha de Aromas.', 'Professor convidado na Grégoire Ferrandi, em Paris.'], img: A + 'Livro_uma_cozinha_de_aromas_capa-1.jpg', fit: true },
  { y: '2003', t: 'Sous vide e vinho', where: 'Porto · Douro', items: ['Organiza um curso de sous vide com Bruno Goussault (CREA, Paris). Desde então dá o mesmo curso a chefs, formadores e à indústria alimentar em Portugal.', 'Começa a fazer os seus lotes de vinho, primeiro no Douro e depois também no Dão e em Portalegre.'], img: PJ + 'vinho/vinho-chef.jpg' },
  { y: '2004', t: 'Financial Times', where: 'Bull & Bear', items: ['O Bull & Bear fica entre os 25 melhores restaurantes da Europa para o Financial Times.', 'Entra no International Who’s Who of Chefs.'] },
  { y: '2005', t: 'Xangai', where: 'China · Porto · Londres', items: ['Jantar oficial da Presidência da República em Xangai.', '1.º lugar entre os 10 chefs de referência, para o 24 Horas.', 'Consultor da Fundação de Serralves, até 2007, e do Tugga, em Londres.', 'Colabora na remodelação da Quinta da Romaneira.'] },
  { y: '2006', t: 'Vista Alegre', where: 'Louça para restauração', items: ['Linha de louça para restauração com a Vista Alegre.', 'Começa a desenvolver refeições em vácuo a baixa temperatura.'], img: PJ + 'vista-alegre/vista-alegre-prato.jpg' },
  { y: '2007', t: 'Larousse e bbGourmet', where: 'Porto · Londres', items: ['Publica The Food & Cooking of Portugal (Anness).', 'Três receitas no Larousse Gastronomique.', 'Abre o bbGourmet, na antiga Confeitaria Maiorca.', 'Professor convidado na Faculdade de Economia do Porto, até 2009.'], img: A + 'Livro_The_Food_and_cooking_Portugal_CAPA.jpg', fit: true },
  { y: '2009', t: 'deCastro', where: 'Lisboa', items: ['Sai do Bull & Bear e do bbGourmet.', 'Abre o deCastro Elias, em Lisboa.', 'Registo europeu da marca deCastro.'], img: A + 'logos/decastro-sem-gaia-preto.svg', logo: true },
  { y: '2010', t: 'Largo e NOSTERessencia', where: 'Chiado, Lisboa', items: ['Abre o LARGO, no Chiado, até 2015.', 'Série Chefs, na RTP 1.', 'Cria a marca NOSTERessencia, uma gama de produtos criada por chef.'], img: A + 'logos/noster.svg', logo: true },
  { y: '2011', t: 'Continente', where: 'Sonae MC', items: ['Consultoria alimentar ao Continente (Sonae MC).', 'Cavaleiro da Confraria do Vinho do Porto.'] },
  { y: '2012', t: 'deCastro Gaia', where: 'Vila Nova de Gaia', items: ['Abre o deCastro Gaia, no Espaço Porto Cruz.'], img: A + 'casas/decastro-gaia/gaia-edificio-1.jpg' },
  { y: '2013', t: 'deCastro Flores', where: 'Lisboa', items: ['Abre o deCastro na Praça das Flores.', 'Consultor do Itaú na área hospitalar.'], img: A + 'percurso/flores-desenho-3.jpg' },
  { y: '2014', t: 'Time Out Market', where: 'Lisboa', items: ['Abre o seu espaço no Mercado Time Out, em Lisboa.'], img: A + 'restaurantes/time-out-market-2025.jpg' },
  { y: '2015', t: 'Less e Ventozelo', where: 'Lisboa · Douro', items: ['Abre o LESS, no Príncipe Real.', 'Começa a colaborar com a Quinta de Ventozelo, distinguida em 2021 pela National Geographic pela cozinha de proximidade e sustentável.'], img: A + 'casas/less/less-sala.jpg' },
  { y: '2016', t: 'Na Cozinha de Miguel Castro e Silva', where: 'Livro · Lisboa', items: ['Publica Na Cozinha de Miguel Castro e Silva.', 'Colaboração com a Fundação Calouste Gulbenkian, até 2019.'], img: A + 'Livro_Na_cozinha_de_MCS_CAPA.jpg', fit: true },
  { y: '2017', t: 'Lumni', where: 'Prémio David Lopes Ramos', items: ['Prémio de carreira David Lopes Ramos, da Revista de Vinhos.', 'Abre o restaurante Lumni.'] },
  { y: '2018', t: 'Casario', where: 'Ribeira, Porto', items: ['Abre o restaurante Casario, no Porto, a quatro mãos com o chef José Guedes.'], img: A + 'restaurantes/casario.webp' },
  { y: '2021', t: 'Prémio Cutipol', where: 'Mesa Marcada · National Geographic', items: ['Prémio Especial Cutipol da Mesa Marcada, votado por um painel de 22 chefs.', 'A Quinta de Ventozelo é distinguida pela National Geographic Traveller.'], img: PJ + 'ventozelo/vz-national-geographic.jpg', fit: true },
  { y: '2022', t: 'Cantina Incomum', where: 'Com Pedro Sá', items: ['Cria com Pedro Sá a Cantina Incomum, uma forma diferente de fazer um refeitório de empresa. O modelo ganha adeptos e tem sido replicado.'], img: PJ + 'cantina/cantina-worten.jpg' },
  { y: '2026', t: 'À Mesa do Club Portuense', where: 'Livro · Porto', items: ['Curador do livro À Mesa do Club Portuense, sobre a cozinha burguesa do Porto.'], img: A + 'livros/club-portuense-capa.jpg', fit: true },
  { y: '2027', t: 'deCastro Funchal', where: 'Madeira', items: ['Abertura prevista em abril do deCastro Funchal, com a Justino’s Madeira Wine Company.'] }
];

// Each book opens a preview (cover, jacket and pages); "Onde encontrar" searches for it on Google.
const L = A + 'livros/';
export const BOOKS = [
  { id: 'l-aromas', title: 'Uma Cozinha de Aromas', year: '2001', img: A + 'Livro_uma_cozinha_de_aromas_capa-1.jpg', note: 'Com José Nogueira Gil. Editora Civilização. Esgotado.', buy: q('Uma Cozinha de Aromas Miguel Castro e Silva livro'),
    preview: [
      { img: A + 'Livro_uma_cozinha_de_aromas_capa-1.jpg', title: 'Uma Cozinha de Aromas', place: '2001' },
      { img: L + 'aromas-1.jpg', title: 'Uma Cozinha de Aromas', place: 'Abertura' },
      { img: L + 'aromas-3.jpg', title: 'Uma Cozinha de Aromas', place: 'Receitas' },
      { img: L + 'aromas-2.jpg', title: 'Uma Cozinha de Aromas', place: 'Páginas interiores' }
    ] },
  { id: 'l-food', title: 'The Food & Cooking of Portugal', year: '2007', img: A + 'Livro_The_Food_and_cooking_Portugal_CAPA.jpg', note: '65 receitas de norte a sul. Lorenz Books, Londres.', buy: q('Recipes from My Portuguese Kitchen Miguel Castro e Silva 9781908991072'),
    preview: [
      { img: A + 'Livro_The_Food_and_cooking_Portugal_CAPA.jpg', title: 'The Food & Cooking of Portugal', place: '2007' },
      { img: L + 'food-1.jpg', title: 'The Food & Cooking of Portugal', place: 'Capa e contracapa' },
      { img: L + 'food-capa-completa.jpg', title: 'The Food & Cooking of Portugal', place: 'Sobrecapa completa' }
    ] },
  { id: 'l-cozinha', title: 'Na Cozinha de Miguel Castro e Silva', year: '2016', img: A + 'Livro_Na_cozinha_de_MCS_CAPA.jpg', note: 'Com Augusto Freitas de Sousa. Fotografias de Jorge Simão.', buy: q('Na Cozinha de Miguel Castro e Silva Lua de Papel livro'),
    preview: [
      { img: A + 'Livro_Na_cozinha_de_MCS_CAPA.jpg', title: 'Na Cozinha de Miguel Castro e Silva', place: '2016' },
      { img: L + 'cozinha-1.jpg', title: 'Na Cozinha de Miguel Castro e Silva', place: 'Fotografias de Jorge Simão' },
      { img: L + 'cozinha-2.jpg', title: 'Na Cozinha de Miguel Castro e Silva', place: 'Fotografias de Jorge Simão' },
      { img: L + 'cozinha-capa-completa.jpg', title: 'Na Cozinha de Miguel Castro e Silva', place: 'Capa completa' },
      { img: L + 'cozinha-mesa-marcada.jpg', title: 'O lançamento na Mesa Marcada', place: '2016' }
    ] },
  // Club Portuense: não está à venda (edição para os sócios); a pesquisa mostra o que há sobre ele.
  { id: 'l-club', title: 'À Mesa do Club Portuense', year: '2026', img: L + 'club-portuense-capa.jpg', note: 'Curador. A cozinha burguesa do Porto, numa edição para os sócios do Club Portuense.', buy: q('À Mesa do Club Portuense livro Miguel Castro e Silva'),
    preview: [
      { img: L + 'club-portuense-capa.jpg', title: 'À Mesa do Club Portuense', place: '2026' },
      { img: A + 'projetos/eventos/cport-lancamento-1.jpg', title: 'Lançamento do livro', place: 'Club Portuense' },
      { img: A + 'projetos/eventos/cport-lancamento-2.jpg', title: 'Lançamento do livro, com Jorge Dias', place: 'Club Portuense' }
    ] }
];

// Each award shows a picture beside it: the logo of who gave it (logo), or a photo
// or certificate that opens in the lightbox (img; photo: true crops it to fill the square).
const PR = A + 'premios/';
export const AWARDS = [
  { y: '2001', t: 'Cozinheiro do Ano 2000', s: 'Academia Portuguesa de Gastronomia', img: A + 'hero_retrato_pb.jpg', photo: true },
  { y: '2003', t: 'Garfo de Ouro', s: 'Expresso · Bull & Bear', logo: PR + 'expresso.jpg' },
  { y: '2004', t: 'Três Sóis Repsol', s: 'Bull & Bear', logo: PR + 'repsol.jpg' },
  { y: '2004', t: '25 melhores restaurantes da Europa', s: 'Financial Times · Bull & Bear', logo: PR + 'ft.jpg' },
  { y: '2004', t: 'Entra no International Who’s Who of Chefs', s: 'International Who’s Who of Chefs', img: A + 'BB_1280_01.jpg', photo: true },
  { y: '2005', t: '1.º lugar entre os 10 chefs de referência em Portugal', s: '24 Horas', img: A + 'hero_miguel_frigideira.jpg', photo: true },
  { y: '2011', t: 'Cavaleiro da Confraria do Vinho do Porto', s: 'Confraria do Vinho do Porto', logo: PR + 'confraria.jpg' },
  { y: '2017', t: 'Prémio de gastronomia David Lopes Ramos', s: 'Revista de Vinhos', logo: PR + 'revista-vinhos.jpg' },
  { y: '2021', t: 'Top 3 Gourmet Getaway, Quinta de Ventozelo', s: 'National Geographic Traveller Hotel Awards', img: A + 'projetos/ventozelo/vz-national-geographic.jpg' },
  { y: '2021', t: 'Prémio Especial Cutipol', s: 'Mesa Marcada', logo: PR + 'cutipol.jpg' },
  { y: '2023 a 2025', t: 'Estatuto PME Líder', s: 'Turismo de Portugal e IAPMEI', img: A + 'PME_lider_2023.jpg' }
];

// Each clipping opens the article: the PDF from his site, the page online, or a search.
export const CLIPS = [
  { img: A + 'imprensa_time_out_largo.jpg', name: 'Time Out · 2010', url: 'https://www.timeout.pt/lisboa/pt/restaurantes/largo' },
  { img: A + 'imprensa_evasoes_de_castro.jpg', name: 'Evasões · 2014', url: P + 'Evasoes_2014.pdf' },
  { img: A + 'imprensa_visao_natal.jpg', name: 'Visão · 2016', url: P + 'VISAO_Natal-2016.pdf' },
  { img: A + 'imprensa_observador_entrevista.jpg', name: 'Observador · 2017', url: 'https://observador.pt/especiais/miguel-castro-e-silva-a-profissao-de-cozinheiro-estava-socialmente-abaixo-do-pedreiro/' },
  { img: A + 'imprensa_publico_cantina.jpg', name: 'Público · 2019', url: P + 'Cantina_publico.pdf' },
  { img: A + 'imprensa_revista_vinhos_ventozelo.jpg', name: 'Revista de Vinhos · 2019', url: P + 'Ventozelo_Revista_vinhos.pdf' },
  { img: A + 'imprensa_fugas_ventozelo.jpg', name: 'Fugas · 2020', url: P + 'Fugas-20200215.pdf' },
  { img: A + 'imprensa_attitude_93_ventozelo.jpg', name: 'Attitude · 2020', url: P + 'ATTITUDE-93_176_novo-4_Ventozelo.pdf' },
  { img: A + 'imprensa_fugas_casario.jpg', name: 'Fugas · 2023', url: P + 'Casario_Fugas.pdf' },
  { img: A + 'imprensa_time_out_casario.jpg', name: 'Time Out · Casario', url: q('Time Out Casario Miguel Castro e Silva') }
];

export const COLLAB = [
  { b: 'Fundação de Serralves', s: 'Consultor, 2005 a 2007', logo: PR + 'serralves.jpg' },
  { b: 'Fundação Gulbenkian', s: 'Colaboração, 2016 a 2019', logo: PR + 'gulbenkian.jpg' },
  { b: 'Sonae e Itaú', s: 'Consultoria alimentar e hospitalar, desde 2011', logo: PR + 'sonae-itau.jpg' },
  { b: 'Larousse Gastronomique', s: 'Três receitas publicadas, 2007', logo: PR + 'larousse.jpg' }
];

export const INSTAGRAM = 'https://www.instagram.com/chef_castrosilvamiguel/';
