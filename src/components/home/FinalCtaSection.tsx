import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import type { HomePageData } from '../../types/cms';
import { ensureSwWhatsAppPrefix } from '../../lib/whatsapp';

interface FinalCtaSectionProps {
  brand: HomePageData['brand'];
  whatsappUrl?: string;
  onOpenContact: () => void;
  onOpenBrochure?: () => void;
}

const FINAL_CTA_IMAGE =
  'https://static.wixstatic.com/media/45119e_606344cb4ea9417288c74f33a86c7a23~mv2.jpg/v1/fill/w_1800,h_1150,al_c,q_85/file.jpg';

export function FinalCtaSection({
  brand,
  whatsappUrl,
  onOpenContact,
  onOpenBrochure,
}: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
  });

  const clipSide = useTransform(smooth, [0, 1], [3.5, 0]);
  const clipRadius = useTransform(smooth, [0, 1], [36, 0]);
  const clipPath = useTransform(
    [clipSide, clipRadius],
    ([s, r]) => `inset(0% ${s}% 0% ${s}% round ${r}px)`
  );
  const imgScale = useTransform(smooth, [0, 1], [1.08, 1]);

  return (
    <section
      id="acto-cierre"
      ref={sectionRef}
      className="relative w-full bg-[#F7F5E4] pt-6"
    >
      <motion.div
        style={{ clipPath }}
        className="relative min-h-[76vh] w-full overflow-hidden bg-[#170204] text-[#F7F5E4] will-change-[clip-path] md:min-h-[82vh]"
      >
        {/* Full-Bleed Architectural Background Image */}
        <motion.img
          src={FINAL_CTA_IMAGE}
          alt="Oficial de ALERTA Seguridad Privada en enlace operativo"
          style={{ scale: imgScale }}
          className="absolute inset-0 h-full w-full object-cover object-[70%_25%] will-change-transform"
        />

        {/* Atmospheric Obsidian-Crimson Directional Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #170204 0%, rgba(23,2,4,0.88) 48%, rgba(23,2,4,0.36) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#170204] via-transparent to-[#170204]/40" />

        {/* Main CTA Stage Content */}
        <div className="relative z-10 mx-auto flex min-h-[76vh] max-w-[1440px] flex-col justify-between px-6 py-20 md:min-h-[82vh] md:px-14 md:py-28">
          {/* Top Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF3733] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DF3733]" />
            </span>
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
              07 · DESPLIEGUE INMEDIATO · MONTERREY, N.L.
            </span>
          </div>

          {/* Center Monumental Statement & Dual CTAs */}
          <div className="my-auto max-w-3xl py-10">
            <h2 className="font-display text-[clamp(2.35rem,5.2vw,4.85rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
              La seguridad de tu operación empieza hoy
              <span className="text-[#C22F29]">.</span>
            </h2>
            <p className="font-sans-editorial mt-5 max-w-xl text-base leading-relaxed font-light text-[#BFB8AC] md:text-lg">
              Solicita un diagnóstico táctico en sitio sin costo y recibe un esquema de protección a la medida.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                data-cursor="COTIZAR"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-xs font-medium tracking-[0.24em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733]"
              >
                <span>SOLICITAR DIAGNÓSTICO</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href={ensureSwWhatsAppPrefix(whatsappUrl || brand.whatsappUrl)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F7F5E4]/35 px-7 py-4 font-hud text-xs font-medium tracking-[0.24em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204]"
              >
                <span>WHATSAPP DIRECTO · 24/7</span>
              </a>

              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  data-cursor="BROCHURE"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F7F5E4]/30 px-6 py-4 font-hud text-xs font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:border-[#DF3733] hover:bg-[#220609] cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#DF3733]" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Hairline Guarantees */}
          <div className="grid grid-cols-1 gap-4 border-t border-[#F7F5E4]/15 pt-6 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase sm:grid-cols-3">
            <span>01 · UNIFORME TÁCTICO O TRAJE EJECUTIVO</span>
            <span className="sm:text-center">02 · PROYECTOS TEMPORALES Y DE URGENCIA</span>
            <span className="sm:text-right">03 · SEGURIDAD CONTINUA 24/7 · +25 AÑOS</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
