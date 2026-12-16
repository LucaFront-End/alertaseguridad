export const ALERTA_WA_NUMBER = '528114808277';

export const REPSE_WA_MESSAGE =
  'SWRPS- Hola quisiera más información sobre sus servicios de Seguridad Privada';

export const GENERAL_SW_WA_MESSAGE =
  'SW- Hola, quisiera más información sobre sus servicios de Seguridad Privada.';

export function buildRepseWhatsAppUrl(): string {
  return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(REPSE_WA_MESSAGE)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(GENERAL_SW_WA_MESSAGE)}`;
}

export const NL_CITY_OPTIONS = [
  'Monterrey',
  'San Pedro Garza García',
  'Apodaca',
  'Guadalupe',
  'Santa Catarina',
  'Pesquería',
  'Allende',
  'Otro Municipio',
] as const;

const LANDING_STORAGE_KEY = 'alerta_initial_landing';

export function captureInitialLandingOrigin(): string {
  if (typeof window === 'undefined') return '/';
  try {
    const existing = window.sessionStorage.getItem(LANDING_STORAGE_KEY);
    if (existing) return existing;
    const current =
      `${window.location.pathname}${window.location.search}` || '/';
    window.sessionStorage.setItem(LANDING_STORAGE_KEY, current);
    return current;
  } catch {
    return '/';
  }
}

export function getInitialLandingOrigin(): string {
  if (typeof window === 'undefined') return '/';
  try {
    return (
      window.sessionStorage.getItem(LANDING_STORAGE_KEY) ||
      `${window.location.pathname}${window.location.search}` ||
      '/'
    );
  } catch {
    return '/';
  }
}

export function getCurrentPageOrigin(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search}` || '/';
}

export function buildDirectWhatsAppUrl(topic?: string): string {
  const origin = getCurrentPageOrigin();
  const lines = [
    topic
      ? 'SW- Hola equipo de ALERTA Seguridad Privada,'
      : GENERAL_SW_WA_MESSAGE,
    ...(topic
      ? [`me gustaría recibir información y cotización sobre: ${topic}.`]
      : []),
    `Página de origen: ${origin}`,
  ];
  return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function ensureSwWhatsAppPrefix(
  rawUrl?: string | null,
  fallbackTopic?: string
): string {
  const clean = (rawUrl || '').trim();
  if (!clean || /wa\.link\//i.test(clean)) {
    return fallbackTopic
      ? buildDirectWhatsAppUrl(fallbackTopic)
      : buildGeneralWhatsAppUrl();
  }

  try {
    const parsed = new URL(clean);
    const host = parsed.hostname.toLowerCase();
    if (host.includes('wa.me') || host.includes('whatsapp.com')) {
      const text = (parsed.searchParams.get('text') || '').trim();
      if (!text) {
        return fallbackTopic
          ? buildDirectWhatsAppUrl(fallbackTopic)
          : buildGeneralWhatsAppUrl();
      }
      if (/^(SWRPS-|SW-)\s*/i.test(text)) {
        return clean;
      }
      return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(`SW- ${text}`)}`;
    }
  } catch {
    // Fallback cleanly if malformed URL
  }

  return clean;
}

export interface FormSummaryWhatsAppParams {
  vertical: string;
  scheme: string;
  city: string;
  companyOrName: string;
  phone: string;
  email: string;
  promoCode?: string;
  referenceCode?: string;
  sourcePage: string;
}

export function buildFormSummaryWhatsAppUrl(
  data: FormSummaryWhatsAppParams
): string {
  const lines = [
    'SW- Hola equipo de ALERTA Seguridad Privada, envío el resumen de mi solicitud:',
    `• Servicio / Sector: ${data.vertical || 'No especificado'}`,
    `• Esquema y Porte: ${data.scheme || 'Permanente 24/7'}`,
    `• Ciudad / Municipio: ${data.city || 'Monterrey'}`,
    `• Empresa o Nombre: ${data.companyOrName.trim() || 'Pendiente por confirmar'}`,
    `• Teléfono: ${data.phone.trim() || 'Pendiente por confirmar'}`,
    `• Correo: ${data.email.trim() || 'Pendiente por confirmar'}`,
  ];

  if (data.promoCode?.trim()) {
    lines.push(`• Código Especial: ${data.promoCode.trim()}`);
  }
  if (data.referenceCode?.trim()) {
    lines.push(`• Folio de Solicitud: ${data.referenceCode.trim()}`);
  }
  lines.push(`• Página de origen: ${data.sourcePage || '/'}`);

  return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface JobSummaryWhatsAppParams {
  vacancyTitle: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  shiftPreference: string;
  experience: string;
  referenceCode?: string;
  sourcePage?: string;
}

export function buildJobSummaryWhatsAppUrl(
  data: JobSummaryWhatsAppParams
): string {
  const lines = [
    'SW- Hola Reclutamiento ALERTA, envío mi postulación a Bolsa de Trabajo:',
    `• Vacante: ${data.vacancyTitle || 'Guardia de Seguridad'}`,
    `• Nombre completo: ${data.name.trim() || 'Pendiente'}`,
    `• Teléfono: ${data.phone.trim() || 'Pendiente'}`,
    `• Correo: ${data.email.trim() || 'Pendiente'}`,
    `• Municipio: ${data.city || 'Monterrey'}`,
    `• Turno de interés: ${data.shiftPreference || '24x24 / 12x12'}`,
    `• Experiencia: ${data.experience.trim() || 'Por detallar en entrevista'}`,
  ];

  if (data.referenceCode?.trim()) {
    lines.push(`• Folio de postulación: ${data.referenceCode.trim()}`);
  }
  if (data.sourcePage) {
    lines.push(`• Página de origen: ${data.sourcePage}`);
  }

  return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
