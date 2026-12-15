import type { HomePageData } from '../types/cms';
import { HeroApertureLight } from '../components/home/HeroApertureLight';
import { EditorialManifesto } from '../components/home/EditorialManifesto';
import { ProtocolMonoliths } from '../components/home/ProtocolMonoliths';
import { StickyVerticalsReel } from '../components/home/StickyVerticalsReel';
import { DeploymentModalitiesStage } from '../components/home/DeploymentModalitiesStage';
import { TerritoryAndTrust } from '../components/home/TerritoryAndTrust';
import { CareersTeaserSection } from '../components/home/CareersTeaserSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

interface HomeLightProposalPageProps {
  content: HomePageData;
  onOpenContact: (verticalTitle?: string) => void;
  onOpenBrochure?: () => void;
}

export function HomeLightProposalPage({
  content,
  onOpenContact,
  onOpenBrochure,
}: HomeLightProposalPageProps) {
  return (
    <div className="bg-[#FAF8EE]">
      <HeroApertureLight
        hero={content.hero}
        onOpenContact={() => onOpenContact()}
        onOpenBrochure={onOpenBrochure}
      />

      <EditorialManifesto
        yearsCount={content.brand.yearsCount}
        manifesto={content.manifesto}
      />

      <ProtocolMonoliths
        protocols={content.protocols}
        onSelectProtocol={(title) => onOpenContact(title)}
      />

      <StickyVerticalsReel
        verticals={content.verticals}
        onSelectVertical={(title) => onOpenContact(title)}
      />

      <TerritoryAndTrust
        title={content.territory.title}
        nodes={content.territory.nodes}
        clientLogos={content.clientLogos}
        endorsements={content.endorsements}
      />

      <DeploymentModalitiesStage
        onOpenContact={(topic) => onOpenContact(topic)}
      />

      <CareersTeaserSection />

      <FinalCtaSection
        brand={content.brand}
        onOpenContact={() => onOpenContact()}
        onOpenBrochure={onOpenBrochure}
      />
    </div>
  );
}
