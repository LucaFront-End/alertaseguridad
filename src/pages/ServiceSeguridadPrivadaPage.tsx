import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_MEDIA } from '../data/servicesData';
import { SERVICE_EDITORIAL_PROFILES } from '../data/serviceEditorialData';
import { ServiceEditorialAndFaq } from '../components/services/ServiceEditorialAndFaq';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';

interface ServiceSeguridadPrivadaPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const ENVIRONMENTS = [
  {
    index: '01',
    title: 'Comercios',
    subtitle: 'Prevención discreta contra mermas.',
    tags: ['Piso de Venta', 'Control de Acceso', 'Disuasión'],
    imageUrl: SERVICES_MEDIA.commercialMall,
    contactTopic: 'Comercial',
  },
  {
    index: '02',
    title: 'Industria y Bodegas',
    subtitle: 'Blindaje perimetral y rondines 24/7.',
    tags: ['Casetas de Carga', 'Rondines GPS', 'Perímetro'],
    imageUrl: SERVICES_MEDIA.industrialFence,
    contactTopic: 'Industrial',
  },
  {
    index: '03',
    title: 'Residencial',
    subtitle: 'Tranquilidad continua para familias.',
    tags: ['Fraccionamientos', 'Bitácora Digital', '24/7'],
    imageUrl: SERVICES_MEDIA.residentialPatrol,
    contactTopic: 'Residencial',
  },
  {
    index: '04',
    title: 'Eventos VIP',
    subtitle: 'Protocolo invisible de alto perfil.',
    tags: ['Aforos', 'Accesos VIP', 'Coordinación'],
    imageUrl: SERVICES_MEDIA.eventCrowd,
    contactTopic: 'Eventos VIP',
  },
];

