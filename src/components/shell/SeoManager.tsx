import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { DynamicLandingEntry } from '../../lib/landingService';
import {
  BRAND_NAME,
  DEFAULT_SITE_ORIGIN,
  resolveAlertaSeoMetadata,
} from '../../lib/seoConfig';

interface SeoManagerProps {
  activeLanding: DynamicLandingEntry | null;
  dynamicLoading?: boolean;
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(
    `meta[${attrName}="${attrValue}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector(
    'link[rel="canonical"]'
  ) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(payload?: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('alerta-seo-jsonld');
  if (!payload) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'alerta-seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function SeoManager({
  activeLanding,
  dynamicLoading = false,
}: SeoManagerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const origin =
      typeof window !== 'undefined' &&
      !window.location.origin.includes('localhost') &&
      !window.location.origin.startsWith('http://127.')
        ? window.location.origin
        : DEFAULT_SITE_ORIGIN;

    const seo = resolveAlertaSeoMetadata({
      pathname,
      origin,
      activeLanding,
      dynamicLoading,
    });

    const canonicalUrl = `${origin}${seo.canonicalPath}`;
    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords);
    upsertMetaTag('name', 'robots', seo.robots);

    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', BRAND_NAME);
    upsertMetaTag('property', 'og:locale', 'es_MX');
    upsertMetaTag('property', 'og:image', seo.ogImage);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.ogImage);

    upsertCanonical(canonicalUrl);
    upsertJsonLd(seo.jsonLd);
  }, [pathname, activeLanding, dynamicLoading]);

  return null;
}
