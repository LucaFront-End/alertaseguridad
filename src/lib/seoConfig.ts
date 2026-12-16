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
    title: 'Empresa de Seguridad Privada en Monterrey | ALERTA Seguridad Privada',
    description:
      'ALERTA Seguridad Privada ofrece soluciones de vigilancia para empresas, industrias e instituciones en Monterrey y Nuevo León. Solicita una cotización.',
    keywords:
      'seguridad privada monterrey, guardias de seguridad privada, seguridad industrial nuevo leon, alerta seguridad privada repse',
    canonicalPath: '/',
  },
  '/propuesta-clara': {
    title: 'Empresa de Seguridad Privada en Monterrey | ALERTA Seguridad Privada',
    description:
      'ALERTA Seguridad Privada ofrece soluciones de vigilancia para empresas, industrias e instituciones en Monterrey y Nuevo León. Solicita una cotización.',
    keywords:
      'seguridad privada ejecutiva, guardias con traje monterrey, seguridad privada 24/7, alerta seguridad',
    canonicalPath: '/propuesta-clara',
    robots: 'noindex, nofollow',
  },
  '/inicio-claro': {
    title: 'Empresa de Seguridad Privada en Monterrey | ALERTA Seguridad Privada',
    description:
      'ALERTA Seguridad Privada ofrece soluciones de vigilancia para empresas, industrias e instituciones en Monterrey y Nuevo León. Solicita una cotización.',
    keywords:
      'seguridad privada ejecutiva, guardias con traje monterrey, seguridad privada 24/7, alerta seguridad',
    canonicalPath: '/propuesta-clara',
    robots: 'noindex, nofollow',
  },
  '/nosotros': {
    title: 'Conoce ALERTA Seguridad Privada | Empresa de Seguridad Privada',
    description:
      'Conoce a ALERTA Seguridad Privada, nuestro enfoque de prevención y vigilancia y nuestro compromiso con la protección de instalaciones y personas.',
    keywords:
      'empresa seguridad privada monterrey historia, alerta seguridad repse, permiso dcsesspnl 798-26/i',
    canonicalPath: '/nosotros',
  },
  '/bolsa-de-trabajo': {
    title: 'Bolsa de Trabajo en Seguridad Privada | ALERTA Seguridad Privada',
    description:
      '¿Buscas empleo como guardia de seguridad en Monterrey o Nuevo León? Consulta la bolsa de trabajo de ALERTA y conoce cómo postularte a nuestro equipo.',
    keywords:
      'vacantes guardia de seguridad monterrey, bolsa de trabajo seguridad privada apodaca pesqueria allende',
    canonicalPath: '/bolsa-de-trabajo',
  },
  '/contacto': {
    title: 'Cotización de Seguridad Privada | ALERTA Seguridad Privada Monterrey',
    description:
      'Solicita una cotización de seguridad privada en Monterrey y Nuevo León. Contacta a ALERTA por WhatsApp al 81 1480 8277 y cuéntanos tus necesidades.',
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
    title: 'Servicios de Seguridad Privada en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Conoce nuestros servicios de guardias de seguridad, prevención de riesgos, revisión y supervisión de personal en operaciones. Solicita información.',
    keywords:
      'servicios seguridad privada monterrey, guardias intramuros, estudio de riesgos, supervision operaciones',
    canonicalPath: '/servicios',
  },
  '/servicios/seguridad-privada': {
    title: 'Guardias de Seguridad Privada en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Contrata servicios de guardias de seguridad privada para proteger tus instalaciones y controlar accesos en Nuevo León. Solicita una propuesta a ALERTA.',
    keywords:
      'guardias de seguridad intramuros monterrey, vigilancia 24/7, seguridad privada repse',
    canonicalPath: '/servicios/seguridad-privada',
  },
  '/servicios/estudio-de-prevencion-y-riesgos': {
    title: 'Estudios de Prevención y Riesgos en Monterrey | ALERTA Seguridad Privada',
    description:
      'Identifica riesgos y áreas de oportunidad en tus instalaciones con un estudio de prevención y riesgos de ALERTA Seguridad Privada en Nuevo León.',
    keywords:
      'estudio de prevencion y riesgos seguridad, auditoria perimetral monterrey, analisis vulnerabilidades planta',
    canonicalPath: '/servicios/estudio-de-prevencion-y-riesgos',
  },
  '/servicios/revision-de-personal': {
    title: 'Servicio de Revisión de Personal en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Refuerza tus protocolos de seguridad con el servicio de revisión de personal de ALERTA. Solicita información para tu empresa o instalación en Nuevo León.',
    keywords:
      'revision de personal monterrey, estudios socioeconomicos confiabilidad, filtro talento seguridad',
    canonicalPath: '/servicios/revision-de-personal',
  },
  '/servicios/supervision-en-operaciones': {
    title: 'Supervisión de Personal en Operaciones | ALERTA Seguridad Privada',
    description:
      'Fortalece el cumplimiento de los procedimientos de seguridad con la supervisión de personal en operaciones de ALERTA Seguridad Privada en Nuevo León.',
    keywords:
      'supervision operativa seguridad privada, rondines patrulla 24/7 monterrey, auditoria guardias',
    canonicalPath: '/servicios/supervision-en-operaciones',
  },
  '/industrias': {
    title: 'Seguridad Privada por Industria en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Soluciones de seguridad privada para bancos, escuelas, fábricas, empresas y eventos en Nuevo León. Conoce nuestros servicios para cada sector.',
    keywords:
      'seguridad por industria monterrey, vigilancia fabricas escuelas bancos empresas eventos',
    canonicalPath: '/industrias',
  },
  '/industrias/fabricas': {
    title: 'Seguridad Privada Industrial en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Protege fábricas, plantas e instalaciones industriales con servicios de vigilancia y seguridad privada en Nuevo León. Solicita una cotización a ALERTA.',
    keywords:
      'seguridad para fabricas nuevo leon, guardias naves industriales apodaca pesqueria',
    canonicalPath: '/industrias/fabricas',
  },
  '/industrias/escuelas': {
    title: 'Seguridad Privada para Escuelas en Monterrey | ALERTA Seguridad Privada',
    description:
      'Refuerza la vigilancia y el control de accesos de escuelas e instituciones educativas en Monterrey con ALERTA Seguridad Privada. Solicita información.',
    keywords:
      'seguridad privada escuelas monterrey, vigilancia colegios campus nuevo leon',
    canonicalPath: '/industrias/escuelas',
  },
  '/industrias/bancos': {
    title: 'Seguridad Privada para Bancos en Nuevo León | ALERTA Seguridad Privada',
    description:
      'Protege instalaciones bancarias, colaboradores y usuarios con servicios de seguridad privada para bancos en Nuevo León. Solicita una propuesta a ALERTA.',
    keywords:
      'seguridad privada bancos monterrey, guardias instituciones financieras traje ejecutivo',
    canonicalPath: '/industrias/bancos',
  },
  '/industrias/empresas': {
    title: 'Seguridad Privada para Empresas en Monterrey | ALERTA Seguridad Privada',
    description:
      'Contrata seguridad privada para empresas, oficinas y corporativos en Monterrey. Protege tu patrimonio e instalaciones con una propuesta de ALERTA.',
    keywords:
      'seguridad privada empresas corporativos monterrey, guardias oficinas san pedro',
    canonicalPath: '/industrias/empresas',
  },
  '/industrias/eventos': {
    title: 'Seguridad Privada para Eventos en Monterrey | ALERTA Seguridad Privada',
    description:
      'Organiza tus eventos con servicios de seguridad privada, vigilancia y control de accesos en Monterrey y Nuevo León. Solicita una cotización a ALERTA.',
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
