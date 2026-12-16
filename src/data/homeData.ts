import type { HomePageData } from '../types/cms';

export const HOME_DATA: HomePageData = {
  brand: {
    name: 'ALERTA',
    legalName: 'ALERTA Seguridad Privada',
    tagline: 'Expertos y soluciones en seguridad privada',
    yearsCount: '25',
    emblemUrl:
      'https://static.wixstatic.com/media/45119e_09d19acd1e10495dbe128d0b78211952~mv2.png',
    sealUrl:
      'https://static.wixstatic.com/media/45119e_ec5a787f60bf418dbd702e8042d58989~mv2.png',
    faviconUrl:
      'https://static.wixstatic.com/media/45119e_c0ae61cabeb347cba52768b83e769b9e~mv2.png',
    whatsappUrl:
      'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20Seguridad%20Privada.',
    phoneDisplay: '+52 (81) 1480 8277',
    email: 'contacto@alertaseguridad.mx',
    address: 'Ramón Treviño 1840, Terminal, 64580 Monterrey, N.L.',
    mapsUrl: 'https://maps.app.goo.gl/CDBjYRHTPqLjBZBTA',
    coordinates: '25.68°N · MONTERREY, N.L. — 24/7',
  },
  hero: {
    leftWord: 'SEGURIDAD',
    rightWord: 'PRIVADA',
    hudTag: 'MONTERREY · NUEVO LEÓN · +25 AÑOS',
    statement: 'Custodiamos lo que no admite margen de error.',
    ctaLabel: 'INICIAR PROTOCOLO',
    imageUrl:
      'https://static.wixstatic.com/media/45119e_01e89456470b46038f8d74448fb26f3c~mv2.jpg/v1/fill/w_1920,h_1280,al_c,q_85/file.jpg',
  },
  manifesto: {
    axisLabel: 'AÑOS DE DOMINIO OPERATIVO EN MÉXICO',
    statement: 'Presencia táctica, disciplina humana y tecnología sin ruido.',
    plateA: {
      url: 'https://static.wixstatic.com/media/45119e_606344cb4ea9417288c74f33a86c7a23~mv2.jpg/v1/fill/w_1200,h_1500,al_c,q_85/file.jpg',
      code: 'OP-01 · ENLACE',
      caption: 'Mando directo y radiofrecuencia en sitio.',
    },
    plateB: {
      url: 'https://static.wixstatic.com/media/45119e_c94d39498e1d41f287ec33e752281fee~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_85/file.jpg',
      code: 'OP-02 · DESPLIEGUE',
      caption: 'Cuerpo operativo certificado en campo.',
    },
    counters: [
      { value: '+150', label: 'CORPORATIVOS PROTEGIDOS' },
      { value: '+280', label: 'CÁMARAS ACTIVAS' },
      { value: '+120', label: 'ELEMENTOS PREPARADOS' },
    ],
  },
  verticals: [
    {
      id: 'industrial',
      index: '01',
      code: 'PERÍMETRO CRÍTICO',
      title: 'Industrial',
      thesis: 'Control de accesos, rondines y blindaje perimetral para plantas.',
      tag: 'FÁBRICAS · PARQUES · BODEGAS',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_bd53401fc625480aa1e152dbfbdcb821~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
      imageAlt: 'Guardia de seguridad industrial frente a perímetro protegido',
      whatsappHref:
        'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20cotizar%20Seguridad%20Privada%20Industrial.',
    },
    {
      id: 'empresarial',
      index: '02',
      code: 'ACTIVO CORPORATIVO',
      title: 'Empresarial',
      thesis: 'Vigilancia física y tecnológica para sedes corporativas y bancos.',
      tag: 'OFICINAS · TORRES · BANCOS',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_5246095ad17d475ba0f9e2b06eed7680~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
      imageAlt: 'Oficial de seguridad corporativa custodiando acceso financiero',
      whatsappHref:
        'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20cotizar%20Seguridad%20Privada%20Empresarial%20y%20Bancaria.',
    },
    {
      id: 'comercial',
      index: '03',
      code: 'PREVENCIÓN ACTIVA',
      title: 'Comercial',
      thesis: 'Protección discreta contra mermas para plazas y comercios.',
      tag: 'PLAZAS · RETAIL · SUCURSALES',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_5eb3b5efb19d4979a3c0c6e06ae37c48~mv2.avif',
      imageAlt: 'Patrullaje y seguridad comercial en instalaciones',
      whatsappHref:
        'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20cotizar%20Seguridad%20Privada%20Comercial.',
    },
    {
      id: 'residencial',
      index: '04',
      code: 'CUSTODIA 24/7',
      title: 'Residencial',
      thesis: 'Tranquilidad continua en fraccionamientos y condominios.',
      tag: 'FRACCIONAMIENTOS · RESIDENCIAS',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_014a113286cc42878f314d0f52550dff~mv2.avif',
      imageAlt: 'Vigilancia residencial y control de acceso habitacional',
      whatsappHref:
        'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20cotizar%20Seguridad%20Privada%20Residencial.',
    },
    {
      id: 'eventos',
      index: '05',
      code: 'ALTO PERFIL',
      title: 'Eventos VIP',
      thesis: 'Protocolo invisible para galas, cumbres y reuniones exclusivas.',
      tag: 'CUMBRES · GALAS · BODAS',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_46d902e7a50c4b86976cc625a87211be~mv2.jpg/v1/fill/w_1800,h_1000,al_c,q_85/file.jpg',
      imageAlt: 'Seguridad discreta en evento corporativo y social de alto perfil',
      whatsappHref:
        'https://wa.me/528114808277?text=SW-%20Hola%2C%20quisiera%20cotizar%20Seguridad%20Privada%20para%20Eventos%20VIP.',
    },
  ],
  protocols: [
    {
      id: 'prevencion-riesgos',
      roman: 'I',
      code: 'DIAGNÓSTICO DE CAMPO',
      title: 'Estudio de Áreas de Prevención y Riesgos',
      shortTitle: 'Prevención y Riesgos',
      thesis: 'Detectamos vulnerabilidades antes de que escalen.',
      metric: 'MAPEO PERIMETRAL 360°',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_ae9fbb09835d4e9aaa6a780ebed37667~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
      imageAlt: 'Evaluación táctica de riesgos en sitio',
      wixSlug: '/servicios/estudio-de-prevencion-y-riesgos',
    },
    {
      id: 'revision-personal',
      roman: 'II',
      code: 'FILTRO DE CONFIANZA',
      title: 'Revisión y Validación de Personal',
      shortTitle: 'Revisión de Personal',
      thesis: 'Verificamos confiabilidad para blindar el entorno interno.',
      metric: 'CONTROL DE INTEGRIDAD',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_73162d8f17f44b9396febf847f290fae~mv2.jpg/v1/fill/w_1200,h_1600,al_c,q_85/file.jpg',
      imageAlt: 'Inspección y control de acceso de personal',
      wixSlug: '/servicios/revision-de-personal',
    },
    {
      id: 'supervision-operaciones',
      roman: 'III',
      code: 'CONTROL EN VIVO',
      title: 'Supervisión de Personal en Operaciones',
      shortTitle: 'Supervisión Activa',
      thesis: 'Supervisar no es controlar: es garantizar resultados.',
      metric: 'MONITOREO CONSTANTE 24/7',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_679fccd28ccb4ce1b355c7d8c7b9d868~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
      imageAlt: 'Supervisión operativa en campo',
      wixSlug: '/servicios/supervision-en-operaciones',
    },
  ],
  territory: {
    title: 'Zona Metropolitana de Monterrey',
    nodes: [
      {
        id: 'santa-catarina',
        name: 'Santa Catarina',
        code: 'NODO 05 · PONIENTE',
        sectorTag: 'CORREDOR PONIENTE',
        coordinates: '25.675° N · 100.443° W',
        responseTime: '< 12 MIN',
        activeUnits: '16 UNIDADES',
        readout: 'Corredor industrial y acceso carretero poniente.',
        previewImage:
          'https://static.wixstatic.com/media/45119e_679fccd28ccb4ce1b355c7d8c7b9d868~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
        lng: -100.4435,
        lat: 25.6758,
        zoom: 15.3,
        bearing: -20,
      },
      {
        id: 'san-pedro',
        name: 'San Pedro Garza García',
        code: 'NODO 02 · CORPORATIVO',
        sectorTag: 'VALLE ORIENTE · DISTRITO FINANCIERO',
        coordinates: '25.650° N · 100.333° W',
        responseTime: '< 10 MIN',
        activeUnits: '26 UNIDADES',
        readout: 'Distrito financiero, torres corporativas y sector residencial.',
        previewImage:
          'https://static.wixstatic.com/media/45119e_5246095ad17d475ba0f9e2b06eed7680~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
        lng: -100.3338,
        lat: 25.6508,
        zoom: 15.65,
        bearing: 36,
      },
      {
        id: 'monterrey',
        name: 'Monterrey',
        code: 'NODO 01 · CENTRAL HQ',
        sectorTag: 'BASE CENTRAL · MACROPLAZA',
        coordinates: '25.671° N · 100.318° W',
        responseTime: '< 6 MIN',
        activeUnits: '38 UNIDADES',
        readout: 'Base Central · Ramón Treviño 1840 · Despliegue inmediato 24/7.',
        previewImage:
          'https://static.wixstatic.com/media/45119e_01e89456470b46038f8d74448fb26f3c~mv2.jpg/v1/fill/w_1920,h_1280,al_c,q_85/file.jpg',
        lng: -100.3182,
        lat: 25.6718,
        zoom: 15.45,
        bearing: -32,
        isPrimary: true,
      },
      {
        id: 'guadalupe',
        name: 'Guadalupe',
        code: 'NODO 03 · ORIENTE',
        sectorTag: 'CORREDOR ORIENTE',
        coordinates: '25.669° N · 100.244° W',
        responseTime: '< 10 MIN',
        activeUnits: '22 UNIDADES',
        readout: 'Cobertura comercial, recintos y parques logísticos.',
        previewImage:
          'https://static.wixstatic.com/media/45119e_5eb3b5efb19d4979a3c0c6e06ae37c48~mv2.avif',
        lng: -100.2444,
        lat: 25.6692,
        zoom: 15.4,
        bearing: -42,
      },
      {
        id: 'apodaca',
        name: 'Apodaca',
        code: 'NODO 04 · AEROPUERTO',
        sectorTag: 'PARQUES INDUSTRIALES',
        coordinates: '25.752° N · 100.203° W',
        responseTime: '< 12 MIN',
        activeUnits: '24 UNIDADES',
        readout: 'Parques industriales, manufactura y corredor logístico norte.',
        previewImage:
          'https://static.wixstatic.com/media/45119e_bd53401fc625480aa1e152dbfbdcb821~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
        lng: -100.2035,
        lat: 25.7525,
        zoom: 15.2,
        bearing: 24,
      },
      {
        id: 'pesqueria',
        name: 'Pesquería',
        code: 'NODO 06 · POLO INDUSTRIAL',
        sectorTag: 'CORREDOR PESQUERÍA · MANUFACTURA',
        coordinates: '25.784° N · 100.050° W',
        responseTime: '< 14 MIN',
        activeUnits: '20 UNIDADES',
        readout:
          'Cobertura permanente 24/7 para parques industriales, naves y logística en Pesquería.',
        previewImage: '/images/industries/industry-fabricas-gate.jpg',
        lng: -100.0503,
        lat: 25.7848,
        zoom: 14.9,
        bearing: 20,
      },
      {
        id: 'allende',
        name: 'Allende',
        code: 'NODO 07 · CORREDOR SUR',
        sectorTag: 'CARRETERA NACIONAL · ALLENDE',
        coordinates: '25.279° N · 100.015° W',
        responseTime: '< 15 MIN',
        activeUnits: '14 UNIDADES',
        readout:
          'Custodia residencial, escolar, comercial y transporte en Allende y Carretera Nacional.',
        previewImage: '/images/industries/industry-escuelas-campus.jpg',
        lng: -100.0158,
        lat: 25.2792,
        zoom: 14.95,
        bearing: -18,
      },
    ],
  },
  clientLogos: [
    {
      id: 'logo-1',
      name: 'Aliado Corporativo 01',
      url: 'https://static.wixstatic.com/media/45119e_d47b4ef1cc4644b7a89d67c35884066a~mv2.png',
    },
    {
      id: 'logo-dish',
      name: 'Dish',
      url: '/images/logos/logo-dish.png',
    },
    {
      id: 'logo-2',
      name: 'Aliado Corporativo 02',
      url: 'https://static.wixstatic.com/media/45119e_ac3bda3b60d147d49cd6bed35847ca47~mv2.png',
    },
    {
      id: 'logo-zikloa',
      name: 'Zikloa',
      url: '/images/logos/logo-zikloa.png',
    },
    {
      id: 'logo-3',
      name: 'Aliado Corporativo 03',
      url: 'https://static.wixstatic.com/media/45119e_a091c59616154ec1baaa660fee3b048b~mv2.png',
    },
    {
      id: 'logo-plaza-venecia',
      name: 'Plaza Venecia Monterrey',
      url: '/images/logos/logo-plaza-venecia.png',
    },
    {
      id: 'logo-4',
      name: 'Aliado Corporativo 04',
      url: 'https://static.wixstatic.com/media/45119e_ff997e5b1cb54381a434e3ebaca06083~mv2.png',
    },
    {
      id: 'logo-5',
      name: 'Aliado Corporativo 05',
      url: 'https://static.wixstatic.com/media/45119e_cbdbb1a8e67c4e5588e9ab0cb499c730~mv2.png',
    },
    {
      id: 'logo-6',
      name: 'Aliado Corporativo 06',
      url: 'https://static.wixstatic.com/media/45119e_127fab24c3834ef6ad285dc4bc665f73~mv2.png',
    },
    {
      id: 'logo-7',
      name: 'Aliado Corporativo 07',
      url: 'https://static.wixstatic.com/media/45119e_9a10fd48bb544be5b9ddf8afae5652d5~mv2.png',
    },
    {
      id: 'logo-8',
      name: 'Aliado Corporativo 08',
      url: 'https://static.wixstatic.com/media/45119e_79db0d3247b84bb382b2eb47b34c5eb4~mv2.png',
    },
    {
      id: 'logo-9',
      name: 'Aliado Corporativo 09',
      url: 'https://static.wixstatic.com/media/45119e_04d4e4fee4a04e5b874e541d9ff790b9~mv2.png',
    },
    {
      id: 'logo-10',
      name: 'Aliado Corporativo 10',
      url: 'https://static.wixstatic.com/media/45119e_978a559530164c0299869d1a0f90fa7c~mv2.png',
    },
  ],
  endorsements: [
    {
      id: 't1',
      index: '01',
      company: 'Plaza Toreo',
      sector: 'COMERCIAL',
      initials: 'JR',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_ae9fbb09835d4e9aaa6a780ebed37667~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
      quote:
        'Alerta Seguridad ha sido un aliado estratégico para nuestra empresa. Su profesionalismo y capacidad de respuesta son inigualables.',
      author: 'Jorge Ramírez',
      role: 'Compras · Plaza Toreo',
    },
    {
      id: 't2',
      index: '02',
      company: 'Logística del Norte',
      sector: 'INDUSTRIAL',
      initials: 'JM',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_bd53401fc625480aa1e152dbfbdcb821~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
      quote:
        'Desde que trabajamos con Alerta Seguridad, la tranquilidad en nuestras instalaciones es total. Responden con precisión ante cualquier situación.',
      author: 'Javier Morales',
      role: 'Director de Operaciones · Logística del Norte',
    },
    {
      id: 't3',
      index: '03',
      company: 'Monterrey Productions',
      sector: 'EVENTOS VIP',
      initials: 'LH',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_46d902e7a50c4b86976cc625a87211be~mv2.jpg/v1/fill/w_1800,h_1000,al_c,q_85/file.jpg',
      quote:
        'Desde la evaluación inicial hasta la vigilancia diaria, su atención al detalle y disciplina operativa es impresionante.',
      author: 'Luis Hernández',
      role: 'Director de Eventos · Monterrey Productions',
    },
    {
      id: 't4',
      index: '04',
      company: 'Fraccionamiento Las Cumbres',
      sector: 'RESIDENCIAL',
      initials: 'MG',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_014a113286cc42878f314d0f52550dff~mv2.avif',
      quote:
        'La seguridad residencial que ofrecen es impecable. Presencia constante, criterio firme y personal altamente capacitado.',
      author: 'María Gómez',
      role: 'Administradora · Fraccionamiento Las Cumbres',
    },
    {
      id: 't5',
      index: '05',
      company: 'Monterrey Live',
      sector: 'GRANDES AFOROS',
      initials: 'PV',
      imageUrl:
        'https://static.wixstatic.com/media/45119e_e2a0681baabf4ab3bf26c74ab80e3609~mv2.avif',
      quote:
        'Su personal es discreto, eficiente y domina el control de grandes aforos sin generar tensión en nuestros invitados.',
      author: 'Patricia Vega',
      role: 'Coordinadora de Eventos · Monterrey Live',
    },
  ],
  navigation: [
    {
      index: '01',
      label: 'Inicio',
      targetId: 'acto-inicio',
      route: '/',
      previewImage:
        'https://static.wixstatic.com/media/45119e_01e89456470b46038f8d74448fb26f3c~mv2.jpg/v1/fill/w_1920,h_1280,al_c,q_85/file.jpg',
    },
    {
      index: '02',
      label: 'Servicios · Vista General',
      targetId: 'servicios',
      route: '/servicios',
      previewImage:
        'https://static.wixstatic.com/media/45119e_782bb93c20fe4a98bff2aa4172a8f7c9~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
    },
    {
      index: '03',
      label: 'Seguridad Privada',
      targetId: 'seguridad-privada',
      route: '/servicios/seguridad-privada',
      previewImage:
        'https://static.wixstatic.com/media/45119e_5246095ad17d475ba0f9e2b06eed7680~mv2.jpg/v1/fill/w_1800,h_1200,al_c,q_85/file.jpg',
    },
    {
      index: '04',
      label: 'Prevención y Riesgos',
      targetId: 'prevencion-riesgos',
      route: '/servicios/estudio-de-prevencion-y-riesgos',
      previewImage:
        'https://static.wixstatic.com/media/45119e_c01ab9d71ede4bee920327d6d3e0030f~mv2.jpg/v1/fill/w_1400,h_1000,al_c,q_85/file.jpg',
    },
    {
      index: '05',
      label: 'Revisión de Personal',
      targetId: 'revision-personal',
      route: '/servicios/revision-de-personal',
      previewImage:
        'https://static.wixstatic.com/media/45119e_2c03582b47a2460ca15b3f9ae19d05ae~mv2.jpg/v1/fill/w_1200,h_1600,al_c,q_85/file.jpg',
    },
    {
      index: '06',
      label: 'Supervisión en Operaciones',
      targetId: 'supervision-operaciones',
      route: '/servicios/supervision-en-operaciones',
      previewImage:
        'https://static.wixstatic.com/media/45119e_679fccd28ccb4ce1b355c7d8c7b9d868~mv2.jpg/v1/fill/w_1600,h_1066,al_c,q_85/file.jpg',
    },
  ],
};
