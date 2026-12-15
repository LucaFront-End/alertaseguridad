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
import { INDUSTRIES_CATALOG, INDUSTRIES_MEDIA } from '../data/industriesData';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';

interface IndustriesOverviewPageProps {
  onOpenContact: (topic?: string) => void;
}

const PROMENADE_LAYOUTS = [
  'md:col-span-7 aspect-[16/10] rounded-full',
  'md:col-span-5 aspect-[4/5] rounded-t-full rounded-b-[32px]',
  'md:col-span-5 aspect-[4/3] rounded-[36px]',
  'md:col-span-7 aspect-[16/9] rounded-[44px]',
  'md:col-span-12 aspect-[21/9] rounded-full',
];

const SECTOR_MATRIX_SPECS: Record<
  string,
  { porte: string; modalidad: string; metrics: { val: string; lbl: string }[] }
> = {
  fabricas: {
    porte: 'Uniforme Táctico Operativo',
    modalidad: '24/7 Permanente · Ampliaciones Temporales · Urgencias',
    metrics: [
      { val: '< 6 MIN', lbl: 'Reacción en Campo' },
      { val: '24/7', lbl: 'Turnos en Caseta' },
      { val: '100%', lbl: 'Sellos y Báscula' },
    ],
  },
  escuelas: {
    porte: 'Uniforme Escolar Certificado',
    modalidad: 'Ciclo Escolar 24/7 · Graduaciones y Festivales',
    metrics: [
      { val: '< 6 MIN', lbl: 'Enlace Central' },
      { val: '24/7', lbl: 'Custodia Campus' },
      { val: '100%', lbl: 'Filtro Validado' },
    ],
  },
  bancos: {
    porte: 'Traje Ejecutivo o Uniforme Institucional',
    modalidad: 'Sucursales 24/7 · Remodelaciones · Relevos Express',
    metrics: [
      { val: '< 6 MIN', lbl: 'Apoyo Táctico' },
      { val: '24/7', lbl: 'Exclusas y Bóveda' },
      { val: '100%', lbl: 'Supervisión Aleatoria' },
    ],
  },
  empresas: {
    porte: 'Traje Ejecutivo en Lobby + Uniforme en Accesos',
    modalidad: 'Corporativo 24/7 · Juntas y Visitas · Urgencias',
    metrics: [
      { val: '< 6 MIN', lbl: 'Respuesta Central' },
      { val: '24/7', lbl: 'Recepción y Torres' },
      { val: '100%', lbl: 'Bitácora Digital' },
    ],
  },
  eventos: {
    porte: 'Traje Ejecutivo VIP o Uniforme de Montaje',
    modalidad: 'Proyectos Temporales · Activación con Urgencia',
    metrics: [
      { val: '< 6 MIN', lbl: 'Despliegue Express' },
      { val: '24/7', lbl: 'Montaje a Desmontaje' },
      { val: '100%', lbl: 'Control de Aforo' },
    ],
  },
};

