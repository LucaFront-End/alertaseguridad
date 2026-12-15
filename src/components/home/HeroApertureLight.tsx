import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import type { HomePageData } from '../../types/cms';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

interface HeroApertureLightProps {
  hero: HomePageData['hero'];
  onOpenContact: () => void;
  onOpenBrochure?: () => void;
}

export function HeroApertureLight({
  hero,
  onOpenContact,
  onOpenBrochure,
}: HeroApertureLightProps) {
  const trackRef = useRef<HTMLElement>(null);

  const [firstFoldActive, setFirstFoldActive] = useState(true);
  const [lockupActive, setLockupActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(smooth, 'change', (latest) => {
    const nextFirst = latest < 0.32;
    const nextLockup = latest > 0.45;
    setFirstFoldActive((prev) => (prev === nextFirst ? prev : nextFirst));
    setLockupActive((prev) => (prev === nextLockup ? prev : nextLockup));
  });

  const clipTop = useTransform(smooth, [0, 0.62], [30, 0]);
  const clipSide = useTransform(smooth, [0, 0.62], [20, 0]);
  const clipRadius = useTransform(smooth, [0, 0.62], [44, 0]);
  const clipPath = useTransform(
    [clipTop, clipSide, clipRadius],
    ([t, s, r]) => `inset(${t}% ${s}% ${t}% ${s}% round ${r}px)`
  );

  const leftWordX = useTransform(smooth, [0, 0.55], ['0%', '-42%']);
  const rightWordX = useTransform(smooth, [0, 0.55], ['0%', '42%']);
  const splitOpacity = useTransform(smooth, [0, 0.45], [1, 0]);
  const imgScale = useTransform(smooth, [0, 0.72], [1.12, 1]);
  const reticleOpacity = useTransform(smooth, [0, 0.45], [1, 0]);
  const lockupOpacity = useTransform(smooth, [0.48, 0.78], [0, 1]);
  const lockupY = useTransform(smooth, [0.48, 0.78], [32, 0]);
  const cueOpacity = useTransform(smooth, [0, 0.25], [1, 0]);

  return (
    <section
      id="acto-inicio"
      ref={trackRef}
      className="relative h-[220vh] w-full bg-[#FAF8EE] text-[#170204]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-[#FAF8EE]">
        {/* Expanding Sunlit Architectural Portal */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <motion.img
            src="/images/industries/industry-empresas-lobby.jpg"
            alt="ALERTA Seguridad Privada — Propuesta luminosa en recepción corporativa"
            style={{ scale: imgScale }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          {/* Subtle Warm Ivory Atmospheric Veil */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8EE] via-[#FAF8EE]/30 to-[#FAF8EE]/55" />
          <motion.div
            animate={{ y: ['0%', '100%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C22F29]/60 to-transparent"
          />
        </motion.div>

        {/* Minimal Light HUD Tag */}
        <motion.div
          style={{ opacity: reticleOpacity }}
          className="pointer-events-none absolute top-[30%] right-[20%] bottom-[30%] left-[20%] hidden md:block"
        >
          <div className="absolute top-4 left-5 rounded-full bg-[#FAF8EE]/88 px-3.5 py-1 font-hud text-[9px] tracking-[0.26em] text-[#170204] uppercase backdrop-blur-md">
            REPSE VIGENTE · +25 AÑOS · MONTERREY
          </div>
        </motion.div>

        {/* Initial Colossal Split Typography in Deep Obsidian on Alabaster */}
        <motion.div
          style={{ opacity: splitOpacity }}
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pt-24 pb-14 md:px-14 md:pt-24 md:pb-12 max-md:pb-48"
        >
          <motion.div style={{ x: leftWordX }} className="will-change-transform">
            <p className="font-hud mb-2 text-[10px] tracking-[0.28em] text-[#C22F29] uppercase md:text-xs">
              01 · PERÍMETRO ACTIVO · PROPUESTA CLARA
            </p>
            <h1 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] max-sm:text-[clamp(2.4rem,11vw,3.6rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#170204] uppercase">
              {hero.leftWord}
            </h1>
          </motion.div>

          <motion.div
            style={{ x: rightWordX }}
            className="self-end text-right will-change-transform"
          >
            <h2 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] max-sm:text-[clamp(2.4rem,11vw,3.6rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#170204] uppercase">
              {hero.rightWord}
              <span className="text-[#C22F29]">.</span>
            </h2>
            <p className="font-hud mt-2 text-[10px] tracking-[0.28em] text-[#4F3F3C] uppercase md:text-xs max-sm:text-[9px] max-sm:tracking-[0.2em]">
              UNIFORME O TRAJE · TEMPORAL · URGENCIAS · 24/7
            </p>
          </motion.div>
        </motion.div>

        {/* Quick-Access Light Action Strip on First Fold */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className={`absolute right-6 bottom-6 left-6 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#170204]/14 pt-4 md:right-14 md:left-14 max-md:right-4 max-md:bottom-18 max-md:left-4 max-md:flex-col max-md:items-stretch max-md:gap-2.5 max-md:pt-3 ${
            firstFoldActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <span className="font-hud text-[10px] tracking-[0.26em] text-[#4F3F3C] uppercase max-sm:hidden">
            SCROLL PARA RECORRER EL SITIO ↓
          </span>

          <div className="flex flex-wrap items-center gap-2.5 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2">
            <button
              type="button"
              onClick={onOpenContact}
              data-cursor="COTIZAR"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer max-sm:col-span-2 max-sm:py-3"
            >
              <span>COTIZAR AHORA</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <WhatsAppInlineButton
              topic="Propuesta Clara — Cotización"
              variant="onLight"
              className="!py-2.5 !px-4 !text-[10.5px] max-sm:justify-center max-sm:w-full"
            />
            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                data-cursor="BROCHURE"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#170204]/25 bg-[#FAF8EE]/90 px-4 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] cursor-pointer max-sm:w-full"
              >
                <Download className="h-3.5 w-3.5 text-[#C22F29]" />
                <span>BROCHURE PDF</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Expanded Statement Lockup as Portal Opens */}
        <motion.div
          style={{ opacity: lockupOpacity, y: lockupY }}
          className="pointer-events-none absolute inset-x-0 bottom-12 z-20 mx-auto max-w-[1440px] px-6 md:px-14 max-md:bottom-18 max-md:px-4"
        >
          <div
            className={`flex flex-col justify-between gap-6 rounded-[32px] border border-[#170204]/12 bg-[#FAF8EE]/90 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(23,2,4,0.12)] md:flex-row md:items-end md:p-8 max-md:gap-4 max-md:rounded-[26px] max-md:p-5 ${
              lockupActive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="max-w-xl">
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#C22F29] uppercase">
                {hero.hudTag}
              </span>
              <h2 className="font-display mt-2 text-2xl leading-[1.08] font-extrabold tracking-tight text-[#170204] md:text-4xl max-md:text-xl">
                {hero.statement}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:w-full">
              <button
                type="button"
                onClick={onOpenContact}
                data-cursor="COTIZAR"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer max-sm:col-span-2 max-sm:py-3"
              >
                <span>{hero.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <WhatsAppInlineButton
                topic="Inicio Claro — Seguridad Privada"
                variant="onLight"
                className="max-sm:justify-center max-sm:w-full max-sm:!py-2.5 max-sm:!px-3"
              />
              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  data-cursor="BROCHURE"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#170204]/25 bg-[#FAF8EE] px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] cursor-pointer max-sm:w-full max-sm:py-2.5 max-sm:px-3 max-sm:text-[10px]"
                >
                  <Download className="h-3.5 w-3.5 text-[#C22F29]" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
