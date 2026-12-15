import type { HomePageData } from '../types/cms';
import { HeroAperture } from '../components/home/HeroAperture';
import { EditorialManifesto } from '../components/home/EditorialManifesto';
import { StickyVerticalsReel } from '../components/home/StickyVerticalsReel';
import { ProtocolMonoliths } from '../components/home/ProtocolMonoliths';
import { DeploymentModalitiesStage } from '../components/home/DeploymentModalitiesStage';
import { TerritoryAndTrust } from '../components/home/TerritoryAndTrust';
import { CareersTeaserSection } from '../components/home/CareersTeaserSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

interface HomePageProps {
  content: HomePageData;
  onOpenContact: (verticalTitle?: string) => void;
  onOpenBrochure?: () => void;
}

export function HomePage({
  content,
  onOpenContact,
  onOpenBrochure,
}: HomePageProps) {
  return (
    <>
      <HeroAperture
        hero={content.hero}
        onOpenContact={() => onOpenContact()}
        onOpenBrochure={onOpenBrochure}
      />

      <EditorialManifesto
        yearsCount={content.brand.yearsCount}
        manifesto={content.manifesto}
      />

      <StickyVerticalsReel
        verticals={content.verticals}
        onSelectVertical={(title) => onOpenContact(title)}
      />

      <ProtocolMonoliths
        protocols={content.protocols}
        onSelectProtocol={(title) => onOpenContact(title)}
      />

      <DeploymentModalitiesStage
        onOpenContact={(topic) => onOpenContact(topic)}
      />

      <TerritoryAndTrust
        title={content.territory.title}
        nodes={content.territory.nodes}
        clientLogos={content.clientLogos}
        endorsements={content.endorsements}
      />

      <CareersTeaserSection />

      <FinalCtaSection
        brand={content.brand}
        onOpenContact={() => onOpenContact()}
        onOpenBrochure={onOpenBrochure}
      />
    </>
  );
}
