import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES_MEDIA } from '../data/industriesData';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';

interface IndustryFabricasPageProps {
  onOpenContact: (topic?: string) => void;
}

const PLANT_ZONES = [
  {
    meter: '000m',
    code: 'ZONA 01',
    title: 'Caseta, Báscula y Transporte',
    thesis:
      'Bitácora digital de choferes, revisión de sellos en caja cerrada y control de entradas y salidas de proveedores en uniforme táctico.',
    imageUrl: INDUSTRIES_MEDIA.fabricasGate,
    pills: ['Uniforme Táctico', 'Control de Sellos', 'Báscula 24/7'],
  },
  {
    meter: '250m',
    code: 'ZONA 02',
    title: 'Naves, Almacenes y Mermas',
    thesis:
      'Rondines programados entre líneas de producción, prevención de merma hormiga y refuerzos temporales durante ampliaciones o inventarios.',
    imageUrl: INDUSTRIES_MEDIA.fabricasFloor,
    pills: ['Cero Mermas', 'Proyectos Temporales', 'Inspección de Salida'],
  },
  {
    meter: '500m',
    code: 'ZONA 03',
    title: 'Perímetro Nocturno y Urgencias',
    thesis:
      'Cobertura continua 24/7 los 365 días, patrulla supervisora aleatoria y activación prioritaria ante cualquier relevo o contingencia.',
    imageUrl: '/images/reviews/review-parque-logistico.jpg',
    pills: ['Cobertura 24/7', 'Despliegue Urgente', 'Supervisión GPS'],
  },
];

const LOCK_SEALS = [
  {
    code: 'SELLO 01',
    title: 'Auditoría de Andén y Carga',
    thesis:
      'Inspección visual de sellos fiscales, revisión de cajas y bitácora fotográfica de entrada y salida en tiempo real.',
    badge: 'ANDENES Y TRANSPORTE',
  },
  {
    code: 'SELLO 02',
    title: 'Cambio de Turno Cero Mermas',
    thesis:
      'Filtros aleatorios en vestidores y accesos peatonales con trato firme y respetuoso para erradicar merma hormiga.',
    badge: 'CONTROL INTERNO',
  },
  {
    code: 'SELLO 03',
    title: 'Ampliaciones Temporales y Urgencias',
    thesis:
      'Capacidad de reforzar plantilla por inventarios anuales, expansiones de nave o contingencias urgentes el mismo día.',
    badge: 'DESPLIEGUE INMEDIATO',
  },
];

