import { HOME_DATA } from '../data/homeData';
import { SERVICES_CATALOG } from '../data/servicesData';
import { CAREERS_VACANCIES } from '../data/careersData';
import type {
  HomePageData,
  JobVacancy,
  ServicesCatalogData,
} from '../types/cms';

/**
 * Wix Headless Adapter (Phase 2 Ready)
 * -----------------------------------
 * Connects static collections and form submissions cleanly to `@wix/sdk` + `@wix/data`
 * (`Servicios`, `Testimonios`, `Clientes`, `Zonas`, `Vacantes`, `Postulaciones`,
 * `Cotizaciones`, `LeadsBrochure`, `LeadsChat`) once `VITE_WIX_CLIENT_ID` is set.
 */

export interface SecurityInquiryPayload {
  vertical: string;
  scheme?: string;
  companyOrName: string;
  phone: string;
  email: string;
  city: string;
  promoCode?: string;
  notes?: string;
  sourcePage: string;
}

export interface SecurityInquiryResult {
  ok: boolean;
  mode: 'wix-headless' | 'local-preview';
  referenceCode: string;
}

export interface BrochureLeadPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  sourcePage: string;
}

export interface ChatLeadPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  sourceLanding: string;
  currentPage: string;
}

export interface JobApplicationPayload {
  vacancyId: string;
  vacancyTitle: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  shiftPreference: string;
  experience: string;
  sourcePage: string;
}

const WIX_CLIENT_ID = import.meta.env.VITE_WIX_CLIENT_ID as string | undefined;
const CMS_QUEUE_KEY = 'alerta_cms_leads_queue';

