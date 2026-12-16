import { buildDynamicLandingFaqs, type DynamicLandingEntry } from './landingService';
import staticSeoRoutesJson from '../data/staticSeoRoutes.json';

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

const STATIC_ROUTE_SEO = staticSeoRoutesJson as Record<
  string,
  Omit<SeoMetadataSpec, 'robots' | 'ogImage'> & { robots?: string }
>;

function humanizeSlug(slug: string): string {
  return (slug || '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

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
      if (params.dynamicLoading) {
        const provisional = humanizeSlug(canonicalSlug) || 'Nuevo León';
        return {
          title: `${provisional} | ALERTA Seguridad Privada`,
          description: `Consulta cobertura de ${provisional} con ALERTA Seguridad Privada en Nuevo León. Personal certificado, registro REPSE y atención 24/7.`,
          keywords: `${provisional}, seguridad privada nuevo leon, alerta seguridad repse`,
          canonicalPath,
          robots: 'index, follow',
          ogImage: `${origin}${DEFAULT_OG_IMAGE}`,
        };
      }
      return {
        title: 'Zona no encontrada | ALERTA Seguridad Privada',
        description:
          'Esta landing regional no está disponible. Explora nuestras zonas de cobertura y servicios de seguridad privada en Nuevo León.',
        keywords: 'seguridad privada nuevo leon, zonas cobertura alerta',
        canonicalPath,
        robots: 'noindex, follow',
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
