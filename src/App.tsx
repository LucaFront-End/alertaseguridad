import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HOME_DATA } from './data/homeData';
import { fetchHomeContent } from './lib/wixHeadless';
import {
  isDynamicLandingPathname,
  readPrerenderedLanding,
  type DynamicLandingEntry,
} from './lib/landingService';
import {
  captureInitialLandingOrigin,
  ensureSwWhatsAppPrefix,
} from './lib/whatsapp';
import type { HomePageData } from './types/cms';
import { SmoothScrollProvider } from './components/shell/SmoothScrollProvider';
import { TacticalCursor } from './components/shell/TacticalCursor';
import { FloatingHeader } from './components/shell/FloatingHeader';
import { FloatingAssistDock } from './components/shell/FloatingAssistDock';
import { RepseFloatingCard } from './components/shell/RepseFloatingCard';
import { BrochureModal } from './components/shell/BrochureModal';
import { ScrollSectorRail } from './components/shell/ScrollSectorRail';
import { SeoManager } from './components/shell/SeoManager';
import { TrackingScriptsManager } from './components/shell/TrackingScriptsManager';
import { CommandFinale } from './components/home/CommandFinale';
import { ContactDrawer } from './components/home/ContactDrawer';
import { HomePage } from './pages/HomePage';
import { HomeLightProposalPage } from './pages/HomeLightProposalPage';
import { ZonasPage } from './pages/ZonasPage';
import { DynamicLandingPage } from './pages/DynamicLandingPage';
import { MetaAdminPage } from './pages/MetaAdminPage';
import { NosotrosPage } from './pages/NosotrosPage';
import { BolsaTrabajoPage } from './pages/BolsaTrabajoPage';
import { ContactoPage } from './pages/ContactoPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceSeguridadPrivadaPage } from './pages/ServiceSeguridadPrivadaPage';
import { ServicePrevencionRiesgosPage } from './pages/ServicePrevencionRiesgosPage';
import { ServiceRevisionPersonalPage } from './pages/ServiceRevisionPersonalPage';
import { ServiceSupervisionOperacionesPage } from './pages/ServiceSupervisionOperacionesPage';
import { IndustriesOverviewPage } from './pages/IndustriesOverviewPage';
import { IndustryFabricasPage } from './pages/IndustryFabricasPage';
import { IndustryEscuelasPage } from './pages/IndustryEscuelasPage';
import { IndustryBancosPage } from './pages/IndustryBancosPage';
import { IndustryEmpresasPage } from './pages/IndustryEmpresasPage';
import { IndustryEventosPage } from './pages/IndustryEventosPage';

