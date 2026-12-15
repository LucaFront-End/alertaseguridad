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

interface IndustryEventosPageProps {
  onOpenContact: (topic?: string) => void;
}

const PRODUCTION_CUES = [
  {
    cue: 'CUE 01',
    time: 'PRE-EVENTO',
    title: 'Montaje y proyecto temporal.',
    thesis:
      'Resguardo de equipo audiovisual, montajes y carga en recintos antes de abrir puertas con personal en uniforme táctico.',
    imageUrl: '/images/reviews/review-parque-logistico.jpg',
    pills: ['Proyecto Temporal', 'Resguardo de Montaje', 'Uniforme Operativo'],
  },
  {
    cue: 'CUE 02',
    time: 'APERTURA VIP',
    title: 'Acreditación en traje ejecutivo.',
    thesis:
      'Presencia silenciosa con traje oscuro y intercomunicación discreta para filtros de lista, palcos, pasarelas y salones ejecutivos.',
    imageUrl: INDUSTRIES_MEDIA.eventosGala,
    pills: ['Traje Ejecutivo', 'Control de Listas', 'Trato Discreto'],
  },
  {
    cue: 'CUE 03',
    time: 'AFORO Y URGENCIAS',
    title: 'Despliegue express ante urgencias.',
    thesis:
      'Cobertura continua durante todo el evento y capacidad de sumar elementos con urgencia ante cambios de aforo o contingencias.',
    imageUrl: INDUSTRIES_MEDIA.eventosArena,
    pills: ['Activación Express', 'Aforo Controlado', 'Cierre Seguro'],
  },
];

const EVENT_SCALES = [
  {
    code: '01 · GALAS Y BODAS VIP',
    title: 'Anfitrionía discreta de etiqueta.',
    thesis:
      'Personal en traje ejecutivo para recepción de invitados, validación de listas y resguardo elegante sin estridencias.',
    imageUrl: INDUSTRIES_MEDIA.eventosGala,
    portalShape: 'rounded-t-full rounded-b-[36px]',
    tags: ['Traje Ejecutivo', 'Proyecto Temporal', 'Acceso por Lista'],
  },
  {
    code: '02 · CUMBRES Y BACKSTAGE',
    title: 'Blindaje silencioso de ponentes y VIP.',
    thesis:
      'Control estricto de camerinos, pasillos internos y zonas restringidas durante congresos empresariales y lanzamientos.',
    imageUrl: INDUSTRIES_MEDIA.eventosBackstage,
    portalShape: 'rounded-full',
    tags: ['Backstage y VIP', 'Intercomunicación', 'Urgencias'],
  },
  {
    code: '03 · EXPOS Y FOROS MASIVOS',
    title: 'Despliegue escalable por aforo.',
    thesis:
      'Cobertura combinada de uniforme operativo en perímetros y traje en zonas VIP, adaptable por horas o días.',
    imageUrl: INDUSTRIES_MEDIA.eventosArena,
    portalShape: 'rounded-[40px]',
    tags: ['Traje o Uniforme', 'Por Horas o Días', 'Control de Aforos'],
  },
];

