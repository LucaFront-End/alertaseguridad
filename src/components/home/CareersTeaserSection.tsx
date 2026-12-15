import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { WhatsAppInlineButton } from '../shared/WhatsAppInlineButton';

export function CareersTeaserSection() {
  return (
    <section
      id="acto-bolsa-trabajo"
      className="relative w-full border-t border-[#170204]/12 bg-[#F7F5E4] py-20 text-[#170204] md:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-14 lg:grid-cols-12">
        {/* Left: Overlapping Sculptural Dual-Porte Portraits */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto flex max-w-[560px] items-center justify-center py-6">
            <div className="w-[58%] overflow-hidden rounded-t-full rounded-b-[32px] border border-[#170204]/10 shadow-[0_28px_70px_-15px_rgba(23,2,4,0.22)]">
              <img
                src="/images/services/service-guardia-intramuros.jpg"
                alt="Guardia de seguridad con uniforme táctico"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="-ml-[12%] mt-16 w-[52%] overflow-hidden rounded-b-full rounded-t-[32px] border-4 border-[#F7F5E4] shadow-[0_28px_70px_-15px_rgba(23,2,4,0.26)]">
              <img
                src="/images/industries/industry-bancos-executive.jpg"
                alt="Especialista de seguridad en traje ejecutivo"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <span className="absolute top-3 left-4 inline-flex items-center gap-2 rounded-full bg-[#170204] px-4 py-2 font-hud text-[9.5px] tracking-[0.22em] text-[#F7F5E4] uppercase shadow-lg max-sm:top-2 max-sm:left-2 max-sm:px-3 max-sm:py-1.5 max-sm:text-[8.5px] max-sm:tracking-[0.16em]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#DF3733]" />
              <span>RECLUTAMIENTO ACTIVO · NUEVO LEÓN</span>
            </span>
          </div>
        </div>

        {/* Right: Minimalist Editorial Recruitment Invitation */}
        <div className="lg:col-span-6">
          <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
            BOLSA DE TRABAJO · CARRERA EN ALERTA
          </span>

          <h2 className="font-display mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
            Construye carrera en la primera línea
            <span className="text-[#C22F29]">.</span>
          </h2>

          <p className="font-sans-editorial mt-5 max-w-lg text-base leading-relaxed text-[#4F3F3C] md:text-lg">
            IMSS 100% desde el primer día, pago puntual, uniforme o traje sin costo y vacantes en Monterrey, Pesquería y Allende.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {[
              'IMSS 100% Día 1',
              'Uniforme y Traje Sin Costo',
              'Plan de Ascenso',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#170204]/18 px-4 py-1.5 font-hud text-[10px] tracking-[0.18em] text-[#170204] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <Link
              to="/bolsa-de-trabajo"
              data-cursor="VACANTES"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
            >
              <span>VER VACANTES Y POSTULARME</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <WhatsAppInlineButton
              topic="Bolsa de Trabajo ALERTA — Vacantes en Nuevo León"
              label="WHATSAPP RECLUTAMIENTO"
              variant="onLight"
              className="max-sm:justify-center max-sm:w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
