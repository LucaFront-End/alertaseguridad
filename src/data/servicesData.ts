import type { ServicesCatalogData } from '../types/cms';

export const SERVICES_MEDIA = {
  cctvCommand:
    'https://static.wixstatic.com/media/45119e_782bb93c20fe4a98bff2aa4172a8f7c9~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
  trainingSeminar:
    'https://static.wixstatic.com/media/45119e_9fffa3aa5a0e4e90b35016e7d31b2c49~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
  officerScreening:
    'https://static.wixstatic.com/media/45119e_2c03582b47a2460ca15b3f9ae19d05ae~mv2.jpg/v1/fill/w_1200,h_1600,al_c,q_85/file.jpg',
  metalDetectorCheck:
    'https://static.wixstatic.com/media/45119e_73162d8f17f44b9396febf847f290fae~mv2.jpg/v1/fill/w_1200,h_1600,al_c,q_85/file.jpg',
  eventSupervision:
    'https://static.wixstatic.com/media/45119e_567fce0ce1f945e994bd64843d8157f8~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
  tacticalHorizon:
    'https://static.wixstatic.com/media/45119e_489a806d92e745d099cd7fac9bec9289~mv2.jpg/v1/fill/w_1920,h_900,al_c,q_85/file.jpg',
  facilityDiagA:
    'https://static.wixstatic.com/media/45119e_c01ab9d71ede4bee920327d6d3e0030f~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
  facilityDiagB:
    'https://static.wixstatic.com/media/45119e_514625c46811496b8b7bbed3df08a721~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
  fieldProtection:
    'https://static.wixstatic.com/media/45119e_65bb6c47adfa4c8189bd3588b1793584~mv2.jpg/v1/fill/w_1500,h_1000,al_c,q_85/file.jpg',
  bankGuardDay:
    'https://static.wixstatic.com/media/45119e_5246095ad17d475ba0f9e2b06eed7680~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
  industrialFence:
    'https://static.wixstatic.com/media/45119e_bd53401fc625480aa1e152dbfbdcb821~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
  commercialMall:
    'https://static.wixstatic.com/media/45119e_ae9fbb09835d4e9aaa6a780ebed37667~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
  residentialPatrol:
    'https://static.wixstatic.com/media/45119e_014a113286cc42878f314d0f52550dff~mv2.avif',
  eventCrowd:
    'https://static.wixstatic.com/media/45119e_46d902e7a50c4b86976cc625a87211be~mv2.jpg/v1/fill/w_1800,h_1000,al_c,q_85/file.jpg',
  roadCheck:
    'https://static.wixstatic.com/media/45119e_679fccd28ccb4ce1b355c7d8c7b9d868~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
  radioOfficer:
    'https://static.wixstatic.com/media/45119e_606344cb4ea9417288c74f33a86c7a23~mv2.jpg/v1/fill/w_1200,h_1500,al_c,q_85/file.jpg',
  litArchitecture:
    'https://static.wixstatic.com/media/45119e_01e89456470b46038f8d74448fb26f3c~mv2.jpg/v1/fill/w_1920,h_1280,al_c,q_85/file.jpg',
  genGuardiaIntramuros: '/images/services/service-guardia-intramuros.jpg',
  genAnalisisRiesgos: '/images/services/service-analisis-riesgos.jpg',
  genSupervisionCampo: '/images/services/service-supervision-campo.jpg',
};

