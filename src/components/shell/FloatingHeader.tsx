import { ArrowUpRight } from 'lucide-react';

interface FloatingHeaderProps {
  emblemUrl: string;
  coordinates: string;
  onOpenMenu: () => void;
  onOpenContact: () => void;
}

export function FloatingHeader({
  emblemUrl,
  coordinates,
  onOpenMenu,
  onOpenContact,
}: FloatingHeaderProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-4 md:px-8 md:py-5">
      <div className="pointer-events-auto mx-auto flex max-w-[1600px] items-center justify-between rounded-full border border-[#4F3F3C]/45 bg-[#170204]/78 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.32)] backdrop-blur-md md:px-6">
        {/* Left: Official Brand Mark */}
        <button
          type="button"
          onClick={scrollToTop}
          data-cursor="INICIO"
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <img
            src={emblemUrl}
            alt="ALERTA Seguridad Privada"
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105 md:h-9"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F7F5E4] uppercase md:text-base">
              ALERTA<span className="text-[#C22F29]">®</span>
            </span>
            <span className="font-hud mt-0.5 text-[9px] tracking-[0.26em] text-[#BFB8AC] uppercase">
              SEGURIDAD PRIVADA
            </span>
          </div>
        </button>

        {/* Center: Live Coordinates Readout */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF3733] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DF3733]" />
          </span>
          <span className="font-hud text-[11px] font-medium tracking-[0.24em] text-[#BFB8AC] uppercase">
            {coordinates}
          </span>
        </div>

        {/* Right: Sharp Crimson CTA + Minimal Menu Trigger */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={onOpenContact}
            data-cursor="COTIZAR"
            className="group flex items-center gap-2 rounded-full bg-[#C22F29] px-4 py-2 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors duration-300 hover:bg-[#DF3733] md:px-5 md:py-2.5"
          >
            <span>CONTÁCTANOS</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            data-cursor="MENÚ"
            aria-label="Abrir navegación"
            className="group flex items-center gap-3 rounded-full border border-[#4F3F3C] px-4 py-2 text-[#F7F5E4] transition-colors duration-300 hover:border-[#C22F29] hover:bg-[#220609] md:px-4 md:py-2.5"
          >
            <span className="font-hud hidden text-[11px] tracking-[0.22em] uppercase sm:inline">
              MENÚ
            </span>
            <span className="flex w-5 flex-col gap-1.5">
              <span className="block h-[1.5px] w-full bg-[#F7F5E4] transition-transform duration-300 group-hover:translate-x-0.5" />
              <span className="block h-[1.5px] w-3.5 bg-[#C22F29] transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
