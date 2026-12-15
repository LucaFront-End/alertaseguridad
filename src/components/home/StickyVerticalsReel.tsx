import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { SecurityVertical } from '../../types/cms';

interface StickyVerticalsReelProps {
  verticals: SecurityVertical[];
  onSelectVertical: (verticalTitle: string) => void;
}

interface PhotoSlideProps {
  vertical: SecurityVertical;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function PhotoSlide({ vertical, index, total, progress }: PhotoSlideProps) {
  const segment = 1 / total;
  const start = index * segment;
  const revealEnd = start + segment * 0.45;

  const clipTop = useTransform(
    progress,
    [Math.max(0, start - 0.04), revealEnd],
    [index === 0 ? 0 : 100, 0]
  );
  const clipPath = useTransform(clipTop, (v) => `inset(${v}% 0% 0% 0%)`);
  const scale = useTransform(
    progress,
    [Math.max(0, start - 0.04), start + segment],
    [1.1, 1]
  );

  return (
    <motion.div
      style={{ clipPath, zIndex: index + 1 }}
      className="absolute inset-0 overflow-hidden will-change-[clip-path]"
    >
      <motion.img
        src={vertical.imageUrl}
        alt={vertical.imageAlt}
        style={{ scale }}
        className="h-full w-full object-cover object-center will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#170204] via-[#170204]/35 to-transparent lg:via-[#170204]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/90 via-transparent to-[#170204]/55" />
    </motion.div>
  );
}

export function StickyVerticalsReel({
  verticals,
  onSelectVertical,
}: StickyVerticalsReelProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      verticals.length - 1,
      Math.max(0, Math.floor(latest * verticals.length * 0.999))
    );
    if (idx !== activeIdx) {
      setActiveIdx(idx);
    }
  });

  const jumpToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = docTop + (scrollable * (idx + 0.35)) / verticals.length;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const active = verticals[activeIdx] ?? verticals[0];

  return (
    <section
      id="acto-escenarios"
      ref={trackRef}
      className="relative h-[460vh] w-full bg-[#170204] text-[#F7F5E4]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {/* Right 66% Sculpted Cinema Window (Full-bleed on Mobile) */}
        <div className="absolute inset-y-0 right-0 left-0 overflow-hidden lg:inset-y-5 lg:right-6 lg:left-[33%] lg:rounded-[36px] lg:shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
          {verticals.map((item, idx) => (
            <PhotoSlide
              key={item.id}
              vertical={item}
              index={idx}
              total={verticals.length}
              progress={smooth}
            />
          ))}

          {/* Mobile Extra Legibility Veil */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[#170204]/30 md:hidden" />

          {/* Corner Tactical Reticles on Photo Stage */}
          <div className="pointer-events-none absolute top-20 right-8 z-20 hidden items-center gap-3 lg:flex">
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#F7F5E4]/80 uppercase">
              {active.tag}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#DF3733]" />
          </div>
        </div>

        {/* Left Typographic Spine + Seam-Crossing Monumental Title */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pt-24 pb-8 md:px-14 md:pt-28 md:pb-10 max-md:pt-22 max-md:pb-20">
          {/* Top Eyebrow */}
          <div className="flex items-center justify-between">
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase max-md:text-[10px]">
              03 · ESCENARIOS DE PROTECCIÓN
            </span>
            <span className="font-hud text-[11px] tracking-[0.26em] text-[#BFB8AC] max-md:text-[10px]">
              {active.index} / 0{verticals.length}
            </span>
          </div>

          {/* Middle Overlapping Title & Single Micro-Thesis */}
          <div className="max-w-3xl">
            <div className="mb-3 flex items-baseline gap-4 max-md:mb-2 max-md:gap-3">
              <span className="font-display text-5xl font-extrabold tracking-tight text-[#C22F29] md:text-7xl max-md:text-4xl">
                {active.index}
              </span>
              <span className="font-hud text-[11px] tracking-[0.26em] text-[#BFB8AC] uppercase max-md:text-[10px]">
                {active.code}
              </span>
            </div>

            <motion.h3
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(3rem,8vw,7.5rem)] max-md:text-[clamp(2.35rem,10vw,3.3rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-[#F7F5E4]"
            >
              {active.title}
              <span className="text-[#C22F29]">.</span>
            </motion.h3>

            <motion.p
              key={`${active.id}-thesis`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-sans-editorial mt-5 max-w-md text-base leading-relaxed font-light text-[#F7F5E4]/90 md:text-lg max-md:mt-3.5 max-md:text-sm"
            >
              {active.thesis}
            </motion.p>

            <div className="mt-7 flex flex-wrap items-center gap-5 max-md:mt-5 max-md:gap-3.5">
              <button
                type="button"
                onClick={() => onSelectVertical(active.title)}
                data-cursor="COTIZAR"
                className="group inline-flex items-center gap-3 rounded-full border border-[#C22F29] bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733] max-md:px-5 max-md:py-3 max-md:text-[10px]"
              >
                <span>SOLICITAR COBERTURA</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                to={
                  active.id === 'industrial'
                    ? '/industrias/fabricas'
                    : active.id === 'empresarial'
                      ? '/industrias/empresas'
                      : active.id === 'eventos'
                        ? '/industrias/eventos'
                        : '/industrias'
                }
                data-cursor="INDUSTRIA"
                className="font-hud border-b border-[#F7F5E4]/40 pb-1 text-[11px] tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733] max-md:text-[10px]"
              >
                EXPLORAR INDUSTRIA →
              </Link>
            </div>
          </div>

          {/* Bottom Interactive Timeline Scrubber */}
          <div className="border-t border-[#F7F5E4]/15 pt-4 max-md:pt-3">
            <div className="mb-2 flex items-center justify-between sm:hidden">
              <span className="font-hud text-[9.5px] tracking-[0.2em] text-[#DF3733] uppercase">
                {active.index} · {active.title}
              </span>
              <span className="font-hud text-[9px] tracking-[0.18em] text-[#BFB8AC]/75 uppercase">
                TOCA PARA CAMBIAR
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 md:gap-4">
              {verticals.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    data-cursor={item.index}
                    className="group flex flex-col items-start gap-2 text-left focus:outline-none max-md:py-1"
                  >
                    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#4F3F3C]/70">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isCurrent
                            ? 'w-full bg-[#DF3733]'
                            : idx < activeIdx
                              ? 'w-full bg-[#F7F5E4]/65'
                              : 'w-0 bg-[#DF3733] group-hover:w-1/2'
                        }`}
                      />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-hud text-[10px] tracking-[0.2em] ${
                          isCurrent ? 'text-[#DF3733]' : 'text-[#877C74]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-hud hidden text-[11px] tracking-[0.16em] uppercase sm:inline ${
                          isCurrent
                            ? 'text-[#F7F5E4]'
                            : 'text-[#BFB8AC]/60 group-hover:text-[#F7F5E4]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
