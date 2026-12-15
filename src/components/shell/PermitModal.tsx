import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { HomePageData } from '../../types/cms';
import { buildDirectWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../shared/WhatsAppInlineButton';

interface PermitModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: HomePageData['brand'];
}

export const PERMIT_NUMBER = 'DCSESSPNL/798-26/I';
const NL_SECURITY_PORTAL_URL = 'https://www.nl.gob.mx/es/seguridad';

export function PermitModal({ isOpen, onClose, brand }: PermitModalProps) {
  const [copiedField, setCopiedField] = useState<'permit' | 'repse' | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = (text: string, field: 'permit' | 'repse') => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedField(field);
        window.setTimeout(() => setCopiedField(null), 2200);
      })
      .catch(() => {});
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#170204]/82 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Permiso Estatal de Seguridad Privada — Datos Oficiales"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-[#F7F5E4]/16 bg-[#170204] p-6 text-[#F7F5E4] shadow-[0_36px_100px_rgba(0,0,0,0.72)] md:p-8 max-md:max-h-[88dvh] max-md:p-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#4F3F3C]/45 pb-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DF3733]/45 bg-[#220609] text-[#DF3733]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-hud text-[9.5px] font-medium tracking-[0.22em] text-[#DF3733] uppercase">
                    GOBIERNO DE NUEVO LEÓN · SECRETARÍA DE SEGURIDAD
                  </span>
                  <h3 className="font-display mt-1 text-xl font-extrabold text-[#F7F5E4] md:text-2xl">
                    Permiso Estatal de Seguridad Privada
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana"
                className="rounded-full border border-[#4F3F3C] p-2 text-[#F7F5E4]/80 transition-colors hover:border-[#DF3733] hover:text-[#DF3733] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active Authorization Strip */}
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-3">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
              </span>
              <p className="font-hud text-[10px] leading-snug tracking-[0.16em] text-[#F7F5E4] uppercase">
                EMPRESA AUTORIZADA Y VIGENTE ANTE LA DIRECCIÓN DE CONTROL Y SUPERVISIÓN (DCSESSPNL)
              </p>
            </div>

            {/* Copyable Credentials Grid */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#F7F5E4]/14 bg-[#220609] p-4">
                <span className="font-hud block text-[9.5px] tracking-[0.2em] text-[#BFB8AC] uppercase">
                  NÚMERO DE PERMISO ESTATAL
                </span>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <code className="font-display text-sm font-bold tracking-wider text-[#F7F5E4] md:text-base">
                    {PERMIT_NUMBER}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERMIT_NUMBER, 'permit')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5E4]/20 bg-[#170204] px-3 py-1 font-hud text-[9.5px] tracking-[0.16em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733] cursor-pointer"
                  >
                    {copiedField === 'permit' ? (
                      <>
                        <Check className="h-3 w-3 text-[#25D366]" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F7F5E4]/14 bg-[#220609] p-4">
                <span className="font-hud block text-[9.5px] tracking-[0.2em] text-[#BFB8AC] uppercase">
                  CUMPLIMIENTO FEDERAL (STPS)
                </span>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#F7F5E4] md:text-base">
                    Registro REPSE Vigente
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('REPSE VIGENTE STPS', 'repse')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5E4]/20 bg-[#170204] px-3 py-1 font-hud text-[9.5px] tracking-[0.16em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733] cursor-pointer"
                  >
                    {copiedField === 'repse' ? (
                      <>
                        <Check className="h-3 w-3 text-[#25D366]" />
                        <span>¡Listo!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Official Registry Details */}
            <div className="mt-5 divide-y divide-[#4F3F3C]/35 rounded-2xl border border-[#F7F5E4]/12 bg-[#220609]/60 px-5 py-1 text-sm">
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
                  NOMBRE COMERCIAL
                </span>
                <strong className="font-display text-[#F7F5E4]">
                  {brand.legalName}
                </strong>
              </div>

              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
                  AUTORIDAD EMISORA
                </span>
                <span className="font-sans-editorial text-right text-[#F7F5E4]/90">
                  DCSESSPNL · Secretaría de Seguridad de N.L.
                </span>
              </div>

              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
                  JURISDICCIÓN AUTORIZADA
                </span>
                <span className="font-sans-editorial text-right text-[#F7F5E4]/90">
                  Monterrey y Área Metropolitana de Nuevo León
                </span>
              </div>

              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
                  DOMICILIO BASE CENTRAL
                </span>
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans-editorial text-[#BFB8AC] transition-colors hover:text-[#DF3733]"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DF3733]" />
                  <span>{brand.address}</span>
                </a>
              </div>

              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
                  ATENCIÓN Y CORREO 24/7
                </span>
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href={`tel:${brand.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-sans-editorial text-[#F7F5E4] hover:text-[#DF3733]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DF3733]" />
                    <span>{brand.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${brand.email}`}
                    className="inline-flex items-center gap-1.5 font-sans-editorial text-[#F7F5E4] hover:text-[#DF3733]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#DF3733]" />
                    <span>{brand.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={NL_SECURITY_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C22F29] px-5 py-3.5 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
              >
                <span>Portal Secretaría de Seguridad N.L.</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={buildDirectWhatsAppUrl(
                  `Constancia Oficial en PDF del Permiso ${PERMIT_NUMBER}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/12 px-5 py-3.5 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#25D366] uppercase transition-colors hover:bg-[#25D366] hover:text-[#170204]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Solicitar Constancia en PDF</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