function IrisEnvironmentSlide({
  env,
  index,
  total,
  progress,
}: {
  env: (typeof ENVIRONMENTS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const segment = 1 / total;
  const start = index * segment;
  const bloomEnd = start + segment * 0.42;

  const radius = useTransform(
    progress,
    [Math.max(0, start - 0.04), bloomEnd],
    [index === 0 ? 75 : 0, 75]
  );
  const clipPath = useTransform(radius, (r) => `circle(${r}% at 50% 50%)`);
  const scale = useTransform(
    progress,
    [Math.max(0, start - 0.04), start + segment],
    [1.14, 1]
  );

  return (
    <motion.div
      style={{ clipPath, zIndex: index + 1 }}
      className="absolute inset-0 overflow-hidden will-change-[clip-path]"
    >
      <motion.img
        src={env.imageUrl}
        alt={env.title}
        style={{ scale }}
        className="h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/75 via-transparent to-[#170204]/25" />
    </motion.div>
  );
}

export function ServiceSeguridadPrivadaPage({
  onOpenContact,
  onOpenBrochure,
}: ServiceSeguridadPrivadaPageProps) {
  const eclipseRef = useRef<HTMLElement>(null);
  const irisRef = useRef<HTMLElement>(null);
  const [envIdx, setEnvIdx] = useState(0);
  const serviceExcerpt = SERVICE_EDITORIAL_PROFILES['seguridad-privada'].excerpt;

  // Act 1: 24/7 Day-to-Night Eclipse
  const { scrollYProgress: eclipseProgress } = useScroll({
    target: eclipseRef,
    offset: ['start start', 'end end'],
  });
  const eclipseSmooth = useSpring(eclipseProgress, {
    stiffness: 110,
    damping: 26,
  });

  const canvasBg = useTransform(eclipseSmooth, [0, 0.72], ['#F7F5E4', '#170204']);
  const canvasInk = useTransform(eclipseSmooth, [0, 0.72], ['#170204', '#F7F5E4']);
  const nightOpacity = useTransform(eclipseSmooth, [0.22, 0.75], [0, 1]);
  const sunAngle = useTransform(eclipseSmooth, [0, 1], [-145, 145]);
  const dayLabelOpacity = useTransform(eclipseSmooth, [0, 0.4], [1, 0]);
  const nightLabelOpacity = useTransform(eclipseSmooth, [0.45, 0.85], [0, 1]);

  // Act 2: Concentric Iris Bloom Environments
  const { scrollYProgress: irisProgress } = useScroll({
    target: irisRef,
    offset: ['start start', 'end end'],
  });
  const irisSmooth = useSpring(irisProgress, {
    stiffness: 110,
    damping: 26,
  });

  useMotionValueEvent(irisProgress, 'change', (latest) => {
    const idx = Math.min(
      ENVIRONMENTS.length - 1,
      Math.max(0, Math.floor(latest * ENVIRONMENTS.length * 0.999))
    );
    if (idx !== envIdx) setEnvIdx(idx);
  });

  const activeEnv = ENVIRONMENTS[envIdx] ?? ENVIRONMENTS[0];

  return (
    <div className="w-full">
      {/* ACT 1: 24/7 Day-to-Night Eclipse Sticky Hero */}
      <motion.section
        ref={eclipseRef}
        style={{ backgroundColor: canvasBg, color: canvasInk }}
        className="relative h-[230vh] w-full"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          {/* Top Time Telemetry */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase max-md:text-[9px] max-md:tracking-[0.18em]">
              SERVICIO 01 · SEGURIDAD PRIVADA
            </span>
            <div className="relative h-5 w-44 text-right font-hud text-[10px] tracking-[0.24em] uppercase max-md:w-36 max-md:text-[9px] max-md:tracking-[0.14em]">
              <motion.span
                style={{ opacity: dayLabelOpacity }}
                className="absolute inset-0"
              >
                06:00 HRS · TURNO DIURNO
              </motion.span>
              <motion.span
                style={{ opacity: nightLabelOpacity }}
                className="absolute inset-0 text-[#DF3733]"
              >
                02:00 HRS · GUARDIA NOCTURNA
              </motion.span>
            </div>
          </div>

          {/* Center Eclipse Stage */}
          <div className="relative mx-auto flex w-full max-w-[1260px] flex-1 flex-col items-center justify-center">
            {/* Orbital Solar/Lunar Arc */}
            <div className="pointer-events-none relative mb-3 h-10 w-64 overflow-hidden max-md:mb-2 max-md:h-8 max-md:w-52">
              <svg viewBox="0 0 260 60" className="h-full w-full" fill="none">
                <path
                  d="M 10 56 A 120 120 0 0 1 250 56"
                  stroke="#C22F29"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              </svg>
              <motion.div
                style={{ rotate: sunAngle, transformOrigin: '50% 145%' }}
                className="absolute inset-0 flex justify-center"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#DF3733]" />
              </motion.div>
            </div>

            <h1 className="font-display max-w-4xl text-center text-[clamp(2.5rem,5.5vw,5rem)] max-md:text-[clamp(2rem,8.5vw,2.75rem)] leading-[0.96] font-extrabold tracking-[-0.03em]">
              Protección continua de sol a sombra
              <span className="text-[#C22F29]">.</span>
            </h1>
            <p className="font-sans-editorial mt-4 max-w-2xl text-center text-sm leading-relaxed opacity-85 md:text-base max-md:mt-2.5 max-md:text-xs max-md:line-clamp-3">
              {serviceExcerpt}
            </p>

            {/* Sculpted Crossfading Panorama */}
            <div className="relative mt-7 h-[42vh] w-full max-w-4xl overflow-hidden rounded-[44px] shadow-[0_30px_80px_rgba(0,0,0,0.35)] max-md:mt-4 max-md:h-[28vh] max-md:rounded-[26px]">
              <img
                src={SERVICES_MEDIA.bankGuardDay}
                alt="Vigilancia física diurna"
                className="h-full w-full object-cover"
              />
              <motion.img
                src={SERVICES_MEDIA.cctvCommand}
                alt="Monitoreo nocturno CCTV y radio"
                style={{ opacity: nightOpacity }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Bottom Micro Hook */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-t border-current/15 pt-4 font-hud text-[10px] tracking-[0.24em] uppercase opacity-75 max-sm:flex-col max-sm:items-start max-sm:gap-1 max-md:pt-3 max-md:text-[9px] max-md:tracking-[0.16em]">
            <span>UNIFORME TÁCTICO O TRAJE EJECUTIVO · PROYECTOS TEMPORALES Y URGENCIAS</span>
            <span className="shrink-0">COBERTURA CONTINUA 24/7</span>
          </div>
        </div>
      </motion.section>

      {/* ACT 2: Concentric Iris Bloom Environments */}
      <section
        ref={irisRef}
        className="relative h-[340vh] w-full bg-[#170204] text-[#F7F5E4]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
              ENTORNOS PROTEGIDOS
            </span>
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#BFB8AC]">
              {activeEnv.index} / 0{ENVIRONMENTS.length}
            </span>
          </div>

          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 max-lg:gap-3.5 max-lg:content-center">
            {/* Left Split Title */}
            <div className="lg:col-span-4">
              <span className="font-display text-5xl font-extrabold text-[#C22F29] md:text-7xl max-md:text-3xl">
                {activeEnv.index}
              </span>
              <motion.h2
                key={activeEnv.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="font-display mt-3 text-4xl leading-[0.98] font-extrabold tracking-tight text-[#F7F5E4] md:text-6xl max-md:mt-1 max-md:text-3xl"
              >
                {activeEnv.title}
                <span className="text-[#C22F29]">.</span>
              </motion.h2>
              <p className="font-sans-editorial mt-4 text-base font-light text-[#BFB8AC] max-md:mt-1.5 max-md:text-xs">
                {activeEnv.subtitle}
              </p>
            </div>

            {/* Center Concentric Circular Iris Stage */}
            <div className="flex justify-center lg:col-span-4">
              <div className="relative h-[38vh] w-[38vh] overflow-hidden rounded-full shadow-[0_30px_90px_rgba(194,47,41,0.22)] md:h-[48vh] md:w-[48vh] max-md:h-[21vh] max-md:w-[21vh]">
                {ENVIRONMENTS.map((env, idx) => (
                  <IrisEnvironmentSlide
                    key={env.index}
                    env={env}
                    index={idx}
                    total={ENVIRONMENTS.length}
                    progress={irisSmooth}
                  />
                ))}
              </div>
            </div>

            {/* Right Operational Capabilities + Action */}
            <div className="flex flex-col items-start lg:col-span-4 lg:items-end lg:text-right">
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#877C74] uppercase max-md:hidden">
                PROTOCOLO ACTIVO
              </span>
              <div className="mt-4 flex flex-wrap gap-2 lg:justify-end max-md:mt-0 max-md:gap-1.5">
                {activeEnv.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#F7F5E4]/20 px-4 py-2 font-hud text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase max-md:px-3 max-md:py-1 max-md:text-[9px] max-md:tracking-[0.14em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 lg:justify-end max-md:mt-3.5 max-md:gap-2">
                <button
                  type="button"
                  onClick={() => onOpenContact(activeEnv.contactTopic)}
                  data-cursor="COTIZAR"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer max-md:px-4 max-md:py-2.5 max-md:text-[10px]"
                >
                  <span>COTIZAR {activeEnv.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <WhatsAppInlineButton
                  topic={`Seguridad Privada · ${activeEnv.title}`}
                  variant="onDark"
                  className="max-md:!py-2.5 max-md:!px-4 max-md:!text-[10px]"
                />
              </div>
            </div>
          </div>

          {/* Bottom 4-step Environment Progress */}
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-4 gap-3 border-t border-[#F7F5E4]/15 pt-4 max-md:pt-2.5">
            {ENVIRONMENTS.map((env, idx) => (
              <div key={env.index} className="flex flex-col gap-2">
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#4F3F3C]/70">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx <= envIdx ? 'w-full bg-[#DF3733]' : 'w-0'
                    }`}
                  />
                </div>
                <span
                  className={`font-hud text-[10px] tracking-[0.2em] uppercase max-sm:text-[8.5px] max-sm:tracking-[0.12em] max-sm:truncate ${
                    idx === envIdx ? 'text-[#F7F5E4]' : 'text-[#877C74]'
                  }`}
                >
                  {env.index} · {env.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Operational Triad & Next-Service Portal */}
      <section className="bg-[#F7F5E4] py-24 text-[#170204] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-t-full rounded-b-[36px] shadow-[0_24px_60px_-15px_rgba(23,2,4,0.18)]">
                <img
                  src={SERVICES_MEDIA.fieldProtection}
                  alt="Personal de seguridad operando en campo"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                ESTÁNDAR ALERTA®
              </span>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-tight md:text-5xl">
                Cada guardia opera bajo supervisión constante y protocolo medible
                <span className="text-[#C22F29]">.</span>
              </h2>

              <div className="mt-10 divide-y divide-[#170204]/15 border-y border-[#170204]/15">
                {[
                  {
                    n: '01',
                    t: 'Elementos con uniforme táctico o porte en traje ejecutivo según tu entorno.',
                  },
                  {
                    n: '02',
                    t: 'Cobertura permanente 24/7, proyectos temporales y activación con urgencia.',
                  },
                  {
                    n: '03',
                    t: 'Más de 25 años de trayectoria con supervisión activa en tiempo real.',
                  },
                ].map((row) => (
                  <div
                    key={row.n}
                    className="flex items-baseline gap-5 py-5"
                  >
                    <span className="font-hud text-xs tracking-[0.22em] text-[#C22F29]">
                      {row.n}
                    </span>
                    <p className="font-display text-lg font-medium md:text-2xl">
                      {row.t}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Industrial')}
                    data-cursor="COTIZAR"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>SOLICITAR GUARDIAS</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <WhatsAppInlineButton
                    topic="Guardias de Seguridad Privada"
                    variant="onLight"
                  />
                </div>

                <Link
                  to="/servicios/estudio-de-prevencion-y-riesgos"
                  data-cursor="SIGUIENTE"
                  className="inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
                >
                  <span>02 · PREVENCIÓN Y RIESGOS →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceEditorialAndFaq
        serviceKey="seguridad-privada"
        onOpenContact={onOpenContact}
        onOpenBrochure={onOpenBrochure}
      />

      <InfiniteReviewsMarquee focus="seguridad-privada" />
    </div>
  );
}
