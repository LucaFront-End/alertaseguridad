import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HOME_DATA } from './data/homeData';
import { fetchHomeContent } from './lib/wixHeadless';
import type { HomePageData } from './types/cms';
import { SmoothScrollProvider } from './components/shell/SmoothScrollProvider';
import { TacticalCursor } from './components/shell/TacticalCursor';
import { FloatingHeader } from './components/shell/FloatingHeader';
import { FullscreenMenu } from './components/shell/FullscreenMenu';
import { ScrollSectorRail } from './components/shell/ScrollSectorRail';
import { HeroAperture } from './components/home/HeroAperture';
import { EditorialManifesto } from './components/home/EditorialManifesto';
import { StickyVerticalsReel } from './components/home/StickyVerticalsReel';
import { ProtocolMonoliths } from './components/home/ProtocolMonoliths';
import { TerritoryAndTrust } from './components/home/TerritoryAndTrust';
import { FinalCtaSection } from './components/home/FinalCtaSection';
import { CommandFinale } from './components/home/CommandFinale';
import { ContactDrawer } from './components/home/ContactDrawer';

export default function App() {
  const [content, setContent] = useState<HomePageData>(HOME_DATA);
  const [menuOpen, setMenuOpen] = useState(false);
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
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#170204] text-[#F7F5E4]">
          {/* Subtle architectural film grain */}
          <div className="film-grain fixed inset-0 z-30" />

          <TacticalCursor />

          <FloatingHeader
            emblemUrl={content.brand.emblemUrl}
            coordinates={content.brand.coordinates}
            onOpenMenu={() => setMenuOpen(true)}
            onOpenContact={() => openContact()}
          />

          <ScrollSectorRail />

          <main>
            <HeroAperture
              hero={content.hero}
              onOpenContact={() => openContact()}
            />

            <EditorialManifesto
              yearsCount={content.brand.yearsCount}
              manifesto={content.manifesto}
            />

            <StickyVerticalsReel
              verticals={content.verticals}
              onSelectVertical={(title) => openContact(title)}
            />

            <ProtocolMonoliths
              protocols={content.protocols}
              onSelectProtocol={(title) => openContact(title)}
            />

            <TerritoryAndTrust
              title={content.territory.title}
              nodes={content.territory.nodes}
              clientLogos={content.clientLogos}
              endorsements={content.endorsements}
            />

            <FinalCtaSection
              brand={content.brand}
              onOpenContact={() => openContact()}
            />
          </main>

          <CommandFinale
            brand={content.brand}
            onOpenContact={() => openContact()}
          />

          <FullscreenMenu
            isOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
            items={content.navigation}
            brandInfo={{
              phoneDisplay: content.brand.phoneDisplay,
              email: content.brand.email,
              address: content.brand.address,
              whatsappUrl: content.brand.whatsappUrl,
            }}
            onOpenContact={() => openContact()}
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
    </MotionConfig>
  );
}
