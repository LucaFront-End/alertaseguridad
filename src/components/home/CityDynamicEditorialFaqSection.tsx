import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download, MapPin } from 'lucide-react';
import {
  buildDynamicLandingFaqs,
  formatLandingUbicacion,
  getRelatedLandingsByZone,
  type DynamicLandingEntry,
} from '../../lib/landingService';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

interface CityDynamicEditorialFaqSectionProps {
  landing: DynamicLandingEntry;
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const HIGHLIGHTS = [
  'REGISTRO REPSE VIGENTE',
  'PERMISO DCSESSPNL/798-26/I',
  'UNIFORME TÁCTICO O TRAJE',
  'OPERACIÓN 24/7 Y URGENCIAS',
];

export function CityDynamicEditorialFaqSection({
  landing,
  onOpenContact,
  onOpenBrochure,
}: CityDynamicEditorialFaqSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [related, setRelated] = useState<DynamicLandingEntry[]>([]);

  const ubicacion = formatLandingUbicacion(landing.ciudad, landing.estado);
  const faqs = buildDynamicLandingFaqs(landing);

  useEffect(() => {
    let active = true;
    getRelatedLandingsByZone(landing.ciudad, landing.slug, 6).then((rows) => {
      if (active) setRelated(rows);
    });
    return () => {
      active = false;
    };
  }, [landing.ciudad, landing.slug]);

  return (
    <section
      id="cobertura-regional-seo"
      className="relative scroll-mt-24 bg-[#170204] text-[#F7F5E4]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-14 md:py-32 max-md:pt-24 max-md:pb-16">
        {/* Editorial SEO Block */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#F7F5E4]/14 pb-20 lg:grid-cols-12 lg:gap-16 max-md:pb-14 max-md:gap-8">
          <div className="lg:col-span-5">
            <span className="font-hud inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              <span>COBERTURA CERTIFICADA · {ubicacion}</span>
            </span>

            <h2 className="font-display mt-3 text-3xl leading-[1.06] font-extrabold tracking-tight text-[#F7F5E4] md:text-5xl">
              {landing.title}
              <span className="text-[#C22F29]">.</span>
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#F7F5E4]/18 bg-[#220609] px-4 py-1.5 font-hud text-[10px] tracking-[0.18em] text-[#F7F5E4] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-6 font-sans-editorial text-base leading-[1.85] font-light text-[#BFB8AC] md:text-[17px]">
              <p className="text-[#F7F5E4]/95 font-normal">{landing.excerpt}</p>
              {landing.parrafoSeo && <p>{landing.parrafoSeo}</p>}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
              <button
                type="button"
                onClick={() => onOpenContact(landing.fraseBusqueda)}
                data-cursor="COTIZAR"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
              >
                <span>COTIZAR COBERTURA</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <WhatsAppInlineButton
                href={landing.whatsappUrl}
                label="WHATSAPP DIRECTO"
                variant="onDark"
                className="max-sm:justify-center"
              />

              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  data-cursor="BROCHURE"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5E4]/24 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Regional FAQ Accordion */}
        <div className="border-b border-[#F7F5E4]/14 py-20 max-md:py-14">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                PREGUNTAS FRECUENTES EN {landing.ciudad.toUpperCase()}
              </span>
              <h3 className="font-display mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-[#F7F5E4] md:text-4xl">
                Respuestas clave sobre {landing.fraseBusqueda.toLowerCase()} en{' '}
                {landing.ciudad}
                <span className="text-[#C22F29]">.</span>
              </h3>
            </div>
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
              {faqs.length} RESPUESTAS DIRECTAS
            </span>
          </div>

          <div className="divide-y divide-[#F7F5E4]/14 border-y border-[#F7F5E4]/14">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-hud text-xs tracking-[0.22em] text-[#DF3733]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-lg font-bold transition-colors md:text-2xl ${
                          isOpen
                            ? 'text-[#F7F5E4]'
                            : 'text-[#F7F5E4]/80 hover:text-[#F7F5E4]'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#DF3733] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="font-sans-editorial mt-4 max-w-3xl pl-9 text-sm leading-relaxed text-[#BFB8AC] md:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Internal Cross-Linking for SEO & Discovery in the same Zone */}
        <div className="pt-16 max-md:pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                EXPLORA MÁS EN {landing.ciudad.toUpperCase()}
              </span>
              <h3 className="font-display mt-2 text-2xl font-extrabold text-[#F7F5E4] md:text-3xl">
                Otras soluciones en {landing.ciudad}
                <span className="text-[#C22F29]">.</span>
              </h3>
            </div>

            <Link
              to="/zonas"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/22 px-5 py-2.5 font-hud text-[10.5px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
            >
              <span>VER TODAS LAS ZONAS DE NUEVO LEÓN</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/ciudades/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#F7F5E4]/14 bg-[#220609]/80 p-5 transition-all hover:border-[#DF3733]/60 hover:bg-[#220609]"
                >
                  <div>
                    <span className="font-hud text-[9.5px] tracking-[0.2em] text-[#DF3733] uppercase">
                      {item.fraseBusqueda}
                    </span>
                    <h4 className="font-display mt-2 text-lg font-bold leading-snug text-[#F7F5E4] group-hover:text-[#DF3733] transition-colors">
                      {item.title}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#F7F5E4]/10 pt-3 font-hud text-[10px] tracking-[0.18em] text-[#BFB8AC] uppercase group-hover:text-[#F7F5E4]">
                    <span>VER COBERTURA</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
