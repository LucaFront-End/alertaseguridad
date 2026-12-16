import { createClient, OAuthStrategy } from '@wix/sdk';
import { items } from '@wix/data';
import { HOME_DATA } from '../data/homeData';
import { SERVICES_CATALOG } from '../data/servicesData';
import { CAREERS_VACANCIES } from '../data/careersData';
import { getInitialLandingOrigin } from './whatsapp';
import {
  trackContactChannel,
  trackJobApplication,
  trackLeadBrochure,
  trackLeadCotizacion,
} from './metaPixel';
import type {
  HomePageData,
  JobVacancy,
  ServicesCatalogData,
} from '../types/cms';

export const WIX_CLIENT_ID =
  (import.meta.env.VITE_WIX_CLIENT_ID as string | undefined) ||
  '3ef79823-ee23-40bc-9e1b-71b21bc247d4';

export const WIX_CONTACT_COLLECTION = 'Contactopersonalizado';
export const WIX_CAREERS_COLLECTION = 'Bolsadetrabajo';

function createStatelessWixClient() {
  return createClient({
    modules: { items },
    auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }),
  });
}

const wixClient = createStatelessWixClient();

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
  wixId?: string;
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
  area?: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  shiftPreference: string;
  attirePreference?: string;
  availability?: string;
  experience: string;
  cvUrl?: string;
  sourcePage: string;
}

const CMS_QUEUE_KEY = 'alerta_cms_leads_queue';

function recordLocalQueueBackup(collection: string, payload: unknown): void {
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

async function fetchAnonymousWixToken(): Promise<string> {
  const tokenRes = await fetch('https://www.wixapis.com/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      clientId: WIX_CLIENT_ID,
      grantType: 'anonymous',
    }),
  });
  if (!tokenRes.ok) {
    throw new Error(`OAuth token HTTP ${tokenRes.status}`);
  }
  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) {
    throw new Error('Missing anonymous access_token');
  }
  return tokenJson.access_token;
}

async function queryVacanciesViaDirectRestApi(): Promise<
  Array<Record<string, unknown>>
> {
  const accessToken = await fetchAnonymousWixToken();
  const queryRes = await fetch('https://www.wixapis.com/wix-data/v2/items/query', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      dataCollectionId: WIX_CAREERS_COLLECTION,
      query: {
        filter: { tipoRegistro: { $ne: 'Postulación Candidato' } },
        paging: { limit: 50 },
      },
    }),
  });
  if (!queryRes.ok) {
    throw new Error(`Wix Data query HTTP ${queryRes.status}`);
  }
  const json = (await queryRes.json()) as {
    dataItems?: Array<{ id?: string; data?: Record<string, unknown> }>;
  };
  return (json.dataItems || []).map((entry) => ({
    ...(entry.data || {}),
    _id: entry.id || entry.data?._id,
  }));
}

async function insertViaDirectRestApi(
  collectionId: string,
  data: Record<string, unknown>
): Promise<string | undefined> {
  const accessToken = await fetchAnonymousWixToken();

  const insertRes = await fetch('https://www.wixapis.com/wix-data/v2/items', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      dataCollectionId: collectionId,
      dataItem: { data },
    }),
  });
  if (!insertRes.ok) {
    const errText = await insertRes.text();
    throw new Error(`Wix Data insert HTTP ${insertRes.status}: ${errText}`);
  }
  const insertedJson = (await insertRes.json()) as {
    dataItem?: { id?: string };
  };
  return insertedJson.dataItem?.id;
}

async function insertWixCollectionItem(
  collectionId: string,
  data: Record<string, unknown>
): Promise<{ synced: boolean; wixId?: string }> {
  recordLocalQueueBackup(collectionId, data);

  try {
    const inserted = await wixClient.items.insert(collectionId, data);
    return {
      synced: true,
      wixId: typeof inserted._id === 'string' ? inserted._id : undefined,
    };
  } catch {
    try {
      const restId = await insertViaDirectRestApi(collectionId, data);
      return { synced: true, wixId: restId };
    } catch (restErr) {
      console.warn(
        `CMS notice inserting into ${collectionId} (revisar permisos de escritura pública en colección):`,
        restErr
      );
      return { synced: false };
    }
  }
}

