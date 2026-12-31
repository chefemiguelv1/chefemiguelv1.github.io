// Content for each restaurant's own page (#/id): description, details, space photos
// and an accent colour close to each house's identity.
// Texts summarised from the pages of miguelcastrosilva.com. Details to confirm with Miguel.
const C = 'assets/img/casas/';

export const HOUSE_PAGES = {
  casario: {
    theme: '#2E4A62',
    lead: 'Um restaurante, dois chefes.',
    about: [
      'No regresso à cidade onde nasceu, Miguel Castro e Silva assume o Casario a quatro mãos com o chefe José Guedes, depois de seis anos de trabalho conjunto no deCastro Gaia.',
      'Uma cozinha de fine dining confortável, com carta dinâmica que respeita os produtos nacionais e a sua sazonalidade. O foco está nos menus de degustação, harmonizados com os vinhos Dalva, Porto Cruz e Quinta de Ventozelo, e cerca de 60 referências na garrafeira.',
      'O nome vem do casario histórico que rodeia a Gran Cruz House. Além da sala, há esplanada com vista para o Douro, aberta ao público.'
    ],
    facts: [
      ['Morada', 'Praça da Ribeira, Viela do Buraco 19, Porto'],
      ['Telefone', '+351 227 662 270'],
      ['Horário', 'Terça a sexta, 17h às 22h30 · Sábado, 12h30 às 22h30 · Domingo, 12h30 às 19h']
    ],
    story: C + 'casario/cas-chefs-1.jpg', // Miguel e José Guedes (pasta da Melody)
    spacesTitle: 'Galeria', // Melody 21 dez: não é só o espaço, também tem pessoas
    spaces: [{ img: 'assets/img/projetos/eventos/ev-tarde-casario.jpg', cap: 'No Casario, com Jorge Dias, Elsa Couto e José Guedes' }, C + 'casario/casario-sala-2026.jpg', C + 'casario/Casario_01.jpg', C + 'casario/Casario_05.jpg', C + 'casario/cas-chefs-2.jpg', C + 'casario/cas-equipa.jpg', C + 'casario/Casario_02.jpg']
  },
  gaia: {
    theme: '#A4532C',
    lead: 'Petiscos portugueses e vinho, à beira do Douro.',
    about: [
      'Na cozinha do Espaço Porto Cruz, em Vila Nova de Gaia, a degustação junta o vinho aos petiscos portugueses, com um toque de modernidade.',
      'Com a orientação de Miguel Castro e Silva e a supervisão do chefe José Guedes, a primazia é dada aos produtos regionais de Portugal. É aqui que vive hoje o conceito deCastro.'
    ],
    facts: [
      ['Morada', 'Av. de Diogo Leite 162, Vila Nova de Gaia'],
      ['Telefone', '+351 910 553 559'],
      ['Email', 'decastrogaia@myportocruz.com'],
      ['Horário', 'Terça a sábado, 12h30 às 16h e 19h30 às 23h · Domingo, 12h30 às 16h']
    ],
    story: 'assets/img/hero-casas/gaia.jpg',
    // Melody 31 dez: entram as quatro fotos novas da esplanada e as duas do edifício fecham a lista
    spaces: ['deCastro_Gaia_01', 'deCastro_Gaia_05', 'deCastro_Gaia_06', 'deCastro_Gaia_07', 'de_castro_espa_01', 'de_castro_espa_02',
      'gaia-esplanada-mojito', 'gaia-esplanada-fim-de-tarde', 'gaia-esplanada-noite', 'gaia-esplanada-fogo', 'gaia-edificio-1', 'gaia-edificio-2']
      .map((n) => C + 'decastro-gaia/' + n + '.jpg')
  },
  tom: {
    theme: '#C8102E',
    lead: 'Cozinha portuguesa ao balcão, no Mercado da Ribeira.',
    about: [
      'Dos petiscos às doçuras, uma cozinha portuguesa com a contemporaneidade na ponta do garfo: a francesinha, o arroz malandrinho, o à Brás ora de carne ora de peixe, e as sopas.',
      'O pão e os queijos abrem e fecham uma refeição descontraída, com uma lista de bebidas onde se destacam bons vinhos.'
    ],
    facts: [
      ['Morada', 'Mercado da Ribeira, loja 10, Av. 24 de Julho 49, Lisboa'],
      ['Horário', 'Todos os dias, 10h às 24h']
    ],
    story: C + 'time-out-market/MCS_Mercado_TO_2025_01.jpg', storyPos: '64% 50%', // o Miguel ao balcão novo: fica em cima; as três do fundo saíram (Melody 21 dez)
    spaces: []
  },
  bullbear: {
    theme: '#2F4A3A',
    lead: 'Um marco na carreira, no edifício da Bolsa.',
    about: [
      'Inaugurado em 1997, no edifício da Bolsa do Porto. Garfo de Ouro do Expresso em 2003, três Sóis Repsol em 2004 e um dos 25 melhores restaurantes da Europa para o Financial Times.',
      'Palco de muitos jantares vínicos, foi um dos marcos na consolidação da carreira de Miguel Castro e Silva.'
    ],
    facts: [['Anos', '1997 a 2008'], ['Onde', 'Edifício da Bolsa, Porto']],
    story: C + 'bull-bear/BB_sala.jpg', // a sala, tirada da 4.ª foto de pratos
    spaces: [C + 'bull-bear/BB_001.jpg']
  },
  largo: {
    theme: '#9C7A2E',
    lead: 'Nos claustros do Convento dos Mártires.',
    about: [
      'No Largo de S. Carlos, no Chiado, o restaurante ocupa os antigos claustros do Convento da Igreja dos Mártires: abóbadas de pedra e design de Miguel Câncio Martins.',
      'Uma cozinha tradicional com inspiração em sabores de outras cozinhas do mundo. Foi um projeto de grande sucesso em Lisboa.'
    ],
    facts: [['Anos', '2010 a 2015'], ['Onde', 'Largo de S. Carlos, Chiado, Lisboa']],
    story: C + 'largo/Largo_sala.jpg', // a sala, separada da foto da mousse
    spaces: [C + 'largo/Largo_001.jpg']
  },
  less: {
    theme: '#55705F',
    lead: 'Less is more.',
    about: [
      'A intemporalidade é a receita base da cozinha do Less, inspirada nas viagens do chefe: dos tártaros aos risottos, passando pelo Parmentier.',
      'Clássicos renascidos, de talher em riste ou em modo finger food, com o rigor do fine dining num ambiente descontraído.'
    ],
    facts: [['Anos', '2015 a 2019'], ['Onde', 'Embaixada, Príncipe Real, Lisboa']],
    story: C + 'less/less-sala.jpg', // a sala do Less (pasta da Melody)
    spaces: []
  },
  decastro: {
    theme: '#8C3B2B',
    lead: 'A cultura da mesa portuguesa.',
    about: [
      'Fiel à cozinha tradicional, os sabores de antigamente com a técnica de hoje. Dos petiscos às sobremesas, uma viagem pelo país de lés a lés.',
      'Um lugar de partilha entre família, amigos e colegas, descontraído e com requinte. Hoje, o conceito continua no deCastro Gaia.'
    ],
    facts: [['Anos', '2009 a 2014'], ['Onde', 'Avenidas Novas, Lisboa']],
    spaces: []
  }
};
