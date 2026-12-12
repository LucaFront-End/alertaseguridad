export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceEditorialProfile {
  key:
    | 'overview'
    | 'seguridad-privada'
    | 'prevencion-riesgos'
    | 'revision-personal'
    | 'supervision-operaciones';
  topicLabel: string;
  excerpt: string;
  editorial: {
    eyebrow: string;
    headline: string;
    paragraphOne: string;
    paragraphTwo: string;
    highlights: string[];
  };
  faqs: ServiceFaqItem[];
}

export const SERVICE_EDITORIAL_PROFILES: Record<
  ServiceEditorialProfile['key'],
  ServiceEditorialProfile
> = {
  overview: {
    key: 'overview',
    topicLabel: 'Servicios de Seguridad Privada',
    excerpt:
      'Soluciones integrales respaldadas por registro REPSE vigente: guardias con uniforme táctico o traje ejecutivo, proyectos temporales, activaciones con urgencia y operación continua 24/7 en Monterrey y Nuevo León.',
    editorial: {
      eyebrow: 'MODELO INTEGRAL ALERTA · +25 AÑOS',
      headline: 'Cumplimiento legal, disciplina en campo y adaptabilidad real.',
      paragraphOne:
        'Cada operación industrial, escolar, bancaria o corporativa enfrenta vulnerabilidades distintas. Por eso en ALERTA no aplicamos esquemas genéricos: integramos diagnóstico previo, validación rigurosa de personal, guardias con uniforme táctico o porte en traje ejecutivo y supervisión móvil continua las 24 horas en Monterrey, San Pedro, Apodaca, Guadalupe, Santa Catarina, Pesquería y Allende.',
      paragraphTwo:
        'Además de contar con registro REPSE vigente ante la STPS —garantizando facturación 100% deducible y cero contingencias laborales—, ofrecemos total flexibilidad contractual para atender tanto contratos permanentes 24/7 como proyectos temporales por obra o temporada y despliegues inmediatos con urgencia.',
      highlights: [
        'Registro REPSE Vigente',
        'Uniforme Táctico o Traje Ejecutivo',
        'Temporales, Urgencias y 24/7',
        'Monterrey, Pesquería y Allende',
      ],
    },
    faqs: [
      {
        question: '¿Cuentan con registro REPSE vigente para facturación empresarial?',
        answer:
          'Sí. Toda nuestra plantilla operativa y de supervisión cumple con el Registro de Prestadoras de Servicios Especializados u Obras Especializadas (REPSE) ante la STPS, IMSS al 100% y permisos estatales vigentes.',
      },
      {
        question: '¿Se puede elegir entre elementos con uniforme táctico o traje ejecutivo?',
        answer:
          'Sí. Asignamos uniforme táctico operativo para plantas, parques industriales y casetas, o traje ejecutivo sastre con intercomunicador discreto para corporativos, bancos, escuelas y eventos VIP.',
      },
      {
        question: '¿Manejan proyectos temporales o activaciones con urgencia?',
        answer:
          'Sí. Cubrimos proyectos temporales por días, semanas o temporadas (obras, inventarios, expos, remodelaciones) así como activaciones prioritarias ante urgencias o relevos inmediatos.',
      },
      {
        question: '¿En qué municipios de Nuevo León tienen cobertura?',
        answer:
          'Operamos 24/7 en Monterrey, San Pedro Garza García, Guadalupe, Apodaca, Santa Catarina, Pesquería y Allende, además de proyectos especiales en corredores logísticos de la región.',
      },
      {
        question: '¿Puedo descargar el catálogo o solicitar un diagnóstico sin costo?',
        answer:
          'Sí. Puedes descargar nuestro Brochure PDF directamente desde esta página o agendar una visita técnica sin costo por formulario o WhatsApp.',
      },
    ],
  },

  'seguridad-privada': {
    key: 'seguridad-privada',
    topicLabel: 'Seguridad Privada',
    excerpt:
      'Guardias intramuros certificados bajo supervisión activa 24/7, disponibles con uniforme táctico o traje ejecutivo para turnos permanentes, proyectos temporales y despliegues de urgencia.',
    editorial: {
      eyebrow: 'OPERACIÓN INTRAMUROS Y PRESENCIAL',
      headline: 'Protección física continua adaptada al ritmo de tus instalaciones.',
      paragraphOne:
        'Nuestro servicio de Seguridad Privada combina presencia disuasiva, control estricto de accesos peatonales y vehiculares, registro digital de visitas y rondines activos durante todo el día y la noche. Cada guardia es seleccionado, evaluado y capacitado para integrarse con precisión al entorno de fábricas, escuelas, bancos, oficinas, comercios o fraccionamientos.',
      paragraphTwo:
        'Operamos bajo registro REPSE vigente con cobertura ininterrumpida los 365 días del año. Ya sea que requieras personal en uniforme táctico para andenes de carga, anfitrionía en traje ejecutivo para un lobby corporativo, un proyecto temporal acotado o cobertura urgente el mismo día, garantizamos relevos cubiertos y respaldo directo desde nuestra Central en Monterrey.',
      highlights: [
        'Turnos 24/7 / 365 Días',
        'Uniforme Táctico y Traje',
        'Registro REPSE y IMSS 100%',
        'Cobertura hasta Allende y Pesquería',
      ],
    },
    faqs: [
      {
        question: '¿Cuál es el tiempo de despliegue para iniciar un servicio o cubrir una urgencia?',
        answer:
          'Contamos con capacidad de activación prioritaria en el Área Metropolitana de Monterrey, Pesquería y Allende, coordinando entrevista técnica, consignas iniciales y alta de elementos en tiempos récord.',
      },
      {
        question: '¿Los guardias operan en modalidad permanente 24/7 o también temporal?',
        answer:
          'Manejamos esquemas permanentes 24/7 durante todo el año y proyectos temporales flexibles (por días, semanas o temporadas) para obras, inventarios, remodelaciones y eventos especiales.',
      },
      {
        question: '¿Qué incluye la supervisión de los elementos asignados?',
        answer:
          'Cada servicio recibe visitas aleatorias programadas y sorpresivas de nuestros supervisores en patrulla, verificación de porte, bitácoras activas y enlace 24/7 con nuestra Central de Monitoreo.',
      },
      {
        question: '¿Cómo garantizan que el personal esté legalmente en regla?',
        answer:
          'Todos nuestros guardias cuentan con alta en IMSS, prestaciones de ley, registro REPSE vigente y validación previa documental y de confiabilidad.',
      },
      {
        question: '¿El servicio puede combinar guardias en uniforme y en traje en un mismo inmueble?',
        answer:
          'Sí. Es un esquema habitual en corporativos, escuelas e inmuebles mixtos: traje ejecutivo en recepción/lobby y uniforme táctico en casetas, estacionamientos y perímetro.',
      },
    ],
  },

  'prevencion-riesgos': {
    key: 'prevencion-riesgos',
    topicLabel: 'Estudio de Áreas de Prevención y Riesgos',
    excerpt:
      'Auditoría física, operativa y estructural en sitio que identifica puntos ciegos, vulnerabilidades de acceso y flujos críticos antes de que se traduzcan en pérdidas o incidentes.',
    editorial: {
      eyebrow: 'INGENIERÍA PREVENTIVA DE SITIO',
      headline: 'Ver con claridad lo que hoy pasa inadvertido en tu perímetro.',
      paragraphOne:
        'Contratar guardias o instalar cámaras sin un diagnóstico previo suele dejar huecos críticos en iluminación, cruces vehiculares, horarios de cambio de turno o control de contratistas. Nuestro Estudio de Áreas de Prevención y Riesgos analiza físicamente cada metro de tu inmueble para mapear exposiciones reales en infraestructura, personal y operación.',
      paragraphTwo:
        'Al finalizar entregamos un plan preventivo accionable por prioridades: desde ajustes de bajo costo en consignas y accesos hasta la definición exacta de puntos de guardia (uniforme o traje), ubicación óptima de CCTV y protocolos ante urgencias o ampliaciones temporales en planta.',
      highlights: [
        'Mapeo Perimetral 360°',
        'Detección de Puntos Ciegos',
        'Plan de Acción Priorizado',
        'Ideal para Nuevas Plantas y Sedes',
      ],
    },
    faqs: [
      {
        question: '¿En qué tipo de inmuebles conviene realizar un Estudio de Prevención y Riesgos?',
        answer:
          'En fábricas, parques logísticos, escuelas, sucursales bancarias, corporativos, plazas comerciales y fraccionamientos, especialmente antes de inaugurar instalaciones, ampliar turnos o corregir incidentes recurrentes.',
      },
      {
        question: '¿Qué entregable recibe nuestra empresa al concluir el diagnóstico?',
        answer:
          'Un documento ejecutivo con hallazgos fotográficos, mapa de puntos vulnerables, matriz de riesgo por área y recomendaciones concretas de personal, consignas, accesos y tecnología.',
      },
      {
        question: '¿Puedo contratar el estudio aunque todavía no tenga guardias con ALERTA?',
        answer:
          'Sí. El estudio funciona de forma independiente para orientar tus decisiones de seguridad, o como fase 1 previa al despliegue operativo.',
      },
      {
        question: '¿Cuánto tiempo toma levantar el estudio en campo?',
        answer:
          'Dependiendo de la extensión del inmueble en Monterrey, Pesquería, Allende o la zona metropolitana, el levantamiento en sitio toma entre 1 y 3 días con entrega rápida del plan.',
      },
      {
        question: '¿Consideran protocolos para proyectos temporales y contingencias?',
        answer:
          'Sí. Evaluamos tanto la operación diaria 24/7 como escenarios extraordinarios: obras en curso, alta afluencia de proveedores, simulacros y respuesta ante urgencias.',
      },
    ],
  },

  'revision-personal': {
    key: 'revision-personal',
    topicLabel: 'Revisión de Personal',
    excerpt:
      'Validación profesional de historial laboral, entorno socioeconómico, confiabilidad y cumplimiento operativo para filtrar candidatos en reclutamiento o auditar equipos internos activos.',
    editorial: {
      eyebrow: 'CONFIABILIDAD DEL CAPITAL HUMANO',
      headline: 'La seguridad física empieza por las personas que integran tu operación.',
      paragraphOne:
        'Gran parte de las mermas operativas, fugas de información y conflictos internos se previenen antes de otorgar acceso a áreas sensibles. Nuestro servicio de Revisión de Personal valida de manera objetiva la trayectoria, estabilidad laboral, referencias comprobables y comportamiento bajo protocolo de candidatos y colaboradores.',
      paragraphTwo:
        'Trabajamos en dos frentes complementarios: filtros previos al ingreso durante tus procesos de reclutamiento —incluyendo contrataciones masivas para arranques en Pesquería, Apodaca o proyectos temporales— y auditorías periódicas de control interno para personal en funciones de almacén, caja, transporte o vigilancia.',
      highlights: [
        'Validación en Reclutamiento',
        'Auditorías de Control Interno',
        'Reducción de Rotación y Mermas',
        'Dictamen Ejecutivo Ágil',
      ],
    },
    faqs: [
      {
        question: '¿La revisión aplica únicamente para guardias o también para personal operativo y administrativo?',
        answer:
          'Aplica para cualquier puesto clave de tu organización: personal de almacén, choferes, cajeros, administrativos, personal escolar y elementos de seguridad propios.',
      },
      {
        question: '¿Qué aspectos se verifican en la evaluación de un candidato?',
        answer:
          'Se validan antecedentes documentales, historial y referencias laborales reales, consistencia de trayectoria, entorno y apego a normas internas de confiabilidad.',
      },
      {
        question: '¿Sirve para contratar personal temporal o de arranque en nuevas plantas?',
        answer:
          'Sí. Agilizamos evaluaciones por volumen para aperturas de planta (como en Pesquería o Apodaca) o cuadrillas temporales sin sacrificar rigor.',
      },
      {
        question: '¿Cómo ayuda este servicio al control interno de colaboradores actuales?',
        answer:
          'Permite realizar revisiones preventivas periódicas en áreas críticas, detectar inconsistencias a tiempo y reforzar la cultura de cumplimiento.',
      },
      {
        question: '¿Cuánto tardan en entregar resultados?',
        answer:
          'Manejamos tiempos ágiles adaptados a tu urgencia de contratación para no detener el ritmo de ingreso de talento.',
      },
    ],
  },

  'supervision-operaciones': {
    key: 'supervision-operaciones',
    topicLabel: 'Supervisión de Personal en Operaciones',
    excerpt:
      'Auditoría móvil aleatoria en campo las 24 horas con reportes fotográficos en tiempo real para verificar puntualidad, porte y cumplimiento de consignas de guardias propios o externos.',
    editorial: {
      eyebrow: 'CONTROL Y PRESENCIA EN CAMPO 24/7',
      headline: 'Garantiza que el estándar prometido se cumpla en cada turno nocturno y diurno.',
      paragraphOne:
        'Contar con vigilancia sin supervisión independiente suele derivar en relajación nocturna, fallas en bitácoras o relevos tardíos. Con nuestro servicio de Supervisión de Personal en Operaciones, patrullas supervisoras realizan visitas programadas y aleatorias durante las 24 horas para verificar en persona la operación de tus puntos de guardia.',
      paragraphTwo:
        'Auditamos tanto a tu plantilla interna propia como a proveedores externos de seguridad, entregándote evidencia inmediata por incidencia, puntualidad, porte (uniforme o traje) y apego a consignas en Monterrey y corredores industriales hasta Pesquería y Allende.',
      highlights: [
        'Rondas Aleatorias Día y Noche',
        'Auditamos Propios y Externos',
        'Reportes Digitales en Vivo',
        'Cobertura Regional 24/7',
      ],
    },
    faqs: [
      {
        question: '¿Pueden supervisar guardias que pertenecen a otra empresa o a nuestra propia nómina?',
        answer:
          'Sí. Precisamente ese es el valor central del servicio: brindamos una segunda mirada independiente sobre guardias internos propios o de terceros para asegurar que recibes el servicio que pagas.',
      },
      {
        question: '¿En qué horarios realizan las visitas de supervisión?',
        answer:
          'Las 24 horas del día, los 7 días de la semana, con especial énfasis en horarios nocturnos, madrugadas y cambios de turno donde suele ocurrir mayor relajación.',
      },
      {
        question: '¿Qué revisa el supervisor en cada visita aleatoria?',
        answer:
          'Asistencia puntual, estado de alerta, porte correcto de uniforme o traje, orden en bitácoras, resguardo de equipo de comunicación y cumplimiento exacto de consignas del puesto.',
      },
      {
        question: '¿Qué pasa si detectan una ausencia o incidencia urgente en sitio?',
        answer:
          'Se notifica en vivo al responsable asignado con evidencia inmediata y, en esquemas con cobertura integral ALERTA, activamos apoyo o relevo prioritario.',
      },
      {
        question: '¿Se puede contratar solo por un proyecto temporal o auditoría mensual?',
        answer:
          'Sí. Ofrecemos tanto pólizas continuas 24/7 como campañas temporales de auditoría de campo según tu necesidad.',
      },
    ],
  },
};
