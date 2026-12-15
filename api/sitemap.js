/**
 * Serverless XML Sitemap Generator for ALERTA® Seguridad Privada
 * Dynamically streams all 1,740+ Supabase regional landing URLs without hitting 1,000-row limits.
 */

const DEFAULT_SITE_URL = 'https://alertaseguridad.mx';
const DEFAULT_SUPABASE_URL = 'https://nemdeqatzapobaithylv.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_35qMM9C_qLvfbha4tYt_TQ_qaOZNimJ';
const DEFAULT_TABLE_NAME = 'Landing dinámica principal';

function getEnv(name) {
  return (process.env?.[name] || '').trim();
}

function todayIsoDate() {
  return new Date().toISOString().split('T')[0];
}

function xmlEscape(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlEntry(loc, lastmod, changefreq = 'weekly', priority = '0.8') {
  return [
    '  <url>',
    `    <loc>${xmlEscape(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

function wrapUrlset(entries) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n');
}

function generateSitemapIndexXml(siteUrl) {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const lastmod = todayIsoDate();
  const subSitemaps = [
    'sitemap-pages.xml',
    'sitemap-servicios.xml',
    'sitemap-industrias.xml',
    'sitemap-zonas.xml',
  ];

  const entries = subSitemaps.map((file) =>
    [
      '  <sitemap>',
      `    <loc>${xmlEscape(`${cleanSite}/${file}`)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '  </sitemap>',
    ].join('\n')
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</sitemapindex>',
  ].join('\n');
}

function generatePagesSitemapXml(siteUrl) {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const lastmod = todayIsoDate();
  const pages = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/zonas', changefreq: 'daily', priority: '0.9' },
    { path: '/nosotros', changefreq: 'monthly', priority: '0.8' },
    { path: '/bolsa-de-trabajo', changefreq: 'weekly', priority: '0.8' },
    { path: '/contacto', changefreq: 'monthly', priority: '0.8' },
    { path: '/propuesta-clara', changefreq: 'monthly', priority: '0.7' },
  ];

  return wrapUrlset(
    pages.map((p) =>
      buildUrlEntry(`${cleanSite}${p.path}`, lastmod, p.changefreq, p.priority)
    )
  );
}

function generateServiciosSitemapXml(siteUrl) {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const lastmod = todayIsoDate();
  const routes = [
    { path: '/servicios', priority: '0.9' },
    { path: '/servicios/seguridad-privada', priority: '0.9' },
    { path: '/servicios/estudio-de-prevencion-y-riesgos', priority: '0.85' },
    { path: '/servicios/revision-de-personal', priority: '0.85' },
    { path: '/servicios/supervision-en-operaciones', priority: '0.85' },
  ];

  return wrapUrlset(
    routes.map((r) =>
      buildUrlEntry(`${cleanSite}${r.path}`, lastmod, 'weekly', r.priority)
    )
  );
}

function generateIndustriasSitemapXml(siteUrl) {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const lastmod = todayIsoDate();
  const routes = [
    { path: '/industrias', priority: '0.9' },
    { path: '/industrias/fabricas', priority: '0.85' },
    { path: '/industrias/escuelas', priority: '0.85' },
    { path: '/industrias/bancos', priority: '0.85' },
    { path: '/industrias/empresas', priority: '0.85' },
    { path: '/industrias/eventos', priority: '0.85' },
  ];

  return wrapUrlset(
    routes.map((r) =>
      buildUrlEntry(`${cleanSite}${r.path}`, lastmod, 'weekly', r.priority)
    )
  );
}

