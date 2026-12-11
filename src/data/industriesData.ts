export const INDUSTRIES_MEDIA = {
  fabricasGate: '/images/industries/industry-fabricas-gate.jpg',
  fabricasFloor: '/images/industries/industry-fabricas-floor.jpg',
  escuelasCampus: '/images/industries/industry-escuelas-campus.jpg',
  escuelasCorridor: '/images/industries/industry-escuelas-corridor.jpg',
  bancosVault: '/images/industries/industry-bancos-vault.jpg',
  bancosTransfer: '/images/industries/industry-bancos-transfer.jpg',
  empresasLobby: '/images/industries/industry-empresas-lobby.jpg',
  empresasTower: '/images/industries/industry-empresas-tower.jpg',
  eventosGala: '/images/industries/industry-eventos-gala.jpg',
  eventosArena: '/images/industries/industry-eventos-arena.jpg',
  hubCommand: '/images/industries/industry-hub-command.jpg',
  fabricasDock: '/images/industries/industry-fabricas-dock.jpg',
  escuelasShield: '/images/industries/industry-escuelas-shield.jpg',
  bancosExecutive: '/images/industries/industry-bancos-executive.jpg',
  empresasBoardroom: '/images/industries/industry-empresas-boardroom.jpg',
  eventosBackstage: '/images/industries/industry-eventos-backstage.jpg',
};

export interface IndustryCatalogEntry {
  id: string;
  index: string;
  slug: string;
  route: string;
  shortTitle: string;
  title: string;
  hook: string;
  summary: string;
  badges: string[];
  heroImage: string;
  secondaryImage: string;
  contactTopic: string;
}

export interface IndustriesCatalogData {
  overview: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  industries: IndustryCatalogEntry[];
}

export const INDUSTRIES_CATALOG: IndustriesCatalogData = {
  overview: {
    eyebrow: 'INDUSTRIAS PROTEGIDAS · MONTERREY Y ZONA METROPOLITANA',
    title: 'Seguridad diseñada para la lógica de cada sector.',
    subtitle:
      'Uniforme táctico o traje ejecutivo, operación continua 24/7, proyectos temporales y despliegues con urgencia.',
  },
  industries: [
    {
      id: 'fabricas',
      index: '01',
      slug: 'fabricas',
      route: '/industrias/fabricas',
      shortTitle: 'Fábricas',
      title: 'Seguridad Privada para Fábricas',
      hook: 'Cero mermas y control total en planta.',
      summary:
        'Guardias con uniforme táctico para casetas, báscula, andenes de carga, rondines perimetrales y continuidad 24/7.',
      badges: ['Uniforme Táctico', 'Control de Carga', '24/7'],
      heroImage: INDUSTRIES_MEDIA.fabricasGate,
      secondaryImage: INDUSTRIES_MEDIA.fabricasFloor,
      contactTopic: 'Fábricas',
    },
    {
      id: 'escuelas',
      index: '02',
      slug: 'escuelas',
      route: '/industrias/escuelas',
      shortTitle: 'Escuelas',
      title: 'Seguridad Privada para Escuelas',
      hook: 'Entornos seguros para aprender en paz.',
      summary:
        'Resguardo escolar con trato humano, filtro de padres y visitas, vialidad en horarios pico y cobertura para eventos académicos.',
      badges: ['Filtro Escolar', 'Trato Humano', '24/7 y Eventos'],
      heroImage: INDUSTRIES_MEDIA.escuelasCampus,
      secondaryImage: INDUSTRIES_MEDIA.escuelasCorridor,
      contactTopic: 'Escuelas',
    },
    {
      id: 'bancos',
      index: '03',
      slug: 'bancos',
      route: '/industrias/bancos',
      shortTitle: 'Bancos',
      title: 'Seguridad Privada para Bancos',
      hook: 'Precisión silenciosa de grado financiero.',
      summary:
        'Especialistas en traje ejecutivo o uniforme para sucursales, exclusas, apertura/cierre de bóveda y relevos de urgencia.',
      badges: ['Traje o Uniforme', 'Protocolo Bancario', '24/7'],
      heroImage: INDUSTRIES_MEDIA.bancosVault,
      secondaryImage: INDUSTRIES_MEDIA.bancosTransfer,
      contactTopic: 'Bancos',
    },
    {
      id: 'empresas',
      index: '04',
      slug: 'empresas',
      route: '/industrias/empresas',
      shortTitle: 'Empresas',
      title: 'Seguridad Privada para Empresas',
      hook: 'Tu sede corporativa, impecable y blindada.',
      summary:
        'Anfitrionía y control de accesos en traje ejecutivo para lobbies, edificios corporativos, estacionamientos y pisos directivos.',
      badges: ['Traje Ejecutivo', 'Control de Accesos', '24/7'],
      heroImage: INDUSTRIES_MEDIA.empresasLobby,
      secondaryImage: INDUSTRIES_MEDIA.empresasTower,
      contactTopic: 'Empresas',
    },
    {
      id: 'eventos',
      index: '05',
      slug: 'eventos',
      route: '/industrias/eventos',
      shortTitle: 'Eventos',
      title: 'Seguridad Privada para Eventos',
      hook: 'Seguridad invisible que eleva la experiencia.',
      summary:
        'Proyectos temporales y activaciones de urgencia con porte en traje para cumbres, galas, convenciones y foros VIP.',
      badges: ['Traje Ejecutivo', 'Proyectos Temporales', 'Urgencias'],
      heroImage: INDUSTRIES_MEDIA.eventosGala,
      secondaryImage: INDUSTRIES_MEDIA.eventosArena,
      contactTopic: 'Eventos VIP',
    },
  ],
};
