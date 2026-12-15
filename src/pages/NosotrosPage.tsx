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
import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { HOME_DATA } from '../data/homeData';
import { INDUSTRIES_MEDIA } from '../data/industriesData';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';

interface NosotrosPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const IDENTITY_PILLARS = [
  {
    code: '01 · REPSE VIGENTE',
    title: 'Operación 100% formal y deducible',
    thesis:
      'Registro REPSE ante la STPS vigente, alta al 100% ante el IMSS y permisos estatales actualizados para blindar legalmente a tu empresa.',
  },
  {
    code: '02 · PORTE ADAPTADO',
    title: 'Uniforme Táctico o Traje Ejecutivo',
    thesis:
      'Asignamos el porte exacto que tu inmueble proyecta: uniforme operativo para plantas y casetas o traje sastre para lobbies, bancos y eventos.',
  },
  {
    code: '03 · FLEXIBILIDAD REAL',
    title: 'Cobertura 24/7, Temporal y Urgencias',
    thesis:
      'Desde contratos permanentes los 365 días del año hasta cuadrillas temporales por obra o temporada y relevos prioritarios en el día.',
  },
  {
    code: '04 · COBERTURA REGIONAL',
    title: 'Monterrey, Pesquería y Allende',
    thesis:
      'Despliegue coordinado desde nuestra Base Central en toda el Área Metropolitana, corredor industrial de Pesquería y Carretera Nacional hasta Allende.',
  },
];

const TIMELINE_MILESTONES = [
  {
    year: '2000',
    badge: 'HITO FUNDACIONAL · MONTERREY',
    title: 'Fundada en Monterrey, N.L.',
    description:
      'Iniciamos operaciones protegiendo empresas y patrimonio en Monterrey con personal capacitado, supervisión constante y compromiso absoluto con la excelencia.',
    image: '/images/services/service-guardia-intramuros.jpg',
  },
  {
    year: '2001',
    badge: 'CERTIFICACIÓN INSTITUCIONAL',
    title: 'Certificado por Instituto de Migración',
    description:
      'Acreditación oficial en protocolos de verificación documental, control de identidad y cumplimiento normativo en operaciones de resguardo.',
    image: '/images/reviews/review-validacion-talento.jpg',
  },
  {
    year: '2002',
    badge: 'ESPECIALIZACIÓN INDUSTRIAL',
    title: 'Certificado en Materiales Peligrosos',
    description:
      'Certificación técnica para control de accesos, prevención de riesgos y custodia especializada en plantas e instalaciones con materiales críticos.',
    image: '/images/industries/industry-fabricas-gate.jpg',
  },
  {
    year: '2011',
    badge: 'PREMIO & DISTINCIÓN OPERATIVA',
    title: 'Certificado en Supervisión de Operativos de Seguridad',
    description:
      'Distinción otorgada a empresas que destacan por la calidad, seguimiento y control operativo en servicios de seguridad privada.',
    image: '/images/services/service-supervision-campo.jpg',
  },
  {
    year: '2018',
    badge: 'RECONOCIMIENTO NACIONAL',
    title: 'Certificado en Gestión de Crisis y Emergencias',
    description:
      'Reconocimiento otorgado a organizaciones que destacan en protocolos, reacción efectiva y liderazgo durante situaciones críticas en México.',
    image: '/images/services/service-analisis-riesgos.jpg',
  },
  {
    year: '2019',
    badge: 'RECONOCIMIENTO TÁCTICO',
    title: 'Reconocimiento en Protocolo de Tirador Activo',
    description:
      'Reconocimiento otorgado a instituciones que destacan por su preparación, respuesta táctica y protocolos eficaces ante situaciones de tirador activo.',
    image: '/images/industries/industry-empresas-lobby.jpg',
  },
  {
    year: '+25 AÑOS',
    badge: 'ACTUALIDAD · REPSE & PERMISO DCSESSPNL/798-26/I',
    title: 'Más de 25 años protegiendo Nuevo León',
    description:
      'Operación formal 24/7 con uniforme táctico o traje ejecutivo, proyectos temporales y cobertura inmediata en Monterrey, Área Metropolitana, Pesquería y Allende.',
    image: '/images/industries/industry-hub-command.jpg',
  },
] as const;

