/**
 * Post-build Static HTML Prerenderer for ALERTA® Seguridad Privada
 *
 * Generates static HTML files inside dist/ for:
 *   1) Every static route in src/data/staticSeoRoutes.json
 *   2) Every dynamic regional landing in Supabase (/ciudades/<slug>/index.html)
 *
 * Each HTML file receives its exact <title>, <meta name="description">,
 * <meta name="robots">, <link rel="canonical">, Open Graph / Twitter tags,
 * JSON-LD structured data, a semantic <noscript> block, and embedded
 * prerender JSON (#alerta-prerender-landing) for zero-flash hydration.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const STATIC_SEO_PATH = path.join(ROOT_DIR, 'src', 'data', 'staticSeoRoutes.json');

const BRAND_NAME = 'ALERTA® Seguridad Privada';
const DEFAULT_SITE_ORIGIN = 'https://alertaseguridad.mx';
const DEFAULT_OG_IMAGE = '/images/services/service-guardia-intramuros.jpg';
const DEFAULT_SUPABASE_URL = 'https://nemdeqatzapobaithylv.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_35qMM9C_qLvfbha4tYt_TQ_qaOZNimJ';
const DEFAULT_TABLE_NAME = 'Landing dinámica principal';
const ALERTA_WA_NUMBER = '528114808277';
const GENERAL_SW_WA_MESSAGE =
  'SW- Hola, quisiera más información sobre sus servicios de Seguridad Privada.';

function loadEnvFile() {
  const envFile = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envFile)) return;
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed
      .slice(eqIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key && process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

const MOJIBAKE_REPLACEMENTS = [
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

function repairSpanishMojibake(input) {
  if (!input || !input.includes('\uFFFD')) return input;
  let out = input;
  for (const [bad, good] of MOJIBAKE_REPLACEMENTS) {
    if (out.includes(bad)) {
      out = out.split(bad).join(good);
    }
  }
  return out;
}

function slugifyLandingText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function replaceCityToken(text, ciudad) {
  if (!text) return '';
  const city = ciudad || 'Monterrey';
  return text
    .replace(/\[\s*ciudad\s*\]/gi, city)
    .replace(/\{\{\s*ciudad\s*\}\}/gi, city);
}

function pickField(raw, keys, fallback = '') {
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

function parseBooleanField(raw) {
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

function inferCityFromTitleOrSlug(rawTitle, rawSlug) {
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

function ensureSwWhatsAppPrefix(rawUrl, fallbackTopic) {
  const clean = (rawUrl || '').trim();
  if (!clean || /wa\.link\//i.test(clean)) {
    const lines = [
      fallbackTopic
        ? 'SW- Hola equipo de ALERTA Seguridad Privada,'
        : GENERAL_SW_WA_MESSAGE,
      ...(fallbackTopic
        ? [`me gustaría recibir información y cotización sobre: ${fallbackTopic}.`]
        : []),
    ];
    return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  try {
    const parsed = new URL(clean);
    const host = parsed.hostname.toLowerCase();
    if (host.includes('wa.me') || host.includes('whatsapp.com')) {
      const text = (parsed.searchParams.get('text') || '').trim();
      if (!text) {
        return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(GENERAL_SW_WA_MESSAGE)}`;
      }
      if (/^(SWRPS-|SW-)\s*/i.test(text)) {
        return clean;
      }
      return `https://wa.me/${ALERTA_WA_NUMBER}?text=${encodeURIComponent(`SW- ${text}`)}`;
    }
  } catch {
    // ignore malformed URL
  }

  return clean;
}

