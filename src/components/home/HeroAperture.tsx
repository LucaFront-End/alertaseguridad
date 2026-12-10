import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { HomePageData } from '../../types/cms';

interface HeroApertureProps {
  hero: HomePageData['hero'];
  onOpenContact: () => void;
}

export function HeroAperture({ hero, onOpenContact }: HeroApertureProps) {
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // Expand central slit from focused optical window to full-bleed viewport
  const clipTop = useTransform(smooth, [0, 0.62], [32, 0]);
  const clipSide = useTransform(smooth, [0, 0.62], [22, 0]);
  const clipPath = useTransform(
    [clipTop, clipSide],
    ([t, s]) => `inset(${t}% ${s}% ${t}% ${s}%)`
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
        {/* Architectural Hairline Grid Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 bottom-0 left-[22%] hidden w-[1px] bg-[#4F3F3C]/25 md:block" />
          <div className="absolute top-0 right-[22%] bottom-0 hidden w-[1px] bg-[#4F3F3C]/25 md:block" />
          <div className="absolute inset-x-0 top-[32%] hidden h-[1px] bg-[#4F3F3C]/25 md:block" />
          <div className="absolute inset-x-0 bottom-[32%] hidden h-[1px] bg-[#4F3F3C]/25 md:block" />
        </div>

        {/* Expanding Optical Slit Viewport */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 will-change-[clip-path]"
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

        {/* Corner Registration Reticles around initial aperture */}
        <motion.div
          style={{ opacity: reticleOpacity }}
          className="pointer-events-none absolute top-[32%] right-[22%] bottom-[32%] left-[22%] hidden md:block"
        >
          <span className="absolute -top-2 -left-2 font-hud text-xs text-[#DF3733]">
            +
          </span>
          <span className="absolute -top-2 -right-2 font-hud text-xs text-[#DF3733]">
            +
          </span>
          <span className="absolute -bottom-2 -left-2 font-hud text-xs text-[#DF3733]">
            +
          </span>
          <span className="absolute -right-2 -bottom-2 font-hud text-xs text-[#DF3733]">
            +
          </span>
          <div className="absolute top-3 left-3 font-hud text-[9px] tracking-[0.26em] text-[#F7F5E4]/80 uppercase">
            CAM-01 · MONTERREY · EN LÍNEA
          </div>
        </motion.div>

        {/* Initial Split Colossal Typography */}
        <motion.div
          style={{ opacity: splitOpacity }}
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pt-24 pb-16 md:px-14 md:pt-24 md:pb-14"
        >
          <motion.div style={{ x: leftWordX }} className="will-change-transform">
            <p className="font-hud mb-2 text-[10px] tracking-[0.28em] text-[#C22F29] uppercase md:text-xs">
              01 · PERÍMETRO ACTIVO
            </p>
            <h1 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#F7F5E4] uppercase">
              {hero.leftWord}
            </h1>
          </motion.div>

          <motion.div
            style={{ x: rightWordX }}
            className="self-end text-right will-change-transform"
          >
            <h2 className="font-display text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#F7F5E4] uppercase">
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
          className="pointer-events-auto absolute inset-x-0 bottom-0 z-20 px-6 pb-12 md:px-14 md:pb-16"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 border-t border-[#F7F5E4]/20 pt-7 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-hud mb-3 text-[11px] font-medium tracking-[0.28em] text-[#DF3733] uppercase">
                {hero.hudTag}
              </p>
              <p className="font-display text-[clamp(2rem,4.8vw,4.35rem)] leading-[1.02] font-bold tracking-[-0.025em] text-[#F7F5E4]">
                {hero.statement}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              data-cursor="PROTOCOLO"
              className="group flex shrink-0 items-center gap-3 bg-[#C22F29] px-7 py-4 font-hud text-xs font-medium tracking-[0.24em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733]"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Initial Bottom Center Scroll Pulse */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="font-hud text-[9px] tracking-[0.3em] text-[#BFB8AC] uppercase">
            SCROLL
          </span>
          <div className="h-7 w-[1px] overflow-hidden bg-[#4F3F3C]">
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1/2 w-full bg-[#DF3733]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
