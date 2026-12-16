import { buildDynamicLandingFaqs, type DynamicLandingEntry } from './landingService';

export const BRAND_NAME = 'ALERTA® Seguridad Privada';
export const DEFAULT_SITE_ORIGIN = 'https://alertaseguridad.mx';
export const DEFAULT_OG_IMAGE = '/images/services/service-guardia-intramuros.jpg';

export interface SeoMetadataSpec {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  robots: string;
  ogImage: string;
  jsonLd?: Record<string, unknown>;
}

const STATIC_ROUTE_SEO: Record<
  string,
  Omit<SeoMetadataSpec, 'robots' | 'ogImage'> & { robots?: string }
> = {
  '/': {
    title: 'ALERTA® Seguridad Privada — Monterrey y Nuevo León | REPSE Vigente',
    description:
      'Alerta Seguridad brinda protección y vigilancia intramuros con +25 años de experiencia, registro REPSE y permiso DCSESSPNL/798-26/I en Monterrey, Pesquería, Allende y Nuevo León.',
    keywords:
      'seguridad privada monterrey, guardias de seguridad privada, seguridad industrial nuevo leon, alerta seguridad privada repse',
    canonicalPath: '/',
  },
  '/propuesta-clara': {
    title: 'ALERTA® Seguridad Privada — Propuesta Ejecutiva | Monterrey y Nuevo León',
    description:
      'Guardias de seguridad privada intramuros con uniforme táctico o traje ejecutivo, proyectos temporales, urgencias y cobertura continua 24/7 en Nuevo León.',
    keywords:
      'seguridad privada ejecutiva, guardias con traje monterrey, seguridad privada 24/7, alerta seguridad',
    canonicalPath: '/propuesta-clara',
  },
  '/inicio-claro': {
    title: 'ALERTA® Seguridad Privada — Propuesta Ejecutiva | Monterrey y Nuevo León',
    description:
      'Guardias de seguridad privada intramuros con uniforme táctico o traje ejecutivo, proyectos temporales, urgencias y cobertura continua 24/7 en Nuevo León.',
    keywords:
      'seguridad privada ejecutiva, guardias con traje monterrey, seguridad privada 24/7, alerta seguridad',
    canonicalPath: '/propuesta-clara',
  },
  '/nosotros': {
    title: 'Nosotros · +25 Años en Seguridad Privada | ALERTA® Monterrey',
    description:
      'Conoce la historia de ALERTA Seguridad Privada desde el año 2000 en Monterrey: certificaciones, registro REPSE vigente y supervisión operativa real 24/7.',
    keywords:
      'empresa seguridad privada monterrey historia, alerta seguridad repse, permiso dcsesspnl 798-26/i',
    canonicalPath: '/nosotros',
  },
  '/bolsa-de-trabajo': {
    title: 'Bolsa de Trabajo · Guardias y Supervisores en Nuevo León | ALERTA®',
    description:
      'Únete a ALERTA Seguridad Privada: IMSS 100% desde el primer día, pago puntual y vacantes de guardia intramuros, traje ejecutivo y supervisor en Nuevo León.',
    keywords:
      'vacantes guardia de seguridad monterrey, bolsa de trabajo seguridad privada apodaca pesqueria allende',
    canonicalPath: '/bolsa-de-trabajo',
  },
  '/contacto': {
    title: 'Contacto y Cotización 24/7 | ALERTA® Seguridad Privada',
    description:
      'Solicita un diagnóstico táctico sin costo para tu empresa, planta industrial, colegio o residencial en Monterrey, San Pedro, Apodaca, Pesquería y Allende.',
    keywords:
      'cotizar seguridad privada monterrey, telefono alerta seguridad, presupuesto guardias intramuros',
    canonicalPath: '/contacto',
  },
  '/zonas': {
    title: 'Zonas de Cobertura y Municipios en Nuevo León | ALERTA® Seguridad Privada',
    description:
      'Directorio completo de municipios, corredores y parques industriales en Nuevo León donde ALERTA despliega guardias de seguridad privada 24/7 con registro REPSE.',
    keywords:
      'seguridad privada nuevo leon, vigilancia monterrey san pedro apodaca pesqueria allende, zonas cobertura alerta',
    canonicalPath: '/zonas',
  },
  '/ciudades': {
    title: 'Zonas de Cobertura y Municipios en Nuevo León | ALERTA® Seguridad Privada',
    description:
      'Directorio completo de municipios, corredores y parques industriales en Nuevo León donde ALERTA despliega guardias de seguridad privada 24/7 con registro REPSE.',
    keywords:
      'seguridad privada nuevo leon, vigilancia monterrey san pedro apodaca pesqueria allende, zonas cobertura alerta',
    canonicalPath: '/zonas',
  },
  '/servicios': {
    title: 'Servicios de Seguridad Privada Integral | ALERTA® Monterrey',
    description:
      'Cuatro disciplinas de protección: seguridad privada intramuros, estudio de prevención y riesgos, revisión de personal y supervisión en operaciones 24/7.',
    keywords:
      'servicios seguridad privada monterrey, guardias intramuros, estudio de riesgos, supervision operaciones',
    canonicalPath: '/servicios',
  },
  '/servicios/seguridad-privada': {
    title: 'Seguridad Privada Intramuros 24/7 | ALERTA® Monterrey',
    description:
      'Guardias de seguridad intramuros certificados con uniforme táctico o traje ejecutivo para turnos permanentes, proyectos temporales y urgencias en Nuevo León.',
    keywords:
      'guardias de seguridad intramuros monterrey, vigilancia 24/7, seguridad privada repse',
    canonicalPath: '/servicios/seguridad-privada',
  },
  '/servicios/estudio-de-prevencion-y-riesgos': {
    title: 'Estudio de Áreas de Prevención y Riesgos | ALERTA® Seguridad Privada',
    description:
      'Auditoría física, operativa y estructural en sitio para detectar puntos ciegos, vulnerabilidades de acceso y riesgos perimetrales antes de incidentes.',
    keywords:
      'estudio de prevencion y riesgos seguridad, auditoria perimetral monterrey, analisis vulnerabilidades planta',
    canonicalPath: '/servicios/estudio-de-prevencion-y-riesgos',
  },
  '/servicios/revision-de-personal': {
    title: 'Revisión y Validación de Personal | ALERTA® Seguridad Privada',
    description:
      'Validación profesional de historial laboral, entorno socioeconómico, confiabilidad y cumplimiento operativo para candidatos y equipos internos.',
    keywords:
      'revision de personal monterrey, estudios socioeconomicos confiabilidad, filtro talento seguridad',
    canonicalPath: '/servicios/revision-de-personal',
  },
  '/servicios/supervision-en-operaciones': {
    title: 'Supervisión Móvil en Operaciones 24/7 | ALERTA® Seguridad Privada',
    description:
      'Auditoría móvil aleatoria en campo las 24 horas con reportes fotográficos en tiempo real para verificar puntualidad, porte y consignas.',
    keywords:
      'supervision operativa seguridad privada, rondines patrulla 24/7 monterrey, auditoria guardias',
    canonicalPath: '/servicios/supervision-en-operaciones',
  },
  '/industrias': {
    title: 'Soluciones de Seguridad Privada por Industria | ALERTA® Nuevo León',
    description:
      'Esquemas diseñados para fábricas y parques industriales, escuelas y campus, bancos, corporativos empresariales y eventos VIP en Nuevo León.',
    keywords:
      'seguridad por industria monterrey, vigilancia fabricas escuelas bancos empresas eventos',
    canonicalPath: '/industrias',
  },
  '/industrias/fabricas': {
    title: 'Seguridad Privada para Fábricas y Parques Industriales | ALERTA®',
    description:
      'Control de accesos, casetas, básculas y andenes 24/7 en parques industriales de Monterrey, Apodaca, Escobedo, Santa Catarina, Ciénega y Pesquería.',
    keywords:
      'seguridad para fabricas nuevo leon, guardias naves industriales apodaca pesqueria',
    canonicalPath: '/industrias/fabricas',
  },
  '/industrias/escuelas': {
    title: 'Seguridad Privada para Escuelas y Campus | ALERTA® Monterrey',
    description:
      'Filtros escolares con trato humano, orden vial en accesos y resguardo 24/7 para colegios, universidades y campus académicos.',
    keywords:
      'seguridad privada escuelas monterrey, vigilancia colegios campus nuevo leon',
    canonicalPath: '/industrias/escuelas',
  },
  '/industrias/bancos': {
    title: 'Seguridad Privada para Bancos e Instituciones Financieras | ALERTA®',
    description:
      'Elementos evaluados en traje ejecutivo o uniforme para sucursales, exclusas, apertura y cierre seguro.',
    keywords:
      'seguridad privada bancos monterrey, guardias instituciones financieras traje ejecutivo',
    canonicalPath: '/industrias/bancos',
  },
  '/industrias/empresas': {
    title: 'Seguridad Privada para Empresas y Corporativos | ALERTA® Monterrey',
    description:
      'Anfitrionía en traje ejecutivo para lobbies y recepción combinada con resguardo 24/7 de edificios, oficinas y estacionamientos.',
    keywords:
      'seguridad privada empresas corporativos monterrey, guardias oficinas san pedro',
    canonicalPath: '/industrias/empresas',
  },
  '/industrias/eventos': {
    title: 'Seguridad Privada para Eventos VIP y Corporativos | ALERTA®',
    description:
      'Proyectos temporales y activaciones de urgencia con porte en traje sastre, acreditación VIP y control de aforos sin fricción.',
    keywords:
      'seguridad para eventos vip monterrey, guardias traje sastre eventos empresariales',
    canonicalPath: '/industrias/eventos',
  },
  '/meta-admin': {
    title: 'Administrador Meta Pixel & Tracking | ALERTA® Seguridad Privada',
    description:
      'Consola privada de administración de Meta Pixel, scripts globales y sitemaps SEO de ALERTA® Seguridad Privada.',
    keywords: 'alerta seguridad meta admin',
    canonicalPath: '/meta-admin',
    robots: 'noindex, nofollow',
  },
  '/admin-meta': {
    title: 'Administrador Meta Pixel & Tracking | ALERTA® Seguridad Privada',
    description:
      'Consola privada de administración de Meta Pixel, scripts globales y sitemaps SEO de ALERTA® Seguridad Privada.',
    keywords: 'alerta seguridad meta admin',
    canonicalPath: '/admin-meta',
    robots: 'noindex, nofollow',
  },
};

