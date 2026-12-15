import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  getLandingsHub,
  INTENT_FILTERS,
  POPULAR_ZONES,
  type DynamicLandingEntry,
} from '../lib/landingService';
import { DEFAULT_LANDINGS_TABLE, isSupabaseConfigured } from '../lib/supabase';
import { WhatsAppIcon } from '../components/shared/WhatsAppInlineButton';

interface ZonasPageProps {
  onOpenContact: (verticalTitle?: string, city?: string) => void;
}

const PAGE_SIZE = 24;

export function ZonasPage({ onOpenContact }: ZonasPageProps) {
  const [items, setItems] = useState<DynamicLandingEntry[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [zoneFilter, setZoneFilter] = useState('');
  const [intentFilter, setIntentFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchHub = useCallback(
    async (silent = false) => {
      if (!silent) {
        setLoading(true);
      }
      const res = await getLandingsHub({
        page,
        pageSize: PAGE_SIZE,
        zoneFilter,
        intentFilter: intentFilter === 'all' ? '' : intentFilter,
        search: searchQuery,
      });
      setItems(res.items);
      setTotalCount(res.totalCount);
      setErrorMsg(res.error ?? null);
      if (!silent) {
        setLoading(false);
      }
    },
    [page, zoneFilter, intentFilter, searchQuery]
  );

  useEffect(() => {
    void fetchHub(false);

    const handleFocus = () => {
      void fetchHub(true);
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [fetchHub]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput.trim());
  };

  const handleSelectZone = (zone: string) => {
    setPage(1);
    setZoneFilter((prev) => (prev === zone ? '' : zone));
  };

  const handleSelectIntent = (intentId: string) => {
    setPage(1);
    setIntentFilter((prev) => (prev === intentId ? 'all' : intentId));
  };

  const clearFilters = () => {
    setPage(1);
    setZoneFilter('');
    setIntentFilter('all');
    setSearchInput('');
    setSearchQuery('');
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="w-full">
      {/* ACT 1: Obsidian Directory Hero + Intent Selector */}
      <section className="relative bg-[#170204] px-6 pt-32 pb-16 text-[#F7F5E4] md:px-14 md:pt-40 md:pb-20 max-md:pt-28 max-md:pb-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-8 border-b border-[#F7F5E4]/14 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DF3733]/45 bg-[#220609] px-3.5 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>
                  COBERTURA ESTATAL · 87 ZONAS Y CORREDORES · REPSE VIGENTE
                </span>
              </span>

              <h1 className="font-display mt-5 text-[clamp(2.35rem,5vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                Zonas de Cobertura y Soluciones en Nuevo León
                <span className="text-[#C22F29]">.</span>
              </h1>

              <p className="font-sans-editorial mt-4 max-w-2xl text-base leading-relaxed font-light text-[#BFB8AC] md:text-lg max-md:text-sm">
                Explora nuestras soluciones específicas por municipio, parque industrial, corredor y modalidad 24/7 en Monterrey, Área Metropolitana, Pesquería, Allende y todo Nuevo León.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
              <button
                type="button"
                onClick={() => onOpenContact('Seguridad Privada', zoneFilter || 'Monterrey')}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
              >
                <span>COTIZAR COBERTURA</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 12 Service Intent Filter Pills (Single-line Horizontal Scroll on Mobile) */}
          <div className="mt-7 flex flex-wrap gap-2 max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1 max-md:-mx-6 max-md:px-6 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
            {INTENT_FILTERS.map((intent) => {
              const active = intentFilter === intent.id;
              return (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => handleSelectIntent(intent.id)}
                  className={`shrink-0 rounded-full px-4 py-2 font-hud text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C22F29] text-[#F7F5E4]'
                      : 'border border-[#F7F5E4]/18 bg-[#220609]/70 text-[#BFB8AC] hover:border-[#DF3733] hover:text-[#F7F5E4]'
                  }`}
                >
                  {intent.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT 2: Warm Ivory Repeater Directory Grid */}
      <section className="bg-[#F7F5E4] px-6 py-14 text-[#170204] md:px-14 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          {/* Search + Popular Zones Filter Card */}
          <div className="mb-8 rounded-[28px] border border-[#170204]/12 bg-white/80 p-5 shadow-[0_18px_45px_-15px_rgba(23,2,4,0.08)] sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex flex-1 max-w-xl items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4F3F3C]/70" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Buscar municipio, parque industrial o servicio (ej. Monterrey, Apodaca, naves)..."
                    className="w-full rounded-full border border-[#170204]/14 bg-[#F7F5E4]/65 py-2.5 pr-4 pl-10 font-sans-editorial text-sm max-md:text-base text-[#170204] placeholder:text-[#877C74] focus:border-[#C22F29] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#170204] px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#C22F29] cursor-pointer"
                >
                  Buscar
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4F3F3C]">
                <span className="font-hud text-[10.5px] tracking-[0.18em] text-[#170204] uppercase">
                  {totalCount.toLocaleString('es-MX')}{' '}
                  {totalCount === 1 ? 'cobertura activa' : 'coberturas activas'}
                </span>

                {(zoneFilter || intentFilter !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1 rounded-full bg-[#170204]/8 px-3 py-1.5 font-hud text-[10px] tracking-[0.14em] text-[#170204] uppercase hover:bg-[#170204]/14 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Limpiar filtros</span>
                  </button>
                )}

                {isSupabaseConfigured && (
                  <button
                    type="button"
                    onClick={() => void fetchHub(false)}
                    title={`Sincronizar con ${DEFAULT_LANDINGS_TABLE}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#170204]/16 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.14em] text-[#170204] uppercase hover:border-[#C22F29] hover:text-[#C22F29] cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                    />
                    <span>Actualizar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Zone Quick Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#170204]/10 pt-4 max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1 max-md:-mx-5 max-md:px-5 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  setZoneFilter('');
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 font-hud text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  zoneFilter === ''
                    ? 'bg-[#170204] text-[#F7F5E4]'
                    : 'bg-[#F7F5E4] text-[#4F3F3C] hover:bg-[#170204]/10'
                }`}
              >
                Todas las Zonas
              </button>
              {POPULAR_ZONES.map((zone) => {
                const active = zoneFilter === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => handleSelectZone(zone)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 font-hud text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C22F29] text-[#F7F5E4]'
                        : 'bg-[#F7F5E4] text-[#4F3F3C] hover:bg-[#170204]/10'
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div className="mb-6 rounded-2xl border border-[#C22F29]/30 bg-red-50 px-5 py-4 text-sm text-[#C22F29]">
              Error consultando Supabase: <span className="font-mono">{errorMsg}</span>
            </div>
          )}

          {/* Repeater Grid */}
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex h-56 animate-pulse flex-col justify-between rounded-[26px] border border-[#170204]/10 bg-white/75 p-6"
                >
                  <div className="space-y-3">
                    <div className="h-4 w-28 rounded-full bg-[#170204]/10" />
                    <div className="h-6 w-3/4 rounded-lg bg-[#170204]/10" />
                    <div className="h-4 w-full rounded-lg bg-[#170204]/5" />
                  </div>
                  <div className="h-4 w-32 rounded-full bg-[#170204]/10" />
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-[28px] border border-[#170204]/12 bg-white p-12 text-center">
              <MapPin className="mx-auto mb-3 h-8 w-8 text-[#C22F29]" />
              <h2 className="font-display text-xl font-bold text-[#170204]">
                No encontramos coberturas con ese filtro
              </h2>
              <p className="font-sans-editorial mx-auto mt-2 max-w-md text-sm text-[#4F3F3C]">
                Operamos en toda el Área Metropolitana de Monterrey, corredores industriales, Pesquería y Allende. Limpia los filtros o solicita diagnóstico directo.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full bg-[#170204] px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase hover:bg-[#C22F29] cursor-pointer"
                >
                  Ver todas las zonas
                </button>
                <button
                  type="button"
                  onClick={() => onOpenContact('Seguridad Privada')}
                  className="rounded-full border border-[#170204]/20 px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#170204] uppercase hover:border-[#C22F29] hover:text-[#C22F29] cursor-pointer"
                >
                  Solicitar cotización
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {items.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col justify-between rounded-[26px] border border-[#170204]/12 bg-white/85 p-6 shadow-[0_14px_38px_-16px_rgba(23,2,4,0.08)] transition-all duration-200 hover:border-[#C22F29]/45 hover:bg-white hover:shadow-[0_24px_55px_-16px_rgba(23,2,4,0.14)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5E4] px-3 py-1 font-hud text-[10px] font-semibold tracking-[0.14em] text-[#170204] uppercase">
                        <MapPin className="h-3 w-3 text-[#C22F29]" />
                        {item.ciudad}
                      </span>
                      <span className="truncate font-hud text-[9.5px] tracking-[0.14em] text-[#877C74] uppercase">
                        {item.estado}
                      </span>
                    </div>

                    <Link to={`/ciudades/${item.slug}`} className="block">
                      <h2 className="font-display text-xl leading-snug font-extrabold text-[#170204] transition-colors group-hover:text-[#C22F29]">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="font-sans-editorial mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#4F3F3C] sm:text-sm">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#170204]/10 pt-4">
                    <Link
                      to={`/ciudades/${item.slug}`}
                      className="inline-flex items-center gap-1.5 font-hud text-[10.5px] font-semibold tracking-[0.18em] text-[#170204] uppercase transition-colors hover:text-[#C22F29]"
                    >
                      <span>VER COBERTURA</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={item.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Cotizar por WhatsApp ${item.title}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1FAF54]/40 bg-[#25D366]/10 px-3 py-1.5 font-hud text-[9.5px] font-semibold tracking-[0.14em] text-[#137A38] uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Server-Side Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#170204]/20 px-4 py-2 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Anterior</span>
              </button>

              <span className="font-hud px-3 text-[11px] tracking-[0.16em] text-[#4F3F3C] uppercase">
                Página {page} de {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#170204]/20 px-4 py-2 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29] disabled:opacity-35 cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