async function generateZonasSitemapXml(siteUrl) {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const lastmod = todayIsoDate();

  const supabaseUrl = (
    getEnv('NEXT_PUBLIC_SUPABASE_URL') ||
    getEnv('VITE_SUPABASE_URL') ||
    getEnv('SUPABASE_URL') ||
    DEFAULT_SUPABASE_URL
  ).replace(/\/+$/, '');

  const supabaseKey =
    getEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY') ||
    getEnv('VITE_SUPABASE_PUBLISHABLE_KEY') ||
    getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY') ||
    getEnv('VITE_SUPABASE_ANON_KEY') ||
    getEnv('SUPABASE_ANON_KEY') ||
    DEFAULT_SUPABASE_KEY;

  const tableName = (
    getEnv('NEXT_PUBLIC_SUPABASE_LANDINGS_TABLE') ||
    getEnv('VITE_SUPABASE_LANDINGS_TABLE') ||
    getEnv('SUPABASE_LANDINGS_TABLE') ||
    DEFAULT_TABLE_NAME
  )
    .replace(/^"|"$/g, '')
    .trim();

  const entries = [
    buildUrlEntry(`${cleanSite}/zonas`, lastmod, 'daily', '0.9'),
  ];

  if (!supabaseUrl || !supabaseKey) {
    return wrapUrlset(entries);
  }

  const headers = {
    apikey: supabaseKey,
    Accept: 'application/json',
  };
  if (!supabaseKey.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${supabaseKey}`;
  }

  const seen = new Set();
  const batchSize = 1000;
  let offset = 0;

  try {
    while (offset < 50000) {
      const endpoint = `${supabaseUrl}/rest/v1/${encodeURIComponent(
        tableName
      )}?select=*&order=id.asc&limit=${batchSize}&offset=${offset}`;
      const res = await fetch(endpoint, { headers });
      if (!res.ok) break;

      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) break;

      for (const row of rows) {
        const status = String(
          row.status ?? row.estado_publicacion ?? row.Status ?? ''
        )
          .trim()
          .toLowerCase();
        if (
          status === 'draft' ||
          status === 'borrador' ||
          status === 'inactive' ||
          status === 'inactivo' ||
          status === 'archived'
        ) {
          continue;
        }

        const rawActive =
          row.activo ?? row.Activo ?? row.is_active ?? row.published;
        if (
          rawActive === false ||
          String(rawActive ?? '')
            .trim()
            .toLowerCase() === 'false' ||
          String(rawActive ?? '').trim() === '0'
        ) {
          continue;
        }

        const rawSlug = String(
          row.slug ?? row.Slug ?? row.url ?? row.URL ?? row.ruta ?? ''
        ).trim();
        const cleanSlug = rawSlug
          .replace(/^https?:\/\/[^/]+/i, '')
          .replace(/^\/?(ciudades|zonas|cobertura|landing)\//i, '')
          .replace(/^\/+|\/+$/g, '')
          .toLowerCase();

        if (!cleanSlug || seen.has(cleanSlug)) continue;
        seen.add(cleanSlug);

        const rawUpdated = String(
          row.updated_at ?? row['Updated At'] ?? row.created_at ?? ''
        ).trim();
        const rowDate = /^\d{4}-\d{2}-\d{2}/.test(rawUpdated)
          ? rawUpdated.slice(0, 10)
          : lastmod;

        entries.push(
          buildUrlEntry(
            `${cleanSite}/ciudades/${cleanSlug}`,
            rowDate,
            'weekly',
            '0.8'
          )
        );
      }

      if (rows.length < batchSize) break;
      offset += batchSize;
    }
  } catch {
    // Return at least /zonas if Supabase is temporarily unreachable
  }

  return wrapUrlset(entries);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader(
    'Cache-Control',
    'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0'
  );

  try {
    const parsedUrl = new URL(req.url || '/api/sitemap', DEFAULT_SITE_URL);
    const rawQueryType = req.query?.type;
    let type = Array.isArray(rawQueryType)
      ? rawQueryType[0] || ''
      : rawQueryType || '';

    if (!type) {
      type = parsedUrl.searchParams.get('type') || '';
    }

    if (!type) {
      const p = parsedUrl.pathname.toLowerCase();
      if (p.includes('sitemap-pages')) type = 'pages';
      else if (p.includes('sitemap-servicios')) type = 'servicios';
      else if (p.includes('sitemap-industrias')) type = 'industrias';
      else if (p.includes('sitemap-zonas')) type = 'zonas';
      else type = 'index';
    }

    const envSiteUrl = getEnv('PUBLIC_SITE_URL');
    const fwdHost = req.headers?.['x-forwarded-host'];
    const hostHdr = req.headers?.host;
    const rawHost =
      (Array.isArray(fwdHost) ? fwdHost[0] : fwdHost) ||
      (Array.isArray(hostHdr) ? hostHdr[0] : hostHdr) ||
      '';
    const inferredSiteUrl =
      rawHost && !rawHost.includes('localhost') && !rawHost.startsWith('127.')
        ? `https://${rawHost}`
        : DEFAULT_SITE_URL;
    const siteUrl = envSiteUrl || inferredSiteUrl;

    let xml;
    switch (type.toLowerCase().trim()) {
      case 'pages':
      case 'paginas':
        xml = generatePagesSitemapXml(siteUrl);
        break;
      case 'servicios':
      case 'services':
        xml = generateServiciosSitemapXml(siteUrl);
        break;
      case 'industrias':
      case 'industries':
        xml = generateIndustriasSitemapXml(siteUrl);
        break;
      case 'zonas':
      case 'ciudades':
        xml = await generateZonasSitemapXml(siteUrl);
        break;
      case 'index':
      default:
        xml = generateSitemapIndexXml(siteUrl);
        break;
    }

    res.statusCode = 200;
    res.end(req.method === 'HEAD' ? '' : xml);
  } catch (err) {
    res.statusCode = 500;
    const safeMsg = (err instanceof Error ? err.message : 'Sitemap error')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    res.end(`<?xml version="1.0" encoding="UTF-8"?><error>${safeMsg}</error>`);
  }
}