export const SERVICES_CATALOG: ServicesCatalogData = {
  overview: {
    eyebrow: 'ECOSISTEMA DE SERVICIOS · +25 AÑOS',
    title: 'Cuatro disciplinas de protección integral.',
    subtitle:
      'Presencia con uniforme táctico o traje ejecutivo, proyectos temporales o con urgencia y seguridad continua 24/7.',
    satellites: [
      {
        id: 'sat-seguridad',
        index: '01',
        label: 'Seguridad Privada',
        route: '/servicios/seguridad-privada',
        imageUrl: SERVICES_MEDIA.genGuardiaIntramuros,
      },
      {
        id: 'sat-prevencion',
        index: '02',
        label: 'Prevención y Riesgos',
        route: '/servicios/estudio-de-prevencion-y-riesgos',
        imageUrl: SERVICES_MEDIA.genAnalisisRiesgos,
      },
      {
        id: 'sat-revision',
        index: '03',
        label: 'Revisión de Personal',
        route: '/servicios/revision-de-personal',
        imageUrl: SERVICES_MEDIA.officerScreening,
      },
      {
        id: 'sat-supervision',
        index: '04',
        label: 'Supervisión Activa',
        route: '/servicios/supervision-en-operaciones',
        imageUrl: SERVICES_MEDIA.genSupervisionCampo,
      },
    ],
  },
  services: [
    {
      id: 'seguridad-privada',
      index: '01',
      slug: 'seguridad-privada',
      route: '/servicios/seguridad-privada',
      title: 'Seguridad Privada',
      shortTitle: 'Seguridad Privada',
      hook: 'Protección profesional que se adapta a tus necesidades.',
      summary:
        'Guardias certificados con uniforme o traje ejecutivo, disponibles para cobertura 24/7, proyectos temporales o despliegues de urgencia.',
      pillars: ['Uniforme o Traje', 'Temporales y Urgencias', 'Cobertura 24/7'],
      theme: 'obsidian',
      heroImage: SERVICES_MEDIA.genGuardiaIntramuros,
      secondaryImage: SERVICES_MEDIA.cctvCommand,
      contactTopic: 'Industrial',
    },
    {
      id: 'estudio-prevencion-riesgos',
      index: '02',
      slug: 'estudio-de-prevencion-y-riesgos',
      route: '/servicios/estudio-de-prevencion-y-riesgos',
      title: 'Estudio de Áreas de Prevención y Riesgos',
      shortTitle: 'Prevención y Riesgos',
      hook: 'Anticiparse es proteger mejor.',
      summary:
        'Diagnóstico físico, operativo y estructural para neutralizar vulnerabilidades antes de que escalen.',
      pillars: ['Mapeo de Flujo', 'Puntos Ciegos', 'Plan Preventivo'],
      theme: 'ivory',
      heroImage: SERVICES_MEDIA.genAnalisisRiesgos,
      secondaryImage: SERVICES_MEDIA.facilityDiagA,
      contactTopic: 'Prevención y Riesgos',
    },
    {
      id: 'revision-personal',
      index: '03',
      slug: 'revision-de-personal',
      route: '/servicios/revision-de-personal',
      title: 'Revisión de Personal',
      shortTitle: 'Revisión de Personal',
      hook: 'El equipo correcto, desde el inicio.',
      summary:
        'Validamos historial, comportamiento y confiabilidad de tu capital humano en reclutamiento o control interno.',
      pillars: ['Historial Verificado', 'Control Interno', 'Cero Fricción'],
      theme: 'umber',
      heroImage: SERVICES_MEDIA.officerScreening,
      secondaryImage: SERVICES_MEDIA.metalDetectorCheck,
      contactTopic: 'Empresarial',
    },
    {
      id: 'supervision-operaciones',
      index: '04',
      slug: 'supervision-en-operaciones',
      route: '/servicios/supervision-en-operaciones',
      title: 'Supervisión de Personal en Operaciones',
      shortTitle: 'Supervisión Activa',
      hook: 'Control total, sin distracciones.',
      summary:
        'Visitas programadas y aleatorias con reportes en vivo para guardias propios o externos en campo.',
      pillars: ['Visitas Aleatorias', 'Reportes en Vivo', 'Estándar 24/7'],
      theme: 'crimson',
      heroImage: SERVICES_MEDIA.genSupervisionCampo,
      secondaryImage: SERVICES_MEDIA.eventSupervision,
      contactTopic: 'Comercial',
    },
  ],
};
