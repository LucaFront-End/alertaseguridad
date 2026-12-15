import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import type { ClientEndorsement } from '../../types/cms';

interface EndorsementsCarouselProps {
  endorsements: ClientEndorsement[];
}

const AUTO_PLAY_MS = 6500;

export function EndorsementsCarousel({
  endorsements,
}: EndorsementsCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartXRef = useRef<number | null>(null);

  const total = endorsements.length;
  const active = endorsements[activeIdx] ?? endorsements[0];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, [activeIdx, isPaused, total]);

  const prev = () => {
    setActiveIdx((idx) => (idx - 1 + total) % total);
  };

  const next = () => {
    setActiveIdx((idx) => (idx + 1) % total);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) {
      next();
    } else {
      prev();
    }
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartXRef.current = null;
      }}
      className="pt-16 select-none md:pt-24 max-md:touch-pan-y max-md:pt-12"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        {/* LEFT: Interactive Layered Photographic Deck */}
        <div className="lg:col-span-5">
          <div
            onClick={next}
            data-cursor="SIGUIENTE"
            className="relative mx-auto aspect-[4/3] w-full max-w-lg cursor-pointer pb-6 pr-6 lg:mx-0"
          >
            {endorsements.map((item, idx) => {
              const offset = (idx - activeIdx + total) % total;
              if (offset > 2) return null;

              const zIndex = offset === 0 ? 30 : offset === 1 ? 20 : 10;
              const x = offset * 13;
              const y = offset * 13;
              const scale = offset === 0 ? 1 : offset === 1 ? 0.96 : 0.92;
              const opacity = offset === 0 ? 1 : offset === 1 ? 0.55 : 0.25;

              return (
                <motion.div
                  key={item.id}
                  style={{ zIndex }}
                  initial={false}
                  animate={{ x, y, scale, opacity }}
                  transition={{ type: 'spring', stiffness: 230, damping: 26 }}
                  className="absolute inset-0 overflow-hidden rounded-[28px] bg-[#170204] shadow-[0_22px_55px_-12px_rgba(23,2,4,0.22)]"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.company}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                  {offset === 0 && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 rounded-full bg-[#170204]/85 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.24em] text-[#F7F5E4] uppercase backdrop-blur-md">
                        {item.index} / 0{total} · {item.sector}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Minimalist Uncluttered Review Stage */}
        <div className="lg:col-span-7">
          {/* Top Eyebrow & Minimal Stars */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              RESEÑAS DE CLIENTES
            </span>

            <div className="flex items-center gap-1" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="h-3.5 w-3.5 fill-[#C22F29] text-[#C22F29]"
                />
              ))}
            </div>
          </div>

          {/* Active Quote & Attribution */}
          <div className="mt-7 min-h-[210px] md:min-h-[230px] max-md:mt-5 max-md:min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-[clamp(1.3rem,2.2vw,1.95rem)] leading-[1.36] font-normal tracking-tight text-[#170204]">
                  “{active.quote}”
                </blockquote>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#170204] font-display text-xs font-bold tracking-wider text-[#F7F5E4]">
                    {active.initials}
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#170204] md:text-lg">
                      {active.author}
                    </p>
                    <p className="font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase">
                      {active.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sleek Minimalist Control Bar */}
          <div className="mt-10 flex items-center justify-between border-t border-[#170204]/12 pt-6 max-md:mt-6 max-md:pt-4">
            <div className="flex items-center gap-2">
              {endorsements.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Ver reseña ${item.index}`}
                    data-cursor={item.index}
                    className="py-2 focus:outline-none"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-10 bg-[#C22F29]'
                          : 'w-3 bg-[#170204]/20 hover:bg-[#170204]/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Reseña anterior"
                data-cursor="ANT"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#170204]/20 text-[#170204] transition-colors hover:border-[#C22F29] hover:bg-[#C22F29] hover:text-[#F7F5E4]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Siguiente reseña"
                data-cursor="SIG"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#170204]/20 text-[#170204] transition-colors hover:border-[#C22F29] hover:bg-[#C22F29] hover:text-[#F7F5E4]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
