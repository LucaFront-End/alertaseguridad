import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { SERVICES_CATALOG, SERVICES_MEDIA } from '../data/servicesData';
import { SERVICE_EDITORIAL_PROFILES } from '../data/serviceEditorialData';
import { ServiceEditorialAndFaq } from '../components/services/ServiceEditorialAndFaq';
import { InfiniteReviewsMarquee } from '../components/services/InfiniteReviewsMarquee';
import { WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';
import type { ServiceCatalogEntry } from '../types/cms';

interface ServicesOverviewPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

function getCardStyles(theme: ServiceCatalogEntry['theme']) {
  switch (theme) {
    case 'ivory':
      return {
        bg: 'bg-[#F7F5E4] text-[#170204]',
        eyebrow: 'text-[#C22F29]',
        muted: 'text-[#4F3F3C]',
        pill: 'border-[#170204]/20 text-[#170204]',
        primaryBtn:
          'bg-[#170204] text-[#F7F5E4] hover:bg-[#C22F29]',
        secondaryBtn:
          'border-[#170204]/30 text-[#170204] hover:border-[#C22F29] hover:text-[#C22F29]',
      };
    case 'crimson':
      return {
        bg: 'bg-[#C22F29] text-[#F7F5E4]',
        eyebrow: 'text-[#170204]',
        muted: 'text-[#F7F5E4]/90',
        pill: 'border-[#F7F5E4]/35 text-[#F7F5E4]',
        primaryBtn:
          'bg-[#170204] text-[#F7F5E4] hover:bg-[#F7F5E4] hover:text-[#170204]',
        secondaryBtn:
          'border-[#F7F5E4]/40 text-[#F7F5E4] hover:bg-[#F7F5E4]/15',
      };
    case 'umber':
      return {
        bg: 'bg-[#261113] text-[#F7F5E4]',
        eyebrow: 'text-[#DF3733]',
        muted: 'text-[#BFB8AC]',
        pill: 'border-[#F7F5E4]/20 text-[#F7F5E4]',
        primaryBtn:
          'bg-[#C22F29] text-[#F7F5E4] hover:bg-[#DF3733]',
        secondaryBtn:
          'border-[#F7F5E4]/30 text-[#F7F5E4] hover:border-[#DF3733]',
      };
    default:
      return {
        bg: 'bg-[#220609] text-[#F7F5E4]',
        eyebrow: 'text-[#DF3733]',
        muted: 'text-[#BFB8AC]',
        pill: 'border-[#F7F5E4]/20 text-[#F7F5E4]',
        primaryBtn:
          'bg-[#C22F29] text-[#F7F5E4] hover:bg-[#DF3733]',
        secondaryBtn:
          'border-[#F7F5E4]/30 text-[#F7F5E4] hover:border-[#DF3733]',
      };
  }
}

interface OverviewModalityBlade {
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  topic: string;
}

const DEPLOYMENT_BLADES: OverviewModalityBlade[] = [
  {
    index: '01',
    tag: 'IMAGEN Y PORTE',
    title: 'Uniforme Táctico o Traje Ejecutivo',
    subtitle:
      'Guardias con uniforme operativo para industria y logística, o porte formal en traje para sedes corporativas, hoteles y eventos VIP.',
    imageUrl: '/images/reviews/review-evento-ejecutivo.jpg',
    topic: 'Uniforme o Traje',
  },
  {
    index: '02',
    tag: 'FLEXIBILIDAD TOTAL',
    title: 'Proyectos Temporales',
    subtitle:
      'Cobertura acotada por días, semanas o temporadas para obras, inventarios, exposiciones y refuerzos operativos.',
    imageUrl: '/images/reviews/review-parque-logistico.jpg',
    topic: 'Proyecto Temporal',
  },
  {
    index: '03',
    tag: 'RESPUESTA EXPRESS',
    title: 'Proyectos con Urgencia',
    subtitle:
      'Despliegue prioritario para contingencias, relevos inmediatos o protección emergente sin comprometer certificación.',
    imageUrl: '/images/services/service-supervision-campo.jpg',
    topic: 'Urgencia Inmediata',
  },
  {
    index: '04',
    tag: 'TURNO CONTINUO',
    title: 'Seguridad Continua 24/7',
    subtitle:
      'Turnos ininterrumpidos de día y noche los 365 días del año con rondines activos y supervisión aleatoria en campo.',
    imageUrl: SERVICES_MEDIA.cctvCommand,
    topic: 'Permanente 24/7',
  },
];

export function ServicesOverviewPage({
  onOpenContact,
  onOpenBrochure,
}: ServicesOverviewPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [activeBlade, setActiveBlade] = useState(0);
  const overviewExcerpt = SERVICE_EDITORIAL_PROFILES.overview.excerpt;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.38,
  });

  // Morph canvas warm ivory -> nocturnal obsidian
  const heroBg = useTransform(smooth, [0, 0.72], ['#F7F5E4', '#170204']);
  const heroText = useTransform(smooth, [0, 0.72], ['#170204', '#F7F5E4']);

  // 4 Corner satellites converge radially inward
  const satTopLeftX = useTransform(smooth, [0, 0.85], ['0vw', '9vw']);
  const satTopLeftY = useTransform(smooth, [0, 0.85], ['0vh', '8vh']);
  const satTopRightX = useTransform(smooth, [0, 0.85], ['0vw', '-9vw']);
  const satTopRightY = useTransform(smooth, [0, 0.85], ['0vh', '8vh']);
  const satBotLeftX = useTransform(smooth, [0, 0.85], ['0vw', '10vw']);
  const satBotLeftY = useTransform(smooth, [0, 0.85], ['0vh', '-9vh']);
  const satBotRightX = useTransform(smooth, [0, 0.85], ['0vw', '-10vw']);
  const satBotRightY = useTransform(smooth, [0, 0.85], ['0vh', '-9vh']);
  const satScale = useTransform(smooth, [0, 0.85], [0.92, 1.06]);

  const { overview, services } = SERVICES_CATALOG;
  const activeLens = services[hoveredIdx] ?? services[0];

  return (
    <div className="w-full bg-[#170204]">
      {/* ACT 1: Orbital Convergence Sticky Hero */}
      <motion.section
        ref={heroRef}
        style={{ backgroundColor: heroBg, color: heroText }}
        className="relative h-[210vh] w-full"
      >
        <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden px-6 pt-20">
          {/* 4 Floating Sculpted Photographic Satellites (Desktop & Tablet) */}
          {overview.satellites[0] && (
            <motion.div
              style={{ x: satTopLeftX, y: satTopLeftY, scale: satScale }}
              className="pointer-events-auto absolute top-[15%] left-[5%] z-10 hidden w-[19vw] max-w-[230px] md:block"
            >
              <Link
                to={overview.satellites[0].route}
                data-cursor="01"
                className="group block"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
                  <img
                    src={overview.satellites[0].imageUrl}
                    alt={overview.satellites[0].label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <span className="font-hud mt-2 block text-[9px] tracking-[0.22em] text-[#C22F29] uppercase">
                  01 · {overview.satellites[0].label}
                </span>
              </Link>
            </motion.div>
          )}

          {overview.satellites[1] && (
            <motion.div
              style={{ x: satTopRightX, y: satTopRightY, scale: satScale }}
              className="pointer-events-auto absolute top-[16%] right-[5%] z-10 hidden w-[21vw] max-w-[260px] md:block"
            >
              <Link
                to={overview.satellites[1].route}
                data-cursor="02"
                className="group block"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
                  <img
                    src={overview.satellites[1].imageUrl}
                    alt={overview.satellites[1].label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <span className="font-hud mt-2 block text-right text-[9px] tracking-[0.22em] text-[#C22F29] uppercase">
                  02 · {overview.satellites[1].label}
                </span>
              </Link>
            </motion.div>
          )}

          {overview.satellites[2] && (
            <motion.div
              style={{ x: satBotLeftX, y: satBotLeftY, scale: satScale }}
              className="pointer-events-auto absolute bottom-[10%] left-[7%] z-10 hidden w-[16vw] max-w-[200px] md:block"
            >
              <Link
                to={overview.satellites[2].route}
                data-cursor="03"
                className="group block"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
                  <img
                    src={overview.satellites[2].imageUrl}
                    alt={overview.satellites[2].label}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <span className="font-hud mt-2 block text-center text-[9px] tracking-[0.22em] text-[#C22F29] uppercase">
                  03 · {overview.satellites[2].label}
                </span>
              </Link>
            </motion.div>
          )}

          {overview.satellites[3] && (
            <motion.div
              style={{ x: satBotRightX, y: satBotRightY, scale: satScale }}
              className="pointer-events-auto absolute right-[7%] bottom-[11%] z-10 hidden w-[18vw] max-w-[220px] md:block"
            >
              <Link
                to={overview.satellites[3].route}
                data-cursor="04"
                className="group block"
              >
                <div className="aspect-square overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
                  <img
                    src={overview.satellites[3].imageUrl}
                    alt={overview.satellites[3].label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <span className="font-hud mt-2 block text-center text-[9px] tracking-[0.22em] text-[#C22F29] uppercase">
                  04 · {overview.satellites[3].label}
                </span>
              </Link>
            </motion.div>
          )}

          {/* Centered Monumental Typography */}
          <div className="relative z-20 mx-auto max-w-3xl text-center">
            <span className="font-hud text-[11px] font-medium tracking-[0.28em] text-[#C22F29] uppercase">
              {overview.eyebrow}
            </span>
            <h1 className="font-display mt-5 text-[clamp(2.5rem,6vw,5.4rem)] leading-[0.96] font-extrabold tracking-[-0.03em]">
              {overview.title}
            </h1>
            <p className="font-sans-editorial mx-auto mt-6 max-w-2xl text-sm leading-relaxed font-light opacity-85 md:text-lg max-md:mt-4">
              {overviewExcerpt}
            </p>
            {/* Mobile Compact 4-Service Visual Strip */}
            <div className="mt-5 grid grid-cols-4 gap-2 md:hidden">
              {overview.satellites.slice(0, 4).map((sat, idx) => (
                <Link key={sat.route} to={sat.route} className="group flex flex-col items-center gap-1.5">
                  <div className="h-14 w-14 overflow-hidden rounded-full border border-[#C22F29]/45 shadow-md">
                    <img
                      src={sat.imageUrl}
                      alt={sat.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-hud text-[8.5px] tracking-[0.12em] uppercase opacity-80 line-clamp-1">
                    0{idx + 1} · {sat.label.split(' ')[0]}
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-md:mt-5">
              <button
                type="button"
                onClick={() => onOpenContact('Servicios')}
                data-cursor="COTIZAR"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer max-sm:col-span-2"
              >
                <span>COTIZAR SERVICIOS</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <WhatsAppInlineButton
                topic="Servicios de Seguridad Privada"
                variant="onDark"
                className="max-sm:w-full max-sm:justify-center max-sm:!px-3"
              />
              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  data-cursor="BROCHURE"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-current/25 px-5 py-3 font-hud text-[11px] font-medium tracking-[0.18em] uppercase transition-colors hover:border-[#DF3733] cursor-pointer max-sm:w-full max-sm:px-3 max-sm:text-[10px]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
            </div>
            <div className="mt-8 flex justify-center">
              <div className="h-10 w-[1px] overflow-hidden bg-current/25">
                <motion.div
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-1/2 w-full bg-[#DF3733]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ACT 2: Physical Sticky Card Stack Cascade */}
      <section className="relative bg-[#170204] px-4 pt-12 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#4F3F3C]/45 pb-6 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                DISCIPLINAS DE PROTECCIÓN
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#F7F5E4] md:text-5xl">
                Cada disciplina en profundidad
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>
            <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
              04 SERVICIOS ESPECIALIZADOS
            </span>
          </div>

          <div className="space-y-12 md:space-y-16">
            {services.map((service, idx) => {
              const s = getCardStyles(service.theme);
              const topOffsets = [
                'md:top-24',
                'md:top-28',
                'md:top-32',
                'md:top-36',
              ];
              return (
                <article
                  key={service.id}
                  className={`md:sticky ${topOffsets[idx] ?? 'md:top-24'} overflow-hidden rounded-[36px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] md:rounded-[44px] md:p-12 ${s.bg}`}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-hud text-[11px] font-medium tracking-[0.26em] uppercase ${s.eyebrow}`}
                        >
                          SERVICIO {service.index}
                        </span>
                      </div>

                      <h3 className="font-display mt-4 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.02] font-extrabold tracking-tight">
                        {service.title}
                      </h3>

                      <p
                        className={`font-display mt-4 text-lg font-medium md:text-xl ${s.eyebrow}`}
                      >
                        {service.hook}
                      </p>

                      <p
                        className={`font-sans-editorial mt-3 max-w-lg text-sm leading-relaxed md:text-base ${s.muted}`}
                      >
                        {service.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.pillars.map((pillar) => (
                          <span
                            key={pillar}
                            className={`rounded-full border px-3.5 py-1.5 font-hud text-[10px] tracking-[0.2em] uppercase ${s.pill}`}
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          to={service.route}
                          data-cursor="EXPLORAR"
                          className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] uppercase transition-colors ${s.primaryBtn}`}
                        >
                          <span>EXPLORAR SERVICIO</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => onOpenContact(service.contactTopic)}
                          data-cursor="COTIZAR"
                          className={`rounded-full border px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] uppercase transition-colors cursor-pointer ${s.secondaryBtn}`}
                        >
                          COTIZAR
                        </button>

                        <WhatsAppInlineButton
                          topic={service.title}
                          variant={service.theme === 'ivory' ? 'onLight' : 'onDark'}
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <Link
                        to={service.route}
                        data-cursor={service.index}
                        className="group relative block aspect-[16/11] overflow-hidden rounded-[28px]"
                      >
                        <img
                          src={service.heroImage}
                          alt={service.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive 4-Curtain Expanding Deployment Gallery */}
      <section className="relative bg-[#170204] px-6 pb-28 text-[#F7F5E4] md:px-14 md:pb-36">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#F7F5E4]/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                ESQUEMAS DE DESPLIEGUE
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#F7F5E4] md:text-5xl">
                A la medida de tu operación
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
              UNIFORME O TRAJE · TEMPORAL · URGENCIA · 24/7
            </span>
          </div>

          {/* Desktop 4-Curtain Expanding Panoramic Strip */}
          <div className="hidden h-[500px] gap-3 lg:flex">
            {DEPLOYMENT_BLADES.map((blade, idx) => {
              const expanded = activeBlade === idx;
              return (
                <div
                  key={blade.index}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveBlade(idx)}
                  onFocus={() => setActiveBlade(idx)}
                  onClick={() => onOpenContact(blade.topic)}
                  data-cursor="COTIZAR"
                  className={`group relative overflow-hidden rounded-[34px] border border-[#F7F5E4]/14 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    expanded ? 'flex-[3.4]' : 'flex-1'
                  }`}
                >
                  <img
                    src={blade.imageUrl}
                    alt={blade.title}
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      expanded ? 'scale-103' : 'scale-100 grayscale-[45%] brightness-75'
                    }`}
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: expanded
                        ? 'linear-gradient(180deg, rgba(23,2,4,0.18) 0%, rgba(23,2,4,0.88) 100%)'
                        : 'linear-gradient(180deg, rgba(23,2,4,0.45) 0%, rgba(23,2,4,0.92) 100%)',
                    }}
                  />

                  <div className="absolute inset-0 flex flex-col justify-between p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-extrabold text-[#DF3733]">
                        {blade.index}
                      </span>
                      {expanded && (
                        <span className="rounded-full bg-[#170204]/80 border border-[#F7F5E4]/20 px-3.5 py-1 font-hud text-[9.5px] tracking-[0.22em] text-[#F7F5E4] uppercase backdrop-blur-md">
                          {blade.tag}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3
                        className={`font-display font-bold text-[#F7F5E4] transition-all duration-500 ${
                          expanded
                            ? 'text-3xl leading-[1.06]'
                            : 'text-lg leading-snug'
                        }`}
                      >
                        {blade.title}
                      </h3>

                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          expanded
                            ? 'mt-3 max-h-40 opacity-100'
                            : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="font-sans-editorial max-w-lg text-sm leading-relaxed text-[#F7F5E4]/85">
                          {blade.subtitle}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-5 py-2.5 font-hud text-[10px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase">
                            <span>COTIZAR ESQUEMA</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                          <WhatsAppInlineButton
                            topic={blade.title}
                            variant="onDark"
                            className="!py-2.5 !px-4 !text-[10px]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Sculptural Blades */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
            {DEPLOYMENT_BLADES.map((blade) => (
              <div
                key={blade.index}
                className="relative min-h-[300px] overflow-hidden rounded-[28px] border border-[#F7F5E4]/14"
              >
                <img
                  src={blade.imageUrl}
                  alt={blade.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(23,2,4,0.22) 0%, rgba(23,2,4,0.92) 100%)',
                  }}
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <span className="w-fit rounded-full bg-[#170204]/80 border border-[#F7F5E4]/20 px-3 py-1 font-hud text-[9.5px] tracking-[0.2em] text-[#F7F5E4] uppercase">
                    {blade.index} · {blade.tag}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F7F5E4]">
                      {blade.title}
                    </h3>
                    <p className="font-sans-editorial mt-2 text-xs leading-relaxed text-[#BFB8AC]">
                      {blade.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenContact(blade.topic)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-4 py-2 font-hud text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase"
                      >
                        <span>COTIZAR ESQUEMA</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <WhatsAppInlineButton
                        topic={blade.title}
                        variant="onDark"
                        className="!py-2 !px-3.5 !text-[10px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 4: Interactive Floating Lens Index on Warm Ivory */}
      <section className="bg-[#F7F5E4] py-24 text-[#170204] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                DIRECTORIO DIRECTO
              </span>
              <ul className="mt-6 divide-y divide-[#170204]/15 border-y border-[#170204]/15">
                {services.map((service, idx) => {
                  const isActive = hoveredIdx === idx;
                  return (
                    <li key={service.id}>
                      <Link
                        to={service.route}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        data-cursor="ABRIR"
                        className="group flex items-center justify-between py-6 transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-hud text-xs tracking-[0.24em] text-[#C22F29]">
                            {service.index}
                          </span>
                          <span
                            className={`font-display text-2xl font-bold tracking-tight transition-transform duration-300 md:text-4xl ${
                              isActive
                                ? 'translate-x-2 text-[#170204]'
                                : 'text-[#4F3F3C]/70 max-lg:text-[#170204] group-hover:text-[#170204]'
                            }`}
                          >
                            {service.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'text-[#C22F29] opacity-100'
                              : 'text-[#877C74] opacity-40 group-hover:opacity-100'
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Floating Circular Lens Orb */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative h-72 w-72 overflow-hidden rounded-full shadow-[0_30px_70px_-15px_rgba(23,2,4,0.22)] md:h-88 md:w-88">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeLens.id}
                    src={activeLens.secondaryImage}
                    alt={activeLens.title}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact(activeLens.contactTopic)}
                  data-cursor="COTIZAR"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                >
                  <span>DIAGNÓSTICO PERSONALIZADO</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <WhatsAppInlineButton
                  topic={activeLens.title}
                  variant="onLight"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceEditorialAndFaq
        serviceKey="overview"
        onOpenContact={onOpenContact}
        onOpenBrochure={onOpenBrochure}
      />

      <InfiniteReviewsMarquee focus="all" />
    </div>
  );
}
