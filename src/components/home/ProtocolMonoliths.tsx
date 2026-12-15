import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { OperationalProtocol } from '../../types/cms';

interface ProtocolMonolithsProps {
  protocols: OperationalProtocol[];
  onSelectProtocol: (protocolTitle: string) => void;
}

const CHAPTER_PROGRESS = [0.34, 0.68, 0.98];

export function ProtocolMonoliths({
  protocols,
  onSelectProtocol,
}: ProtocolMonolithsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.38,
  });

  // Stream width: 7 + 44 + 12 + 56 + 12 + 54 + 12 + 60 + 7 = 264vw -> scroll -164vw
  const trackX = useTransform(smooth, [0, 1], ['0vw', '-164vw']);
  const ghostX = useTransform(smooth, [0, 1], ['6vw', '-44vw']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.44) {
      if (activeIdx !== 0) setActiveIdx(0);
    } else if (latest < 0.77) {
      if (activeIdx !== 1) setActiveIdx(1);
    } else {
      if (activeIdx !== 2) setActiveIdx(2);
    }
  });

  const jumpToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = CHAPTER_PROGRESS[idx] ?? 0.34;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const p1 = protocols[0];
  const p2 = protocols[1];
  const p3 = protocols[2];

  return (
    <section
      id="acto-protocolos"
      className="relative w-full border-b border-[#170204]/12 bg-[#F7F5E4] text-[#170204]"
    >
      {/* DESKTOP: Light Minimalist Horizontal Sticky Exhibition */}
      <div ref={trackRef} className="relative hidden h-[320vh] w-full md:block">
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden pt-24 pb-8">
          {/* Top Hairline Architectural Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#170204]/12 px-14 pb-4">
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              04 · MÉTODO OPERATIVO
            </span>
            <span className="font-hud text-[11px] tracking-[0.24em] text-[#877C74] uppercase">
              0{activeIdx + 1} / 03
            </span>
          </div>

          {/* Whisper-Quiet Parallax Ghost Layer */}
          <motion.div
            style={{ x: ghostX }}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 z-0 -translate-y-1/2 whitespace-nowrap select-none will-change-transform"
          >
            <span className="font-display text-[17vw] leading-none font-extrabold tracking-[-0.04em] text-[#170204]/[0.035] uppercase">
              PREVENCIÓN · VALIDACIÓN · SUPERVISIÓN
            </span>
          </motion.div>

          {/* Main Horizontal Exhibition Stream */}
          <div className="relative z-10 flex flex-1 items-center overflow-hidden">
            <motion.div
              style={{ x: trackX }}
              className="flex items-center gap-[12vw] px-[7vw] will-change-transform"
            >
              {/* OPENING MINIMALIST INTRO */}
              <div className="w-[44vw] shrink-0">
                <h2 className="font-display text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
                  Tres capas de inteligencia antes del primer turno
                  <span className="text-[#C22F29]">.</span>
                </h2>
                <div className="mt-8 flex items-center gap-3 font-hud text-[11px] font-medium tracking-[0.24em] text-[#877C74] uppercase">
                  <span>DESLIZA EN HORIZONTAL</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C22F29]" />
                </div>
              </div>

              {/* COMPOSITION 01: Frameless Low-Drop Asymmetric Plate */}
              {p1 && (
                <article className="flex w-[56vw] shrink-0 translate-y-4 items-center gap-10">
                  <div
                    data-cursor="DIAGNÓSTICO"
                    className="group relative h-[48vh] w-[28vw] shrink-0 overflow-hidden rounded-[32px] shadow-[0_24px_60px_-16px_rgba(23,2,4,0.16)]"
                  >
                    <img
                      src={p1.imageUrl}
                      alt={p1.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-104"
                    />
                  </div>

                  <div className="max-w-sm">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl leading-none font-bold text-[#C22F29]">
                        01
                      </span>
                      <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74] uppercase">
                        {p1.code}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-[clamp(1.85rem,2.9vw,2.75rem)] leading-[1.06] font-bold tracking-tight text-[#170204]">
                      {p1.title}
                    </h3>
                    <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C] md:text-base">
                      {p1.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onSelectProtocol(p1.shortTitle)}
                        data-cursor="SOLICITAR"
                        className="group/btn font-hud inline-flex items-center gap-2 border-b border-[#170204]/30 pb-1 text-[11px] font-medium tracking-[0.22em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
                      >
                        <span>SOLICITAR PROTOCOLO</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                      <Link
                        to={p1.wixSlug}
                        data-cursor="VER"
                        className="font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase transition-colors hover:text-[#C22F29]"
                      >
                        VER PÁGINA →
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* COMPOSITION 02: Elevated Tall Frameless Portrait */}
              {p2 && (
                <article className="flex w-[54vw] shrink-0 -translate-y-6 items-center gap-10">
                  <div
                    data-cursor="FILTRO"
                    className="group relative h-[54vh] w-[23vw] shrink-0 overflow-hidden rounded-full shadow-[0_24px_60px_-16px_rgba(23,2,4,0.16)]"
                  >
                    <img
                      src={p2.imageUrl}
                      alt={p2.imageAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-104"
                    />
                  </div>

                  <div className="max-w-sm">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl leading-none font-bold text-[#C22F29]">
                        02
                      </span>
                      <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74] uppercase">
                        {p2.code}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-[clamp(1.85rem,2.9vw,2.75rem)] leading-[1.06] font-bold tracking-tight text-[#170204]">
                      {p2.title}
                    </h3>
                    <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C] md:text-base">
                      {p2.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onSelectProtocol(p2.shortTitle)}
                        data-cursor="SOLICITAR"
                        className="group/btn font-hud inline-flex items-center gap-2 border-b border-[#170204]/30 pb-1 text-[11px] font-medium tracking-[0.22em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
                      >
                        <span>SOLICITAR PROTOCOLO</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                      <Link
                        to={p2.wixSlug}
                        data-cursor="VER"
                        className="font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase transition-colors hover:text-[#C22F29]"
                      >
                        VER PÁGINA →
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* COMPOSITION 03: Sculptural Circular Optical Aperture (clip-path) */}
              {p3 && (
                <article className="flex w-[60vw] shrink-0 items-center gap-10">
                  <div
                    data-cursor="CAMPO"
                    className="group relative flex h-[44vh] w-[44vh] shrink-0 items-center justify-center"
                  >
                    {/* Single Ultra-Delicate Orbiting Ring + Crimson Marker */}
                    <motion.svg
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 46,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      viewBox="0 0 300 300"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      fill="none"
                    >
                      <circle
                        cx="150"
                        cy="150"
                        r="146"
                        stroke="#170204"
                        strokeOpacity="0.18"
                        strokeWidth="1"
                        strokeDasharray="3 8"
                      />
                      <circle cx="150" cy="4" r="3.5" fill="#C22F29" />
                    </motion.svg>

                    <div className="h-[40vh] w-[40vh] overflow-hidden rounded-full shadow-[0_24px_60px_-16px_rgba(23,2,4,0.16)]">
                      <img
                        src={p3.imageUrl}
                        alt={p3.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                      />
                    </div>
                  </div>

                  <div className="max-w-sm">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl leading-none font-bold text-[#C22F29]">
                        03
                      </span>
                      <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74] uppercase">
                        {p3.code}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-[clamp(1.85rem,2.9vw,2.75rem)] leading-[1.06] font-bold tracking-tight text-[#170204]">
                      {p3.title}
                    </h3>
                    <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C] md:text-base">
                      {p3.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onSelectProtocol(p3.shortTitle)}
                        data-cursor="SOLICITAR"
                        className="group/btn font-hud inline-flex items-center gap-2 border-b border-[#170204]/30 pb-1 text-[11px] font-medium tracking-[0.22em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
                      >
                        <span>DESPLEGAR PROTOCOLO</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                      <Link
                        to={p3.wixSlug}
                        data-cursor="VER"
                        className="font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase transition-colors hover:text-[#C22F29]"
                      >
                        VER PÁGINA →
                      </Link>
                    </div>
                  </div>
                </article>
              )}
            </motion.div>
          </div>

          {/* Minimalist Hairline Scrubber */}
          <div className="relative z-20 mx-auto w-full max-w-[1440px] px-14">
            <div className="relative h-[1px] w-full bg-[#170204]/15">
              <motion.div
                style={{ scaleX: smooth, transformOrigin: 'left' }}
                className="h-[1.5px] w-full bg-[#C22F29]"
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              {protocols.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    data-cursor={`0${idx + 1}`}
                    className="group flex items-center gap-2 focus:outline-none"
                  >
                    <span
                      className={`font-hud text-[11px] font-medium tracking-[0.24em] uppercase transition-colors ${
                        isCurrent
                          ? 'text-[#170204]'
                          : 'text-[#877C74] group-hover:text-[#C22F29]'
                      }`}
                    >
                      0{idx + 1} · {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Light Minimalist Vertical Exhibition */}
      <div className="px-6 py-20 md:hidden">
        <div className="border-b border-[#170204]/15 pb-6">
          <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
            04 · MÉTODO OPERATIVO
          </span>
          <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-tight text-[#170204]">
            Tres capas de inteligencia antes del primer turno
            <span className="text-[#C22F29]">.</span>
          </h2>
        </div>

        <div className="mt-14 space-y-16">
          {p1 && (
            <article>
              <img
                src={p1.imageUrl}
                alt={p1.imageAlt}
                className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_18px_45px_-12px_rgba(23,2,4,0.15)]"
              />
              <div className="mt-5">
                <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
                  01 · {p1.code}
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#170204]">
                  {p1.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#4F3F3C]">
                  {p1.thesis}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(p1.shortTitle)}
                    className="font-hud inline-flex items-center gap-2 rounded-full bg-[#170204] px-5 py-2.5 text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
                  >
                    <span>SOLICITAR PROTOCOLO</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DF3733]" />
                  </button>
                  <Link
                    to={p1.wixSlug}
                    className="font-hud border-b border-[#170204]/30 pb-0.5 text-[10px] tracking-[0.22em] text-[#170204] uppercase"
                  >
                    VER PÁGINA →
                  </Link>
                </div>
              </div>
            </article>
          )}

          {p2 && (
            <article>
              <img
                src={p2.imageUrl}
                alt={p2.imageAlt}
                className="aspect-[4/5] w-full rounded-[32px] object-cover object-top shadow-[0_18px_45px_-12px_rgba(23,2,4,0.15)]"
              />
              <div className="mt-5">
                <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
                  02 · {p2.code}
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#170204]">
                  {p2.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#4F3F3C]">
                  {p2.thesis}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(p2.shortTitle)}
                    className="font-hud inline-flex items-center gap-2 rounded-full bg-[#170204] px-5 py-2.5 text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
                  >
                    <span>SOLICITAR PROTOCOLO</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DF3733]" />
                  </button>
                  <Link
                    to={p2.wixSlug}
                    className="font-hud border-b border-[#170204]/30 pb-0.5 text-[10px] tracking-[0.22em] text-[#170204] uppercase"
                  >
                    VER PÁGINA →
                  </Link>
                </div>
              </div>
            </article>
          )}

          {p3 && (
            <article>
              <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
                <svg
                  viewBox="0 0 300 300"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="146"
                    stroke="#170204"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="3 8"
                  />
                  <circle cx="150" cy="4" r="3.5" fill="#C22F29" />
                </svg>
                <div className="h-60 w-60 overflow-hidden rounded-full shadow-[0_18px_45px_-12px_rgba(23,2,4,0.15)]">
                  <img
                    src={p3.imageUrl}
                    alt={p3.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-5">
                <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
                  03 · {p3.code}
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#170204]">
                  {p3.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#4F3F3C]">
                  {p3.thesis}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(p3.shortTitle)}
                    className="font-hud inline-flex items-center gap-2 rounded-full bg-[#170204] px-5 py-2.5 text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
                  >
                    <span>DESPLEGAR PROTOCOLO</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DF3733]" />
                  </button>
                  <Link
                    to={p3.wixSlug}
                    className="font-hud border-b border-[#170204]/30 pb-0.5 text-[10px] tracking-[0.22em] text-[#170204] uppercase"
                  >
                    VER PÁGINA →
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
