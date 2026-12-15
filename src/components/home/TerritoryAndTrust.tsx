import { useState } from 'react';
import { MonterreyTacticalMap } from './MonterreyTacticalMap';
import { EndorsementsCarousel } from './EndorsementsCarousel';
import type {
  ClientEndorsement,
  ClientLogo,
  TerritoryNode,
} from '../../types/cms';

interface TerritoryAndTrustProps {
  title: string;
  nodes: TerritoryNode[];
  clientLogos: ClientLogo[];
  endorsements: ClientEndorsement[];
}

export function TerritoryAndTrust({
  title,
  nodes,
  clientLogos,
  endorsements,
}: TerritoryAndTrustProps) {
  const defaultNode = nodes.find((n) => n.isPrimary) ?? nodes[0];
  const [selectedNode, setSelectedNode] = useState<TerritoryNode>(defaultNode);

  return (
    <section
      id="acto-territorio"
      className="relative w-full bg-[#F7F5E4] py-24 text-[#170204] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Top Architectural Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#170204]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              06 · TERRITORIO & CONFIANZA
            </span>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
              {title}
              <span className="text-[#C22F29]">.</span>
            </h2>
          </div>

          {/* Live Selected Node Readout */}
          <div className="max-w-md border-l-2 border-[#C22F29] pl-5">
            <div className="flex items-center gap-3">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                {selectedNode.code}
              </span>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74]">
                {selectedNode.coordinates}
              </span>
            </div>
            <p className="font-display mt-1 text-xl font-bold text-[#170204]">
              {selectedNode.name}
            </p>
            <p className="font-sans-editorial mt-1 text-xs text-[#4F3F3C] md:text-sm">
              {selectedNode.readout}
            </p>
          </div>
        </div>

        {/* Interactive Topographic Command Map */}
        <MonterreyTacticalMap
          nodes={nodes}
          selectedNode={selectedNode}
          onSelectNode={setSelectedNode}
        />

        {/* Frameless Infinite Client Seal Ribbon */}
        <div className="relative overflow-hidden border-b border-[#170204]/15 py-12 max-md:py-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#877C74] uppercase max-md:tracking-[0.18em]">
              ORGANIZACIONES QUE CONFÍAN EN ALERTA
            </span>
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#C22F29] uppercase max-md:tracking-[0.18em]">
              +150 CLIENTES ACTIVOS
            </span>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F7F5E4] to-transparent max-md:w-8" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F7F5E4] to-transparent max-md:w-8" />
            <div className="animate-marquee items-center gap-14 md:gap-20 max-md:gap-10">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <img
                  key={`${logo.id}-${i}`}
                  src={logo.url}
                  alt={logo.name}
                  loading="lazy"
                  className="h-14 w-auto shrink-0 object-contain brightness-0 opacity-75 transition-opacity duration-300 hover:opacity-100 md:h-16 max-md:h-11"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Minimalist Sliding Endorsements Carousel */}
        <EndorsementsCarousel endorsements={endorsements} />
      </div>
    </section>
  );
}