export function IndustriesOverviewPage({
  onOpenContact,
}: IndustriesOverviewPageProps) {
  const dialRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [matrixIdx, setMatrixIdx] = useState(0);

  const { overview, industries } = INDUSTRIES_CATALOG;

  const { scrollYProgress } = useScroll({
    target: dialRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.38,
  });

  const dialRotation = useTransform(smooth, [0, 1], [-18, 128]);
  const capsuleRotate = useTransform(smooth, [0, 0.5, 1], [-2.5, 0, 2.5]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      industries.length - 1,
      Math.max(0, Math.floor(latest * industries.length * 0.999))
    );
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const jumpToSector = (idx: number) => {
    if (!dialRef.current) return;
    const rect = dialRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = dialRef.current.offsetHeight - window.innerHeight;
    const targetY =
      trackTop + ((idx + 0.14) / industries.length) * Math.max(0, scrollable);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const active = industries[activeIdx] ?? industries[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky Orbital Compass Dial & Stadium Capsule Stage (Desktop) */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div ref={dialRef} className="relative hidden h-[340vh] w-full md:block">
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            {/* Orbital Background SVG Arc */}
            <motion.div
              style={{ rotate: dialRotation }}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -right-32 h-[720px] w-[720px] -translate-y-1/2 opacity-25 will-change-transform"
            >
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  stroke="#F7F5E4"
                  strokeOpacity="0.24"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  stroke="#DF3733"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  strokeDasharray="16 8"
                />
                <circle cx="200" cy="14" r="4" fill="#DF3733" />
              </svg>
            </motion.div>

            {/* Top Datum Header */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#F7F5E4]/14 pb-4">
              <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                {overview.eyebrow}
              </span>
              <span className="font-hud text-[11px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                {active.index} / 0{industries.length} · {active.shortTitle}
              </span>
            </div>

            {/* Main Split Stage */}
            <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10 py-6">
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="font-display text-6xl font-extrabold text-[#C22F29]">
                      {active.index}
                    </span>
                    <h1 className="font-display mt-3 text-[clamp(2.4rem,4.2vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                      {active.shortTitle}
                      <span className="text-[#C22F29]">.</span>
                    </h1>
                    <p className="font-display mt-4 text-xl font-medium text-[#F7F5E4]/90">
                      {active.hook}
                    </p>
                    <p className="font-sans-editorial mt-3 max-w-md text-sm leading-relaxed font-light text-[#BFB8AC]">
                      {active.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {active.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full border border-[#F7F5E4]/20 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        to={active.route}
                        data-cursor="EXPLORAR"
                        className="group inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
                      >
                        <span>EXPLORAR SECTOR</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => onOpenContact(active.contactTopic)}
                        data-cursor="COTIZAR"
                        className="rounded-full border border-[#F7F5E4]/28 px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer"
                      >
                        COTIZAR
                      </button>
                      <WhatsAppInlineButton
                        topic={`Industria ${active.shortTitle}`}
                        variant="onDark"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Tilted Stadium Capsule */}
              <div className="col-span-7 flex items-center justify-end">
                <motion.div
                  style={{ rotate: capsuleRotate }}
                  className="relative aspect-[16/9] w-full max-w-[700px] overflow-hidden rounded-full border border-[#F7F5E4]/16 shadow-[0_32px_90px_rgba(0,0,0,0.6)] will-change-transform"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={active.id}
                      src={active.heroImage}
                      alt={active.title}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170204]/60 via-transparent to-transparent" />
                </motion.div>
              </div>
            </div>

            {/* Bottom 5-Sector Interactive Compass Scrubber */}
            <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-5 gap-4 border-t border-[#F7F5E4]/14 pt-4">
              {industries.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSector(idx)}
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
                      {item.index} · {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            {overview.eyebrow}
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold tracking-tight text-[#F7F5E4]">
            {overview.title}
          </h1>
          <p className="font-sans-editorial mt-4 text-sm leading-relaxed text-[#BFB8AC]">
            {overview.subtitle}
          </p>

          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px] border border-[#F7F5E4]/14">
            <img
              src={industries[0]?.heroImage}
              alt={industries[0]?.title || 'Industrias ALERTA'}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={ind.route}
                className="shrink-0 rounded-full border border-[#F7F5E4]/20 bg-[#220609] px-3.5 py-2 font-hud text-[9.5px] tracking-[0.18em] text-[#F7F5E4] uppercase"
              >
                {ind.index} · {ind.shortTitle}
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onOpenContact('Fábricas')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase"
            >
              <span>COTIZAR POR INDUSTRIA</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad por Industria ALERTA"
              variant="onDark"
              className="w-full justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Asymmetric Editorial Staggered Gallery Promenade (Warm Ivory) */}
      <section className="relative bg-[#F7F5E4] py-24 text-[#170204] md:py-36">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#170204]/15 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                CINCO INDUSTRIAS ESPECIALIZADAS
              </span>
              <h2 className="font-display mt-3 max-w-2xl text-3xl leading-[1.04] font-extrabold tracking-tight md:text-5xl">
                {overview.title}
              </h2>
            </div>
            <p className="font-sans-editorial max-w-md text-sm leading-relaxed text-[#4F3F3C] md:text-base">
              {overview.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:items-center">
            {industries.map((industry, idx) => {
              const frameShape =
                PROMENADE_LAYOUTS[idx] ?? 'md:col-span-6 aspect-[16/10] rounded-[36px]';
              return (
                <article key={industry.id} className={frameShape.split(' ')[0]}>
                  <Link
                    to={industry.route}
                    data-cursor={industry.index}
                    className={`group relative block overflow-hidden shadow-[0_24px_60px_-15px_rgba(23,2,4,0.2)] ${frameShape
                      .split(' ')
                      .slice(1)
                      .join(' ')}`}
                  >
                    <img
                      src={industry.secondaryImage}
                      alt={industry.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(23,2,4,0.12) 0%, rgba(23,2,4,0.86) 100%)',
                      }}
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                      <div>
                        <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
                          {industry.index} · {industry.shortTitle}
                        </span>
                        <h3 className="font-display mt-1.5 text-2xl font-bold text-[#F7F5E4] md:text-3xl">
                          {industry.hook}
                        </h3>
                      </div>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Cross-Sector Protocol Matrix (Obsidian #170204) */}
      {(() => {
        const selectedSector = industries[matrixIdx] ?? industries[0];
        const specs =
          SECTOR_MATRIX_SPECS[selectedSector.id] ??
          SECTOR_MATRIX_SPECS.fabricas;
        const leafImage =
          matrixIdx === 0
            ? INDUSTRIES_MEDIA.hubCommand
            : selectedSector.heroImage;

        return (
          <section className="relative bg-[#170204] py-24 text-[#F7F5E4] md:py-32">
            <div className="mx-auto max-w-[1440px] px-6 md:px-14">
              <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#F7F5E4]/15 pb-6 md:flex-row md:items-end">
                <div>
                  <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                    MATRIZ OPERATIVA POR SECTOR
                  </span>
                  <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5E4] md:text-5xl">
                    Compara porte, despliegue y cobertura
                    <span className="text-[#C22F29]">.</span>
                  </h2>
                </div>
                <span className="font-hud text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
                  SELECCIONA UNA INDUSTRIA
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                {/* Left Interactive Typographic Selector */}
                <div className="lg:col-span-6">
                  <div className="flex flex-col divide-y divide-[#F7F5E4]/12 border-y border-[#F7F5E4]/12">
                    {industries.map((ind, idx) => {
                      const isSel = matrixIdx === idx;
                      return (
                        <button
                          key={ind.id}
                          type="button"
                          onMouseEnter={() => setMatrixIdx(idx)}
                          onClick={() => setMatrixIdx(idx)}
                          className="group relative flex items-center justify-between py-4 text-left transition-colors cursor-pointer"
                        >
                          {isSel && (
                            <motion.span
                              layoutId="industry-matrix-beam"
                              transition={{
                                type: 'spring',
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-y-0 left-0 w-1 rounded-full bg-[#DF3733]"
                            />
                          )}
                          <div className="flex items-baseline gap-4 pl-5">
                            <span
                              className={`font-hud text-xs tracking-[0.22em] ${
                                isSel ? 'text-[#DF3733]' : 'text-[#877C74]'
                              }`}
                            >
                              {ind.index}
                            </span>
                            <span
                              className={`font-display text-2xl font-bold transition-colors md:text-3xl ${
                                isSel
                                  ? 'text-[#F7F5E4]'
                                  : 'text-[#BFB8AC]/60 group-hover:text-[#F7F5E4]'
                              }`}
                            >
                              {ind.shortTitle}
                            </span>
                          </div>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-all ${
                              isSel
                                ? 'text-[#DF3733] opacity-100'
                                : 'text-[#877C74] opacity-40'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Porte, Modalidad & Metrics */}
                  <div className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#F7F5E4]/12 bg-[#220609] p-4">
                        <span className="font-hud text-[9.5px] tracking-[0.22em] text-[#DF3733] uppercase">
                          PORTE RECOMENDADO
                        </span>
                        <p className="font-sans-editorial mt-1.5 text-sm font-medium text-[#F7F5E4]">
                          {specs.porte}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#F7F5E4]/12 bg-[#220609] p-4">
                        <span className="font-hud text-[9.5px] tracking-[0.22em] text-[#DF3733] uppercase">
                          MODALIDAD
                        </span>
                        <p className="font-sans-editorial mt-1.5 text-sm font-medium text-[#F7F5E4]">
                          {specs.modalidad}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 border-t border-[#F7F5E4]/14 pt-5">
                      {specs.metrics.map((m) => (
                        <div key={m.lbl}>
                          <p className="font-display text-2xl font-extrabold text-[#F7F5E4] md:text-3xl">
                            {m.val}
                          </p>
                          <p className="font-hud mt-1 text-[9.5px] tracking-[0.18em] text-[#BFB8AC] uppercase">
                            {m.lbl}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Diagonal Leaf-Sculpted Architectural Portal */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-tl-[100px] rounded-tr-[24px] rounded-br-[100px] rounded-bl-[24px] border border-[#F7F5E4]/14 shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selectedSector.id}
                        src={leafImage}
                        alt={selectedSector.title}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170204]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-6 left-7 rounded-full bg-[#170204]/85 border border-[#F7F5E4]/20 px-4 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4] uppercase backdrop-blur-md">
                      {selectedSector.index} · {selectedSector.shortTitle}
                    </span>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
                    <button
                      type="button"
                      onClick={() => onOpenContact(selectedSector.contactTopic)}
                      data-cursor="COTIZAR"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                    >
                      <span>DISEÑAR ESQUEMA PARA MI SECTOR</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <WhatsAppInlineButton
                      topic={`Industria ${selectedSector.shortTitle}`}
                      variant="onDark"
                      className="max-sm:w-full max-sm:justify-center"
                    />

                    <Link
                      to={selectedSector.route}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                    >
                      <span>VER PÁGINA DE {selectedSector.shortTitle} →</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      <InfiniteReviewsMarquee focus="all" />
    </div>
  );
}
