import { DEFAULT_LANDINGS_TABLE, isSupabaseConfigured, supabase } from './supabase';
import { buildDirectWhatsAppUrl, ensureSwWhatsAppPrefix } from './whatsapp';

export interface DynamicFaqItem {
  question: string;
  answer: string;
}

export interface DynamicLandingEntry {
  id: string;
  slug: string;
  title: string;
  ciudad: string;
  estado: string;
  hook: string;
  excerpt: string;
  parrafoSeo: string;
  metaTitle: string;
  metaDescription: string;
  fraseBusqueda: string;
  keywords: string;
  whatsappUrl: string;
  activo: boolean;
  updatedAt?: string;
}

export interface LandingsHubQuery {
  page?: number;
  pageSize?: number;
  zoneFilter?: string;
  intentFilter?: string;
  search?: string;
}

export interface LandingsHubResult {
  items: DynamicLandingEntry[];
  totalCount: number;
  page: number;
  pageSize: number;
  error?: string;
}

export const POPULAR_ZONES: string[] = [
  'Monterrey',
  'San Pedro Garza García',
  'Apodaca',
  'Santa Catarina',
  'San Nicolás de los Garza',
  'Guadalupe',
  'General Escobedo',
  'Pesquería',
  'Allende',
  'Santiago',
  'García',
  'Juárez',
  'Cadereyta Jiménez',
  'Ciénega de Flores',
  'Salinas Victoria',
  'Carretera Nacional',
  'Cumbres',
  'Valle Oriente',
];

export const INTENT_FILTERS: Array<{
  id: string;
  label: string;
  patterns: string[];
}> = [
  { id: 'all', label: 'Todas', patterns: [] },
  { id: 'empresas', label: 'Empresas', patterns: ['empresas'] },
  { id: 'guardias', label: 'Guardias', patterns: ['guardias'] },
  { id: 'industrial', label: 'Industrial', patterns: ['industrial'] },
  {
    id: 'parques-naves',
    label: 'Parques y Naves',
    patterns: ['parques industriales', 'naves industriales'],
  },
  { id: 'bodegas', label: 'Bodegas', patterns: ['bodegas'] },
  {
    id: 'condominios-fracc',
    label: 'Condominios y Fraccionamientos',
    patterns: ['condominios', 'fraccionamientos'],
  },
  {
    id: 'corporativos-oficinas',
    label: 'Corporativos y Oficinas',
    patterns: ['corporativos', 'oficinas'],
  },
  {
    id: 'plazas',
    label: 'Plazas Comerciales',
    patterns: ['plazas comerciales'],
  },
  { id: 'constructoras', label: 'Constructoras', patterns: ['constructoras'] },
  { id: '24-horas', label: '24 Horas', patterns: ['24 horas'] },
  { id: 'cotizacion', label: 'Cotización', patterns: ['cotizacion'] },
];

const MOJIBAKE_REPLACEMENTS: Array<[string, string]> = [
  ['\uFFFDBuscas', '¿Buscas'],
  ['\uFFFDreas', 'áreas'],
  ['\uFFFDrea', 'Área'],
  ['Agust\uFFFDn', 'Agustín'],
  ['An\uFFFDhuac', 'Anáhuac'],
  ['asignaci\uFFFDn', 'asignación'],
  ['atenci\uFFFDn', 'atención'],
  ['b\uFFFDsqueda', 'búsqueda'],
  ['caracter\uFFFDsticas', 'características'],
  ['Ci\uFFFDnega', 'Ciénega'],
  ['comunicaci\uFFFDn', 'comunicación'],
  ['coordinaci\uFFFDn', 'coordinación'],
  ['Cotizaci\uFFFDn', 'Cotización'],
  ['cotizaci\uFFFDn', 'cotización'],
  ['definici\uFFFDn', 'definición'],
  ['Garc\uFFFDa', 'García'],
  ['gesti\uFFFDn', 'gestión'],
  ['Gonz\uFFFDlez', 'González'],
  ['Huinal\uFFFD', 'Huinalá'],
  ['Jer\uFFFDnimo', 'Jerónimo'],
  ['Jim\uFFFDnez', 'Jiménez'],
  ['Ju\uFFFDrez', 'Juárez'],
  ['Le\uFFFDn', 'León'],
  ['Mar\uFFFDn', 'Marín'],
  ['mercanc\uFFFDa', 'mercancía'],
  ['Metadescripci\uFFFDn', 'Metadescripción'],
  ['Nicol\uFFFDs', 'Nicolás'],
  ['n\uFFFDmero', 'número'],
  ['opci\uFFFDn', 'opción'],
  ['operaci\uFFFDn', 'operación'],
  ['organizaci\uFFFDn', 'organización'],
  ['P\uFFFDrrafo', 'Párrafo'],
  ['p\uFFFDgina', 'página'],
  ['Pesquer\uFFFDa', 'Pesquería'],
  ['planeaci\uFFFDn', 'planeación'],
  ['planificaci\uFFFDn', 'planificación'],
  ['protecci\uFFFDn', 'protección'],
  ['Sat\uFFFDlite', 'Satélite'],
  ['seg\uFFFDn', 'según'],
  ['selecci\uFFFDn', 'selección'],
  ['supervisi\uFFFDn', 'supervisión'],
  ['T\uFFFDtulo', 'Título'],
];

