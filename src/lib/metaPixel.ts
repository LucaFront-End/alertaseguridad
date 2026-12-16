export type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

interface PendingMetaEvent {
  eventName: string;
  payload?: Record<string, unknown>;
}

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
    dataLayer?: Array<Record<string, unknown>>;
    _alertaMetaInitializedIds?: Set<string>;
    _alertaPendingMetaEvents?: PendingMetaEvent[];
    _alertaTrackingResolved?: boolean;
  }
}

let pixelInitialized = false;

function ensureMetaPixel(): FbqFn | undefined {
  if (typeof window === 'undefined') return undefined;

  if (typeof window.fbq === 'function') {
    return window.fbq;
  }

  const pixelId = (
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_META_PIXEL_ID ?? ''
  ).trim();

  if (!pixelId || pixelInitialized) {
    return window.fbq;
  }

  pixelInitialized = true;

  const fbqStub: FbqFn = function (...args: unknown[]) {
    if (fbqStub.callMethod) {
      fbqStub.callMethod(...args);
    } else {
      fbqStub.queue?.push(args);
    }
  };
  fbqStub.queue = [];
  fbqStub.loaded = true;
  fbqStub.version = '2.0';
  fbqStub.push = (...args: unknown[]) => fbqStub(...args);

  window.fbq = fbqStub;
  if (!window._fbq) window._fbq = fbqStub;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbqStub('init', pixelId);
  return fbqStub;
}

export function flushPendingMetaPixelEvents(): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  const pending = window._alertaPendingMetaEvents;
  if (!Array.isArray(pending) || pending.length === 0) return;

  window._alertaPendingMetaEvents = [];
  for (const item of pending) {
    if (!item?.eventName) continue;
    if (item.payload) {
      window.fbq('track', item.eventName, item.payload);
    } else {
      window.fbq('track', item.eventName);
    }
  }
}

function dispatchPixelEvent(
  eventName: string,
  payload?: Record<string, unknown>
) {
  if (typeof window === 'undefined') return;

  const fbq = ensureMetaPixel();
  if (fbq) {
    if (payload) {
      fbq('track', eventName, payload);
    } else {
      fbq('track', eventName);
    }
  } else if (!window._alertaTrackingResolved) {
    if (!Array.isArray(window._alertaPendingMetaEvents)) {
      window._alertaPendingMetaEvents = [];
    }
    if (window._alertaPendingMetaEvents.length < 25) {
      window._alertaPendingMetaEvents.push({ eventName, payload });
    }
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: `meta_${eventName}`,
      ...(payload ?? {}),
    });
  }
}

export function trackPageView() {
  dispatchPixelEvent('PageView');
}

export function trackViewContent(params: {
  contentId: string;
  contentName: string;
  contentCategory: string;
}) {
  dispatchPixelEvent('ViewContent', {
    content_ids: [params.contentId],
    content_name: params.contentName,
    content_category: params.contentCategory,
    content_type: 'service_area',
  });
}

export function trackLeadCotizacion(params: {
  vertical: string;
  city: string;
  sourcePage: string;
  referenceCode: string;
}) {
  dispatchPixelEvent('Lead', {
    content_ids: [params.referenceCode],
    content_name: params.vertical || 'Cotización Seguridad Privada',
    content_category: params.city || 'Nuevo León',
    content_type: 'security_quote',
    source_page: params.sourcePage,
  });
}

export function trackLeadBrochure(params: {
  city: string;
  sourcePage: string;
  referenceCode: string;
}) {
  dispatchPixelEvent('Lead', {
    content_ids: [params.referenceCode],
    content_name: 'Descarga Brochure PDF ALERTA',
    content_category: params.city || 'Nuevo León',
    content_type: 'brochure_download',
    source_page: params.sourcePage,
  });
}

export function trackContactChannel(params: {
  channel: string;
  city?: string;
  sourcePage?: string;
}) {
  dispatchPixelEvent('Contact', {
    content_name: params.channel,
    content_category: params.city || 'Nuevo León',
    source_page: params.sourcePage || '',
  });
}

export function trackJobApplication(params: {
  vacancyTitle: string;
  city: string;
  area?: string;
  referenceCode: string;
}) {
  dispatchPixelEvent('SubmitApplication', {
    content_ids: [params.referenceCode],
    content_name: params.vacancyTitle,
    content_category: params.city || 'Nuevo León',
    area: params.area || 'Operaciones',
  });
}
