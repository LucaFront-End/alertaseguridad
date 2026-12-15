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

interface ServiceRevisionPersonalPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const VETTING_RINGS = [
  {
    index: '01',
    title: 'Historial Verificado',
    thesis: 'Antecedentes, trayectoria laboral y validación documental sin huecos.',
    imageUrl: SERVICES_MEDIA.officerScreening,
  },
  {
    index: '02',
    title: 'Comportamiento',
    thesis: 'Evaluación de criterio, reacción bajo presión y confiabilidad.',
    imageUrl: SERVICES_MEDIA.metalDetectorCheck,
  },
  {
    index: '03',
    title: 'Cumplimiento',
    thesis: 'Adherencia real a políticas internas y estándares de seguridad.',
    imageUrl: SERVICES_MEDIA.trainingSeminar,
  },
];

const DUAL_MODES = {
  reclutamiento: {
    label: 'RECLUTAMIENTO',
    headline: 'Filtra antes de integrar.',
    points: [
      'Validación previa al ingreso operativo o administrativo.',
      'Reducción directa de rotación y riesgos internos.',
      'Reportes accionables para toma de decisión rápida.',
    ],
    imageUrl: SERVICES_MEDIA.trainingSeminar,
  },
  control: {
    label: 'CONTROL INTERNO',
    headline: 'Audita la primera línea.',
    points: [
      'Revisiones periódicas de confiabilidad y desempeño.',
      'Detección temprana de desviaciones o conflictos.',
      'Fortalecimiento continuo del equipo humano activo.',
    ],
    imageUrl: SERVICES_MEDIA.metalDetectorCheck,
  },
};