/**
 * Deterministically heals Windows-1252 / UTF-8 replacement characters (\uFFFD)
 * across all rows/columns imported from ANSI CSVs.
 */
export function repairSpanishMojibake(input: string): string {
  if (!input || !input.includes('\uFFFD')) return input;
  let out = input;
  for (const [bad, good] of MOJIBAKE_REPLACEMENTS) {
    if (out.includes(bad)) {
      out = out.split(bad).join(good);
    }
  }
  return out;
}

/**
 * Replaces Spanish diacritics with single-char SQL LIKE wildcards (_) so `.ilike`
 * filters match rows seamlessly regardless of clean UTF-8 or \uFFFD encoding.
 */
function toIlikeAccentPattern(value: string): string {
  return value.replace(/[áéíóúüñÁÉÍÓÚÜÑ¿¡]/g, '_');
}

export function slugifyLandingText(value: string): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function replaceCityToken(text: string, ciudad: string): string {
  if (!text) return '';
  const city = ciudad || 'Monterrey';
  return text
    .replace(/\[\s*ciudad\s*\]/gi, city)
    .replace(/\{\{\s*ciudad\s*\}\}/gi, city);
}

function pickField(
  raw: Record<string, unknown>,
  keys: string[],
  fallback = ''
): string {
  for (const key of keys) {
    const val = raw[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      return val.trim();
    }
    if (typeof val === 'number') {
      return String(val);
    }
  }
  return fallback;
}

function parseBooleanField(raw: Record<string, unknown>): boolean {
  const status = pickField(raw, ['status', 'estado_publicacion', 'Status']).toLowerCase();
  if (
    status === 'draft' ||
    status === 'borrador' ||
    status === 'inactive' ||
    status === 'inactivo' ||
    status === 'archived'
  ) {
    return false;
  }

  for (const key of ['activo', 'Activo', 'is_active', 'published', 'publicado']) {
    const val = raw[key];
    if (typeof val === 'boolean') return val;
    if (typeof val === 'string') {
      const lower = val.trim().toLowerCase();
      if (lower === 'false' || lower === '0' || lower === 'no' || lower === 'inactivo') {
        return false;
      }
      if (lower === 'true' || lower === '1' || lower === 'si' || lower === 'sí' || lower === 'activo') {
        return true;
      }
    }
  }

  return true;
}

function inferCityFromTitleOrSlug(rawTitle: string, rawSlug: string): string {
  const titleMatch = rawTitle.match(/\ben\s+([^,|–—-]+?)(?:\s*[,|–—-]|$)/i);
  if (titleMatch?.[1]) {
    return titleMatch[1].trim();
  }
  const slugParts = rawSlug.split('-en-');
  if (slugParts.length > 1) {
    return slugParts[slugParts.length - 1]
      .replace(/-nuevo-leon$/i, '')
      .split('-')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
      .join(' ')
      .trim();
  }
  return 'Monterrey';
}