function normalizeWixVacancy(raw: Record<string, unknown>, idx: number): JobVacancy {
  const toStringList = (val: unknown, fallback: string[]): string[] => {
    if (Array.isArray(val)) {
      const clean = val.map((item) => String(item).trim()).filter(Boolean);
      return clean.length > 0 ? clean : fallback;
    }
    if (typeof val === 'string') {
      const clean = val
        .split(/\r?\n|•/)
        .map((line) => line.trim())
        .filter(Boolean);
      return clean.length > 0 ? clean : fallback;
    }
    return fallback;
  };

  const rawArea = String(raw.area || raw.categoria || 'Operaciones');
  const validArea: JobVacancy['area'] =
    rawArea === 'Corporativo' ||
    rawArea === 'Supervisión' ||
    rawArea === 'Monitoreo'
      ? rawArea
      : 'Operaciones';

  return {
    id: String(raw._id || raw.slug || `wix-vac-${idx + 1}`),
    code: String(raw.codigo || raw.code || `VAC-0${idx + 1}`),
    title: String(raw.title || raw.titulo || raw.puesto || 'Guardia de Seguridad'),
    area: validArea,
    city: String(raw.ciudad || raw.city || 'Monterrey'),
    shift: String(raw.turno || raw.shift || 'Turnos 12x12 y 24x24'),
    attire: String(raw.porte || raw.attire || 'Uniforme o Traje'),
    compensation: String(
      raw.compensacion ||
        raw.sueldo ||
        'Sueldo semanal competitivo + Prestaciones de Ley + IMSS'
    ),
    excerpt: String(
      raw.description ||
        raw.descripcion ||
        raw.excerpt ||
        'Control de accesos, resguardo perimetral y operación formal con capacitación continua.'
    ),
    requirements: toStringList(raw.requisitos ?? raw.requirements, [
      'Documentación oficial vigente',
      'Actitud de servicio y puntualidad',
    ]),
    benefits: toStringList(raw.beneficios ?? raw.benefits, [
      'IMSS al 100% desde el primer día',
      'Uniforme o traje proporcionado sin costo',
    ]),
    active:
      raw.activa !== undefined
        ? Boolean(raw.activa)
        : raw.active !== undefined
          ? Boolean(raw.active)
          : true,
  };
}

export async function fetchHomeContent(): Promise<HomePageData> {
  return HOME_DATA;
}

export async function fetchServicesCatalog(): Promise<ServicesCatalogData> {
  return SERVICES_CATALOG;
}

export async function fetchJobVacancies(): Promise<JobVacancy[]> {
  let rawItems: Array<Record<string, unknown>> = [];

  try {
    const res = await wixClient.items
      .query(WIX_CAREERS_COLLECTION)
      .ne('tipoRegistro', 'Postulación Candidato')
      .limit(50)
      .find();
    rawItems = (res.items || []) as Array<Record<string, unknown>>;
  } catch {
    try {
      rawItems = await queryVacanciesViaDirectRestApi();
    } catch {
      rawItems = [];
    }
  }

  const cmsVacancies = rawItems
    .filter((item) => {
      if (item.esVacante === false) return false;
      const tipo = String(item.tipoRegistro || '').toLowerCase();
      if (tipo.includes('postulaci')) return false;
      if (item.vacanteId || String(item.folio || '').startsWith('BT-')) return false;
      if (item.esVacante === true || tipo === 'vacante') return true;
      return Boolean(item.title || item.titulo || item.puesto);
    })
    .map((item, idx) => normalizeWixVacancy(item, idx))
    .filter((v) => v.active);

  if (cmsVacancies.length > 0) {
    return cmsVacancies;
  }

  return CAREERS_VACANCIES.filter((v) => v.active);
}