export function ServiceRevisionPersonalPage({
  onOpenContact,
  onOpenBrochure,
}: ServiceRevisionPersonalPageProps) {
  const focusRef = useRef<HTMLElement>(null);
  const sealRef = useRef<HTMLElement>(null);
  const [ringIdx, setRingIdx] = useState(0);
  const [mode, setMode] = useState<'reclutamiento' | 'control'>('reclutamiento');
  const serviceExcerpt =
    SERVICE_EDITORIAL_PROFILES['revision-personal'].excerpt;

  // Act 1: Optical Depth-of-Field Focus Sticky Hero
  const { scrollYProgress: focusProgress } = useScroll({
    target: focusRef,
    offset: ['start start', 'end end'],
  });
  const focusSmooth = useSpring(focusProgress, { stiffness: 110, damping: 26 });

  const sideOpacity = useTransform(focusSmooth, [0, 0.75], [0.32, 0.92]);
  const leftY = useTransform(focusSmooth, [0, 0.85], [30, -28]);
  const rightY = useTransform(focusSmooth, [0, 0.85], [-20, 28]);
  const centerScale = useTransform(focusSmooth, [0, 0.85], [0.94, 1.04]);

  // Act 2: Concentric Verification Seal
  const { scrollYProgress: sealProgress } = useScroll({
    target: sealRef,
    offset: ['start start', 'end end'],
  });
  const sealSmooth = useSpring(sealProgress, { stiffness: 110, damping: 26 });
  const ringDraw1 = useTransform(sealSmooth, [0, 0.35], [0.15, 1]);
  const ringDraw2 = useTransform(sealSmooth, [0.3, 0.68], [0.1, 1]);
  const ringDraw3 = useTransform(sealSmooth, [0.62, 0.96], [0.1, 1]);

  useMotionValueEvent(sealProgress, 'change', (latest) => {
    if (latest < 0.36) {
      if (ringIdx !== 0) setRingIdx(0);
    } else if (latest < 0.7) {
      if (ringIdx !== 1) setRingIdx(1);
    } else {
      if (ringIdx !== 2) setRingIdx(2);
    }
  });

  const activeRing = VETTING_RINGS[ringIdx] ?? VETTING_RINGS[0];
  const activeMode = DUAL_MODES[mode];

  return (
    <div className="w-full">
      {/* ACT 1: Optical Depth-of-Field Sticky Hero */}
      <section
        ref={focusRef}
        className="relative h-[220vh] w-full bg-[#170204] text-[#F7F5E4]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase max-md:text-[9px] max-md:tracking-[0.16em]">
              SERVICIO 03 · REVISIÓN DE PERSONAL
            </span>
            <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase max-md:hidden">
              FILTRO HUMANO DE PRECISIÓN
            </span>
          </div>

          {/* 3 Tall Stadium Capsules + Monumental Overlaid Headline */}
          <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center max-md:flex-col max-md:justify-center max-md:gap-4">
            <div className="grid w-full max-w-4xl grid-cols-3 items-center gap-4 md:gap-8 max-md:max-w-[300px] max-md:gap-2.5">
              <motion.div
                style={{ opacity: sideOpacity, y: leftY }}
                className="aspect-[3/4] overflow-hidden rounded-full bg-[#220609] shadow-2xl"
              >
                <img
                  src={SERVICES_MEDIA.metalDetectorCheck}
                  alt="Control de acceso y revisión"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>

              <motion.div
                style={{ scale: centerScale }}
                className="aspect-[3/4] overflow-hidden rounded-full bg-[#220609] ring-2 ring-[#C22F29]/70 shadow-[0_30px_90px_rgba(194,47,41,0.28)]"
              >
                <img
                  src={SERVICES_MEDIA.officerScreening}
                  alt="Personal evaluado y certificado"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>

              <motion.div
                style={{ opacity: sideOpacity, y: rightY }}
                className="aspect-[3/4] overflow-hidden rounded-full bg-[#220609] shadow-2xl"
              >
                <img
                  src={SERVICES_MEDIA.trainingSeminar}
                  alt="Validación y capacitación"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 text-center max-md:static">
              <h1 className="font-display mx-auto max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)] max-md:text-[clamp(1.95rem,8.5vw,2.6rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#F7F5E4] drop-shadow-[0_12px_36px_rgba(23,2,4,0.9)]">
                El equipo correcto, desde el inicio
                <span className="text-[#C22F29]">.</span>
              </h1>
              <p className="font-sans-editorial mx-auto mt-3 max-w-2xl rounded-2xl bg-[#170204]/75 px-5 py-2 text-xs leading-relaxed text-[#F7F5E4]/90 backdrop-blur-md md:rounded-full md:text-sm max-md:px-4 max-md:py-2.5 max-md:text-[12px] max-md:leading-snug">
                {serviceExcerpt}
              </p>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#4F3F3C]/45 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase max-md:pt-2.5 max-md:text-[9px] max-md:tracking-[0.14em]">
            <span>CONFIABILIDAD HUMANA EN PRIMERA LÍNEA</span>
            <span className="max-sm:hidden">DESLIZA PARA VERIFICAR</span>
          </div>
        </div>
      </section>

      {/* ACT 2: Concentric Verification Seal & Vertical Showcase */}
      <section
        ref={sealRef}
        className="relative h-[290vh] w-full bg-[#F7F5E4] text-[#170204]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              TRES ANILLOS DE VALIDACIÓN
            </span>
            <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74]">
              {activeRing.index} / 03
            </span>
          </div>

          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 max-lg:gap-4 max-lg:content-center">
            {/* Left: Animated Concentric Verification Seal */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-start">
              <div className="relative flex h-64 w-64 items-center justify-center md:h-80 md:w-80 max-md:h-32 max-md:w-32">
                <svg viewBox="0 0 320 320" className="h-full w-full" fill="none">
                  <circle
                    cx="160"
                    cy="160"
                    r="146"
                    stroke="#170204"
                    strokeOpacity="0.12"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="160"
                    cy="160"
                    r="146"
                    stroke="#C22F29"
                    strokeWidth="2.5"
                    style={{ pathLength: ringDraw3 }}
                    transform="rotate(-90 160 160)"
                  />

                  <circle
                    cx="160"
                    cy="160"
                    r="106"
                    stroke="#170204"
                    strokeOpacity="0.12"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="160"
                    cy="160"
                    r="106"
                    stroke="#C22F29"
                    strokeWidth="2.5"
                    style={{ pathLength: ringDraw2 }}
                    transform="rotate(-90 160 160)"
                  />

                  <circle
                    cx="160"
                    cy="160"
                    r="66"
                    stroke="#170204"
                    strokeOpacity="0.12"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="160"
                    cy="160"
                    r="66"
                    stroke="#170204"
                    strokeWidth="3"
                    style={{ pathLength: ringDraw1 }}
                    transform="rotate(-90 160 160)"
                  />
                </svg>

                <div className="absolute text-center">
                  <span className="font-display text-3xl font-extrabold text-[#C22F29]">
                    {activeRing.index}
                  </span>
                </div>
              </div>

              <div className="mt-6 max-w-md text-center lg:text-left max-md:mt-3">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#170204] md:text-4xl max-md:text-2xl">
                  {activeRing.title}
                  <span className="text-[#C22F29]">.</span>
                </h2>
                <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C] md:text-base max-md:mt-1.5 max-md:text-xs">
                  {activeRing.thesis}
                </p>
              </div>
            </div>

            {/* Right: Sculpted Arch Image Drum */}
            <div className="flex justify-center lg:col-span-6">
              <div className="relative h-[44vh] w-full max-w-md overflow-hidden rounded-t-full rounded-b-[36px] shadow-[0_30px_70px_-15px_rgba(23,2,4,0.2)] md:h-[56vh] max-md:h-[27vh] max-md:max-w-[260px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeRing.index}
                    src={activeRing.imageUrl}
                    alt={activeRing.title}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Dual-Mode Switcher (Reclutamiento vs Control Interno) */}
      <section className="bg-[#170204] py-24 text-[#F7F5E4] md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-14">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#4F3F3C]/45 pb-8">
            <div>
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                MOMENTOS DE APLICACIÓN
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold md:text-5xl">
                Blindaje en dos frentes
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#4F3F3C] p-1">
              {(['reclutamiento', 'control'] as const).map((key) => {
                const isSelected = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`rounded-full px-5 py-2.5 font-hud text-[10px] font-medium tracking-[0.22em] uppercase transition-colors ${
                      isSelected
                        ? 'bg-[#C22F29] text-[#F7F5E4]'
                        : 'text-[#BFB8AC] hover:text-[#F7F5E4]'
                    }`}
                  >
                    {DUAL_MODES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl font-bold md:text-4xl">
                  {activeMode.headline}
                </h3>
                <ul className="mt-8 divide-y divide-[#4F3F3C]/45 border-y border-[#4F3F3C]/45">
                  {activeMode.points.map((pt, i) => (
                    <li key={pt} className="flex items-baseline gap-4 py-5">
                      <span className="font-hud text-xs text-[#DF3733]">
                        0{i + 1}
                      </span>
                      <span className="font-sans-editorial text-base font-light text-[#F7F5E4]/90">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Empresarial')}
                    data-cursor="COTIZAR"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>EVALUAR A MI EQUIPO</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <WhatsAppInlineButton
                    topic="Revisión de Personal"
                    variant="onDark"
                  />

                  <Link
                    to="/servicios/supervision-en-operaciones"
                    data-cursor="SIGUIENTE"
                    className="inline-flex items-center gap-2 rounded-full border border-[#4F3F3C] px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733]"
                  >
                    <span>04 · SUPERVISIÓN ACTIVA →</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[36px] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <img
                    src={activeMode.imageUrl}
                    alt={activeMode.label}
                    className="aspect-[16/11] w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ServiceEditorialAndFaq
        serviceKey="revision-personal"
        onOpenContact={onOpenContact}
        onOpenBrochure={onOpenBrochure}
      />

      <InfiniteReviewsMarquee focus="personal" />
    </div>
  );
}
