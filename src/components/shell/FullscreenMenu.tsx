import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { NavigationItem } from '../../types/cms';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
  brandInfo: {
    phoneDisplay: string;
    email: string;
    address: string;
    whatsappUrl: string;
  };
  onOpenContact: () => void;
}

export function FullscreenMenu({
  isOpen,
  onClose,
  items,
  brandInfo,
  onOpenContact,
}: FullscreenMenuProps) {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navigateTo = (item: NavigationItem) => {
    onClose();
    if (item.route) {
      if (pathname === item.route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(item.route);
      }
      return;
    }
    const el = document.getElementById(item.targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#170204] text-[#F7F5E4]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#4F3F3C]/50 px-6 py-5 md:px-12">
            <span className="font-hud text-xs tracking-[0.26em] text-[#BFB8AC] uppercase">
              NAVEGACIÓN · ALERTA®
            </span>
            <button
              type="button"
              onClick={onClose}
              data-cursor="CERRAR"
              className="flex items-center gap-2 rounded-full border border-[#4F3F3C] px-4 py-2 font-hud text-[11px] tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
            >
              <span>CERRAR</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center Split: Monumental Numbered List + Live Hover Photography */}
          <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
            <nav className="flex flex-col justify-center px-6 py-8 md:px-12 lg:col-span-7">
              <ul className="divide-y divide-[#4F3F3C]/40 border-y border-[#4F3F3C]/40">
                {items.map((item, idx) => {
                  const isHovered = hoveredIndex === idx;
                  const isCurrentRoute = item.route === pathname;
                  return (
                    <li key={item.index}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onClick={() => navigateTo(item)}
                        data-cursor="IR"
                        className="group flex w-full items-baseline justify-between py-4 text-left transition-colors md:py-5"
                      >
                        <div className="flex items-baseline gap-5 md:gap-8">
                          <span className="font-hud text-xs tracking-[0.24em] text-[#C22F29]">
                            {item.index}
                          </span>
                          <span
                            className={`font-display text-2xl font-bold tracking-tight transition-all duration-300 md:text-4xl lg:text-[2.6rem] ${
                              isHovered || isCurrentRoute
                                ? 'translate-x-3 text-[#F7F5E4]'
                                : 'text-[#BFB8AC]/70 group-hover:text-[#F7F5E4]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                            isHovered || isCurrentRoute
                              ? 'translate-x-0 text-[#DF3733] opacity-100'
                              : '-translate-x-2 text-[#877C74] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Preview Frame (Desktop) */}
            <div className="relative hidden overflow-hidden lg:col-span-5 lg:m-6 lg:block lg:rounded-[32px]">
              {items.map((item, idx) => (
                <motion.img
                  key={item.index}
                  src={item.previewImage}
                  alt={item.label}
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === idx ? 0.78 : 0,
                    scale: hoveredIndex === idx ? 1 : 1.08,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#170204] via-[#170204]/25 to-[#170204]/70" />
              <div className="absolute inset-x-8 bottom-8 flex items-end justify-between border-t border-[#4F3F3C]/70 pt-4">
                <div>
                  <p className="font-hud text-[10px] tracking-[0.26em] text-[#C22F29] uppercase">
                    EXPLORAR PÁGINA
                  </p>
                  <p className="font-display mt-1 text-2xl font-bold text-[#F7F5E4]">
                    {items[hoveredIndex]?.label}
                  </p>
                </div>
                <span className="font-hud text-xs tracking-[0.24em] text-[#BFB8AC]">
                  {items[hoveredIndex]?.index} / 0{items.length}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Direct Contact Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#4F3F3C]/50 px-6 py-5 text-xs md:px-12">
            <div className="flex flex-wrap items-center gap-6 font-hud tracking-[0.18em] text-[#BFB8AC] uppercase">
              <span>{brandInfo.phoneDisplay}</span>
              <span className="hidden text-[#4F3F3C] sm:inline">|</span>
              <span>{brandInfo.email}</span>
              <span className="hidden text-[#4F3F3C] md:inline">|</span>
              <span className="hidden md:inline">{brandInfo.address}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="rounded-full bg-[#C22F29] px-5 py-2.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
            >
              SOLICITAR DIAGNÓSTICO
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
