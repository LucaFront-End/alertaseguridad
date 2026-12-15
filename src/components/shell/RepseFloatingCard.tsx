import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react';

interface RepseFloatingCardProps {
  onQuoteWithCode: (code: string) => void;
}

const REPSE_PROMO_CODE = 'REPSE-ALERTA';

export function RepseFloatingCard({ onQuoteWithCode }: RepseFloatingCardProps) {
  const [visible, setVisible] = useState(true);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  return (
    <>
      {/* DESKTOP: Exact Floating Card Untouched */}
      <AnimatePresence>
        {visible && (
          <motion.aside
            initial={{ opacity: 0, x: -16, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -16, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Aviso de Registro REPSE"
            className="fixed bottom-5 left-5 z-40 hidden w-[calc(100vw-2.5rem)] max-w-[295px] rounded-[26px] border border-[#F7F5E4]/18 bg-[#170204]/95 p-4 text-[#F7F5E4] shadow-[0_22px_55px_rgba(23,2,4,0.65)] backdrop-blur-xl sm:bottom-6 sm:left-6 md:block"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C22F29]/20 border border-[#DF3733]/40 px-2.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#DF3733]" />
                <span className="font-hud text-[9px] tracking-[0.2em] text-[#DF3733] uppercase">
                  STPS · CUMPLIMIENTO VIGENTE
                </span>
              </div>

              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Cerrar aviso REPSE"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#F7F5E4]/16 text-[#F7F5E4]/70 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <h3 className="font-display mt-3 text-lg font-extrabold tracking-tight text-[#F7F5E4]">
              Contamos con REPSE<span className="text-[#C22F29]">.</span>
            </h3>
            <p className="font-sans-editorial mt-1.5 text-[12px] leading-relaxed text-[#BFB8AC]">
              Registro oficial de servicios especializados vigente. Operación 100% deducible y blindada legalmente para tu empresa.
            </p>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F7F5E4]/12 bg-[#220609] px-3 py-2">
              <span className="font-hud text-[9.5px] tracking-[0.18em] text-[#F7F5E4]/70 uppercase">
                CÓDIGO:
              </span>
              <span className="font-hud text-[11px] font-semibold tracking-[0.18em] text-[#DF3733] uppercase">
                {REPSE_PROMO_CODE}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onQuoteWithCode(REPSE_PROMO_CODE)}
              data-cursor="CÓDIGO"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#C22F29] hover:bg-[#DF3733] px-4 py-2.5 font-hud text-[10px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors cursor-pointer"
            >
              <span>COTIZAR CON CÓDIGO</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MOBILE: Compact Non-Colliding REPSE Pill + Expandable Sheet */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-3.5 z-40 flex items-center md:hidden"
          >
            <div className="inline-flex h-11 items-center gap-1 rounded-full border border-[#DF3733]/50 bg-[#170204]/95 pl-3 pr-1.5 text-[#F7F5E4] shadow-[0_14px_34px_rgba(23,2,4,0.55)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setMobileSheetOpen((prev) => !prev)}
                aria-expanded={mobileSheetOpen}
                aria-label="Ver registro REPSE y código especial"
                className="inline-flex items-center gap-1.5 py-1.5 pr-1 cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#DF3733]" />
                <span className="font-hud text-[10px] font-semibold tracking-[0.18em] text-[#F7F5E4] uppercase">
                  REPSE
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileSheetOpen(false);
                  setVisible(false);
                }}
                aria-label="Cerrar insignia REPSE"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#F7F5E4]/65 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && mobileSheetOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSheetOpen(false)}
              className="fixed inset-0 bg-[#170204]/60 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Detalle Registro REPSE"
              className="fixed inset-x-3.5 bottom-18 z-50 rounded-[26px] border border-[#F7F5E4]/18 bg-[#170204]/98 p-4 text-[#F7F5E4] shadow-[0_24px_65px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C22F29]/20 border border-[#DF3733]/40 px-2.5 py-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#DF3733]" />
                  <span className="font-hud text-[9px] tracking-[0.2em] text-[#DF3733] uppercase">
                    STPS · CUMPLIMIENTO VIGENTE
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Cerrar detalle REPSE"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F7F5E4]/16 text-[#F7F5E4]/75 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <h3 className="font-display mt-3 text-xl font-extrabold tracking-tight text-[#F7F5E4]">
                Contamos con REPSE<span className="text-[#C22F29]">.</span>
              </h3>
              <p className="font-sans-editorial mt-1.5 text-[12.5px] leading-relaxed text-[#BFB8AC]">
                Registro oficial de servicios especializados vigente. Operación 100% deducible y blindada legalmente para tu empresa.
              </p>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F7F5E4]/12 bg-[#220609] px-3.5 py-2.5">
                <span className="font-hud text-[9.5px] tracking-[0.18em] text-[#F7F5E4]/70 uppercase">
                  CÓDIGO ESPECIAL:
                </span>
                <span className="font-hud text-[11px] font-semibold tracking-[0.18em] text-[#DF3733] uppercase">
                  {REPSE_PROMO_CODE}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileSheetOpen(false);
                  onQuoteWithCode(REPSE_PROMO_CODE);
                }}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#C22F29] hover:bg-[#DF3733] px-4 py-3 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors cursor-pointer"
              >
                <span>COTIZAR CON CÓDIGO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
