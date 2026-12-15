import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import type { DynamicLandingEntry } from '../../lib/landingService';
import type { HomePageData } from '../../types/cms';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

interface HeroApertureProps {
  hero: HomePageData['hero'];
  onOpenContact: () => void;
  onOpenBrochure?: () => void;
  landing?: DynamicLandingEntry | null;
}

export function HeroAperture({
  hero,
  onOpenContact,
  onOpenBrochure,
  landing = null,
}: HeroApertureProps) {
  const trackRef = useRef<HTMLElement>(null);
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
    const nextLockup = latest > 0.45;
    setLockupActive((prev) => (prev === nextLockup ? prev : nextLockup));
  });

  // Expand central slit from curved cinema portal to full-bleed viewport
  const clipTop = useTransform(smooth, [0, 0.62], [32, 0]);
  const clipSide = useTransform(smooth, [0, 0.62], [22, 0]);
  const clipRadius = useTransform(smooth, [0, 0.62], [36, 0]);
  const clipPath = useTransform(
    [clipTop, clipSide, clipRadius],
    ([t, s, r]) => `inset(${t}% ${s}% ${t}% ${s}% round ${r}px)`
  );

  // Monumental split typography glides outward as vault opens
  const leftWordX = useTransform(smooth, [0, 0.55], ['0%', '-42%']);
  const rightWordX = useTransform(smooth, [0, 0.55], ['0%', '42%']);
  const splitOpacity = useTransform(smooth, [0, 0.45], [1, 0]);

  // Optical scale settle + crosshair dissolve
  const imgScale = useTransform(smooth, [0, 0.72], [1.18, 1]);
  const reticleOpacity = useTransform(smooth, [0, 0.45], [1, 0]);

  // Editorial statement lockup emerges cleanly
  const lockupOpacity = useTransform(smooth, [0.48, 0.78], [0, 1]);
  const lockupY = useTransform(smooth, [0.48, 0.78], [36, 0]);

  // Scroll indicator fades away
  const cueOpacity = useTransform(smooth, [0, 0.25], [1, 0]);

  return (
    <section
      id="acto-inicio"
      ref={trackRef}
      className="relative h-[240vh] w-full bg-[#170204]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-[#170204]">
        {/* Expanding Optical Slit Viewport */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 will-change-[clip-path] max-md:overflow-hidden"
        >
          <motion.img
            src={hero.imageUrl}
            alt="ALERTA Seguridad Privada — Arquitectura y vigilancia"
            style={{ scale: imgScale }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          {/* Crimson-Obsidian Atmospheric Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#170204] via-[#170204]/35 to-[#170204]/65" />
          <div
            className="absolute inset-0 mix-blend-multiply opacity-65"
            style={{
              background:
                'radial-gradient(circle at 68% 38%, rgba(112,27,24,0.35), rgba(23,2,4,0.88) 78%)',
            }}
          />

          {/* Subtle Optical Scanline inside slit */}
          <motion.div
            animate={{ y: ['0%', '100%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#DF3733]/75 to-transparent"
          />
        </motion.div>

        {/* Minimal HUD Readout around initial aperture */}
        {!landing && (
          <motion.div
            style={{ opacity: reticleOpacity }}
            className="pointer-events-none absolute top-[32%] right-[22%] bottom-[32%] left-[22%] hidden md:block"
          >
            <div className="absolute top-4 left-5 font-hud text-[9px] tracking-[0.26em] text-[#F7F5E4]/80 uppercase">
              CAM-01 · MONTERREY · EN LÍNEA
            </div>
          </motion.div>
        )}

        {/* Dynamic Regional Landing Immediate Above-The-Fold Editorial Lockup */}
        {landing && (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170204]/95 via-[#170204]/55 to-[#170204]/45" />
            <div className="absolute inset-0 z-20 flex flex-col justify-between px-6 pt-24 pb-12 md:px-14 md:pt-28 md:pb-60 max-md:pt-22 max-md:pb-24">
              <div className="mx-auto w-full max-w-[1440px]">
                <Link
                  to="/zonas"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DF3733]/50 bg-[#170204]/85 px-4 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4] uppercase backdrop-blur-md transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#DF3733]" />
                  <span>
                    {landing.ciudad}, {landing.estado} · COBERTURA REPSE 24/7
                  </span>
                </Link>
              </div>

              <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-7 border-t border-[#F7F5E4]/20 pt-6 lg:flex-row lg:items-end max-md:gap-5 max-md:pt-5">
                <div className="max-w-3xl">
                  <span className="font-hud mb-2.5 block text-[10.5px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                    {landing.fraseBusqueda} · DESPLIEGUE EN {landing.ciudad}
                  </span>
                  <h1 className="font-display text-[clamp(1.95rem,3.5vw,3.35rem)] max-md:text-[clamp(1.7rem,7.2vw,2.45rem)] leading-[1.01] font-extrabold tracking-[-0.025em] text-[#F7F5E4]">
                    {landing.hook}
                    <span className="text-[#C22F29]">.</span>
                  </h1>
                  <p className="font-sans-editorial mt-3.5 max-w-2xl text-sm leading-relaxed text-[#BFB8AC] md:text-base max-md:mt-2.5 max-md:text-[13.5px]">
                    {landing.excerpt}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    data-cursor="COTIZAR"
                    className="group flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733] cursor-pointer max-md:py-3.5"
                  >
                    <span>COTIZAR EN {landing.ciudad.toUpperCase()}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <WhatsAppInlineButton
                    href={landing.whatsappUrl}
                    label="WHATSAPP DIRECTO"
                    variant="onDark"
                    className="max-sm:justify-center max-md:!py-3.5"
                  />

                  {onOpenBrochure && (
                    <button
                      type="button"
                      onClick={onOpenBrochure}
                      data-cursor="BROCHURE"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5E4]/30 px-5 py-4 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer max-md:py-3.5"
                    >
                      <Download className="h-4 w-4" />
                      <span>BROCHURE PDF</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Default Home Split Typography + Emergent Statement Lockup */}
        {!landing && (
          <>
            <motion.div
              style={{ opacity: splitOpacity }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pt-24 pb-16 md:px-14 md:pt-24 md:pb-14 max-md:pb-28"
            >
              <motion.div style={{ x: leftWordX }} className="will-change-transform">
                <p className="font-hud mb-2 text-[10px] tracking-[0.28em] text-[#C22F29] uppercase md:text-xs">
                  01 · PERÍMETRO ACTIVO
                </p>
                <h1 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] max-sm:text-[clamp(2.45rem,11.5vw,3.8rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#F7F5E4] uppercase">
                  {hero.leftWord}
                </h1>
              </motion.div>

              <motion.div
                style={{ x: rightWordX }}
                className="self-end text-right will-change-transform"
              >
                <h2 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] max-sm:text-[clamp(2.45rem,11.5vw,3.8rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#F7F5E4] uppercase">
                  {hero.rightWord}
                  <span className="text-[#C22F29]">.</span>
                </h2>
                <p className="font-hud mt-2 text-[10px] tracking-[0.28em] text-[#BFB8AC] uppercase md:text-xs">
                  DESLIZA PARA INGRESAR AL PERÍMETRO
                </p>
              </motion.div>
            </motion.div>

            {/* Emergent Statement Lockup (scroll >= 0.48) */}
            <motion.div
              style={{ opacity: lockupOpacity, y: lockupY }}
              className={`absolute inset-x-0 bottom-0 z-20 px-6 pb-12 md:px-14 md:pb-16 max-md:pb-20 ${
                lockupActive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 border-t border-[#F7F5E4]/20 pt-7 lg:flex-row lg:items-end max-md:gap-5 max-md:pt-5">
                <div className="max-w-3xl">
                  <p className="font-hud mb-3 text-[11px] font-medium tracking-[0.28em] text-[#DF3733] uppercase max-md:mb-2 max-md:text-[10px]">
                    {hero.hudTag}
                  </p>
                  <p className="font-display text-[clamp(2rem,4.8vw,4.35rem)] max-md:text-[clamp(1.65rem,7vw,2.4rem)] leading-[1.02] font-bold tracking-[-0.025em] text-[#F7F5E4]">
                    {hero.statement}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    data-cursor="PROTOCOLO"
                    className="group flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-xs font-medium tracking-[0.24em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733] cursor-pointer max-md:py-3.5"
                  >
                    <span>{hero.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  {onOpenBrochure && (
                    <button
                      type="button"
                      onClick={onOpenBrochure}
                      data-cursor="BROCHURE"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5E4]/30 px-6 py-4 font-hud text-xs font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer max-md:py-3.5"
                    >
                      <Download className="h-4 w-4" />
                      <span>BROCHURE PDF</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Initial Bottom Center Scroll Pulse */}
            <motion.div
              style={{ opacity: cueOpacity }}
              className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 max-md:bottom-18 max-md:gap-0"
            >
              <span className="font-hud text-[9px] tracking-[0.3em] text-[#BFB8AC] uppercase max-md:hidden">
                SCROLL
              </span>
              <div className="h-7 w-[1px] overflow-hidden bg-[#4F3F3C] max-md:h-5">
                <motion.div
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1/2 w-full bg-[#DF3733]"
                />
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