export function IndustryEventosPage({
  onOpenContact,
}: IndustryEventosPageProps) {
  const cinemaRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const [cueIdx, setCueIdx] = useState(0);
  const [scaleIdx, setScaleIdx] = useState(0);

  // Act 1: Cinema Letterbox & Ambient Spotlight Opening
  const { scrollYProgress: cinemaProgress } = useScroll({
    target: cinemaRef,
    offset: ['start start', 'end end'],
  });
  const cinemaSmooth = useSpring(cinemaProgress, {
    stiffness: 110,
    damping: 26,
  });

  const clipVertical = useTransform(cinemaSmooth, [0, 0.72], [28, 4]);
  const clipRadius = useTransform(cinemaSmooth, [0, 0.72], [999, 36]);
  const letterboxClip = useTransform(
    [clipVertical, clipRadius],
    ([v, r]) => `inset(${v}% 4% ${v}% 4% round ${r}px)`
  );

  // Act 2: Production Cue Sheet
  const { scrollYProgress: cueProgress } = useScroll({
    target: cueRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(cueProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== cueIdx) setCueIdx(idx);
  });

  const activeCue = PRODUCTION_CUES[cueIdx] ?? PRODUCTION_CUES[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky Cinema Letterbox & Ambient Spotlight Stage */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div
          ref={cinemaRef}
          className="relative hidden h-[225vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            {/* Warm Spotlight Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[65vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(223,55,51,0.45) 0%, rgba(23,2,4,0) 72%)',
              }}
            />

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                INDUSTRIA 05 · EVENTOS VIP Y CONVENCIONES
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                PROYECTOS TEMPORALES · TRAJE O UNIFORME · URGENCIAS
              </span>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center">
              <motion.div
                style={{ clipPath: letterboxClip }}
                className="relative h-[58vh] w-full overflow-hidden will-change-[clip-path]"
              >
                <img
                  src={INDUSTRIES_MEDIA.eventosGala}
                  alt="Seguridad discreta en evento corporativo y gala"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/85 via-[#170204]/25 to-[#170204]/50" />
              </motion.div>

              <div className="pointer-events-none absolute inset-x-0 text-center px-6">
                <h1 className="font-display mx-auto max-w-4xl text-[clamp(2.3rem,5vw,4.7rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F7F5E4] drop-shadow-2xl">
                  Seguridad invisible que eleva la experiencia
                  <span className="text-[#C22F29]">.</span>
                </h1>
              </div>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#F7F5E4]/14 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
              <span>CUMBRES · GALAS · FOROS CORPORATIVOS</span>
              <span>DESLIZA PARA SEGUIR EL RUN-OF-SHOW</span>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            INDUSTRIA 05 · EVENTOS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Seguridad invisible que eleva la experiencia
            <span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
            Proyectos temporales y activaciones de urgencia con porte en traje, acreditación VIP y control de aforos sin fricción.
          </p>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px]">
            <img
              src={INDUSTRIES_MEDIA.eventosGala}
              alt="Seguridad privada para eventos"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <button
              type="button"
              onClick={() => onOpenContact('Eventos VIP')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
            >
              <span>COTIZAR EVENTO</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad Privada para Eventos VIP"
              variant="onDark"
              className="max-sm:w-full max-sm:justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Sticky 3-Cue Production Run-of-Show (Warm Ivory) */}
      <section className="relative bg-[#F7F5E4] text-[#170204]">
        <div
          ref={cueRef}
          className="relative hidden h-[280vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#170204]/14 pb-4">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                HOJA DE PRODUCCIÓN DE SEGURIDAD
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                {activeCue.cue} · {activeCue.time}
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10">
              {/* Left Cue List */}
              <div className="col-span-5">
                <div className="space-y-4">
                  {PRODUCTION_CUES.map((item, idx) => {
                    const current = idx === cueIdx;
                    return (
                      <div
                        key={item.cue}
                        className={`border-l-2 pl-5 py-2 transition-all duration-300 ${
                          current
                            ? 'border-[#C22F29] opacity-100'
                            : 'border-[#170204]/15 opacity-40'
                        }`}
                      >
                        <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
                          {item.cue} · {item.time}
                        </span>
                        <h2 className="font-display mt-1 text-2xl font-extrabold text-[#170204] lg:text-3xl">
                          {item.title}
                        </h2>
                        {current && (
                          <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#4F3F3C]">
                            {item.thesis}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeCue.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#170204]/20 px-4 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#170204] uppercase"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Scenic Capsule */}
              <div className="col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-full shadow-[0_30px_80px_-15px_rgba(23,2,4,0.22)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeCue.cue}
                      src={activeCue.imageUrl}
                      alt={activeCue.title}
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
        </div>

        {/* Mobile Cues */}
        <div className="px-6 py-16 md:hidden">
          <div className="mx-auto max-w-[1440px] space-y-8">
            {PRODUCTION_CUES.map((c) => (
              <div
                key={c.cue}
                className="overflow-hidden rounded-[28px] border border-[#170204]/12 bg-white/60 p-5"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={c.imageUrl}
                    alt={c.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-hud mt-4 block text-[10px] tracking-[0.22em] text-[#C22F29] uppercase">
                  {c.cue} · {c.time}
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold">{c.title}</h2>
                <p className="font-sans-editorial mt-2 text-sm text-[#4F3F3C]">
                  {c.thesis}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Event Format & Sculptural Frame Morph (Obsidian #170204) */}
      {(() => {
        const activeScale = EVENT_SCALES[scaleIdx] ?? EVENT_SCALES[0];
        return (
          <section className="relative bg-[#170204] py-24 text-[#F7F5E4] md:py-32">
            <div className="mx-auto max-w-[1440px] px-6 md:px-14">
              <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#F7F5E4]/15 pb-8 lg:flex-row lg:items-end">
                <div>
                  <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                    FORMATOS Y ESCALA DE EVENTO
                  </span>
                  <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
                    Desde cumbres privadas hasta foros masivos
                    <span className="text-[#C22F29]">.</span>
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {EVENT_SCALES.map((sc, idx) => {
                    const selected = scaleIdx === idx;
                    return (
                      <button
                        key={sc.code}
                        type="button"
                        onClick={() => setScaleIdx(idx)}
                        className={`rounded-full border px-4 py-2 font-hud text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#C22F29] bg-[#C22F29] text-[#F7F5E4]'
                            : 'border-[#F7F5E4]/20 text-[#BFB8AC] hover:border-[#F7F5E4]'
                        }`}
                      >
                        {sc.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScale.code}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.38 }}
                    >
                      <span className="font-hud text-xs tracking-[0.24em] text-[#DF3733] uppercase">
                        {activeScale.code}
                      </span>
                      <h3 className="font-display mt-3 text-3xl leading-[1.06] font-extrabold text-[#F7F5E4] md:text-4xl">
                        {activeScale.title}
                      </h3>
                      <p className="font-sans-editorial mt-4 max-w-lg text-base leading-relaxed font-light text-[#BFB8AC]">
                        {activeScale.thesis}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {activeScale.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#F7F5E4]/20 px-4 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#F7F5E4] uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-10 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenContact('Eventos VIP')}
                      data-cursor="COTIZAR"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                    >
                      <span>COTIZAR SEGURIDAD PARA EVENTO</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <WhatsAppInlineButton
                      topic="Seguridad Privada para Eventos"
                      variant="onDark"
                    />

                    <Link
                      to="/industrias"
                      data-cursor="INDUSTRIAS"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                    >
                      <span>← VER TODAS LAS INDUSTRIAS</span>
                    </Link>
                  </div>
                </div>

                {/* Right Morphing Sculptural Portal */}
                <div className="lg:col-span-6">
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border border-[#F7F5E4]/16 shadow-[0_30px_90px_rgba(0,0,0,0.55)] transition-all duration-700 ${activeScale.portalShape}`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeScale.code}
                        src={activeScale.imageUrl}
                        alt={activeScale.title}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.42 }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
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
