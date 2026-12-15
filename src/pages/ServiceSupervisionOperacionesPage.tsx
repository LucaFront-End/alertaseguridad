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
import { SERVICES_MEDIA } from '../data/servicesData';
import { SERVICE_EDITORIAL_PROFILES } from '../data/serviceEditorialData';
import { ServiceEditorialAndFaq } from '../components/services/ServiceEditorialAndFaq';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';

interface ServiceSupervisionOperacionesPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const TELEMETRY_CHECKPOINTS = [
  {
    index: '01',
    title: 'Visitas Aleatorias',
    thesis: 'Rondas programadas y sorpresivas para evitar relajación en turno.',
    imageUrl: SERVICES_MEDIA.roadCheck,
  },
  {
    index: '02',
    title: 'Puntualidad y Actitud',
    thesis: 'Verificamos porte, consignas activas y respuesta en punto de guardia.',
    imageUrl: SERVICES_MEDIA.eventSupervision,
  },
  {
    index: '03',
    title: 'Reportes en Tiempo Real',
    thesis: 'Evidencia inmediata de cumplimiento para asegurar el estándar prometido.',
    imageUrl: SERVICES_MEDIA.fieldProtection,
  },
];

const COVERAGE_MODES = {
  propios: {
    label: 'GUARDIAS PROPIOS',
    headline: 'Elevamos la disciplina de tu equipo interno.',
    thesis:
      'Auditamos turnos, bitácoras y cumplimiento operativo sin fricción administrativa.',
    imageUrl: SERVICES_MEDIA.roadCheck,
  },
  externos: {
    label: 'GUARDIAS EXTERNOS',
    headline: 'Validamos que recibas el servicio que pagas.',
    thesis:
      'Supervisión independiente en campo para detectar ausencias, relevos fallidos o descuidos.',
    imageUrl: SERVICES_MEDIA.eventSupervision,
  },
};

