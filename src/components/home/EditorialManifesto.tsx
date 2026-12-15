import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { HomePageData } from '../../types/cms';

interface EditorialManifestoProps {
  yearsCount: string;
  manifesto: HomePageData['manifesto'];
}

export function EditorialManifesto({
  yearsCount,
  manifesto,
}: EditorialManifestoProps) {
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const axisScaleX = useTransform(smooth, [0.05, 0.5], [0.05, 1]);
  const numberScale = useTransform(smooth, [0, 0.6], [0.92, 1.03]);

  // Opposing vertical parallax for the two frameless photographic plates
  const plateAY = useTransform(smooth, [0, 1], ['34vh', '-26vh']);
  const plateBY = useTransform(smooth, [0, 1], ['54vh', '-18vh']);

  const statementOpacity = useTransform(smooth, [0.22, 0.55], [0, 1]);
  const statementY = useTransform(smooth, [0.22, 0.55], [24, 0]);

  const countersOpacity = useTransform(smooth, [0.45, 0.78], [0, 1]);

  return (
    <section
      id="acto-manifiesto"
      ref={trackRef}
      className="relative w-full bg-[#F7F5E4] text-[#170204] md:h-[230vh]"
    >
      {/* DESKTOP: Exact Unchanged Sticky Stage */}
      <div className="sticky top-0 hidden h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-8 md:flex md:px-14 md:pt-28 md:pb-12">
        {/* Top Row: Eyebrow + Manifesto Thesis */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              02 · TRAYECTORIA
            </span>
          </div>
          <motion.p
            style={{ opacity: statementOpacity, y: statementY }}
            className="font-display max-w-xl text-xl leading-[1.18] font-medium tracking-tight text-[#170204] md:text-3xl"
          >
            {manifesto.statement}
          </motion.p>
        </div>

        {/* Center Spatial Stage: Colossal Numeral + Opposing Parallax Plates */}
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center">
          {/* Monumental Numeral */}
          <motion.div
            style={{ scale: numberScale }}
            className="relative z-10 origin-left select-none"
          >
            <div className="flex items-start gap-2">
              <span className="font-display text-[clamp(8.5rem,23vw,22rem)] leading-[0.82] font-extrabold tracking-[-0.045em] text-[#170204]">
                {yearsCount}
              </span>
              <span className="font-display mt-3 text-4xl font-bold text-[#C22F29] md:text-6xl">
                +
              </span>
            </div>

            {/* Expanding 1px Crimson Datum Line */}
            <div className="mt-4 flex items-center gap-4">
              <motion.div
                style={{ scaleX: axisScaleX, transformOrigin: 'left' }}
                className="h-[1px] w-44 bg-[#C22F29] md:w-72"
              />
              <span className="font-hud text-[10px] font-medium tracking-[0.25em] text-[#4F3F3C] uppercase md:text-xs">
                {manifesto.axisLabel}
              </span>
            </div>
          </motion.div>

          {/* Frameless Offset Photographic Plate A (Officer with Radio) */}
          <motion.figure
            style={{ y: plateAY }}
            data-cursor="CAMPO"
            className="pointer-events-auto absolute top-[6%] right-[4%] z-20 hidden w-[26vw] max-w-[340px] md:block lg:right-[23%]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[32px] shadow-[0_24px_60px_-15px_rgba(23,2,4,0.18)]">
              <img
                src={manifesto.plateA.url}
                alt={manifesto.plateA.caption}
                className="h-full w-full object-cover grayscale contrast-115 transition-all duration-700 hover:scale-105 hover:grayscale-0"
              />
              <span className="absolute top-8 left-1/2 -translate-x-1/2 font-hud text-[9px] tracking-[0.24em] text-[#F7F5E4] uppercase mix-blend-difference">
                {manifesto.plateA.code}
              </span>
            </div>
            <figcaption className="font-hud mt-2 text-[10px] tracking-[0.18em] text-[#4F3F3C] uppercase">
              {manifesto.plateA.caption}
            </figcaption>
          </motion.figure>

          {/* Frameless Offset Photographic Plate B (Tactical Formation) */}
          <motion.figure
            style={{ y: plateBY }}
            data-cursor="EQUIPO"
            className="pointer-events-auto absolute right-0 bottom-[4%] z-10 w-[56vw] max-w-[360px] md:w-[24vw]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_-15px_rgba(23,2,4,0.15)]">
              <img
                src={manifesto.plateB.url}
                alt={manifesto.plateB.caption}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <figcaption className="font-hud mt-2 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#4F3F3C] uppercase">
              <span>{manifesto.plateB.caption}</span>
              <span className="text-[#C22F29]">{manifesto.plateB.code}</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Bottom Pure Typographic Counters (ZERO boxes or cards) */}
        <motion.div
          style={{ opacity: countersOpacity }}
          className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-3 gap-4 border-t border-[#170204]/20 pt-5"
        >
          {manifesto.counters.map((counter, idx) => (
            <div
              key={counter.label}
              className={`flex flex-col justify-between sm:flex-row sm:items-baseline ${
                idx > 0 ? 'border-l border-[#170204]/15 pl-4 md:pl-8' : ''
              }`}
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[#170204] md:text-4xl">
                {counter.value}
              </span>
              <span className="font-hud mt-1 text-[9px] tracking-[0.2em] text-[#4F3F3C] uppercase sm:mt-0 md:text-[11px]">
                {counter.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* MOBILE: Crisp Editorial Layout Without Clipped Parallax Overlaps */}
      <div className="px-6 py-20 md:hidden">
        <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
          02 · TRAYECTORIA
        </span>

        <div className="mt-4 flex items-start gap-1.5 select-none">
          <span className="font-display text-[6.5rem] leading-[0.82] font-extrabold tracking-[-0.045em] text-[#170204]">
            {yearsCount}
          </span>
          <span className="font-display mt-1 text-4xl font-bold text-[#C22F29]">
            +
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-[1px] w-16 shrink-0 bg-[#C22F29]" />
          <span className="font-hud text-[10px] font-medium tracking-[0.2em] text-[#4F3F3C] uppercase">
            {manifesto.axisLabel}
          </span>
        </div>

        <p className="font-display mt-6 text-2xl leading-[1.18] font-medium tracking-tight text-[#170204]">
          {manifesto.statement}
        </p>

        {/* Sculptural Asymmetric Dual-Plate Gallery */}
        <div className="mt-8 grid grid-cols-12 items-end gap-4">
          <figure className="col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[24px] shadow-[0_20px_50px_-14px_rgba(23,2,4,0.2)]">
              <img
                src={manifesto.plateA.url}
                alt={manifesto.plateA.caption}
                className="h-full w-full object-cover grayscale contrast-115"
              />
            </div>
            <figcaption className="font-hud mt-2 text-[9px] tracking-[0.16em] text-[#4F3F3C] uppercase">
              {manifesto.plateA.caption}
            </figcaption>
          </figure>

          <figure className="col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] shadow-[0_20px_50px_-14px_rgba(23,2,4,0.18)]">
              <img
                src={manifesto.plateB.url}
                alt={manifesto.plateB.caption}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="font-hud mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[8.5px] leading-snug tracking-[0.12em] text-[#4F3F3C] uppercase">
              <span>{manifesto.plateB.caption}</span>
              <span className="shrink-0 text-[#C22F29]">{manifesto.plateB.code}</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-9 grid grid-cols-3 gap-3 border-t border-[#170204]/18 pt-5">
          {manifesto.counters.map((counter, idx) => (
            <div
              key={counter.label}
              className={idx > 0 ? 'border-l border-[#170204]/15 pl-3' : ''}
            >
              <span className="font-display block text-2xl font-bold tracking-tight text-[#170204]">
                {counter.value}
              </span>
              <span className="font-hud mt-1 block text-[8.5px] leading-snug tracking-[0.16em] text-[#4F3F3C] uppercase">
                {counter.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
