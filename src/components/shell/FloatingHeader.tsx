import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES_CATALOG } from '../../data/servicesData';
import { INDUSTRIES_CATALOG } from '../../data/industriesData';

interface FloatingHeaderProps {
  emblemUrl: string;
  onOpenContact: () => void;
}

interface SectionLink {
  label: string;
  targetId: string;
  to: string;
}

const SECTION_LINKS: SectionLink[] = [
  { label: 'Nosotros', targetId: 'acto-manifiesto', to: '/#acto-manifiesto' },
  { label: 'Cobertura', targetId: 'acto-territorio', to: '/#acto-territorio' },
];

type DropdownKey = 'services' | 'industries' | null;

export function FloatingHeader({ emblemUrl, onOpenContact }: FloatingHeaderProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isHomeActive = pathname === '/';
  const isServicesActive = pathname.startsWith('/servicios');
  const isIndustriesActive = pathname.startsWith('/industrias');

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (menu: Exclude<DropdownKey, null>) => {
    clearCloseTimer();
    setOpenDropdown(menu);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileIndustriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const handleDropdownTriggerClick = (
    event: MouseEvent<HTMLAnchorElement>,
    menu: Exclude<DropdownKey, null>
  ) => {
    const hasNoHover = window.matchMedia('(hover: none)').matches;
    if (hasNoHover && openDropdown !== menu) {
      event.preventDefault();
      openMenu(menu);
      return;
    }
    setOpenDropdown(null);
  };

  const handleSectionLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    link: SectionLink
  ) => {
    setOpenDropdown(null);
    setMobileOpen(false);

    if (pathname === '/') {
      event.preventDefault();
      navigate(link.to);
      const el = document.getElementById(link.targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        ref={navContainerRef}
        className="max-w-7xl mx-auto pointer-events-auto relative"
      >
        <div className="flex items-center justify-between gap-4 rounded-full bg-[#170204]/94 backdrop-blur-xl border border-[#F7F5E4]/16 px-4 sm:px-5 py-2.5 shadow-[0_18px_45px_rgba(23,2,4,0.45)]">
          {/* Brand Emblem */}
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              setOpenDropdown(null);
            }}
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

          {/* Desktop Navigation with Servicios & Industrias Submenus */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1"
          >
            <Link
              to="/"
              className={`relative px-3.5 py-1.5 rounded-full font-sans-editorial text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                isHomeActive
                  ? 'text-[#170204] font-semibold'
                  : 'text-[#F7F5E4]/90 hover:text-[#F7F5E4] font-medium hover:bg-[#F7F5E4]/8'
              }`}
            >
              {isHomeActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#F7F5E4] -z-10 shadow-sm"
                />
              )}
              <span className="relative z-10">Inicio</span>
            </Link>

            {/* Servicios Dropdown Submenu */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('services')}
              onMouseLeave={scheduleCloseMenu}
            >
              <Link
                to="/servicios"
                onClick={(e) => handleDropdownTriggerClick(e, 'services')}
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans-editorial text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  isServicesActive
                    ? 'text-[#170204] font-semibold'
                    : 'text-[#F7F5E4]/90 hover:text-[#F7F5E4] font-medium hover:bg-[#F7F5E4]/8'
                }`}
              >
                {isServicesActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#F7F5E4] -z-10 shadow-sm"
                  />
                )}
                <span className="relative z-10">Servicios</span>
                <ChevronDown
                  className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[430px] z-50"
                  >
                    <div className="rounded-[26px] bg-[#170204]/96 backdrop-blur-2xl border border-[#F7F5E4]/16 p-2.5 shadow-[0_28px_65px_rgba(23,2,4,0.65)]">
                      <Link
                        to="/servicios"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors cursor-pointer ${
                          pathname === '/servicios'
                            ? 'bg-[#F7F5E4] text-[#170204]'
                            : 'text-[#F7F5E4] hover:bg-[#F7F5E4]/10'
                        }`}
                      >
                        <div>
                          <p className="font-sans-editorial text-[13.5px] font-semibold">
                            Vista general de servicios
                          </p>
                          <p
                            className={`font-sans-editorial text-[12px] mt-0.5 ${
                              pathname === '/servicios'
                                ? 'text-[#170204]/75'
                                : 'text-[#F7F5E4]/65'
                            }`}
                          >
                            Uniforme, traje, temporal, urgencias y 24/7
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 font-sans-editorial text-[11.5px] font-semibold shrink-0 ${
                            pathname === '/servicios'
                              ? 'text-[#C22F29]'
                              : 'text-[#DF3733]'
                          }`}
                        >
                          <span>Ver todo</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>

                      <div className="my-1.5 border-t border-[#F7F5E4]/10" />

                      <div className="flex flex-col gap-1">
                        {SERVICES_CATALOG.services.map((service) => {
                          const isActive = pathname === service.route;
                          return (
                            <Link
                              key={service.id}
                              to={service.route}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={`group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#F7F5E4] text-[#170204]'
                                  : 'text-[#F7F5E4] hover:bg-[#F7F5E4]/10'
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`font-hud text-[11px] tracking-[0.18em] pt-0.5 shrink-0 ${
                                    isActive
                                      ? 'text-[#C22F29] font-semibold'
                                      : 'text-[#DF3733]'
                                  }`}
                                >
                                  {service.index}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-sans-editorial text-[13.5px] font-semibold truncate">
                                    {service.shortTitle}
                                  </p>
                                  <p
                                    className={`font-sans-editorial text-[12px] truncate mt-0.5 ${
                                      isActive
                                        ? 'text-[#170204]/75'
                                        : 'text-[#F7F5E4]/65'
                                    }`}
                                  >
                                    {service.hook}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight
                                className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                  isActive
                                    ? 'text-[#170204]'
                                    : 'text-[#F7F5E4]/45 group-hover:text-[#F7F5E4]'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industrias Dropdown Submenu */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('industries')}
              onMouseLeave={scheduleCloseMenu}
            >
              <Link
                to="/industrias"
                onClick={(e) => handleDropdownTriggerClick(e, 'industries')}
                aria-expanded={openDropdown === 'industries'}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans-editorial text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  isIndustriesActive
                    ? 'text-[#170204] font-semibold'
                    : 'text-[#F7F5E4]/90 hover:text-[#F7F5E4] font-medium hover:bg-[#F7F5E4]/8'
                }`}
              >
                {isIndustriesActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#F7F5E4] -z-10 shadow-sm"
                  />
                )}
                <span className="relative z-10">Industrias</span>
                <ChevronDown
                  className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'industries' ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === 'industries' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[430px] z-50"
                  >
                    <div className="rounded-[26px] bg-[#170204]/96 backdrop-blur-2xl border border-[#F7F5E4]/16 p-2.5 shadow-[0_28px_65px_rgba(23,2,4,0.65)]">
                      <Link
                        to="/industrias"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors cursor-pointer ${
                          pathname === '/industrias'
                            ? 'bg-[#F7F5E4] text-[#170204]'
                            : 'text-[#F7F5E4] hover:bg-[#F7F5E4]/10'
                        }`}
                      >
                        <div>
                          <p className="font-sans-editorial text-[13.5px] font-semibold">
                            Vista general de industrias
                          </p>
                          <p
                            className={`font-sans-editorial text-[12px] mt-0.5 ${
                              pathname === '/industrias'
                                ? 'text-[#170204]/75'
                                : 'text-[#F7F5E4]/65'
                            }`}
                          >
                            Soluciones especializadas para 5 sectores
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 font-sans-editorial text-[11.5px] font-semibold shrink-0 ${
                            pathname === '/industrias'
                              ? 'text-[#C22F29]'
                              : 'text-[#DF3733]'
                          }`}
                        >
                          <span>Ver todo</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>

                      <div className="my-1.5 border-t border-[#F7F5E4]/10" />

                      <div className="flex flex-col gap-1">
                        {INDUSTRIES_CATALOG.industries.map((industry) => {
                          const isActive = pathname === industry.route;
                          return (
                            <Link
                              key={industry.id}
                              to={industry.route}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={`group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#F7F5E4] text-[#170204]'
                                  : 'text-[#F7F5E4] hover:bg-[#F7F5E4]/10'
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`font-hud text-[11px] tracking-[0.18em] pt-0.5 shrink-0 ${
                                    isActive
                                      ? 'text-[#C22F29] font-semibold'
                                      : 'text-[#DF3733]'
                                  }`}
                                >
                                  {industry.index}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-sans-editorial text-[13.5px] font-semibold truncate">
                                    {industry.shortTitle}
                                  </p>
                                  <p
                                    className={`font-sans-editorial text-[12px] truncate mt-0.5 ${
                                      isActive
                                        ? 'text-[#170204]/75'
                                        : 'text-[#F7F5E4]/65'
                                    }`}
                                  >
                                    {industry.hook}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight
                                className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                  isActive
                                    ? 'text-[#170204]'
                                    : 'text-[#F7F5E4]/45 group-hover:text-[#F7F5E4]'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {SECTION_LINKS.map((link) => (
              <Link
                key={link.targetId}
                to={link.to}
                onClick={(event) => handleSectionLinkClick(event, link)}
                className="relative px-3.5 py-1.5 rounded-full font-sans-editorial text-[13px] xl:text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap text-[#F7F5E4]/90 hover:text-[#F7F5E4] hover:bg-[#F7F5E4]/8 transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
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
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                    isHomeActive
                      ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                      : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                  }`}
                >
                  <span>Inicio</span>
                  {isHomeActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C22F29]" />
                  )}
                </Link>

                {/* Mobile Accordion for Servicios */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                      isServicesActive
                        ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                        : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                    }`}
                  >
                    <span>Servicios</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-3 mt-1 flex flex-col gap-1"
                      >
                        <Link
                          to="/servicios"
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] transition-colors ${
                            pathname === '/servicios'
                              ? 'bg-[#F7F5E4]/15 text-[#F7F5E4] font-semibold'
                              : 'text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8 hover:text-[#F7F5E4]'
                          }`}
                        >
                          <span>Vista general de servicios</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#DF3733]" />
                        </Link>
                        {SERVICES_CATALOG.services.map((service) => {
                          const isActive = pathname === service.route;
                          return (
                            <Link
                              key={service.id}
                              to={service.route}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] transition-colors ${
                                isActive
                                  ? 'bg-[#F7F5E4]/15 text-[#F7F5E4] font-semibold'
                                  : 'text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8 hover:text-[#F7F5E4]'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="font-hud text-[10px] tracking-[0.16em] text-[#DF3733]">
                                  {service.index}
                                </span>
                                <span>{service.shortTitle}</span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Accordion for Industrias */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileIndustriesOpen((prev) => !prev)}
                    aria-expanded={mobileIndustriesOpen}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                      isIndustriesActive
                        ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                        : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                    }`}
                  >
                    <span>Industrias</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileIndustriesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileIndustriesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-3 mt-1 flex flex-col gap-1"
                      >
                        <Link
                          to="/industrias"
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] transition-colors ${
                            pathname === '/industrias'
                              ? 'bg-[#F7F5E4]/15 text-[#F7F5E4] font-semibold'
                              : 'text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8 hover:text-[#F7F5E4]'
                          }`}
                        >
                          <span>Vista general de industrias</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#DF3733]" />
                        </Link>
                        {INDUSTRIES_CATALOG.industries.map((industry) => {
                          const isActive = pathname === industry.route;
                          return (
                            <Link
                              key={industry.id}
                              to={industry.route}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] transition-colors ${
                                isActive
                                  ? 'bg-[#F7F5E4]/15 text-[#F7F5E4] font-semibold'
                                  : 'text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8 hover:text-[#F7F5E4]'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="font-hud text-[10px] tracking-[0.16em] text-[#DF3733]">
                                  {industry.index}
                                </span>
                                <span>{industry.shortTitle}</span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {SECTION_LINKS.map((link) => (
                  <Link
                    key={link.targetId}
                    to={link.to}
                    onClick={(event) => handleSectionLinkClick(event, link)}
                    className="flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm font-medium text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] transition-colors cursor-pointer"
                  >
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
