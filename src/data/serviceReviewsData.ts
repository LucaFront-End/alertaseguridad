export type ReviewServiceFocus =
  | 'all'
  | 'seguridad-privada'
  | 'prevencion'
  | 'personal'
  | 'supervision';

export interface ServiceReviewItem {
  id: string;
  company: string;
  sector: string;
  serviceTag: Exclude<ReviewServiceFocus, 'all'>;
  author: string;
  role: string;
  initials: string;
  quote: string;
  imageUrl: string;
}

export const SERVICE_REVIEWS: ServiceReviewItem[] = [
  {
    id: 'rev-plaza',
    company: 'Plaza Comercial Valle',
    sector: 'COMERCIAL',
    serviceTag: 'seguridad-privada',
    author: 'Jorge Ramírez',
    role: 'Gerente de Operaciones · Plaza Comercial Valle',
    initials: 'JR',
    quote:
      'Su presencia en pasillos y locales redujo mermas desde el primer trimestre sin incomodar a nuestros visitantes.',
    imageUrl: '/images/reviews/review-plaza-comercial.jpg',
  },
  {
    id: 'rev-logistica',
    company: 'Logística Industrial del Norte',
    sector: 'INDUSTRIAL',
    serviceTag: 'seguridad-privada',
    author: 'Javier Morales',
    role: 'Director de Operaciones · Logística del Norte',
    initials: 'JM',
    quote:
      'El control de andenes, transportistas y bitácora digital en caseta nos dio trazabilidad total de carga 24/7.',
    imageUrl: '/images/reviews/review-parque-logistico.jpg',
  },
  {
    id: 'rev-eventos',
    company: 'Monterrey Productions',
    sector: 'EVENTOS VIP',
    serviceTag: 'seguridad-privada',
    author: 'Luis Hernández',
    role: 'Director de Producción · Monterrey Productions',
    initials: 'LH',
    quote:
      'Coordinación ejecutiva completamente discreta en accesos VIP; manejan grandes aforos sin generar tensión.',
    imageUrl: '/images/reviews/review-evento-ejecutivo.jpg',
  },
  {
    id: 'rev-residencial',
    company: 'Fraccionamiento Las Cumbres',
    sector: 'RESIDENCIAL',
    serviceTag: 'seguridad-privada',
    author: 'María Gómez',
    role: 'Administradora · Las Cumbres',
    initials: 'MG',
    quote:
      'Criterio firme y trato impecable en caseta residencial. Nuestras familias sienten respaldo real día y noche.',
    imageUrl: '/images/reviews/review-residencial-cumbres.jpg',
  },
  {
    id: 'rev-torre',
    company: 'Corporativo Valle Oriente',
    sector: 'EMPRESARIAL',
    serviceTag: 'seguridad-privada',
    author: 'Alejandro Garza',
    role: 'Facilities Manager · Valle Oriente',
    initials: 'AG',
    quote:
      'En el lobby corporativo proyectan exactamente la imagen ejecutiva y el control de torniquetes que exigimos.',
    imageUrl: '/images/reviews/review-torre-financiera.jpg',
  },
  {
    id: 'rev-prevencion',
    company: 'Manufactura Poniente',
    sector: 'PREVENCIÓN',
    serviceTag: 'prevencion',
    author: 'Ricardo Treviño',
    role: 'Jefe de Seguridad Patrimonial · Santa Catarina',
    initials: 'RT',
    quote:
      'El estudio preventivo detectó cuatro puntos ciegos perimetrales antes de inaugurar nuestra nueva planta.',
    imageUrl: '/images/reviews/review-prevencion-planta.jpg',
  },
  {
    id: 'rev-bodega',
    company: 'CEDIS Santa Catarina',
    sector: 'PREVENCIÓN',
    serviceTag: 'prevencion',
    author: 'Sofía Villarreal',
    role: 'Directora de Cadena de Suministro',
    initials: 'SV',
    quote:
      'Rediseñaron los recorridos nocturnos y blindaron cortinas de carga; las incidencias fuera de horario bajaron a cero.',
    imageUrl: '/images/reviews/review-bodega-nocturna.jpg',
  },
  {
    id: 'rev-validacion',
    company: 'Grupo Corporativo Regio',
    sector: 'REVISIÓN HUMANA',
    serviceTag: 'personal',
    author: 'Carmen Elizondo',
    role: 'Directora de Talento · Monterrey',
    initials: 'CE',
    quote:
      'Validar historial y confiabilidad antes de contratar blindó áreas sensibles y redujo nuestra rotación operativa.',
    imageUrl: '/images/reviews/review-validacion-talento.jpg',
  },
  {
    id: 'rev-supervision',
    company: 'Parque Empresarial Apodaca',
    sector: 'SUPERVISIÓN',
    serviceTag: 'supervision',
    author: 'Fernando Cantú',
    role: 'Gerente de Parque Industrial · Apodaca',
    initials: 'FC',
    quote:
      'Sus visitas sorpresa nocturnas con reporte inmediato mantienen el estándar de cada turno al cien por ciento.',
    imageUrl: '/images/reviews/review-supervision-nocturna.jpg',
  },
];

export function getReviewsForPage(
  focus: ReviewServiceFocus = 'all'
): ServiceReviewItem[] {
  if (focus === 'all') {
    return SERVICE_REVIEWS;
  }
  const primary = SERVICE_REVIEWS.filter((r) => r.serviceTag === focus);
  const secondary = SERVICE_REVIEWS.filter((r) => r.serviceTag !== focus);
  return [...primary, ...secondary];
}
