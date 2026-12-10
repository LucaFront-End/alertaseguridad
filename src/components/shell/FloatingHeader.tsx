import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface FloatingHeaderProps {
  emblemUrl: string;
  onOpenContact: () => void;
}

interface NavItem {
  label: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', path: '/' },
  { label: 'Servicios', path: '/servicios' },
  { label: 'Seguridad Privada', path: '/servicios/seguridad-privada' },
  { label: 'Prevención', path: '/servicios/estudio-de-prevencion-y-riesgos' },
  { label: 'Personal', path: '/servicios/revision-de-personal' },
  { label: 'Supervisión', path: '/servicios/supervision-en-operaciones' },
];

export function FloatingHeader({ emblemUrl, onOpenContact }: FloatingHeaderProps) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto relative">
        <div className="flex items-center justify-between gap-4 rounded-full bg-[#170204]/94 backdrop-blur-xl border border-[#F7F5E4]/16 px-4 sm:px-5 py-2.5 shadow-[0_18px_45px_rgba(23,2,4,0.45)]">
          {/* Brand Emblem */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 shrink-0 group cursor-pointer"
          >
            <img
              src={emblemUrl}
              alt="Alerta Seguridad Privada"
              className="w-8 h-8 object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm tracking-[0.06em] text-[#F7F5E4]">
                ALERTA
              </span>
              <span className="font-sans-editorial text-[9.5px] tracking-[0.2em] uppercase text-[#F7F5E4]/65 mt-0.5">
                Seguridad Privada
              </span>
            </div>
          </Link>

          {/* Unified Single-Level Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3.5 py-1.5 rounded-full font-sans-editorial text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#170204] font-semibold'
                      : 'text-[#F7F5E4]/90 hover:text-[#F7F5E4] font-medium hover:bg-[#F7F5E4]/8'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#F7F5E4] -z-10 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#C22F29] hover:bg-[#DF3733] text-[#F7F5E4] px-4 py-2 font-sans-editorial text-[12.5px] sm:text-[13px] font-semibold tracking-[0.02em] transition-colors cursor-pointer shadow-sm"
            >
              <span>Contáctanos</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#F7F5E4]/20 text-[#F7F5E4] hover:bg-[#F7F5E4]/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Navegación móvil"
              className="lg:hidden mt-2.5 rounded-3xl bg-[#170204]/96 backdrop-blur-xl border border-[#F7F5E4]/16 p-3 shadow-[0_24px_50px_rgba(23,2,4,0.55)]"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                          : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C22F29]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
