import type { HomePageData } from '../types/cms';
import type { DynamicLandingEntry } from '../lib/landingService';
import { HeroAperture } from '../components/home/HeroAperture';
import { EditorialManifesto } from '../components/home/EditorialManifesto';
import { StickyVerticalsReel } from '../components/home/StickyVerticalsReel';
import { ProtocolMonoliths } from '../components/home/ProtocolMonoliths';
import { DeploymentModalitiesStage } from '../components/home/DeploymentModalitiesStage';
import { TerritoryAndTrust } from '../components/home/TerritoryAndTrust';
import { CareersTeaserSection } from '../components/home/CareersTeaserSection';
import { CityDynamicEditorialFaqSection } from '../components/home/CityDynamicEditorialFaqSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

interface HomePageProps {
  content: HomePageData;
  onOpenContact: (verticalTitle?: string, city?: string) => void;
  onOpenBrochure?: () => void;
  landing?: DynamicLandingEntry | null;
}

export function HomePage({
  content,
  onOpenContact,
  onOpenBrochure,
  landing = null,
}: HomePageProps) {
  const openRegionalContact = (topic?: string) =>
    onOpenContact(topic, landing?.ciudad);

  return (
    <>
      <HeroAperture
        hero={content.hero}
        onOpenContact={() => openRegionalContact(landing?.fraseBusqueda)}
        onOpenBrochure={onOpenBrochure}
        landing={landing}
      />

      <EditorialManifesto
        yearsCount={content.brand.yearsCount}
        manifesto={content.manifesto}
      />

      <StickyVerticalsReel
        verticals={content.verticals}
        onSelectVertical={(title) => openRegionalContact(title)}
      />

      <ProtocolMonoliths
        protocols={content.protocols}
        onSelectProtocol={(title) => openRegionalContact(title)}
      />

      <DeploymentModalitiesStage
        onOpenContact={(topic) => openRegionalContact(topic)}
      />

      <TerritoryAndTrust
        title={content.territory.title}
        nodes={content.territory.nodes}
        clientLogos={content.clientLogos}
        endorsements={content.endorsements}
      />

      <CareersTeaserSection />

      {landing && (
        <CityDynamicEditorialFaqSection
          landing={landing}
          onOpenContact={(topic) => openRegionalContact(topic)}
          onOpenBrochure={onOpenBrochure}
        />
      )}

      <FinalCtaSection
        brand={content.brand}
        whatsappUrl={landing?.whatsappUrl}
        onOpenContact={() => openRegionalContact()}
        onOpenBrochure={onOpenBrochure}
      />
    </>
  );
}