export function NosotrosPage({
  onOpenContact,
  onOpenBrochure,
}: NosotrosPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const imgScale = useTransform(smooth, [0, 0.85], [1.12, 1]);
  const archRadius = useTransform(smooth, [0, 0.8], [180, 36]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start start', 'end end'],
  });
  const timelineSmooth = useSpring(timelineProgress, {
    stiffness: 110,
    damping: 26,
  });

  useMotionValueEvent(timelineProgress, 'change', (latest) => {
    const idx = Math.min(
      TIMELINE_MILESTONES.length - 1,
      Math.max(0, Math.floor(latest * TIMELINE_MILESTONES.length))
    );
    setActiveMilestoneIdx((prev) => (prev === idx ? prev : idx));
  });

  const jumpToMilestone = (idx: number) => {
    setActiveMilestoneIdx(idx);
    const track = timelineRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetY =
      trackTop + ((idx + 0.14) / TIMELINE_MILESTONES.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeMilestone =
    TIMELINE_MILESTONES[activeMilestoneIdx] ?? TIMELINE_MILESTONES[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky +25 Years Trajectory Opening */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div ref={heroRef} className="relative hidden h-[210vh] w-full md:block">
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#F7F5E4]/14 pb-4">
              <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                NOSOTROS · {HOME_DATA.brand.yearsCount}+ AÑOS DE TRAYECTORIA
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                REGISTRO REPSE VIGENTE · MONTERREY, N.L.
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-12">
              <div className="col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#DF3733]/50 bg-[#220609] px-4 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#DF3733] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>SOLUCIONES CONFIABLES DESDE MONTERREY</span>
                </span>
                <h1 className="font-display mt-5 text-[clamp(2.5rem,4.8vw,4.6rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                  Disciplina humana respaldada por supervisión real
                  <span className="text-[#C22F29]">.</span>
                </h1>
                <p className="font-sans-editorial mt-5 max-w-xl text-base leading-relaxed font-light text-[#BFB8AC] md:text-lg">
                  Más de dos décadas protegiendo plantas industriales, colegios, bancos, sedes corporativas y eventos de alto perfil en Nuevo León.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Empresas')}
                    data-cursor="COTIZAR"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>COTIZAR COBERTURA</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <WhatsAppInlineButton
                    topic="Información Corporativa ALERTA"
                    variant="onDark"
                  />
                  {onOpenBrochure && (
                    <button
                      type="button"
                      onClick={onOpenBrochure}
                      className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-5 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>BROCHURE</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="col-span-6 flex justify-end">
                <motion.div
                  style={{ borderRadius: archRadius }}
                  className="relative aspect-[16/11] w-full max-w-[660px] overflow-hidden border border-[#F7F5E4]/16 shadow-[0_32px_90px_rgba(0,0,0,0.6)]"
                >
                  <motion.img
                    src={INDUSTRIES_MEDIA.hubCommand}
                    alt="Central de coordinación y supervisión ALERTA Seguridad"
                    style={{ scale: imgScale }}
                    className="h-full w-full object-cover will-change-transform"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            NOSOTROS · +25 AÑOS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Disciplina humana respaldada por supervisión real
            <span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-4 text-sm text-[#BFB8AC]">
            Contamos con registro REPSE vigente, uniforme táctico o traje ejecutivo, proyectos temporales, urgencias y operación 24/7 en todo Nuevo León.
          </p>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px]">
            <img
              src={INDUSTRIES_MEDIA.hubCommand}
              alt="ALERTA Seguridad Privada"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3 max-sm:grid max-sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenContact('Empresas')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase max-sm:col-span-2"
            >
              <span>COTIZAR COBERTURA</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Nosotros — ALERTA Seguridad"
              variant="onDark"
              className="max-sm:w-full max-sm:justify-center max-sm:!px-3"
            />
            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5E4]/25 px-5 py-3 font-hud text-[11px] tracking-[0.18em] text-[#F7F5E4] uppercase max-sm:w-full max-sm:px-3 max-sm:text-[10px]"
              >
                <Download className="h-3.5 w-3.5 text-[#DF3733]" />
                <span>BROCHURE</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ACT 2: Four Pillars & Coverage Footprint (Warm Ivory) */}
      <section className="bg-[#F7F5E4] px-6 py-24 text-[#170204] md:px-14 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#170204]/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                NUESTRO ESTÁNDAR OPERATIVO
              </span>
              <h2 className="font-display mt-3 max-w-2xl text-3xl leading-[1.04] font-extrabold md:text-5xl">
                Certeza jurídica, selección humana y presencia continua
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>

            <Link
              to="/bolsa-de-trabajo"
              className="inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
            >
              <span>ÚNETE AL EQUIPO · BOLSA DE TRABAJO</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {IDENTITY_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="rounded-[32px] border border-[#170204]/12 bg-white/75 p-8 shadow-[0_18px_45px_-15px_rgba(23,2,4,0.08)] max-md:rounded-[26px] max-md:p-6"
              >
                <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
                  {pillar.code}
                </span>
                <h3 className="font-display mt-3 text-2xl font-extrabold text-[#170204]">
                  {pillar.title}
                </h3>
                <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C] md:text-base">
                  {pillar.thesis}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Nuestra Línea de Tiempo — Chronological Legacy */}
      <section
        id="linea-de-tiempo"
        className="relative bg-[#170204] text-[#F7F5E4]"
      >
        {/* Desktop Sticky Chronological Stage */}
        <div
          ref={timelineRef}
          className="relative hidden h-[420vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-9 lg:px-14">
            {/* Top Header Bar */}
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 border-b border-[#F7F5E4]/14 pb-4">
              <div className="flex items-center gap-4">
                <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                  NUESTRA LÍNEA DE TIEMPO · DESDE 2000
                </span>
              </div>
              <span className="font-hud text-[10.5px] tracking-[0.22em] text-[#BFB8AC] uppercase">
                HITO 0{activeMilestoneIdx + 1} / 0{TIMELINE_MILESTONES.length} ·{' '}
                {activeMilestone.year}
              </span>
            </div>

            {/* Center 12-Col Sculptural Showcase */}
            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10 py-4">
              <div className="col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.year}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#DF3733]/45 bg-[#220609] px-3.5 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                      {activeMilestone.badge}
                    </span>

                    <div className="font-display mt-4 text-[clamp(4rem,7vw,6.8rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-[#F7F5E4]">
                      {activeMilestone.year}
                      <span className="text-[#C22F29]">.</span>
                    </div>

                    <h3 className="font-display mt-4 max-w-xl text-2xl leading-[1.08] font-extrabold tracking-tight text-[#F7F5E4] lg:text-4xl">
                      {activeMilestone.title}
                    </h3>

                    <p className="font-sans-editorial mt-3 max-w-xl text-sm leading-relaxed text-[#BFB8AC] lg:text-base">
                      {activeMilestone.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="col-span-6 flex justify-end">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.image}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[16/10] max-h-[42vh] w-full max-w-[560px] overflow-hidden rounded-t-[140px] rounded-b-[32px] border border-[#F7F5E4]/16 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                  >
                    <img
                      src={activeMilestone.image}
                      alt={activeMilestone.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170204]/90 via-[#170204]/15 to-transparent" />
                    <p className="pointer-events-none absolute inset-x-6 bottom-5 font-sans-editorial text-xs leading-relaxed text-[#F7F5E4]/85">
                      Al asegurar hitos, nuestra línea de tiempo refleja un legado de excelencia inquebrantable en protección.
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Interactive Chronological Ruler */}
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#4F3F3C]/55">
                <motion.div
                  style={{ scaleX: timelineSmooth }}
                  className="h-full w-full origin-left bg-[#DF3733]"
                />
              </div>

              <div className="mt-4 grid grid-cols-7 gap-3">
                {TIMELINE_MILESTONES.map((item, idx) => {
                  const isCurrent = idx === activeMilestoneIdx;
                  const isPast = idx <= activeMilestoneIdx;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => jumpToMilestone(idx)}
                      className="group flex flex-col items-start gap-1.5 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'bg-[#DF3733] ring-4 ring-[#DF3733]/25'
                              : isPast
                                ? 'bg-[#C22F29]'
                                : 'bg-[#4F3F3C] group-hover:bg-[#BFB8AC]'
                          }`}
                        />
                        <span
                          className={`font-hud text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                            isCurrent
                              ? 'text-[#F7F5E4]'
                              : isPast
                                ? 'text-[#BFB8AC]'
                                : 'text-[#877C74] group-hover:text-[#F7F5E4]'
                          }`}
                        >
                          {item.year}
                        </span>
                      </span>
                      <span
                        className={`line-clamp-1 font-sans-editorial text-[11px] transition-colors ${
                          isCurrent
                            ? 'text-[#BFB8AC]'
                            : 'text-[#877C74]/80 group-hover:text-[#BFB8AC]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Chronological Timeline */}
        <div className="px-6 py-20 md:hidden">
          <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
            NUESTRA LÍNEA DE TIEMPO · DESDE 2000
          </span>
          <h2 className="font-display mt-3 text-3xl leading-[1.02] font-extrabold tracking-tight text-[#F7F5E4]">
            Nuestra línea de tiempo<span className="text-[#C22F29]">.</span>
          </h2>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
            Al asegurar hitos, nuestra línea de tiempo refleja un legado de excelencia inquebrantable en protección.
          </p>

          <div className="relative mt-10 ml-2 space-y-10 border-l border-[#DF3733]/35 pl-6">
            {TIMELINE_MILESTONES.map((item) => (
              <article key={item.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[30.5px] h-3 w-3 rounded-full bg-[#DF3733] ring-4 ring-[#170204]"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-3xl leading-none font-extrabold tracking-tight text-[#F7F5E4]">
                    {item.year}
                    <span className="text-[#C22F29]">.</span>
                  </span>
                  <span className="rounded-full border border-[#DF3733]/40 bg-[#220609] px-2.5 py-1 font-hud text-[8.5px] tracking-[0.16em] text-[#DF3733] uppercase">
                    {item.badge}
                  </span>
                </div>

                <div className="mt-3.5 aspect-[16/9] overflow-hidden rounded-[22px] border border-[#F7F5E4]/14">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="font-display mt-3.5 text-xl leading-snug font-bold text-[#F7F5E4]">
                  {item.title}
                </h3>
                <p className="font-sans-editorial mt-1.5 text-sm leading-relaxed text-[#BFB8AC]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InfiniteReviewsMarquee focus="all" />
    </div>
  );
}
