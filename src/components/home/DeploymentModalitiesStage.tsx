import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_MEDIA } from '../../data/servicesData';

interface DeploymentModalitiesStageProps {
  onOpenContact: (topic?: string) => void;
}

interface ModalityItem {
  index: string;
  eyebrow: string;
  title: string;
  thesis: string;
  leftPhoto: {
    url: string;
    badge: string;
    alt: string;
  };
  rightPhoto: {
    url: string;
    badge: string;
    alt: string;
  };
  pills: string[];
  contactTopic: string;
}

const MODALITIES: ModalityItem[] = [
  {
    index: '01',
    eyebrow: 'IMAGEN Y PORTE',
    title: 'Con uniforme táctico o porte en traje.',
    thesis:
      'Adaptamos la presencia de cada elemento al entorno: uniforme operativo para plantas y accesos, o traje ejecutivo para corporativos, hoteles y eventos.',
    leftPhoto: {
      url: '/images/services/service-guardia-intramuros.jpg',
      badge: 'UNIFORME TÁCTICO',
      alt: 'Guardia de seguridad con uniforme táctico operativo',
    },
    rightPhoto: {
      url: '/images/reviews/review-evento-ejecutivo.jpg',
      badge: 'TRAJE EJECUTIVO',
      alt: 'Elemento de seguridad discreta en traje ejecutivo',
    },
    pills: ['Uniforme Operativo', 'Traje Ejecutivo', 'Imagen Corporativa'],
    contactTopic: 'Uniforme o Traje',
  },
  {
    index: '02',
    eyebrow: 'DURACIÓN FLEXIBLE',
    title: 'Proyectos temporales de seguridad privada.',
    thesis:
      'Cobertura por días, semanas o temporadas para obras, exposiciones, auditorías, inventarios o picos de demanda sin contratos rígidos.',
    leftPhoto: {
      url: '/images/reviews/review-parque-logistico.jpg',
      badge: 'OBRAS Y LOGÍSTICA',
      alt: 'Seguridad temporal en parque logístico y maniobras',
    },
    rightPhoto: {
      url: SERVICES_MEDIA.eventCrowd,
      badge: 'EVENTOS Y TEMPORADAS',
      alt: 'Despliegue temporal en eventos y recintos',
    },
    pills: ['Por Días o Semanas', 'Obras y Temporadas', 'Eventos Especiales'],
    contactTopic: 'Proyecto Temporal',
  },
  {
    index: '03',
    eyebrow: 'ACTIVACIÓN PRIORITARIA',
    title: 'Despliegue inmediato ante urgencias.',
    thesis:
      'Cuando surge una contingencia, relevo imprevisto o cierre operativo crítico, activamos elementos certificados y patrulla supervisora en ruta directa.',
    leftPhoto: {
      url: '/images/services/service-supervision-campo.jpg',
      badge: 'DESPLIEGUE EXPRESS',
      alt: 'Supervisión y activación inmediata en campo',
    },
    rightPhoto: {
      url: SERVICES_MEDIA.roadCheck,
      badge: 'CONTINGENCIA ACTIVA',
      alt: 'Control de emergencia en perímetro operativo',
    },
    pills: ['Respuesta Express', 'Contingencias', 'Relevos Inmediatos'],
    contactTopic: 'Urgencia Inmediata',
  },
  {
    index: '04',
    eyebrow: 'TURNO CONTINUO',
    title: 'Custodia ininterrumpida 24/7.',
    thesis:
      'Vigilancia permanente los 365 días del año con turnos escalonados de día y noche, bitácoras digitales y supervisión aleatoria continua.',
    leftPhoto: {
      url: '/images/reviews/review-bodega-nocturna.jpg',
      badge: 'TURNO NOCTURNO',
      alt: 'Custodia nocturna en bodega e instalaciones',
    },
    rightPhoto: {
      url: '/images/reviews/review-supervision-nocturna.jpg',
      badge: 'SUPERVISIÓN 365 DÍAS',
      alt: 'Supervisión operativa 24/7 en tiempo real',
    },
    pills: ['365 Días', 'Turnos Día y Noche', 'Bitácora en Vivo'],
    contactTopic: 'Permanente 24/7',
  },
];

