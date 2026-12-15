import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download, Menu, X } from 'lucide-react';
import { SERVICES_CATALOG } from '../../data/servicesData';
import { INDUSTRIES_CATALOG } from '../../data/industriesData';

interface FloatingHeaderProps {
  emblemUrl: string;
  onOpenContact: () => void;
  onOpenBrochure?: () => void;
}

const DIRECT_ROUTES = [
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Bolsa de Trabajo', path: '/bolsa-de-trabajo' },
  { label: 'Contacto', path: '/contacto' },
];

type DropdownKey = 'services' | 'industries' | null;

export function FloatingHeader({
  emblemUrl,
  onOpenContact,
  onOpenBrochure,
}: FloatingHeaderProps) {
  const { pathname } = useLocation();

  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLightProposal =
    pathname === '/propuesta-clara' || pathname === '/inicio-claro';
  const isHomeActive = pathname === '/' || isLightProposal;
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

  const navItemClass = (active: boolean) => {
    if (isLightProposal) {
      return active
        ? 'text-[#FAF8EE] font-semibold'
        : 'text-[#170204]/85 hover:text-[#170204] font-medium hover:bg-[#170204]/6';
    }
    return active
      ? 'text-[#170204] font-semibold'
      : 'text-[#F7F5E4]/90 hover:text-[#F7F5E4] font-medium hover:bg-[#F7F5E4]/8';
  };

  const activePillBg = isLightProposal ? 'bg-[#170204]' : 'bg-[#F7F5E4]';

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        ref={navContainerRef}
        className="max-w-7xl mx-auto pointer-events-auto relative"
      >
        <div
          className={`flex items-center justify-between gap-3 rounded-full backdrop-blur-xl px-4 sm:px-5 py-2.5 transition-colors duration-300 max-sm:px-3.5 max-sm:py-2 ${
            isLightProposal
              ? 'bg-[#FAF8EE]/92 border border-[#170204]/16 shadow-[0_18px_45px_rgba(23,2,4,0.12)]'
              : 'bg-[#170204]/94 border border-[#F7F5E4]/16 shadow-[0_18px_45px_rgba(23,2,4,0.45)]'
          }`}
        >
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
              className={`w-8 h-8 object-contain opacity-95 group-hover:opacity-100 transition-opacity ${
                isLightProposal ? 'brightness-0' : 'brightness-0 invert'
              }`}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-sm tracking-[0.06em] ${
                  isLightProposal ? 'text-[#170204]' : 'text-[#F7F5E4]'
                }`}
              >
                ALERTA
              </span>
              <span
                className={`font-sans-editorial text-[9.5px] tracking-[0.2em] uppercase mt-0.5 ${
                  isLightProposal ? 'text-[#170204]/65' : 'text-[#F7F5E4]/65'
                }`}
              >
                Seguridad Privada
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            <Link
              to="/"
              className={`relative px-3 py-1.5 rounded-full font-sans-editorial text-[12.5px] xl:text-[13px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${navItemClass(
                isHomeActive
              )}`}
            >
              {isHomeActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className={`absolute inset-0 rounded-full -z-10 shadow-sm ${activePillBg}`}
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
                className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-sans-editorial text-[12.5px] xl:text-[13px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${navItemClass(
                  isServicesActive
                )}`}
              >
                {isServicesActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 rounded-full -z-10 shadow-sm ${activePillBg}`}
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
                            REPSE vigente, uniforme o traje y 24/7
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
                          <ArrowUpRight className="w-3.5 h-3.5" />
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
                                className={`w-4 h-4 shrink-0 ${
                                  isActive
                                    ? 'text-[#170204]'
                                    : 'text-[#F7F5E4]/45 group-hover:text-[#F7F5E4]'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>

                      {onOpenBrochure && (
                        <>
                          <div className="my-1.5 border-t border-[#F7F5E4]/10" />
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              onOpenBrochure();
                            }}
                            className="flex w-full items-center justify-between rounded-2xl bg-[#220609] px-4 py-2.5 font-sans-editorial text-[12.5px] font-medium text-[#F7F5E4] hover:bg-[#C22F29] transition-colors cursor-pointer"
                          >
                            <span>Descargar Brochure de Servicios (PDF)</span>
                            <Download className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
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
                className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-sans-editorial text-[12.5px] xl:text-[13px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${navItemClass(
                  isIndustriesActive
                )}`}
              >
                {isIndustriesActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 rounded-full -z-10 shadow-sm ${activePillBg}`}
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
                          <ArrowUpRight className="w-3.5 h-3.5" />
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
                                className={`w-4 h-4 shrink-0 ${
                                  isActive
                                    ? 'text-[#170204]'
                                    : 'text-[#F7F5E4]/45 group-hover:text-[#F7F5E4]'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>

                      <div className="my-1.5 border-t border-[#F7F5E4]/10" />
                      <Link
                        to="/zonas"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-2xl bg-[#220609] px-4 py-2.5 font-sans-editorial text-[12.5px] font-medium text-[#F7F5E4] hover:bg-[#C22F29] transition-colors cursor-pointer"
                      >
                        <span>Zonas de Cobertura en Nuevo León (87 Zonas)</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#DF3733]" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Page Routes: Nosotros, Bolsa de Trabajo, Contacto */}
            {DIRECT_ROUTES.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-1.5 rounded-full font-sans-editorial text-[12.5px] xl:text-[13px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${navItemClass(
                    active
                  )}`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full -z-10 shadow-sm ${activePillBg}`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenBrochure && (
              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  setMobileOpen(false);
                  onOpenBrochure();
                }}
                aria-label="Descargar Brochure PDF"
                title="Descargar Brochure PDF"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-sans-editorial text-[12.5px] font-medium transition-colors cursor-pointer ${
                  isLightProposal
                    ? 'border-[#170204]/20 text-[#170204] hover:border-[#C22F29] hover:bg-[#170204]/5'
                    : 'border-[#F7F5E4]/22 text-[#F7F5E4] hover:border-[#F7F5E4] hover:bg-[#F7F5E4]/10'
                }`}
              >
                <Download className="w-3.5 h-3.5 text-[#DF3733]" />
                <span className="lg:hidden xl:inline">Brochure</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setMobileOpen(false);
                onOpenContact();
              }}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#C22F29] hover:bg-[#DF3733] text-[#F7F5E4] px-4 py-2 font-sans-editorial text-[12.5px] sm:text-[13px] font-semibold tracking-[0.02em] transition-colors cursor-pointer shadow-sm"
            >
              <span>Cotizar</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                isLightProposal
                  ? 'border-[#170204]/20 text-[#170204] hover:bg-[#170204]/8'
                  : 'border-[#F7F5E4]/20 text-[#F7F5E4] hover:bg-[#F7F5E4]/10'
              }`}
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
              data-lenis-prevent
              className="lg:hidden mt-2.5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-3xl bg-[#170204]/96 backdrop-blur-xl border border-[#F7F5E4]/16 p-3 shadow-[0_24px_50px_rgba(23,2,4,0.55)]"
            >
              <div className="flex flex-col gap-1">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                    pathname === '/'
                      ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                      : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                  }`}
                >
                  <span>Inicio</span>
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
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 mt-1 flex flex-col gap-1"
                      >
                        <Link
                          to="/servicios"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] text-[#F7F5E4]/85 hover:bg-[#F7F5E4]/8"
                        >
                          <span>Vista general de servicios</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#DF3733]" />
                        </Link>
                        {SERVICES_CATALOG.services.map((service) => (
                          <Link
                            key={service.id}
                            to={service.route}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8"
                          >
                            <span>
                              {service.index} · {service.shortTitle}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </Link>
                        ))}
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
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 mt-1 flex flex-col gap-1"
                      >
                        <Link
                          to="/industrias"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] text-[#F7F5E4]/85 hover:bg-[#F7F5E4]/8"
                        >
                          <span>Vista general de industrias</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#DF3733]" />
                        </Link>
                        {INDUSTRIES_CATALOG.industries.map((industry) => (
                          <Link
                            key={industry.id}
                            to={industry.route}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-4 py-2 rounded-xl font-sans-editorial text-[13px] text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/8"
                          >
                            <span>
                              {industry.index} · {industry.shortTitle}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {DIRECT_ROUTES.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                          : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <Link
                  to="/zonas"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-sans-editorial text-sm transition-colors cursor-pointer ${
                    pathname.startsWith('/zonas') || pathname.startsWith('/ciudades')
                      ? 'bg-[#F7F5E4] text-[#170204] font-semibold'
                      : 'text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] font-medium'
                  }`}
                >
                  <span>Zonas de Cobertura (N.L.)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#DF3733]" />
                </Link>

                {onOpenBrochure && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenBrochure();
                    }}
                    className="mt-1 flex items-center justify-between rounded-2xl border border-[#F7F5E4]/16 px-4 py-2.5 font-sans-editorial text-sm font-medium text-[#F7F5E4]/90 hover:bg-[#F7F5E4]/10 cursor-pointer"
                  >
                    <span>Descargar Brochure PDF</span>
                    <Download className="h-4 w-4 text-[#DF3733]" />
                  </button>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