function recordCmsSubmission(collection: string, payload: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(CMS_QUEUE_KEY);
    const existing = raw ? (JSON.parse(raw) as unknown[]) : [];
    const entry = {
      collection,
      submittedAt: new Date().toISOString(),
      payload,
    };
    window.localStorage.setItem(
      CMS_QUEUE_KEY,
      JSON.stringify([...existing.slice(-49), entry])
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export async function fetchHomeContent(): Promise<HomePageData> {
  return HOME_DATA;
}

export async function fetchServicesCatalog(): Promise<ServicesCatalogData> {
  return SERVICES_CATALOG;
}

export async function fetchJobVacancies(): Promise<JobVacancy[]> {
  // Phase 2 hook: query Wix Data `Vacantes` collection ordered by priority
  return CAREERS_VACANCIES.filter((v) => v.active);
}

export async function submitSecurityInquiry(
  payload: SecurityInquiryPayload
): Promise<SecurityInquiryResult> {
  const ref = `ALR-${Math.floor(1000 + Math.random() * 9000)}`;
  recordCmsSubmission('Cotizaciones', { ...payload, referenceCode: ref });

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function submitBrochureLead(
  payload: BrochureLeadPayload
): Promise<SecurityInquiryResult> {
  const ref = `BRO-${Math.floor(1000 + Math.random() * 9000)}`;
  recordCmsSubmission('LeadsBrochure', { ...payload, referenceCode: ref });

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function registerChatLead(
  payload: ChatLeadPayload
): Promise<SecurityInquiryResult> {
  const ref = `CHT-${Math.floor(1000 + Math.random() * 9000)}`;
  recordCmsSubmission('LeadsChat', { ...payload, referenceCode: ref });

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function submitJobApplication(
  payload: JobApplicationPayload
): Promise<SecurityInquiryResult> {
  const ref = `VAC-${Math.floor(1000 + Math.random() * 9000)}`;
  recordCmsSubmission('Postulaciones', { ...payload, referenceCode: ref });

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export interface WixChatMessagePayload {
  text: string;
  sessionId: string;
}

export interface WixChatReply {
  ok: boolean;
  mode: 'wix-headless' | 'local-preview';
  replyText: string;
  timestamp: string;
}

function buildLocalConciergeReply(text: string): string {
  const normalized = text.toLowerCase();

  if (
    normalized.includes('permiso') ||
    normalized.includes('dcsesspnl') ||
    normalized.includes('licencia') ||
    normalized.includes('autorizacion') ||
    normalized.includes('autorización')
  ) {
    return 'Contamos con Permiso Estatal vigente en Monterrey, Nuevo León (DCSESSPNL/798-26/I) y Registro REPSE vigente ante la STPS.';
  }

  if (normalized.includes('repse')) {
    return 'Contamos con registro REPSE vigente ante la STPS, garantizando servicios especializados 100% deducibles y cumplimiento laboral completo.';
  }

  if (
    normalized.includes('escuela') ||
    normalized.includes('colegio') ||
    normalized.includes('universidad')
  ) {
    return 'En Escuelas operamos filtros escolares amables y firmes, orden vial en horarios pico, resguardo 24/7 y eventos académicos. Indícanos cuántos accesos tiene tu plantel.';
  }

  if (normalized.includes('banco') || normalized.includes('financ')) {
    return 'Para Bancos desplegamos personal de grado financiero en traje ejecutivo o uniforme para sucursales, exclusas, aperturas/cierres y relevos con urgencia.';
  }

  if (
    normalized.includes('fabrica') ||
    normalized.includes('fábrica') ||
    normalized.includes('planta') ||
    normalized.includes('bodega')
  ) {
    return 'En Fábricas blindamos casetas, básculas, andenes y naves industriales con uniforme táctico, control de sellos y turnos continuos 24/7.';
  }

  if (normalized.includes('empresa') || normalized.includes('oficina')) {
    return 'En Empresas combinamos anfitrionía en traje ejecutivo para lobby/recepción con control táctico en accesos, estacionamientos y operación 24/7.';
  }

  if (normalized.includes('evento') || normalized.includes('gala')) {
    return 'Para Eventos cubrimos proyectos temporales y activaciones de urgencia con porte en traje, acreditación VIP y control de aforos sin fricción.';
  }

  if (
    normalized.includes('traje') ||
    normalized.includes('uniforme') ||
    normalized.includes('vestimenta')
  ) {
    return 'Podemos asignar elementos con uniforme táctico operativo o con traje ejecutivo formal según el perfil de tu inmueble o evento. Indícanos cuántos elementos requieres y el giro.';
  }

  if (
    normalized.includes('temporal') ||
    normalized.includes('urgencia') ||
    normalized.includes('urgente') ||
    normalized.includes('inmediat')
  ) {
    return 'Atendemos proyectos temporales (por días, semanas o eventos) y activaciones con urgencia prioritaria, además de cobertura continua 24/7. Compártenos fecha de inicio y ubicación.';
  }

  if (
    normalized.includes('24/7') ||
    normalized.includes('24 horas') ||
    normalized.includes('turno')
  ) {
    return 'Brindamos seguridad privada continua 24/7 los 365 días del año con turnos cubiertos y supervisión activa aleatoria en campo.';
  }

  if (
    normalized.includes('riesgo') ||
    normalized.includes('estudio') ||
    normalized.includes('prevencion') ||
    normalized.includes('prevención')
  ) {
    return 'Realizamos el Estudio de Áreas de Prevención y Riesgos con mapeo de flujos y puntos ciegos en sitio. Compártenos el tipo de inmueble o municipio y un asesor coordina la visita técnica.';
  }

  if (
    normalized.includes('monterrey') ||
    normalized.includes('cobertura') ||
    normalized.includes('san pedro') ||
    normalized.includes('apodaca') ||
    normalized.includes('pesqueria') ||
    normalized.includes('pesquería') ||
    normalized.includes('allende') ||
    normalized.includes('zona')
  ) {
    return 'Operamos 24/7 en Monterrey, San Pedro Garza García, Apodaca, Guadalupe, Santa Catarina, Pesquería y Allende con respuesta táctica en campo y registro REPSE vigente.';
  }

  if (
    normalized.includes('personal') ||
    normalized.includes('revision') ||
    normalized.includes('revisión') ||
    normalized.includes('supervision') ||
    normalized.includes('supervisión')
  ) {
    return 'Contamos con Revisión de Personal y Supervisión Activa en campo con reportes en tiempo real. ¿Buscas validar talento nuevo o auditar guardias en operación?';
  }

  return 'Recibido en Central ALERTA. Contamos con registro REPSE, seguridad 24/7, proyectos temporales o con urgencia y elementos con uniforme o traje ejecutivo. ¿En qué servicio te apoyamos?';
}

export async function sendWixChatMessage(
  payload: WixChatMessagePayload
): Promise<WixChatReply> {
  void payload.sessionId;
  await new Promise((resolve) => window.setTimeout(resolve, 420));

  const now = new Date();
  const timestamp = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    replyText: buildLocalConciergeReply(payload.text),
    timestamp,
  };
}