function buildOrganizationSchema(origin: string): Record<string, unknown> {
  return {
    '@type': 'LocalBusiness',
    name: BRAND_NAME,
    url: origin,
    telephone: '+52-81-1480-8277',
    email: 'contacto@alertaseguridad.mx',
    identifier: 'DCSESSPNL/798-26/I',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ramón Treviño 1840, Terminal',
      addressLocality: 'Monterrey',
      addressRegion: 'Nuevo León',
      postalCode: '64580',
      addressCountry: 'MX',
    },
  };
}

export function resolveAlertaSeoMetadata(params: {
  pathname: string;
  origin?: string;
  activeLanding?: DynamicLandingEntry | null;
  dynamicLoading?: boolean;
}): SeoMetadataSpec {
  const origin = (params.origin || DEFAULT_SITE_ORIGIN).replace(/\/+$/, '');
  const cleanPath = (params.pathname || '/').replace(/\/+$/, '') || '/';

  const isDynamicRoute =
    cleanPath.startsWith('/ciudades/') ||
    cleanPath.startsWith('/zonas/') ||
    cleanPath.startsWith('/cobertura/') ||
    cleanPath.startsWith('/landing/');

  if (isDynamicRoute) {
    const landing = params.activeLanding;
    const rawSlug = decodeURIComponent(
      cleanPath.replace(/^\/(ciudades|zonas|cobertura|landing)\//i, '')
    )
      .replace(/^\/+|\/+$/g, '')
      .toLowerCase();

    const canonicalSlug = landing?.slug || rawSlug || 'monterrey';
    const canonicalPath = `/ciudades/${canonicalSlug}`;

    if (!landing) {
      const staticFallback = STATIC_ROUTE_SEO['/zonas'];
      return {
        ...staticFallback,
        canonicalPath,
        robots: params.dynamicLoading ? 'index, follow' : 'noindex, follow',
        ogImage: `${origin}${DEFAULT_OG_IMAGE}`,
      };
    }

    const faqs = buildDynamicLandingFaqs(landing);

    return {
      title: landing.metaTitle,
      description: landing.metaDescription,
      keywords: landing.keywords,
      canonicalPath,
      robots: 'index, follow',
      ogImage: `${origin}${DEFAULT_OG_IMAGE}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            ...buildOrganizationSchema(origin),
            areaServed: `${landing.ciudad}, ${landing.estado}`,
          },
          {
            '@type': 'WebPage',
            name: landing.metaTitle,
            description: landing.metaDescription,
            url: `${origin}${canonicalPath}`,
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ],
      },
    };
  }

  const staticEntry = STATIC_ROUTE_SEO[cleanPath] || STATIC_ROUTE_SEO['/'];
  return {
    ...staticEntry,
    robots: staticEntry.robots || 'index, follow',
    ogImage: `${origin}${DEFAULT_OG_IMAGE}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationSchema(origin),
        {
          '@type': cleanPath === '/zonas' ? 'CollectionPage' : 'WebPage',
          name: staticEntry.title,
          description: staticEntry.description,
          url: `${origin}${staticEntry.canonicalPath}`,
        },
      ],
    },
  };
}
