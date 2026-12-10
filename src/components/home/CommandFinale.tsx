import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { HomePageData } from '../../types/cms';

interface CommandFinaleProps {
  brand: HomePageData['brand'];
  onOpenContact: () => void;
}

const FOOTER_ROUTES = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Industrias', to: '/industrias' },
  { label: 'Seguridad Privada', to: '/servicios/seguridad-privada' },
  { label: 'Prevención y Riesgos', to: '/servicios/estudio-de-prevencion-y-riesgos' },
  { label: 'Revisión de Personal', to: '/servicios/revision-de-personal' },
  { label: 'Supervisión', to: '/servicios/supervision-en-operaciones' },
];

export function CommandFinale({ brand, onOpenContact }: CommandFinaleProps) {
  return (
    <footer className="relative bg-[#170204] pt-16 pb-12 text-[#F7F5E4] md:pt-24 md:pb-14">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Top Row: Official Seal + Minimal Route Navigation + Direct Trigger */}
        <div className="flex flex-col items-start justify-between gap-8 border-t border-b border-[#4F3F3C]/45 py-10 xl:flex-row xl:items-center">
          <div className="flex items-center gap-5">
            <img
              src={brand.sealUrl}
              alt={brand.legalName}
              className="h-16 w-16 object-contain"
            />
            <div>
              <p className="font-display text-lg font-bold tracking-wide text-[#F7F5E4]">
                {brand.legalName}
              </p>
              <p className="font-sans-editorial mt-1 max-w-sm text-xs text-[#BFB8AC]">
                Soluciones de seguridad privada con despliegue inmediato en Monterrey y su área metropolitana.
              </p>
            </div>
          </div>

          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {FOOTER_ROUTES.map((route) => (
              <Link
                key={route.to}
                to={route.to}
                className="font-hud text-[11px] tracking-[0.2em] text-[#BFB8AC] uppercase transition-colors hover:text-[#DF3733]"
              >
                {route.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={onOpenContact}
              data-cursor="ABRIR"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C22F29] px-4 py-1.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
            >
              <span>Cotizar</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>

        {/* Minimal 3-Column Contact Baseline */}
        <div className="grid grid-cols-1 gap-8 py-10 md:grid-cols-3">
          <div>
            <p className="font-hud text-[10px] tracking-[0.26em] text-[#877C74] uppercase">
              ATENCIÓN 24/7
            </p>
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-2 inline-block text-xl font-bold text-[#F7F5E4] transition-colors hover:text-[#DF3733]"
            >
              {brand.phoneDisplay}
            </a>
          </div>

          <div>
            <p className="font-hud text-[10px] tracking-[0.26em] text-[#877C74] uppercase">
              CORREO CORPORATIVO
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="font-display mt-2 inline-block text-xl font-bold text-[#F7F5E4] transition-colors hover:text-[#DF3733]"
            >
              {brand.email}
            </a>
          </div>

          <div>
            <p className="font-hud text-[10px] tracking-[0.26em] text-[#877C74] uppercase">
              BASE CENTRAL MONTERREY
            </p>
            <a
              href={brand.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans-editorial mt-2 inline-block text-sm text-[#BFB8AC] transition-colors hover:text-[#F7F5E4]"
            >
              {brand.address}
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Coverage Baseline */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#4F3F3C]/30 pt-6 font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase sm:flex-row sm:items-center">
          <span>© 2026 {brand.legalName} — Monterrey, Nuevo León.</span>
          <span>COBERTURA 24/7 · UNIFORME TÁCTICO Y TRAJE EJECUTIVO · PROYECTOS TEMPORALES Y DE URGENCIA</span>
        </div>
      </div>
    </footer>
  );
}