export function normalizeLandingData(
  raw: Record<string, unknown>
): DynamicLandingEntry | null {
  if (!raw || typeof raw !== 'object') return null;

  const activo = parseBooleanField(raw);
  if (!activo) return null;

  const rawTitle = repairSpanishMojibake(
    pickField(raw, [
      'Titulo',
      'Título',
      'title',
      'Title',
      'Título de página',
      'T\uFFFDtulo de p\uFFFDgina',
      'nombre',
      'Nombre',
      'h1',
      'H1',
    ])
  );
  const rawSlug = pickField(raw, ['Slug', 'slug', 'url', 'URL', 'ruta', 'Ruta']);
  const rawCiudad = repairSpanishMojibake(
    pickField(raw, [
      'Ciudad o Zona',
      'ciudad_o_zona',
      'ciudad',
      'Ciudad',
      'city',
      'City',
      'municipio',
      'Municipio',
    ])
  );
  const rawEstado = repairSpanishMojibake(
    pickField(raw, ['Estado', 'estado', 'state', 'State', 'entidad', 'Entidad'])
  );

  const ciudad = rawCiudad || inferCityFromTitleOrSlug(rawTitle, rawSlug);
  const estado = rawEstado || 'Nuevo León';

  const rawComputedSlug =
    rawSlug ||
    (rawTitle
      ? slugifyLandingText(rawTitle)
      : `seguridad-privada-en-${slugifyLandingText(ciudad)}-nuevo-leon`);

  const cleanSlug = rawComputedSlug
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\/?(ciudades|zonas|cobertura|landing)\//i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();

  if (!cleanSlug) return null;

  const title = replaceCityToken(
    rawTitle || `Seguridad Privada en ${ciudad}, ${estado}`,
    ciudad
  );

  const rawHook = repairSpanishMojibake(
    pickField(raw, [
      'Título de página',
      'T\uFFFDtulo de p\uFFFDgina',
      'hook',
      'Hook',
      'titulo_de_pagina',
      'titulo_pagina',
      'hero_h1',
      'Hero H1',
      'Titulo',
      'Título',
    ])
  );
  const hook = replaceCityToken(rawHook || title, ciudad);

  const rawExcerpt = repairSpanishMojibake(
    pickField(raw, [
      'Excerpt',
      'excerpt',
      'Excerpt de página',
      'hero_excerpt',
      'extracto',
      'Extracto',
      'resumen',
      'Resumen',
    ])
  );
  const excerpt = replaceCityToken(
    rawExcerpt ||
      `Guardias de seguridad privada intramuros con registro REPSE vigente, uniforme táctico o traje ejecutivo y supervisión 24/7 en ${ciudad}, ${estado}.`,
    ciudad
  );

  const rawParrafoSeo = repairSpanishMojibake(
    pickField(raw, [
      'Párrafo SEO amplio',
      'P\uFFFDrrafo SEO amplio',
      'parrafo_seo_amplio',
      'parrafo_seo',
      'Parrafo SEO',
      'Párrafo SEO',
      'parrafoSeo',
      'contenido_seo',
    ])
  );
  const parrafoSeo = replaceCityToken(rawParrafoSeo, ciudad);

  const rawMetaTitle = repairSpanishMojibake(
    pickField(raw, [
      'Titulo de SEO',
      'Título de SEO',
      'titulo_de_seo',
      'titulo_seo',
      'meta_title',
      'Meta Title',
      'seo_title',
    ])
  );
  const metaTitle = replaceCityToken(
    rawMetaTitle || `${title} | ALERTA`,
    ciudad
  );

  const rawMetaDescription = repairSpanishMojibake(
    pickField(raw, [
      'Metadescripción',
      'Metadescripci\uFFFDn',
      'metadescripcion',
      'meta_description',
      'Meta Description',
      'seo_description',
    ])
  );
  const metaDescription = replaceCityToken(rawMetaDescription || excerpt, ciudad);

  const rawFrase = repairSpanishMojibake(
    pickField(raw, [
      'Frase de búsqueda',
      'Frase de b\uFFFDsqueda',
      'frase_de_busqueda',
      'frase_busqueda',
      'keywords',
      'Keywords',
      'palabras_clave',
    ])
  );
  const fraseBusqueda = replaceCityToken(
    rawFrase || 'Seguridad privada',
    ciudad
  );

  const keywords = [
    fraseBusqueda,
    `${fraseBusqueda} ${ciudad}`,
    `seguridad privada ${ciudad}`,
    `guardias de seguridad ${estado}`,
    'ALERTA Seguridad Privada REPSE',
  ].join(', ');

  const rawWhatsapp = pickField(raw, [
    'Enlace de WhatsApp',
    'enlace_de_whatsapp',
    'whatsapp_url',
    'whatsappUrl',
    'whatsapp',
  ]);
  const whatsappUrl = /^https?:\/\//i.test(rawWhatsapp)
    ? ensureSwWhatsAppPrefix(
        rawWhatsapp,
        `${fraseBusqueda} en ${ciudad}, ${estado}`
      )
    : buildDirectWhatsAppUrl(`${fraseBusqueda} en ${ciudad}, ${estado}`);

  const id = pickField(raw, ['id', 'ID', 'uuid'], cleanSlug);
  const updatedAt = pickField(
    raw,
    ['updated_at', 'Updated At', 'created_at', 'Created At'],
    undefined
  );

  return {
    id,
    slug: cleanSlug,
    title,
    ciudad,
    estado,
    hook,
    excerpt,
    parrafoSeo,
    metaTitle,
    metaDescription,
    fraseBusqueda,
    keywords,
    whatsappUrl,
    activo: true,
    updatedAt: updatedAt || undefined,
  };
}

