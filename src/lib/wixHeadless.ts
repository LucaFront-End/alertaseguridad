import { HOME_DATA } from '../data/homeData';
import { SERVICES_CATALOG } from '../data/servicesData';
import type { HomePageData, ServicesCatalogData } from '../types/cms';

/**
 * Wix Headless Adapter (Phase 2 Ready)
 * -----------------------------------
 * In Phase 1, this returns typed static brand data immediately with zero render flash.
 * In Phase 2, set `VITE_WIX_CLIENT_ID` and connect `@wix/sdk` + `@wix/data`
 * (collections: `Servicios`, `Testimonios`, `Clientes`, `Zonas`) inside `fetchHomeContent()`
 * and `submitSecurityInquiry()`.
 */

export interface SecurityInquiryPayload {
  vertical: string;
  companyOrName: string;
  phone: string;
  city: string;
  notes?: string;
}

export interface SecurityInquiryResult {
  ok: boolean;
  mode: 'wix-headless' | 'local-preview';
  referenceCode: string;
}

const WIX_CLIENT_ID = import.meta.env.VITE_WIX_CLIENT_ID as string | undefined;

export async function fetchHomeContent(): Promise<HomePageData> {
  // Phase 2 hook:
  // if (WIX_CLIENT_ID) {
  //   const client = createClient({ modules: { items }, auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }) });
  //   const { items: services } = await client.items.queryDataItems({ dataCollectionId: 'Servicios' }).find();
  //   ...map Wix CMS fields onto HomePageData
  // }
  return HOME_DATA;
}

export async function fetchServicesCatalog(): Promise<ServicesCatalogData> {
  // Phase 2 hook: query Wix Data `Servicios` & `ServiciosDetalle` collections
  return SERVICES_CATALOG;
}

export async function submitSecurityInquiry(
  payload: SecurityInquiryPayload
): Promise<SecurityInquiryResult> {
  // Phase 2 hook:
  // If WIX_CLIENT_ID is configured, submit directly to Wix Data / Wix Forms API.
  const ref = `ALR-${Math.floor(1000 + Math.random() * 9000)}`;
  void payload;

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
    normalized.includes('zona')
  ) {
    return 'Operamos 24/7 en toda el Área Metropolitana de Monterrey (Centro, San Pedro, Apodaca, Santa Catarina y Guadalupe) con respuesta táctica en menos de 6 minutos.';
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

  return 'Recibido en Central ALERTA. Contamos con seguridad 24/7, proyectos temporales o con urgencia y elementos con uniforme o traje ejecutivo. Indícanos tu municipio y esquema requerido.';
}

export async function sendWixChatMessage(
  payload: WixChatMessagePayload
): Promise<WixChatReply> {
  // Phase 2 hook:
  // If WIX_CLIENT_ID is configured, forward `payload` to `@wix/inbox` / Wix Chat API
  // using the active conversation `sessionId` and stream back the agent reply.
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