function normalizeLandingRow(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (!parseBooleanField(raw)) return null;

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
  const metaTitle = replaceCityToken(rawMetaTitle || `${title} | ALERTA`, ciudad);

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
  const fraseBusqueda = replaceCityToken(rawFrase || 'Seguridad privada', ciudad);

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
  const whatsappUrl = ensureSwWhatsAppPrefix(
    rawWhatsapp,
    `${fraseBusqueda} en ${ciudad}, ${estado}`
  );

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

function formatLandingUbicacion(ciudad, estado) {
  const c = (ciudad || '').trim();
  const e = (estado || '').trim();
  if (!c) return e || 'Nuevo León';
  if (!e || c.toLowerCase().includes(e.toLowerCase())) return c;
  return `${c}, ${e}`;
}

function buildDynamicLandingFaqs(entry) {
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

function buildOrganizationSchema(origin) {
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

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function safeJsonForHtmlScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function stripExistingSeoHeadTags(html) {
  return html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(
      /<meta\b[^>]*\bname=["'](description|keywords|robots|twitter:[^"']+)["'][^>]*>\s*/gi,
      ''
    )
    .replace(/<meta\b[^>]*\bproperty=["']og:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, '')
    .replace(
      /<script\b[^>]*\bid=["'](alerta-seo-jsonld|alerta-prerender-landing)["'][^>]*>[\s\S]*?<\/script>\s*/gi,
      ''
    );
}

function injectRouteSeoIntoHtml(
  baseHtml,
  { origin, spec, landing, rootFallbackHtml, noscriptHtml }
) {
  const canonicalUrl = `${origin}${spec.canonicalPath}`;
  const ogImage = `${origin}${DEFAULT_OG_IMAGE}`;
  const robots = spec.robots || 'index, follow';

  let html = stripExistingSeoHeadTags(baseHtml);

  const headTags = [
    `    <title>${escapeHtml(spec.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(spec.description)}" />`,
    `    <meta name="keywords" content="${escapeAttr(spec.keywords)}" />`,
    `    <meta name="robots" content="${escapeAttr(robots)}" />`,
    `    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeAttr(spec.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(spec.description)}" />`,
    `    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${escapeAttr(BRAND_NAME)}" />`,
    `    <meta property="og:locale" content="es_MX" />`,
    `    <meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(spec.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(spec.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `    <script id="alerta-seo-jsonld" type="application/ld+json">${safeJsonForHtmlScript(
      spec.jsonLd
    )}</script>`,
  ];

  if (landing) {
    headTags.push(
      `    <script id="alerta-prerender-landing" type="application/json">${safeJsonForHtmlScript(
        landing
      )}</script>`
    );
  }

  html = html.replace('</head>', `${headTags.join('\n')}\n  </head>`);

  const rootInner = rootFallbackHtml || '';
  const noscriptBlock = noscriptHtml
    ? `\n    <noscript id="alerta-seo-noscript">${noscriptHtml}</noscript>`
    : '';

  html = html.replace(
    /<div\s+id=["']root["']\s*><\/div>/i,
    `<div id="root">${rootInner}</div>${noscriptBlock}`
  );

  return html;
}

async function writeRouteHtmlAsync(routePath, html) {
  const clean = (routePath || '/').replace(/\/+$/, '') || '/';
  const outFile =
    clean === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, ...clean.slice(1).split('/'), 'index.html');
  await fs.promises.mkdir(path.dirname(outFile), { recursive: true });
  await fs.promises.writeFile(outFile, html, 'utf8');
}

async function runInBatches(items, batchSize, worker) {
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    await Promise.all(chunk.map(worker));
  }
}

async function fetchAllDynamicLandings(supabaseUrl, supabaseKey, tableName) {
  const rows = [];
  const seen = new Set();
  const batchSize = 1000;
  let offset = 0;

  const headers = {
    apikey: supabaseKey,
    Accept: 'application/json',
  };
  if (!supabaseKey.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${supabaseKey}`;
  }

  while (offset < 50000) {
    const endpoint = `${supabaseUrl}/rest/v1/${encodeURIComponent(
      tableName
    )}?select=*&order=id.asc&limit=${batchSize}&offset=${offset}`;
    const res = await fetch(endpoint, { headers });
    if (!res.ok) {
      throw new Error(`Supabase REST HTTP ${res.status}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    for (const rawRow of batch) {
      const normalized = normalizeLandingRow(rawRow);
      if (normalized && !seen.has(normalized.slug)) {
        seen.add(normalized.slug);
        rows.push(normalized);
      }
    }

    if (batch.length < batchSize) break;
    offset += batchSize;
  }

  return rows;
}

async function main() {
  loadEnvFile();

  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('dist/index.html not found. Run vite build before prerender-seo.mjs');
  }

  const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const staticRoutes = JSON.parse(fs.readFileSync(STATIC_SEO_PATH, 'utf8'));

  const origin = (
    process.env.PUBLIC_SITE_URL || DEFAULT_SITE_ORIGIN
  ).replace(/\/+$/, '');
  const supabaseUrl = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    DEFAULT_SUPABASE_URL
  ).replace(/\/+$/, '');
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    DEFAULT_SUPABASE_KEY;
  const tableName = (
    process.env.NEXT_PUBLIC_SUPABASE_LANDINGS_TABLE ||
    process.env.VITE_SUPABASE_LANDINGS_TABLE ||
    DEFAULT_TABLE_NAME
  )
    .replace(/^"|"$/g, '')
    .trim();

  let staticCount = 0;
  const staticEntries = Object.entries(staticRoutes);
  await runInBatches(staticEntries, 80, async ([routePath, entry]) => {
    const canonicalPath = entry.canonicalPath || routePath;
    const spec = {
      title: entry.title,
      description: entry.description,
      keywords: entry.keywords,
      canonicalPath,
      robots: entry.robots || 'index, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationSchema(origin),
          {
            '@type': routePath === '/zonas' ? 'CollectionPage' : 'WebPage',
            name: entry.title,
            description: entry.description,
            url: `${origin}${canonicalPath}`,
          },
        ],
      },
    };

    const isHomeVariant =
      routePath === '/' ||
      routePath === '/propuesta-clara' ||
      routePath === '/inicio-claro';

    const rootFallbackHtml = isHomeVariant
      ? ''
      : `<main class="alerta-seo-static" style="padding:6rem 1.5rem 3rem;max-width:920px;margin:0 auto"><h1>${escapeHtml(
          entry.title
        )}</h1><p>${escapeHtml(entry.description)}</p></main>`;

    const noscriptHtml = `<main style="padding:2rem;max-width:920px;margin:0 auto"><h1>${escapeHtml(
      entry.title
    )}</h1><p>${escapeHtml(entry.description)}</p></main>`;

    const rendered = injectRouteSeoIntoHtml(baseHtml, {
      origin,
      spec,
      landing: null,
      rootFallbackHtml,
      noscriptHtml,
    });
    await writeRouteHtmlAsync(routePath, rendered);
    staticCount += 1;
  });

  let dynamicCount = 0;
  try {
    const landings = await fetchAllDynamicLandings(
      supabaseUrl,
      supabaseKey,
      tableName
    );
    await runInBatches(landings, 80, async (landing) => {
      const canonicalPath = `/ciudades/${landing.slug}`;
      const faqs = buildDynamicLandingFaqs(landing);
      const spec = {
        title: landing.metaTitle,
        description: landing.metaDescription,
        keywords: landing.keywords,
        canonicalPath,
        robots: 'index, follow',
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

      const faqListHtml = faqs
        .map(
          (f) =>
            `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`
        )
        .join('');

      const semanticBodyInner = `<h1>${escapeHtml(
        landing.hook
      )}</h1><p>${escapeHtml(landing.excerpt)}</p>${
        landing.parrafoSeo ? `<p>${escapeHtml(landing.parrafoSeo)}</p>` : ''
      }<dl>${faqListHtml}</dl><p><a href="${escapeAttr(
        canonicalPath
      )}">${escapeHtml(landing.title)}</a> · <a href="/zonas">Ver zonas de cobertura</a></p>`;

      const rootFallbackHtml = `<main class="alerta-seo-static" style="padding:6rem 1.5rem 3rem;max-width:920px;margin:0 auto">${semanticBodyInner}</main>`;
      const noscriptHtml = `<main style="padding:2rem;max-width:920px;margin:0 auto">${semanticBodyInner}</main>`;

      const rendered = injectRouteSeoIntoHtml(baseHtml, {
        origin,
        spec,
        landing,
        rootFallbackHtml,
        noscriptHtml,
      });
      await writeRouteHtmlAsync(canonicalPath, rendered);
      dynamicCount += 1;
    });
  } catch (err) {
    console.warn(
      `[prerender-seo] Warning: could not fetch Supabase landings during build (${
        err instanceof Error ? err.message : String(err)
      }). Static routes were still generated.`
    );
  }

  console.log(
    `[prerender-seo] Generated ${staticCount} static routes + ${dynamicCount} dynamic Supabase landing HTML files in dist/`
  );
}

main().catch((err) => {
  console.error('[prerender-seo] Fatal error:', err);
  process.exit(1);
});