export function ServiceSupervisionOperacionesPage({
  onOpenContact,
  onOpenBrochure,
}: ServiceSupervisionOperacionesPageProps) {
  const counterRef = useRef<HTMLElement>(null);
  const waveRef = useRef<HTMLElement>(null);
  const [cpIdx, setCpIdx] = useState(0);
  const [coverage, setCoverage] = useState<'propios' | 'externos'>('propios');
  const serviceExcerpt =
    SERVICE_EDITORIAL_PROFILES['supervision-operaciones'].excerpt;

  // Act 1: Opposing Counter-Scroll Filmstrips
  const { scrollYProgress: counterProgress } = useScroll({
    target: counterRef,
    offset: ['start start', 'end end'],
  });
  const counterSmooth = useSpring(counterProgress, {
    stiffness: 110,
    damping: 26,
  });

  const leftColY = useTransform(counterSmooth, [0, 1], ['10vh', '-26vh']);
  const rightColY = useTransform(counterSmooth, [0, 1], ['-30vh', '12vh']);

  // Act 2: Live Sinusoidal Telemetry Wave
  const { scrollYProgress: waveProgress } = useScroll({
    target: waveRef,
    offset: ['start start', 'end end'],
  });
  const waveSmooth = useSpring(waveProgress, { stiffness: 115, damping: 25 });
  const waveDraw = useTransform(waveSmooth, [0, 0.95], [0.08, 1]);

  useMotionValueEvent(waveProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== cpIdx) setCpIdx(idx);
  });

  const activeCp = TELEMETRY_CHECKPOINTS[cpIdx] ?? TELEMETRY_CHECKPOINTS[0];
  const activeCov = COVERAGE_MODES[coverage];

  return (
    <div className="w-full">
      {/* ACT 1: Opposing Counter-Scroll Filmstrips Sticky Hero */}
      <section
        ref={counterRef}
        className="relative h-[250vh] w-full bg-[#170204] text-[#F7F5E4] max-lg:h-auto"
      >
        <div className="sticky top-0 h-dvh w-full overflow-hidden px-6 pt-24 pb-8 md:px-14 max-lg:relative max-lg:h-auto max-lg:pt-28 max-lg:pb-16">
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 max-lg:h-auto max-lg:gap-8">
            {/* Left Column Gliding UPWARD */}
            <motion.div
              style={{ y: leftColY }}
              className="will-change-transform lg:col-span-6 max-lg:!transform-none"
            >
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                SERVICIO 04 · SUPERVISIÓN EN OPERACIONES
              </span>
              <h1 className="font-display mt-4 text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[0.96] font-extrabold tracking-[-0.03em]">
                Control total, sin distracciones
                <span className="text-[#C22F29]">.</span>
              </h1>
              <p className="font-sans-editorial mt-5 max-w-md text-base leading-relaxed font-light text-[#BFB8AC]">
                {serviceExcerpt}
              </p>

              {/* Mobile Compact Dual Photos & CTAs */}
              <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
                <div className="overflow-hidden rounded-[22px] border border-[#F7F5E4]/12">
                  <img
                    src={SERVICES_MEDIA.roadCheck}
                    alt="Supervisión en ruta"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[22px] border border-[#F7F5E4]/12">
                  <img
                    src={SERVICES_MEDIA.fieldProtection}
                    alt="Auditoría en campo"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              {/* Timestamp Log Pills */}
              <div className="mt-10 space-y-3 border-t border-[#4F3F3C]/45 pt-6 max-lg:mt-6 max-lg:pt-5">
                {[
                  { time: '02:15 HRS', msg: 'Visita sorpresa en caseta norte' },
                  { time: '11:30 HRS', msg: 'Auditoría de consignas y bitácora' },
                  { time: '21:00 HRS', msg: 'Verificación de relevo nocturno' },
                ].map((log) => (
                  <div
                    key={log.time}
                    className="flex items-center gap-4 font-hud text-[11px] tracking-[0.2em] max-sm:gap-2.5 max-sm:text-[10px] max-sm:tracking-[0.14em]"
                  >
                    <span className="shrink-0 rounded-full bg-[#220609] px-3 py-1 text-[#DF3733]">
                      {log.time}
                    </span>
                    <span className="text-[#F7F5E4]/85 uppercase">{log.msg}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column of Curved Photos Gliding DOWNWARD */}
            <motion.div
              style={{ y: rightColY }}
              className="hidden space-y-6 will-change-transform lg:col-span-6 lg:block"
            >
              {[
                SERVICES_MEDIA.roadCheck,
                SERVICES_MEDIA.eventSupervision,
                SERVICES_MEDIA.fieldProtection,
              ].map((imgUrl, idx) => (
                <div
                  key={imgUrl}
                  className="overflow-hidden rounded-[36px] shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
                >
                  <img
                    src={imgUrl}
                    alt={`Supervisión operativa ${idx + 1}`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ACT 2: Live Sinusoidal Telemetry Wave Sticky Track */}
      <section
        ref={waveRef}
        className="relative h-[270vh] w-full bg-[#F7F5E4] text-[#170204]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              PULSO OPERATIVO 24/7
            </span>
            <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74]">
              {activeCp.index} / 03
            </span>
          </div>

          <div className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center">
            {/* SVG Sinusoidal Telemetry Wave */}
            <div className="pointer-events-none relative mb-6 w-full max-md:mb-2">
              <svg viewBox="0 0 1200 130" className="h-24 w-full max-md:h-12" fill="none">
                <path
                  d="M 0 65 Q 150 10, 300 65 T 600 65 T 900 65 T 1200 65"
                  stroke="#170204"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
                <motion.path
                  d="M 0 65 Q 150 10, 300 65 T 600 65 T 900 65 T 1200 65"
                  stroke="#C22F29"
                  strokeWidth="2.5"
                  style={{ pathLength: waveDraw }}
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 max-lg:gap-4">
              <div className="lg:col-span-5">
                <span className="font-display text-5xl font-extrabold text-[#C22F29] max-md:text-3xl">
                  {activeCp.index}
                </span>
                <motion.h2
                  key={activeCp.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-tight md:text-5xl max-md:mt-1.5 max-md:text-2xl"
                >
                  {activeCp.title}
                  <span className="text-[#C22F29]">.</span>
                </motion.h2>
                <p className="font-sans-editorial mt-4 text-base text-[#4F3F3C] md:text-lg max-md:mt-2 max-md:text-sm">
                  {activeCp.thesis}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[40vh] w-full overflow-hidden rounded-[44px] shadow-[0_30px_70px_-15px_rgba(23,2,4,0.2)] md:h-[46vh] max-md:h-[26vh] max-md:rounded-[26px]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeCp.index}
                      src={activeCp.imageUrl}
                      alt={activeCp.title}
                      initial={{ opacity: 0, scale: 1.06 }}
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

          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-3 gap-4 border-t border-[#170204]/15 pt-4 max-md:gap-2 max-md:pt-2.5">
            {TELEMETRY_CHECKPOINTS.map((cp, idx) => (
              <div key={cp.index} className="flex flex-col gap-1.5">
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#170204]/15">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx <= cpIdx ? 'w-full bg-[#C22F29]' : 'w-0'
                    }`}
                  />
                </div>
                <span
                  className={`font-hud text-[10px] tracking-[0.2em] uppercase max-md:text-[8.5px] max-md:tracking-[0.12em] max-md:truncate ${
                    idx === cpIdx ? 'text-[#170204]' : 'text-[#877C74]'
                  }`}
                >
                  {cp.index} · {cp.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Coverage Toggle (Guardias Propios vs Externos) */}
      <section className="bg-[#170204] py-24 text-[#F7F5E4] md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-14">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#4F3F3C]/45 pb-8">
            <div>
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                ALCANCE DEL SERVICIO
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold md:text-5xl">
                Supervisamos tu operación activa
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#4F3F3C] p-1">
              {(['propios', 'externos'] as const).map((key) => {
                const isSelected = coverage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCoverage(key)}
                    className={`rounded-full px-5 py-2.5 font-hud text-[10px] font-medium tracking-[0.22em] uppercase transition-colors ${
                      isSelected
                        ? 'bg-[#C22F29] text-[#F7F5E4]'
                        : 'text-[#BFB8AC] hover:text-[#F7F5E4]'
                    }`}
                  >
                    {COVERAGE_MODES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={coverage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[36px] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <img
                    src={activeCov.imageUrl}
                    alt={activeCov.label}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl leading-[1.08] font-bold md:text-4xl">
                  {activeCov.headline}
                </h3>
                <p className="font-sans-editorial mt-5 text-base leading-relaxed font-light text-[#BFB8AC] md:text-lg">
                  {activeCov.thesis}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Comercial')}
                    data-cursor="COTIZAR"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>SOLICITAR SUPERVISIÓN</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <WhatsAppInlineButton
                    topic="Supervisión de Personal en Operaciones"
                    variant="onDark"
                  />

                  <Link
                    to="/servicios"
                    data-cursor="CATÁLOGO"
                    className="inline-flex items-center gap-2 rounded-full border border-[#4F3F3C] px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733]"
                  >
                    <span>← VER TODOS LOS SERVICIOS</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ServiceEditorialAndFaq
        serviceKey="supervision-operaciones"
        onOpenContact={onOpenContact}
        onOpenBrochure={onOpenBrochure}
      />

      <InfiniteReviewsMarquee focus="supervision" />
    </div>
  );
}
