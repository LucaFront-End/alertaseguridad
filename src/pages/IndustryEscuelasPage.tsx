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

interface IndustryEscuelasPageProps {
  onOpenContact: (topic?: string) => void;
}

const CAMPUS_CYCLE = [
  {
    hour: '07:00 HRS',
    stage: 'INGRESO Y VIALIDAD',
    title: 'Recepción fluida y segura.',
    thesis:
      'Ordenamiento en zona de ascenso y descenso, identificación de padres de familia y control de acceso amable pero firme en uniforme escolar.',
    imageUrl: INDUSTRIES_MEDIA.escuelasCampus,
    tags: ['Circuito Vial', 'Credencialización', 'Trato Humano'],
  },
  {
    hour: '12:00 HRS',
    stage: 'JORNADA ACADÉMICA',
    title: 'Patios y accesos bajo resguardo.',
    thesis:
      'Registro riguroso de visitantes y proveedores externos, monitoreo perimetral y rondines preventivos sin alterar la serenidad del campus.',
    imageUrl: INDUSTRIES_MEDIA.escuelasCorridor,
    tags: ['Filtro de Visitas', 'Perímetro Blindado', 'Cero Distracciones'],
  },
  {
    hour: '19:00 HRS',
    stage: '24/7 Y EVENTOS',
    title: 'Graduaciones, festivales y velada.',
    thesis:
      'Guardia nocturna 24/7 para instalaciones educativas y refuerzos temporales con traje o uniforme en ceremonias y eventos escolares.',
    imageUrl: INDUSTRIES_MEDIA.eventosArena,
    tags: ['Custodia 24/7', 'Eventos Escolares', 'Urgencias'],
  },
];

const SAFE_CAMPUS_PILLARS = [
  {
    code: '01',
    title: 'Entrega Verificada de Alumnos',
    thesis:
      'Identificación ordenada de tutores y transporte autorizado en zona escolar, eliminando congestión y accesos sin registro.',
  },
  {
    code: '02',
    title: 'Perfil Humano Certificado',
    thesis:
      'Personal previamente evaluado con trato respetuoso para comunidad estudiantil, padres y docentes en uniforme impecable.',
  },
  {
    code: '03',
    title: 'Simulacros y Eventos Escolares',
    thesis:
      'Cobertura continua 24/7 más refuerzos temporales con uniforme o traje para graduaciones, torneos y juntas escolares.',
  },
];

