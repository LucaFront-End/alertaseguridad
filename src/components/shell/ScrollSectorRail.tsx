import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

const SECTORS = [
  { id: 'acto-inicio', code: '01', label: 'APERTURA' },
  { id: 'acto-manifiesto', code: '02', label: 'TRAYECTORIA' },
  { id: 'acto-escenarios', code: '03', label: 'ESCENARIOS' },
  { id: 'acto-protocolos', code: '04', label: 'PROTOCOLOS' },
  { id: 'acto-modalidades', code: '05', label: 'MODALIDADES' },
  { id: 'acto-territorio', code: '06', label: 'TERRITORIO' },
  { id: 'acto-cierre', code: '07', label: 'HABLEMOS' },
];

export function ScrollSectorRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
  });

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      for (let i = SECTORS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTORS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          setActiveIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!isHome) {
    const isIndustries = pathname.startsWith('/industrias');
    return (
      <aside
        aria-label="Progreso de lectura"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 mix-blend-difference xl:flex"
      >
        <Link
          to={isIndustries ? '/industrias' : '/servicios'}
          data-cursor={isIndustries ? 'INDUSTRIAS' : 'SERVICIOS'}
          className="font-hud text-[9px] tracking-[0.24em] text-[#F7F5E4]/80 uppercase transition-colors hover:text-[#DF3733]"
        >
          {isIndustries ? 'INDUSTRIAS' : 'SERVICIOS'}
        </Link>

        <div className="relative h-28 w-[1px] bg-[#F7F5E4]/25">
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="h-full w-full bg-[#DF3733]"
          />
        </div>

        <Link
          to="/"
          data-cursor="INICIO"
          className="font-hud text-[9px] tracking-[0.24em] text-[#F7F5E4]/65 uppercase transition-colors hover:text-[#F7F5E4]"
        >
          ← INICIO
        </Link>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Indicador de actos"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 mix-blend-difference xl:flex"
    >
      <div className="flex flex-col items-end gap-3">
        {SECTORS.map((sector, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={sector.id}
              type="button"
              onClick={() => jumpTo(sector.id)}
              data-cursor={sector.code}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`font-hud text-[9px] tracking-[0.24em] uppercase transition-all duration-300 ${
                  active
                    ? 'translate-x-0 text-[#F7F5E4] opacity-100'
                    : 'translate-x-2 text-[#F7F5E4]/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sector.label}
              </span>
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  active
                    ? 'w-6 bg-[#DF3733]'
                    : 'w-2.5 bg-[#F7F5E4]/40 group-hover:w-5 group-hover:bg-[#F7F5E4]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Global Scroll Progress Filament */}
      <div className="relative mt-2 h-24 w-[1px] bg-[#F7F5E4]/20">
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
          className="h-full w-full bg-[#DF3733]"
        />
      </div>

      <span className="font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4]/80">
        {SECTORS[activeIndex]?.code}
      </span>
    </aside>
  );
}