export function IndustryFabricasPage({
  onOpenContact,
}: IndustryFabricasPageProps) {
  const shutterRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const boltRef = useRef<HTMLDivElement>(null);
  const [zoneIdx, setZoneIdx] = useState(0);
  const [sealIdx, setSealIdx] = useState(0);

  // Act 1: 3-Louver Industrial Shutter Lock
  const { scrollYProgress: shutterProgress } = useScroll({
    target: shutterRef,
    offset: ['start start', 'end end'],
  });
  const shutterSmooth = useSpring(shutterProgress, {
    stiffness: 110,
    damping: 26,
  });

  const leftY = useTransform(shutterSmooth, [0, 0.72], ['-18%', '0%']);
  const centerY = useTransform(shutterSmooth, [0, 0.72], ['18%', '0%']);
  const rightY = useTransform(shutterSmooth, [0, 0.72], ['-12%', '0%']);
  const louverGap = useTransform(shutterSmooth, [0.2, 0.78], [20, 0]);
  const titleOpacity = useTransform(shutterSmooth, [0.42, 0.82], [0.25, 1]);

  // Act 2: Calibrated Metric Yardage Ruler
  const { scrollYProgress: rulerProgress } = useScroll({
    target: rulerRef,
    offset: ['start start', 'end end'],
  });
  const rulerSmooth = useSpring(rulerProgress, { stiffness: 115, damping: 25 });
  const markerLeft = useTransform(rulerSmooth, [0, 1], ['8%', '92%']);

  useMotionValueEvent(rulerProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== zoneIdx) setZoneIdx(idx);
  });

  // Act 3: 3-Bolt Cargo & Anti-Shrinkage Lock Protocol
  const { scrollYProgress: boltProgress } = useScroll({
    target: boltRef,
    offset: ['start start', 'end end'],
  });
  const boltSmooth = useSpring(boltProgress, { stiffness: 110, damping: 26 });
  const dockScale = useTransform(boltSmooth, [0, 1], [1.08, 1]);
  const dockX = useTransform(boltSmooth, [0, 1], ['2%', '-2%']);

  useMotionValueEvent(boltProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== sealIdx) setSealIdx(idx);
  });

  const activeZone = PLANT_ZONES[zoneIdx] ?? PLANT_ZONES[0];
  const activeSeal = LOCK_SEALS[sealIdx] ?? LOCK_SEALS[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky 3-Louver Industrial Shutter Lock */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div
          ref={shutterRef}
          className="relative hidden h-[230vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                INDUSTRIA 01 · FÁBRICAS Y PLANTAS
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                UNIFORME TÁCTICO · 24/7
              </span>
            </div>

            {/* 3 Staggered Louver Shutters converging flush */}
            <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center py-6">
              <motion.div
                style={{ gap: louverGap }}
                className="relative flex h-[54vh] w-full items-stretch justify-center"
              >
                <motion.div
                  style={{ y: leftY }}
                  className="relative flex-1 overflow-hidden rounded-[28px] will-change-transform"
                >
                  <img
                    src={INDUSTRIES_MEDIA.fabricasGate}
                    alt="Acceso de transporte pesado en fábrica"
                    className="h-full w-full object-cover object-left"
                  />
                </motion.div>
                <motion.div
                  style={{ y: centerY }}
                  className="relative flex-1 overflow-hidden rounded-[28px] will-change-transform"
                >
                  <img
                    src={INDUSTRIES_MEDIA.fabricasGate}
                    alt="Control de caseta industrial"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
                <motion.div
                  style={{ y: rightY }}
                  className="relative flex-1 overflow-hidden rounded-[28px] will-change-transform"
                >
                  <img
                    src={INDUSTRIES_MEDIA.fabricasGate}
                    alt="Perímetro protegido en planta manufacturera"
                    className="h-full w-full object-cover object-right"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                style={{ opacity: titleOpacity }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="rounded-full bg-[#170204]/78 px-8 py-4 text-center backdrop-blur-md border border-[#F7F5E4]/14">
                  <h1 className="font-display text-[clamp(2.2rem,4.6vw,4.5rem)] leading-none font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                    Fábricas sin puntos ciegos
                    <span className="text-[#C22F29]">.</span>
                  </h1>
                </div>
              </motion.div>
            </div>

            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#F7F5E4]/14 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
              <span>CASETA · BÁSCULA · NAVES INDUSTRIALES</span>
              <span>DESLIZA PARA RECORRER EL PERÍMETRO</span>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            INDUSTRIA 01 · FÁBRICAS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold text-[#F7F5E4]">
            Fábricas sin puntos ciegos<span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
            Control de accesos, casetas, básculas y andenes 24/7 en parques industriales de Monterrey, Apodaca y Pesquería.
          </p>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px]">
            <img
              src={INDUSTRIES_MEDIA.fabricasGate}
              alt="Seguridad privada para fábricas"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <button
              type="button"
              onClick={() => onOpenContact('Fábricas')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
            >
              <span>COTIZAR PLANTA</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad Privada para Fábricas"
              variant="onDark"
              className="max-sm:w-full max-sm:justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Calibrated Metric Yardage Ruler (Warm Ivory) */}
      <section className="relative bg-[#F7F5E4] text-[#170204]">
        <div
          ref={rulerRef}
          className="relative hidden h-[280vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                ESCALA DE CONTROL INDUSTRIAL
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                {activeZone.meter} · {activeZone.code}
              </span>
            </div>

            {/* Calibrated Ruler Track */}
            <div className="relative mx-auto my-4 w-full max-w-[1440px] pt-2">
              <div className="relative h-[2px] w-full bg-[#170204]/20">
                <motion.div
                  style={{ left: markerLeft }}
                  className="absolute -top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#C22F29] shadow-md"
                />
              </div>
              <div className="mt-3 flex justify-between font-hud text-[10px] tracking-[0.22em] text-[#4F3F3C] uppercase">
                {PLANT_ZONES.map((z, idx) => (
                  <span
                    key={z.code}
                    className={idx === zoneIdx ? 'text-[#C22F29] font-semibold' : ''}
                  >
                    {z.meter} · {z.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Split Editorial + Panoramic Frame */}
            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10">
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeZone.code}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                  >
                    <span className="font-display text-5xl font-extrabold text-[#C22F29]">
                      {activeZone.meter}
                    </span>
                    <h2 className="font-display mt-3 text-4xl leading-[1.02] font-extrabold tracking-tight text-[#170204]">
                      {activeZone.title}
                      <span className="text-[#C22F29]">.</span>
                    </h2>
                    <p className="font-sans-editorial mt-4 text-base leading-relaxed text-[#4F3F3C]">
                      {activeZone.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeZone.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-[#170204]/20 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#170204] uppercase"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[40px] shadow-[0_30px_80px_-15px_rgba(23,2,4,0.22)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeZone.code}
                      src={activeZone.imageUrl}
                      alt={activeZone.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Zones */}
        <div className="px-6 py-16 md:hidden">
          <div className="mx-auto max-w-[1440px] space-y-8">
            {PLANT_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="overflow-hidden rounded-[28px] border border-[#170204]/12 bg-white/60 p-5"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={zone.imageUrl}
                    alt={zone.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-hud mt-4 block text-[10px] tracking-[0.22em] text-[#C22F29] uppercase">
                  {zone.meter} · {zone.code}
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold">
                  {zone.title}
                </h2>
                <p className="font-sans-editorial mt-2 text-sm text-[#4F3F3C]">
                  {zone.thesis}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Sticky 3-Bolt Cargo & Anti-Shrinkage Lock Protocol (Obsidian #170204) */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div
          ref={boltRef}
          className="relative hidden h-[250vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            {/* Progressive 3-Bolt Lock Header */}
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-3 gap-6 border-b border-[#F7F5E4]/14 pb-5">
              {LOCK_SEALS.map((seal, idx) => {
                const locked = idx <= sealIdx;
                const current = idx === sealIdx;
                return (
                  <div key={seal.code} className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-hud text-[11px] font-semibold transition-all duration-300 ${
                        current
                          ? 'border-[#DF3733] bg-[#C22F29] text-[#F7F5E4] scale-105'
                          : locked
                            ? 'border-[#DF3733] text-[#DF3733]'
                            : 'border-[#4F3F3C] text-[#877C74]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-hud text-[9.5px] tracking-[0.22em] text-[#DF3733] uppercase">
                        {seal.code}
                      </p>
                      <p
                        className={`font-display truncate text-sm font-bold ${
                          current ? 'text-[#F7F5E4]' : 'text-[#BFB8AC]/65'
                        }`}
                      >
                        {seal.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Wide Panoramic Dock Stage with Dynamic Overlay */}
            <div className="relative mx-auto my-6 flex-1 w-full max-w-[1440px] overflow-hidden rounded-[40px] border border-[#F7F5E4]/14 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
              <motion.img
                src={INDUSTRIES_MEDIA.fabricasDock}
                alt="Protocolo de seguridad en andén de carga nocturno"
                style={{ scale: dockScale, x: dockX }}
                className="h-full w-full object-cover will-change-transform"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(23,2,4,0.92) 0%, rgba(23,2,4,0.45) 55%, rgba(23,2,4,0.2) 100%)',
                }}
              />

              <div className="absolute inset-0 flex items-end p-10 lg:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSeal.code}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                    className="max-w-xl"
                  >
                    <span className="inline-block rounded-full bg-[#C22F29] px-3.5 py-1 font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4] uppercase">
                      {activeSeal.badge}
                    </span>
                    <h3 className="font-display mt-3 text-3xl leading-[1.06] font-extrabold text-[#F7F5E4] lg:text-4xl">
                      {activeSeal.title}
                      <span className="text-[#C22F29]">.</span>
                    </h3>
                    <p className="font-sans-editorial mt-3 text-base leading-relaxed font-light text-[#F7F5E4]/88">
                      {activeSeal.thesis}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#F7F5E4]/14 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact('Fábricas')}
                  data-cursor="COTIZAR"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                >
                  <span>COTIZAR SEGURIDAD PARA FÁBRICA</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <WhatsAppInlineButton
                  topic="Seguridad Privada para Fábricas"
                  variant="onDark"
                />
              </div>

              <Link
                to="/industrias/escuelas"
                data-cursor="SIGUIENTE"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
              >
                <span>02 · ESCUELAS →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Act 3 Lock Cards & CTA */}
        <div className="px-6 py-16 md:hidden">
          <div className="overflow-hidden rounded-[28px] mb-8 aspect-[16/10]">
            <img
              src={INDUSTRIES_MEDIA.fabricasDock}
              alt="Andén de carga protegido"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            {LOCK_SEALS.map((seal) => (
              <div
                key={seal.code}
                className="rounded-2xl border border-[#F7F5E4]/14 bg-[#220609] p-5"
              >
                <span className="font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                  {seal.code} · {seal.badge}
                </span>
                <h3 className="font-display mt-1 text-xl font-bold">
                  {seal.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm text-[#BFB8AC]">
                  {seal.thesis}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact('Fábricas')}
              className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase"
            >
              <span>COTIZAR SEGURIDAD PARA FÁBRICA</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad Privada para Fábricas"
              variant="onDark"
            />
            <Link
              to="/industrias/escuelas"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-5 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase"
            >
              <span>02 · ESCUELAS →</span>
            </Link>
          </div>
        </div>
      </section>

      <InfiniteReviewsMarquee focus="seguridad-privada" />
    </div>
  );
}
