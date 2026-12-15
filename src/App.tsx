import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HOME_DATA } from './data/homeData';
import { fetchHomeContent } from './lib/wixHeadless';
import { captureInitialLandingOrigin } from './lib/whatsapp';
import type { HomePageData } from './types/cms';
import { SmoothScrollProvider } from './components/shell/SmoothScrollProvider';
import { TacticalCursor } from './components/shell/TacticalCursor';
import { FloatingHeader } from './components/shell/FloatingHeader';
import { FloatingAssistDock } from './components/shell/FloatingAssistDock';
import { RepseFloatingCard } from './components/shell/RepseFloatingCard';
import { BrochureModal } from './components/shell/BrochureModal';
import { ScrollSectorRail } from './components/shell/ScrollSectorRail';
import { CommandFinale } from './components/home/CommandFinale';
import { ContactDrawer } from './components/home/ContactDrawer';
import { HomePage } from './pages/HomePage';
import { HomeLightProposalPage } from './pages/HomeLightProposalPage';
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
  onAutoOpen,
}: {
  drawerOpen: boolean;
  brochureOpen: boolean;
  onAutoOpen: () => void;
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const isLightRoute =
      pathname === '/propuesta-clara' || pathname === '/inicio-claro';
    const isHomeRoute = pathname === '/';
    if (!isLightRoute && !isHomeRoute) return;

    const storageKey = isLightRoute
      ? 'alerta_brochure_pop_clara'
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
  }, [pathname, drawerOpen, brochureOpen, onAutoOpen]);

  return null;
}

export default function App() {
  const [content, setContent] = useState<HomePageData>(HOME_DATA);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [selectedVertical, setSelectedVertical] = useState<string>('Fábricas');
  const [promoCode, setPromoCode] = useState<string>('');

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

  const openContact = (verticalTitle?: string, specialCode?: string) => {
    if (verticalTitle) {
      setSelectedVertical(verticalTitle);
    }
    if (specialCode !== undefined) {
      setPromoCode(specialCode);
    }
    setDrawerOpen(true);
  };

  const openBrochure = () => setBrochureOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BrochurePopupAutoTrigger
          drawerOpen={drawerOpen}
          brochureOpen={brochureOpen}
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
                <Route
                  path="/bolsa-de-trabajo"
                  element={<BolsaTrabajoPage />}
                />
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
                  element={
                    <IndustriesOverviewPage onOpenContact={openContact} />
                  }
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

            <RepseFloatingCard
              onQuoteWithCode={(code) => openContact(undefined, code)}
            />

            <FloatingAssistDock
              emblemUrl={content.brand.emblemUrl}
              whatsappUrl={content.brand.whatsappUrl}
              phoneDisplay={content.brand.phoneDisplay}
            />

            <BrochureModal
              isOpen={brochureOpen}
              onClose={() => setBrochureOpen(false)}
            />

            <ContactDrawer
              isOpen={drawerOpen}
              initialVertical={selectedVertical}
              initialPromoCode={promoCode}
              onClose={() => setDrawerOpen(false)}
              phoneDisplay={content.brand.phoneDisplay}
            />
          </div>
        </SmoothScrollProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