export function formatLandingUbicacion(ciudad: string, estado: string): string {
  const c = (ciudad || '').trim();
  const e = (estado || '').trim();
  if (!c) return e || 'Nuevo León';
  if (!e || c.toLowerCase().includes(e.toLowerCase())) return c;
  return `${c}, ${e}`;
}

export function buildDynamicLandingFaqs(
  entry: Pick<DynamicLandingEntry, 'ciudad' | 'estado' | 'fraseBusqueda'>
): DynamicFaqItem[] {
  const ciudad = (entry.ciudad || 'Monterrey').trim();
  const ubicacion = formatLandingUbicacion(ciudad, entry.estado);
  const servicio = (entry.fraseBusqueda || 'seguridad privada').trim();
  const servicioLower = servicio.toLowerCase();

  return [
    {
      question: `¿Cuentan con cobertura de ${servicioLower} en ${ubicacion}?`,
      answer: `Sí. ALERTA Seguridad Privada opera directamente en ${ubicacion} con cuadrillas permanentes 24/7, proyectos temporales y relevos de urgencia, respaldados por nuestra Base Central en Monterrey y supervisión móvil aleatoria en patrulla.`,
    },
    {
      question: `¿El servicio en ${ciudad} incluye registro REPSE y permiso estatal vigente?`,
      answer: `Sí. Toda operación de ${servicioLower} en ${ciudad} cuenta con registro REPSE activo ante la STPS, autorización estatal vigente (Permiso DCSESSPNL/798-26/I) y personal con alta al 100% ante el IMSS para brindar certeza jurídica y deducibilidad total a tu empresa.`,
    },
    {
      question: `¿Puedo solicitar guardias con uniforme táctico o traje ejecutivo en ${ciudad}?`,
      answer: `Sí. Adaptamos el porte de cada elemento al entorno de tu inmueble en ${ciudad}: uniforme táctico operativo para parques industriales, casetas, bodegas y obras, o traje sastre ejecutivo para corporativos, hoteles, bancos y recepción.`,
    },
    {
      question: `¿Cuál es el tiempo de respuesta e implementación para iniciar en ${ubicacion}?`,
      answer: `Tras realizar el diagnóstico operativo de tus accesos, consignas y horarios en ${ciudad}, definimos la fuerza de tarea ideal y activamos cobertura de inmediato incluso en esquemas urgentes o temporales.`,
    },
    {
      question: `¿Cómo se supervisa al personal asignado a mis instalaciones en ${ciudad}?`,
      answer: `Además de la revisión previa de historial y confiabilidad del personal, nuestros supervisores de campo realizan visitas sorpresa diurnas y nocturnas en ${ubicacion} con reportes fotográficos de puntualidad, porte y bitácora.`,
    },
  ];
}

// ============================================================================
// SCHEMA RESOLUTION (1-RTT PRIMARY + AUTOMATIC FALLBACK)
// ============================================================================

interface SchemaColumnMap {
  slugCol: string;
  estadoCol: string;
  titleCol: string;
  ciudadCol: string;
}

const PRIMARY_SCHEMA: SchemaColumnMap = {
  slugCol: 'Slug',
  estadoCol: 'Estado',
  titleCol: 'Titulo',
  ciudadCol: 'Ciudad o Zona',
};

const FALLBACK_SNAKE_SCHEMA: SchemaColumnMap = {
  slugCol: 'slug',
  estadoCol: 'estado',
  titleCol: 'title',
  ciudadCol: 'ciudad',
};