function BrochurePopupAutoTrigger({
  drawerOpen,
  brochureOpen,
  activeLanding,
  dynamicLoading,
  onAutoOpen,
}: {
  drawerOpen: boolean;
  brochureOpen: boolean;
  activeLanding: DynamicLandingEntry | null;
  dynamicLoading: boolean;
  onAutoOpen: () => void;
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
    const isLightRoute =
      cleanPath === '/propuesta-clara' || cleanPath === '/inicio-claro';
    const isHomeRoute = cleanPath === '/';
    const isDynamicLandingRoute =
      cleanPath.startsWith('/ciudades/') ||
      cleanPath.startsWith('/zonas/') ||
      cleanPath.startsWith('/cobertura/') ||
      cleanPath.startsWith('/landing/');

    if (!isLightRoute && !isHomeRoute && !isDynamicLandingRoute) return;
    if (isDynamicLandingRoute && (dynamicLoading || !activeLanding)) return;

    const storageKey = isLightRoute
      ? 'alerta_brochure_pop_clara'
      : isDynamicLandingRoute
        ? `alerta_brochure_pop_landing_${cleanPath}`
        : 'alerta_brochure_pop_home';

    try {
      if (window.sessionStorage.getItem('alerta_brochure_downloaded') === '1') {
        return;
      }
      if (brochureOpen) {
        window.sessionStorage.setItem(storageKey, '1');
        return;
      }
      if (window.sessionStorage.getItem(storageKey) === '1') {
        return;
      }
    } catch {
      // Proceed cleanly if sessionStorage is unavailable
    }

    const timer = window.setTimeout(() => {
      if (drawerOpen || brochureOpen) return;
      try {
        window.sessionStorage.setItem(storageKey, '1');
      } catch {
        // Ignore storage errors
      }
      onAutoOpen();
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [
    pathname,
    drawerOpen,
    brochureOpen,
    activeLanding,
    dynamicLoading,
    onAutoOpen,
  ]);

  return null;
}

function AppShell({
  content,
  drawerOpen,
  setDrawerOpen,
  brochureOpen,
  setBrochureOpen,
  selectedVertical,
  selectedCity,
  openContact,
  openBrochure,
  activeDynamicLanding,
  dynamicLandingLoading,
  handleLandingChange,
}: {
  content: HomePageData;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  brochureOpen: boolean;
  setBrochureOpen: (v: boolean) => void;
  selectedVertical: string;
  selectedCity: string;
  openContact: (verticalTitle?: string, city?: string) => void;
  openBrochure: () => void;
  activeDynamicLanding: DynamicLandingEntry | null;
  dynamicLandingLoading: boolean;
  handleLandingChange: (
    entry: DynamicLandingEntry | null,
    isLoading: boolean
  ) => void;
}) {
  const { pathname } = useLocation();
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const isMetaAdminRoute =
    cleanPath === '/meta-admin' || cleanPath === '/admin-meta';

  if (isMetaAdminRoute) {
    return (
      <>
        <SeoManager
          activeLanding={activeDynamicLanding}
          dynamicLoading={dynamicLandingLoading}
        />
        <TrackingScriptsManager />
        <Routes>
          <Route path="/meta-admin" element={<MetaAdminPage />} />
          <Route path="/admin-meta" element={<MetaAdminPage />} />
          <Route path="*" element={<MetaAdminPage />} />
        </Routes>
      </>
    );
  }

  return (
    <>
      <SeoManager
        activeLanding={activeDynamicLanding}
        dynamicLoading={dynamicLandingLoading}
      />
      <TrackingScriptsManager />
      <BrochurePopupAutoTrigger
        drawerOpen={drawerOpen}
        brochureOpen={brochureOpen}
        activeLanding={activeDynamicLanding}
        dynamicLoading={dynamicLandingLoading}
        onAutoOpen={openBrochure}
      />
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#170204] text-[#F7F5E4]">
          {/* Subtle architectural film grain */}
          <div className="film-grain fixed inset-0 z-30" />

          <TacticalCursor />

          <FloatingHeader
            emblemUrl={content.brand.emblemUrl}
            onOpenContact={() => openContact()}
            onOpenBrochure={openBrochure}
          />

          <ScrollSectorRail />

          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/propuesta-clara"
                element={
                  <HomeLightProposalPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/inicio-claro"
                element={
                  <HomeLightProposalPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/nosotros"
                element={
                  <NosotrosPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route path="/bolsa-de-trabajo" element={<BolsaTrabajoPage />} />
              <Route
                path="/contacto"
                element={<ContactoPage onOpenBrochure={openBrochure} />}
              />
              <Route
                path="/servicios"
                element={
                  <ServicesOverviewPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/servicios/seguridad-privada"
                element={
                  <ServiceSeguridadPrivadaPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/servicios/estudio-de-prevencion-y-riesgos"
                element={
                  <ServicePrevencionRiesgosPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/servicios/revision-de-personal"
                element={
                  <ServiceRevisionPersonalPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/servicios/supervision-en-operaciones"
                element={
                  <ServiceSupervisionOperacionesPage
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
              <Route
                path="/industrias"
                element={<IndustriesOverviewPage onOpenContact={openContact} />}
              />
              <Route
                path="/industrias/fabricas"
                element={<IndustryFabricasPage onOpenContact={openContact} />}
              />
              <Route
                path="/industrias/escuelas"
                element={<IndustryEscuelasPage onOpenContact={openContact} />}
              />
              <Route
                path="/industrias/bancos"
                element={<IndustryBancosPage onOpenContact={openContact} />}
              />
              <Route
                path="/industrias/empresas"
                element={<IndustryEmpresasPage onOpenContact={openContact} />}
              />
              <Route
                path="/industrias/eventos"
                element={<IndustryEventosPage onOpenContact={openContact} />}
              />
              <Route
                path="/zonas"
                element={<ZonasPage onOpenContact={openContact} />}
              />
              <Route
                path="/ciudades"
                element={<ZonasPage onOpenContact={openContact} />}
              />
              <Route
                path="/ciudades/:slug"
                element={
                  <DynamicLandingPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                    onLandingChange={handleLandingChange}
                  />
                }
              />
              <Route
                path="/zonas/:slug"
                element={
                  <DynamicLandingPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                    onLandingChange={handleLandingChange}
                  />
                }
              />
              <Route
                path="/cobertura/:slug"
                element={
                  <DynamicLandingPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                    onLandingChange={handleLandingChange}
                  />
                }
              />
              <Route
                path="/landing/:slug"
                element={
                  <DynamicLandingPage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                    onLandingChange={handleLandingChange}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <HomePage
                    content={content}
                    onOpenContact={openContact}
                    onOpenBrochure={openBrochure}
                  />
                }
              />
            </Routes>
          </main>

          <CommandFinale
            brand={content.brand}
            onOpenContact={() => openContact()}
            onOpenBrochure={openBrochure}
          />

          <RepseFloatingCard />

          <FloatingAssistDock
            emblemUrl={content.brand.emblemUrl}
            whatsappUrl={ensureSwWhatsAppPrefix(
              activeDynamicLanding?.whatsappUrl || content.brand.whatsappUrl
            )}
            phoneDisplay={content.brand.phoneDisplay}
          />

          <BrochureModal
            isOpen={brochureOpen}
            initialCity={activeDynamicLanding?.ciudad}
            onClose={() => setBrochureOpen(false)}
          />

          <ContactDrawer
            isOpen={drawerOpen}
            initialVertical={selectedVertical}
            initialCity={selectedCity}
            onClose={() => setDrawerOpen(false)}
            phoneDisplay={content.brand.phoneDisplay}
          />
        </div>
      </SmoothScrollProvider>
    </>
  );
}

export default function App() {
  const [content, setContent] = useState<HomePageData>(HOME_DATA);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [selectedVertical, setSelectedVertical] = useState<string>('Fábricas');
  const [selectedCity, setSelectedCity] = useState<string>('Monterrey');
  const [activeDynamicLanding, setActiveDynamicLanding] =
    useState<DynamicLandingEntry | null>(() => readPrerenderedLanding());
  const [dynamicLandingLoading, setDynamicLandingLoading] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      isDynamicLandingPathname(window.location.pathname) &&
      !readPrerenderedLanding()
  );

  const handleLandingChange = useCallback(
    (entry: DynamicLandingEntry | null, isLoading: boolean) => {
      setActiveDynamicLanding(entry);
      setDynamicLandingLoading(isLoading);
    },
    []
  );

  useEffect(() => {
    captureInitialLandingOrigin();
    let active = true;
    fetchHomeContent().then((data) => {
      if (active) setContent(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const openContact = (verticalTitle?: string, city?: string) => {
    if (verticalTitle) {
      setSelectedVertical(verticalTitle);
    }
    if (city) {
      setSelectedCity(city);
    }
    setDrawerOpen(true);
  };

  const openBrochure = () => setBrochureOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell
          content={content}
          drawerOpen={drawerOpen}
          setDrawerOpen={setDrawerOpen}
          brochureOpen={brochureOpen}
          setBrochureOpen={setBrochureOpen}
          selectedVertical={selectedVertical}
          selectedCity={selectedCity}
          openContact={openContact}
          openBrochure={openBrochure}
          activeDynamicLanding={activeDynamicLanding}
          dynamicLandingLoading={dynamicLandingLoading}
          handleLandingChange={handleLandingChange}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}