export function DeploymentModalitiesStage({
  onOpenContact,
}: DeploymentModalitiesStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      MODALITIES.length - 1,
      Math.max(0, Math.floor(latest * MODALITIES.length * 0.999))
    );
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const jumpToStep = (idx: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    const targetY =
      trackTop + ((idx + 0.12) / MODALITIES.length) * Math.max(0, scrollable);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const active = MODALITIES[activeIdx] ?? MODALITIES[0];

  return (
    <section
      id="acto-modalidades"
      className="relative w-full bg-[#170204] text-[#F7F5E4]"
    >
      {/* DESKTOP: Sticky Opposing Dual-Arch Stage */}
      <div ref={trackRef} className="relative hidden h-[320vh] w-full md:block">
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
          {/* Top Hairline Datum */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#F7F5E4]/14 pb-4">
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
              05 · MODALIDADES DE DESPLIEGUE
            </span>
            <span className="font-hud text-[11px] tracking-[0.24em] text-[#BFB8AC] uppercase">
              {active.index} / 0{MODALITIES.length} · UNIFORME · TRAJE · TEMPORAL · URGENCIA · 24/7
            </span>
          </div>

          {/* Center Editorial Split + Opposing Arches */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10 py-6">
            {/* Left Copy Column */}
            <div className="col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.index}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl font-extrabold text-[#C22F29]">
                      {active.index}
                    </span>
                    <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                      {active.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                    {active.title}
                  </h2>

                  <p className="font-sans-editorial mt-5 max-w-md text-base leading-relaxed font-light text-[#BFB8AC]">
                    {active.thesis}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-[#F7F5E4]/20 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenContact(active.contactTopic)}
                    data-cursor="COTIZAR"
                    className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>SOLICITAR MODALIDAD</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Asymmetric Opposing Dual-Arch Stage */}
            <div className="col-span-7 flex items-center justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.index}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="grid w-full max-w-[680px] grid-cols-2 items-center gap-6"
                >
                  {/* Upright Arch */}
                  <div className="relative -translate-y-4 overflow-hidden rounded-t-full rounded-b-[28px] aspect-[3/4] shadow-[0_28px_70px_rgba(0,0,0,0.55)] border border-[#F7F5E4]/10">
                    <img
                      src={active.leftPhoto.url}
                      alt={active.leftPhoto.alt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-5 rounded-full bg-[#170204]/85 border border-[#F7F5E4]/20 px-3.5 py-1.5 font-hud text-[9.5px] tracking-[0.2em] text-[#F7F5E4] uppercase backdrop-blur-md">
                      {active.leftPhoto.badge}
                    </span>
                  </div>

                  {/* Opposing Inverted Arch */}
                  <div className="relative translate-y-4 overflow-hidden rounded-b-full rounded-t-[28px] aspect-[3/4] shadow-[0_28px_70px_rgba(0,0,0,0.55)] border border-[#F7F5E4]/10">
                    <img
                      src={active.rightPhoto.url}
                      alt={active.rightPhoto.alt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#170204]/85 via-transparent to-transparent" />
                    <span className="absolute top-5 right-5 rounded-full bg-[#C22F29]/90 px-3.5 py-1.5 font-hud text-[9.5px] tracking-[0.2em] text-[#F7F5E4] uppercase backdrop-blur-md">
                      {active.rightPhoto.badge}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom 4-Step Interactive Progress */}
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-4 gap-4 border-t border-[#F7F5E4]/14 pt-4">
            {MODALITIES.map((item, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className="group flex flex-col gap-2 text-left cursor-pointer"
                >
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#4F3F3C]/65">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx <= activeIdx ? 'w-full bg-[#DF3733]' : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-hud text-[10px] tracking-[0.2em] uppercase transition-colors ${
                      isCurrent
                        ? 'text-[#F7F5E4]'
                        : 'text-[#877C74] group-hover:text-[#BFB8AC]'
                    }`}
                  >
                    {item.index} · {item.eyebrow}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Compact Sculptural Cards */}
      <div className="px-6 py-20 md:hidden">
        <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
          05 · MODALIDADES DE DESPLIEGUE
        </span>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F7F5E4]">
          Adaptamos imagen, urgencia y duración<span className="text-[#C22F29]">.</span>
        </h2>

        <div className="mt-10 space-y-8">
          {MODALITIES.map((item) => (
            <article
              key={item.index}
              className="overflow-hidden rounded-[28px] border border-[#F7F5E4]/14 bg-[#220609] p-4 sm:p-5"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[18px]">
                  <img
                    src={item.leftPhoto.url}
                    alt={item.leftPhoto.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#170204]/85 to-transparent" />
                  <span className="absolute inset-x-2 bottom-2.5 rounded-full bg-[#170204]/90 border border-[#F7F5E4]/15 px-2 py-1 text-center font-hud text-[7.5px] leading-tight tracking-[0.1em] text-[#F7F5E4] uppercase backdrop-blur-sm">
                    {item.leftPhoto.badge}
                  </span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-b-full rounded-t-[18px]">
                  <img
                    src={item.rightPhoto.url}
                    alt={item.rightPhoto.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#170204]/80 to-transparent" />
                  <span className="absolute inset-x-2 top-2.5 rounded-full bg-[#C22F29]/95 px-2 py-1 text-center font-hud text-[7.5px] leading-tight tracking-[0.1em] text-[#F7F5E4] uppercase backdrop-blur-sm">
                    {item.rightPhoto.badge}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <span className="font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                  {item.index} · {item.eyebrow}
                </span>
                <h3 className="font-display mt-2 text-2xl leading-[1.08] font-bold text-[#F7F5E4]">
                  {item.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#BFB8AC]">
                  {item.thesis}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#F7F5E4]/18 px-3 py-1 font-hud text-[9px] tracking-[0.16em] text-[#F7F5E4]/90 uppercase"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenContact(item.contactTopic)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#C22F29] px-5 py-3 font-hud text-[10.5px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                >
                  <span>SOLICITAR MODALIDAD</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