export function IndustryEscuelasPage({
  onOpenContact,
}: IndustryEscuelasPageProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const sundialRef = useRef<HTMLDivElement>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [pactIdx, setPactIdx] = useState(0);

  // Act 1: Serene Sanctuary Pill Expansion (Ivory dominant)
  const { scrollYProgress: pillProgress } = useScroll({
    target: pillRef,
    offset: ['start start', 'end end'],
  });
  const pillSmooth = useSpring(pillProgress, { stiffness: 110, damping: 26 });
  const pillWidth = useTransform(pillSmooth, [0, 0.78], ['52vw', '86vw']);
  const pillRadius = useTransform(pillSmooth, [0, 0.78], [999, 44]);

  // Act 2: Academic Day-Cycle Sundial (Soft Umber #1E090C)
  const { scrollYProgress: sundialProgress } = useScroll({
    target: sundialRef,
    offset: ['start start', 'end end'],
  });
  const sundialSmooth = useSpring(sundialProgress, {
    stiffness: 115,
    damping: 25,
  });
  const sunArcRotate = useTransform(sundialSmooth, [0, 1], [-55, 55]);

  useMotionValueEvent(sundialProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== cycleIdx) setCycleIdx(idx);
  });

  const activeCycle = CAMPUS_CYCLE[cycleIdx] ?? CAMPUS_CYCLE[0];

  return (
    <div className="w-full">
      {/* ACT 1: Warm Ivory Serene Sanctuary Pill Expansion */}
      <section className="relative bg-[#F7F5E4] text-[#170204]">
        <div
          ref={pillRef}
          className="relative hidden h-[220vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col items-center justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                INDUSTRIA 02 · ESCUELAS Y UNIVERSIDADES
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                FILTRO ESCOLAR · TRATO HUMANO · 24/7
              </span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center w-full">
              <h1 className="font-display max-w-4xl text-center text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
                Entornos seguros para aprender en paz
                <span className="text-[#C22F29]">.</span>
              </h1>

              <motion.div
                style={{ width: pillWidth, borderRadius: pillRadius }}
                className="relative mt-8 h-[46vh] overflow-hidden shadow-[0_30px_80px_-15px_rgba(23,2,4,0.24)] will-change-[width,border-radius]"
              >
                <img
                  src={INDUSTRIES_MEDIA.escuelasCampus}
                  alt="Seguridad privada en campus escolar"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#170204]/15 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
              <span>RESGUARDO ESCOLAR CONTINUO</span>
              <span>DESLIZA PARA RECORRER EL DÍA DEL CAMPUS</span>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#C22F29] uppercase">
            INDUSTRIA 02 · ESCUELAS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Entornos seguros para aprender en paz
            <span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C]">
            Filtros escolares con trato humano, orden vial en accesos y resguardo 24/7 para colegios, campus y eventos académicos.
          </p>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-full shadow-xl">
            <img
              src={INDUSTRIES_MEDIA.escuelasCampus}
              alt="Campus escolar protegido"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <button
              type="button"
              onClick={() => onOpenContact('Escuelas')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
            >
              <span>COTIZAR PLANTEL</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad Privada para Escuelas"
              variant="onLight"
              className="max-sm:w-full max-sm:justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Academic Day-Cycle Sundial (Soft Umber #1E090C) */}
      <section className="relative bg-[#1E090C] text-[#F7F5E4]">
        <div
          ref={sundialRef}
          className="relative hidden h-[280vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                CICLO DIARIO DEL CAMPUS
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                {activeCycle.hour} · {activeCycle.stage}
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-12">
              {/* Left Circular Window with Sundial Needle */}
              <div className="col-span-6 flex justify-center">
                <div className="relative flex h-[48vh] w-[48vh] items-center justify-center">
                  <motion.div
                    style={{ rotate: sunArcRotate }}
                    className="pointer-events-none absolute -inset-4 will-change-transform"
                  >
                    <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
                      <circle
                        cx="100"
                        cy="100"
                        r="96"
                        stroke="#F7F5E4"
                        strokeOpacity="0.2"
                        strokeDasharray="3 5"
                      />
                      <circle cx="100" cy="4" r="4.5" fill="#DF3733" />
                    </svg>
                  </motion.div>
                  <div className="relative h-full w-full overflow-hidden rounded-full shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeCycle.hour}
                        src={activeCycle.imageUrl}
                        alt={activeCycle.title}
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

              {/* Right Schedule Thesis */}
              <div className="col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCycle.hour}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                  >
                    <span className="font-hud text-xs tracking-[0.26em] text-[#DF3733] uppercase">
                      {activeCycle.hour} · {activeCycle.stage}
                    </span>
                    <h2 className="font-display mt-3 text-4xl leading-[1.04] font-extrabold text-[#F7F5E4] lg:text-5xl">
                      {activeCycle.title}
                    </h2>
                    <p className="font-sans-editorial mt-5 max-w-lg text-base leading-relaxed font-light text-[#BFB8AC]">
                      {activeCycle.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeCycle.tags.map((tag) => (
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
              </div>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-3 gap-4 border-t border-[#F7F5E4]/14 pt-4">
              {CAMPUS_CYCLE.map((c, idx) => (
                <div key={c.hour} className="flex flex-col gap-2">
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#4F3F3C]/70">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx <= cycleIdx ? 'w-full bg-[#DF3733]' : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-hud text-[10px] tracking-[0.2em] uppercase ${
                      idx === cycleIdx ? 'text-[#F7F5E4]' : 'text-[#877C74]'
                    }`}
                  >
                    {c.hour} · {c.stage}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="px-6 py-16 md:hidden">
          <div className="mx-auto max-w-[1440px] space-y-8">
            {CAMPUS_CYCLE.map((c) => (
              <div
                key={c.hour}
                className="overflow-hidden rounded-[28px] border border-[#F7F5E4]/14 bg-[#170204] p-5"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={c.imageUrl}
                    alt={c.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-hud mt-4 block text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                  {c.hour} · {c.stage}
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold">{c.title}</h2>
                <p className="font-sans-editorial mt-2 text-sm text-[#BFB8AC]">
                  {c.thesis}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Sculpted Safe-Campus Pact Island */}
      <section className="relative bg-[#EFECE0] px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[44px] bg-[#170204] p-8 text-[#F7F5E4] shadow-[0_32px_90px_rgba(23,2,4,0.28)] md:p-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Double-Halo Rounded Frame */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[36px] ring-1 ring-[#F7F5E4]/20 ring-offset-8 ring-offset-[#170204]">
                <img
                  src={INDUSTRIES_MEDIA.escuelasShield}
                  alt="Resguardo escolar en horario de salida"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/75 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full bg-[#170204]/88 border border-[#F7F5E4]/20 px-4 py-1.5 font-hud text-[9.5px] tracking-[0.22em] text-[#F7F5E4] uppercase backdrop-blur-md">
                  COMUNIDAD PROTEGIDA · TRATO HUMANO
                </span>
              </div>
            </div>

            {/* Right Interactive 3-Pillar Selector */}
            <div className="lg:col-span-6">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                PACTO DE CAMPUS SEGURO
              </span>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold md:text-5xl">
                Cuidado firme que transmite calma
                <span className="text-[#C22F29]">.</span>
              </h2>

              <div className="mt-8 divide-y divide-[#F7F5E4]/14 border-y border-[#F7F5E4]/14">
                {SAFE_CAMPUS_PILLARS.map((item, idx) => {
                  const active = pactIdx === idx;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setPactIdx(idx)}
                      className="w-full py-5 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-hud text-xs tracking-[0.22em] text-[#DF3733]">
                            {item.code}
                          </span>
                          <span
                            className={`font-display text-lg font-bold md:text-2xl ${
                              active ? 'text-[#F7F5E4]' : 'text-[#BFB8AC]/70'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span className="font-hud text-xs text-[#DF3733]">
                          {active ? '—' : '+'}
                        </span>
                      </div>
                      {active && (
                        <p className="font-sans-editorial mt-3 pl-9 text-sm leading-relaxed text-[#BFB8AC]">
                          {item.thesis}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Escuelas')}
                    data-cursor="COTIZAR"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>COTIZAR SEGURIDAD ESCOLAR</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <WhatsAppInlineButton
                    topic="Seguridad Privada para Escuelas"
                    variant="onDark"
                  />
                </div>

                <Link
                  to="/industrias/bancos"
                  data-cursor="SIGUIENTE"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                >
                  <span>03 · BANCOS →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InfiniteReviewsMarquee focus="personal" />
    </div>
  );
}
