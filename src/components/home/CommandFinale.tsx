import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import type { HomePageData } from '../../types/cms';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

interface CommandFinaleProps {
  brand: HomePageData['brand'];
  onOpenContact: () => void;
  onOpenBrochure?: () => void;
}

const FOOTER_ROUTES = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Industrias', to: '/industrias' },
  { label: 'Bolsa de Trabajo', to: '/bolsa-de-trabajo' },
  { label: 'Contacto', to: '/contacto' },
  { label: 'Propuesta Clara', to: '/propuesta-clara' },
];

export function CommandFinale({
  brand,
  onOpenContact,
  onOpenBrochure,
}: CommandFinaleProps) {
  return (
    <footer className="relative bg-[#170204] pt-16 pb-12 text-[#F7F5E4] md:pt-24 md:pb-14">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Top Row: Official Seal + Route Navigation + Direct Triggers */}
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
                Seguridad privada con registro REPSE vigente y cobertura 24/7 en Monterrey, Pesquería, Allende y área metropolitana.
              </p>
            </div>
          </div>

          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap items-center gap-x-5 gap-y-3"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C22F29] px-4 py-2 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
            >
              <span>Cotizar</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <WhatsAppInlineButton
              topic="Contacto desde Pie de Página"
              variant="onDark"
              className="!py-2 !px-4 !text-[11px]"
            />

            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5E4]/22 px-4 py-2 font-hud text-[11px] tracking-[0.18em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Brochure</span>
              </button>
            )}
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
          <span>
            REGISTRO REPSE VIGENTE · COBERTURA 24/7 · UNIFORME Y TRAJE EJECUTIVO
          </span>
        </div>
      </div>
    </footer>
  );
}