export async function submitSecurityInquiry(
  payload: SecurityInquiryPayload
): Promise<SecurityInquiryResult> {
  const ref = `ALR-${Math.floor(1000 + Math.random() * 9000)}`;
  const fecha = new Date().toISOString();

  const landingInicial = getInitialLandingOrigin();
  const schemeValue = payload.scheme || payload.notes || 'Permanente 24/7';
  const summaryLines = [
    `Folio: ${ref}`,
    `Tipo: Cotización de Seguridad`,
    `Servicio/Industria: ${payload.vertical}`,
    `Esquema/Porte: ${schemeValue}`,
    `Ciudad: ${payload.city}`,
    `Correo: ${payload.email}`,
    payload.promoCode ? `Código Especial: ${payload.promoCode}` : '',
    `Origen: ${payload.sourcePage} (Landing: ${landingInicial})`,
  ]
    .filter(Boolean)
    .join(' | ');

  const record: Record<string, unknown> = {
    title: payload.email,
    asunto: `${payload.companyOrName} · ${payload.vertical} (${ref})`,
    folio: ref,
    tipoFormulario: 'Cotización de Seguridad',
    nombre: payload.companyOrName,
    empresa: payload.companyOrName,
    telefono: payload.phone,
    telfono: payload.phone,
    email: payload.email,
    ciudad: payload.city,
    servicioIndustria: payload.vertical,
    servicioDeInteres: `${payload.vertical} · ${schemeValue}`,
    esquemaPorte: schemeValue,
    codigoEspecial: payload.promoCode || '',
    notas: payload.notes || '',
    mensaje: summaryLines,
    paginaOrigen: payload.sourcePage,
    landingInicial,
    fecha,
  };

  const res = await insertWixCollectionItem(WIX_CONTACT_COLLECTION, record);

  trackLeadCotizacion({
    vertical: payload.vertical,
    city: payload.city,
    sourcePage: payload.sourcePage,
    referenceCode: ref,
  });

  return {
    ok: true,
    wixId: res.wixId,
    mode: res.synced ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function submitBrochureLead(
  payload: BrochureLeadPayload
): Promise<SecurityInquiryResult> {
  const ref = `BRO-${Math.floor(1000 + Math.random() * 9000)}`;
  const fecha = new Date().toISOString();

  const landingInicial = getInitialLandingOrigin();

  const record: Record<string, unknown> = {
    title: payload.email,
    asunto: `${payload.name} · Descarga Brochure (${ref})`,
    folio: ref,
    tipoFormulario: 'Descarga Brochure PDF',
    nombre: payload.name,
    telefono: payload.phone,
    telfono: payload.phone,
    email: payload.email,
    ciudad: payload.city,
    servicioDeInteres: 'Descarga Brochure Institucional PDF',
    mensaje: `Folio: ${ref} | Descarga Brochure PDF | Ciudad: ${payload.city} | Correo: ${payload.email} | Origen: ${payload.sourcePage} (Landing: ${landingInicial})`,
    paginaOrigen: payload.sourcePage,
    landingInicial,
    fecha,
  };

  const res = await insertWixCollectionItem(WIX_CONTACT_COLLECTION, record);

  trackLeadBrochure({
    city: payload.city,
    sourcePage: payload.sourcePage,
    referenceCode: ref,
  });

  return {
    ok: true,
    wixId: res.wixId,
    mode: res.synced ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function registerChatLead(
  payload: ChatLeadPayload
): Promise<SecurityInquiryResult> {
  const ref = `CHT-${Math.floor(1000 + Math.random() * 9000)}`;
  const fecha = new Date().toISOString();

  const record: Record<string, unknown> = {
    title: payload.email,
    asunto: `${payload.name} · Chat en Línea (${ref})`,
    folio: ref,
    tipoFormulario: 'Pre-registro Chat en Línea',
    nombre: payload.name,
    telefono: payload.phone,
    telfono: payload.phone,
    email: payload.email,
    ciudad: payload.city,
    servicioDeInteres: 'Chat en Línea ALERTA',
    mensaje: `Folio: ${ref} | Chat en Línea | Ciudad: ${payload.city} | Correo: ${payload.email} | Página: ${payload.currentPage} (Landing: ${payload.sourceLanding})`,
    paginaOrigen: payload.currentPage,
    landingInicial: payload.sourceLanding,
    fecha,
  };

  const res = await insertWixCollectionItem(WIX_CONTACT_COLLECTION, record);

  trackContactChannel({
    channel: 'Chat en Línea ALERTA',
    city: payload.city,
    sourcePage: payload.currentPage,
  });

  return {
    ok: true,
    wixId: res.wixId,
    mode: res.synced ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}

export async function submitJobApplication(
  payload: JobApplicationPayload
): Promise<SecurityInquiryResult> {
  const ref = `BT-${Math.floor(1000 + Math.random() * 9000)}`;
  const fecha = new Date().toISOString();

  const landingInicial = getInitialLandingOrigin();
  const descriptionSummary = [
    `Folio: ${ref}`,
    `Vacante: ${payload.vacancyTitle}`,
    `Municipio: ${payload.city}`,
    `Turno: ${payload.shiftPreference}`,
    `Porte: ${payload.attirePreference || 'Uniforme o Traje'}`,
    `Teléfono: ${payload.phone}`,
    `Correo: ${payload.email}`,
    payload.experience ? `Experiencia: ${payload.experience}` : '',
    payload.cvUrl ? `CV: ${payload.cvUrl}` : '',
    `Origen: ${payload.sourcePage} (Landing: ${landingInicial})`,
  ]
    .filter(Boolean)
    .join(' | ');

  const record: Record<string, unknown> = {
    title: `${payload.name} · ${payload.vacancyTitle} (${ref})`,
    description: descriptionSummary,
    folio: ref,
    tipoRegistro: 'Postulación Candidato',
    nombre: payload.name,
    telefono: payload.phone,
    email: payload.email,
    ciudad: payload.city,
    vacanteId: payload.vacancyId,
    vacante: payload.vacancyTitle,
    puesto: payload.vacancyTitle,
    area: payload.area || 'Operaciones',
    turnoPreferido: payload.shiftPreference,
    porteInteres: payload.attirePreference || 'Uniforme o Traje',
    disponibilidad: payload.availability || 'Inmediata',
    experiencia: payload.experience,
    enlaceCv: payload.cvUrl || '',
    paginaOrigen: payload.sourcePage,
    landingInicial,
    fecha,
  };

  const res = await insertWixCollectionItem(WIX_CAREERS_COLLECTION, record);

  trackJobApplication({
    vacancyTitle: payload.vacancyTitle,
    city: payload.city,
    area: payload.area,
    referenceCode: ref,
  });

  return {
    ok: true,
    wixId: res.wixId,
    mode: res.synced ? 'wix-headless' : 'local-preview',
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
    mode: 'wix-headless',
    replyText: buildLocalConciergeReply(payload.text),
    timestamp,
  };
}

export interface WixInboxRawMessage {
  id?: string;
  direction?: string;
  visibility?: string;
  createdDate?: string;
  createdAt?: string;
  _createdDate?: string;
  sequence?: string | number;
  content?: {
    basic?: {
      text?: string;
      items?: Array<{ text?: string }>;
    };
  };
  text?: string;
}

export interface WixInboxInitPayload {
  name: string;
  email: string;
  phone: string;
  city: string;
  sourceLanding: string;
  currentPage: string;
}

export async function initWixInboxChat(
  payload: WixInboxInitPayload
): Promise<{ conversationId: string; contactId: string }> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'init',
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      city: payload.city,
      sourceLanding: payload.sourceLanding,
      currentPage: payload.currentPage,
    }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const rawText = await res.text();
    throw new Error(
      rawText || `Respuesta no válida de /api/chat (${res.status})`
    );
  }

  const data = (await res.json()) as {
    conversationId?: string;
    contactId?: string;
    error?: string;
    details?: string;
  };

  if (!res.ok || !data.conversationId) {
    throw new Error(
      data.details ||
        data.error ||
        `No se pudo iniciar conversación en Wix Inbox (${res.status})`
    );
  }

  return {
    conversationId: data.conversationId,
    contactId: data.contactId || '',
  };
}

export async function fetchWixInboxMessages(
  conversationId: string
): Promise<WixInboxRawMessage[]> {
  const res = await fetch(
    `/api/chat?action=list&conversationId=${encodeURIComponent(conversationId)}`
  );

  if (!res.ok) {
    const err = new Error(
      `No se pudieron cargar los mensajes (${res.status})`
    ) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Respuesta inesperada al consultar mensajes de Wix Inbox');
  }

  const data = (await res.json()) as { messages?: WixInboxRawMessage[] };
  const visible = (data.messages || []).filter(
    (m) => m?.visibility !== 'BUSINESS'
  );

  return [...visible].sort((a, b) => {
    const timeA = new Date(
      a.createdDate || a.createdAt || a._createdDate || 0
    ).getTime();
    const timeB = new Date(
      b.createdDate || b.createdAt || b._createdDate || 0
    ).getTime();
    if (timeA !== timeB) return timeA - timeB;
    return Number(a.sequence || 0) - Number(b.sequence || 0);
  });
}

export async function postWixInboxMessage(
  conversationId: string,
  text: string
): Promise<void> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'send',
      conversationId,
      text,
    }),
  });

  if (!res.ok) {
    let msg = `Error al enviar mensaje (${res.status})`;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = (await res.json()) as { details?: string; error?: string };
      msg = data.details || data.error || msg;
    }
    throw new Error(msg);
  }
}
