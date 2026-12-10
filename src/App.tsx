import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HOME_DATA } from './data/homeData';
import { fetchHomeContent } from './lib/wixHeadless';
import type { HomePageData } from './types/cms';
import { SmoothScrollProvider } from './components/shell/SmoothScrollProvider';
import { TacticalCursor } from './components/shell/TacticalCursor';
import { FloatingHeader } from './components/shell/FloatingHeader';
import { FloatingAssistDock } from './components/shell/FloatingAssistDock';
import { ScrollSectorRail } from './components/shell/ScrollSectorRail';
import { CommandFinale } from './components/home/CommandFinale';
import { ContactDrawer } from './components/home/ContactDrawer';
import { HomePage } from './pages/HomePage';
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

export default function App() {
  const [content, setContent] = useState<HomePageData>(HOME_DATA);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedVertical, setSelectedVertical] = useState<string>('Industrial');

  useEffect(() => {
    let active = true;
    fetchHomeContent().then((data) => {
      if (active) setContent(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const openContact = (verticalTitle?: string) => {
    if (verticalTitle) {
      setSelectedVertical(verticalTitle);
    }
    setDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScrollProvider>
          <div className="relative min-h-screen bg-[#170204] text-[#F7F5E4]">
            {/* Subtle architectural film grain */}
            <div className="film-grain fixed inset-0 z-30" />

            <TacticalCursor />

            <FloatingHeader
              emblemUrl={content.brand.emblemUrl}
              onOpenContact={() => openContact()}
            />

            <ScrollSectorRail />

            <main>
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage content={content} onOpenContact={openContact} />
                  }
                />
                <Route
                  path="/servicios"
                  element={<ServicesOverviewPage onOpenContact={openContact} />}
                />
                <Route
                  path="/servicios/seguridad-privada"
                  element={
                    <ServiceSeguridadPrivadaPage onOpenContact={openContact} />
                  }
                />
                <Route
                  path="/servicios/estudio-de-prevencion-y-riesgos"
                  element={
                    <ServicePrevencionRiesgosPage onOpenContact={openContact} />
                  }
                />
                <Route
                  path="/servicios/revision-de-personal"
                  element={
                    <ServiceRevisionPersonalPage onOpenContact={openContact} />
                  }
                />
                <Route
                  path="/servicios/supervision-en-operaciones"
                  element={
                    <ServiceSupervisionOperacionesPage
                      onOpenContact={openContact}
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
                    <HomePage content={content} onOpenContact={openContact} />
                  }
                />
              </Routes>
            </main>

            <CommandFinale
              brand={content.brand}
              onOpenContact={() => openContact()}
            />

            <FloatingAssistDock
              emblemUrl={content.brand.emblemUrl}
              whatsappUrl={content.brand.whatsappUrl}
              phoneDisplay={content.brand.phoneDisplay}
            />

            <ContactDrawer
              isOpen={drawerOpen}
              initialVertical={selectedVertical}
              onClose={() => setDrawerOpen(false)}
              whatsappUrl={content.brand.whatsappUrl}
              phoneDisplay={content.brand.phoneDisplay}
            />
          </div>
        </SmoothScrollProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
