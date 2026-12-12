import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download } from 'lucide-react';
import {
  SERVICE_EDITORIAL_PROFILES,
  type ServiceEditorialProfile,
} from '../../data/serviceEditorialData';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

interface ServiceEditorialAndFaqProps {
  serviceKey: ServiceEditorialProfile['key'];
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

export function ServiceEditorialAndFaq({
  serviceKey,
  onOpenContact,
  onOpenBrochure,
}: ServiceEditorialAndFaqProps) {
  const profile = SERVICE_EDITORIAL_PROFILES[serviceKey];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className="relative bg-[#170204] text-[#F7F5E4]">
      {/* Editorial Deep-Dive Narrative Section */}
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-14 md:py-32">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F7F5E4]/14 pb-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
              {profile.editorial.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-3xl leading-[1.06] font-extrabold tracking-tight text-[#F7F5E4] md:text-5xl">
              {profile.editorial.headline}
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {profile.editorial.highlights.map((item) => (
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
              <p>{profile.editorial.paragraphOne}</p>
              <p>{profile.editorial.paragraphTwo}</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenContact(profile.topicLabel)}
                data-cursor="COTIZAR"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
              >
                <span>COTIZAR SERVICIO</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <WhatsAppInlineButton
                topic={profile.topicLabel}
                variant="onDark"
              />

              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  data-cursor="BROCHURE"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/24 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Minimalist FAQ Accordion */}
        <div className="pt-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                PREGUNTAS FRECUENTES
              </span>
              <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5E4] md:text-4xl">
                Dudas clave antes de iniciar
                <span className="text-[#C22F29]">.</span>
              </h3>
            </div>
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
              {profile.faqs.length} RESPUESTAS DIRECTAS
            </span>
          </div>

          <div className="divide-y divide-[#F7F5E4]/14 border-y border-[#F7F5E4]/14">
            {profile.faqs.map((faq, idx) => {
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
                          isOpen ? 'text-[#F7F5E4]' : 'text-[#F7F5E4]/80 hover:text-[#F7F5E4]'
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
      </div>
    </section>
  );
}