let activeSchema: SchemaColumnMap = PRIMARY_SCHEMA;

function formatSupabaseError(
  err: { code?: string; message?: string } | null | undefined,
  tableName: string
): string {
  if (!err) return 'Error al consultar Supabase';
  if (err.code === '42501') {
    return `Permiso denegado en Supabase (42501): habilita GRANT SELECT y política RLS pública en "${tableName}".`;
  }
  return err.message || 'Error al consultar Supabase';
}

// ============================================================================
// LECTURA EN TIEMPO REAL DESDE SUPABASE
// ============================================================================

export async function getLandingBySlug(
  slug: string
): Promise<{ entry: DynamicLandingEntry | null; error?: string }> {
  const cleanSlug = decodeURIComponent(slug || '')
    .replace(/^\/?(ciudades|zonas|cobertura|landing)\//i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();

  if (!cleanSlug) {
    return { entry: null };
  }

  if (!isSupabaseConfigured || !supabase) {
    return { entry: null, error: 'Supabase no está configurado en el entorno.' };
  }

  const tableName = DEFAULT_LANDINGS_TABLE;

  try {
    let res = await supabase
      .from(tableName)
      .select('*')
      .eq(activeSchema.slugCol, cleanSlug)
      .limit(1);

    if (res.error?.code === '42703' && activeSchema !== FALLBACK_SNAKE_SCHEMA) {
      activeSchema = FALLBACK_SNAKE_SCHEMA;
      res = await supabase
        .from(tableName)
        .select('*')
        .eq(activeSchema.slugCol, cleanSlug)
        .limit(1);
    }

    if (res.error) {
      return { entry: null, error: formatSupabaseError(res.error, tableName) };
    }

    if (Array.isArray(res.data) && res.data.length > 0) {
      const normalized = normalizeLandingData(res.data[0] as Record<string, unknown>);
      return { entry: normalized };
    }

    const ilikeRes = await supabase
      .from(tableName)
      .select('*')
      .ilike(activeSchema.slugCol, `%${cleanSlug}%`)
      .limit(5);

    if (ilikeRes.error) {
      return { entry: null, error: formatSupabaseError(ilikeRes.error, tableName) };
    }

    if (Array.isArray(ilikeRes.data)) {
      const exact = ilikeRes.data
        .map((row) => normalizeLandingData(row as Record<string, unknown>))
        .find((item) => item && item.slug.toLowerCase() === cleanSlug);
      return { entry: exact ?? null };
    }

    return { entry: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al consultar Supabase';
    return { entry: null, error: message };
  }
}

export async function getLandingsHub({
  page = 1,
  pageSize = 24,
  zoneFilter = '',
  intentFilter = '',
  search = '',
}: LandingsHubQuery = {}): Promise<LandingsHubResult> {
  const sbClient = supabase;
  if (!isSupabaseConfigured || !sbClient) {
    return {
      items: [],
      totalCount: 0,
      page,
      pageSize,
      error: 'Supabase no está configurado en el entorno.',
    };
  }

  const tableName = DEFAULT_LANDINGS_TABLE;

  try {
    const from = Math.max(0, (page - 1) * pageSize);
    const to = from + pageSize - 1;

    const buildQuery = (schema: SchemaColumnMap) => {
      let qBuilder = sbClient.from(tableName).select('*', { count: 'exact' });

      if (zoneFilter.trim()) {
        const pattern = toIlikeAccentPattern(zoneFilter.trim());
        qBuilder = qBuilder.ilike(schema.ciudadCol, `%${pattern}%`);
      }

      if (intentFilter.trim()) {
        const matchedIntent = INTENT_FILTERS.find(
          (i) => i.id === intentFilter || i.label === intentFilter
        );
        const patterns =
          matchedIntent && matchedIntent.patterns.length > 0
            ? matchedIntent.patterns
            : [intentFilter.trim()];

        if (patterns.length === 1) {
          const slugPat = slugifyLandingText(patterns[0]);
          const titlePat = toIlikeAccentPattern(patterns[0]);
          qBuilder = qBuilder.or(
            `"${schema.slugCol}".ilike.%${slugPat}%,"${schema.titleCol}".ilike.%${titlePat}%`
          );
        } else {
          const orClauses = patterns.flatMap((pat) => {
            const slugPat = slugifyLandingText(pat);
            const titlePat = toIlikeAccentPattern(pat);
            return [
              `"${schema.slugCol}".ilike.%${slugPat}%`,
              `"${schema.titleCol}".ilike.%${titlePat}%`,
            ];
          });
          qBuilder = qBuilder.or(orClauses.join(','));
        }
      }

      const rawQ = search.trim();
      if (rawQ) {
        const words = rawQ.split(/[\s\-_/]+/).filter(Boolean);
        const wildcard = words.length > 1 ? words.map(toIlikeAccentPattern).join('%') : toIlikeAccentPattern(rawQ);
        const slugPat = slugifyLandingText(rawQ);
        const orClauses = [
          `"${schema.ciudadCol}".ilike.%${wildcard}%`,
          `"${schema.titleCol}".ilike.%${wildcard}%`,
          `"${schema.estadoCol}".ilike.%${wildcard}%`,
        ];
        if (slugPat) {
          orClauses.push(`"${schema.slugCol}".ilike.%${slugPat}%`);
        }
        qBuilder = qBuilder.or(orClauses.join(','));
      }

      return qBuilder
        .order(schema.ciudadCol, { ascending: true })
        .order(schema.titleCol, { ascending: true })
        .range(from, to);
    };

    let res = await buildQuery(activeSchema);
    if (res.error?.code === '42703' && activeSchema !== FALLBACK_SNAKE_SCHEMA) {
      activeSchema = FALLBACK_SNAKE_SCHEMA;
      res = await buildQuery(activeSchema);
    }

    if (res.error) {
      return {
        items: [],
        totalCount: 0,
        page,
        pageSize,
        error: formatSupabaseError(res.error, tableName),
      };
    }

    const items = (res.data ?? [])
      .map((row) => normalizeLandingData(row as Record<string, unknown>))
      .filter((entry): entry is DynamicLandingEntry => Boolean(entry));

    return {
      items,
      totalCount: typeof res.count === 'number' ? res.count : items.length,
      page,
      pageSize,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al consultar Supabase';
    return {
      items: [],
      totalCount: 0,
      page,
      pageSize,
      error: message,
    };
  }
}

export function isDynamicLandingPathname(pathname: string): boolean {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return /^\/(ciudades|zonas|cobertura|landing)\/[^/]+$/i.test(clean);
}

export function readPrerenderedLanding(
  expectedSlug?: string
): DynamicLandingEntry | null {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return null;
  }

  try {
    const el = document.getElementById('alerta-prerender-landing');
    if (!el?.textContent) return null;
    const parsed = JSON.parse(el.textContent) as DynamicLandingEntry | null;
    if (!parsed || typeof parsed.slug !== 'string') return null;

    const cleanTarget = expectedSlug
      ? decodeURIComponent(expectedSlug)
          .replace(/^\/?(ciudades|zonas|cobertura|landing)\//i, '')
          .replace(/^\/+|\/+$/g, '')
          .toLowerCase()
      : decodeURIComponent(window.location.pathname || '')
          .replace(/^\/?(ciudades|zonas|cobertura|landing)\//i, '')
          .replace(/^\/+|\/+$/g, '')
          .toLowerCase();

    if (!cleanTarget || parsed.slug.toLowerCase() !== cleanTarget) {
      return null;
    }

    return {
      ...parsed,
      whatsappUrl: ensureSwWhatsAppPrefix(
        parsed.whatsappUrl,
        `${parsed.fraseBusqueda} en ${parsed.ciudad}, ${parsed.estado}`
      ),
    };
  } catch {
    return null;
  }
}

export async function getRelatedLandingsByZone(
  ciudad: string,
  excludeSlug: string,
  limit = 6
): Promise<DynamicLandingEntry[]> {
  if (!isSupabaseConfigured || !supabase || !ciudad.trim()) return [];
  const tableName = DEFAULT_LANDINGS_TABLE;

  try {
    const pattern = toIlikeAccentPattern(ciudad.trim());
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .ilike(activeSchema.ciudadCol, pattern)
      .neq(activeSchema.slugCol, excludeSlug)
      .order('id', { ascending: true })
      .limit(limit);

    if (error || !Array.isArray(data)) return [];
    return data
      .map((row) => normalizeLandingData(row as Record<string, unknown>))
      .filter((entry): entry is DynamicLandingEntry => Boolean(entry));
  } catch {
    return [];
  }
}
