import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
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

interface ServicePrevencionRiesgosPageProps {
  onOpenContact: (topic?: string) => void;
  onOpenBrochure?: () => void;
}

const VULNERABILITY_PINS = [
  {
    id: 'infra',
    num: '01',
    label: 'Infraestructura',
    note: 'Puntos ciegos, bardas e iluminación.',
    x: '22%',
    y: '34%',
    threshold: 0.22,
  },
  {
    id: 'personal',
    num: '02',
    label: 'Personal',
    note: 'Protocolos de acceso y turnos.',
    x: '46%',
    y: '58%',
    threshold: 0.46,
  },
  {
    id: 'flujo',
    num: '03',
    label: 'Flujo Operativo',
    note: 'Entradas de carga, visitas y vehículos.',
    x: '68%',
    y: '36%',
    threshold: 0.68,
  },
  {
    id: 'exposicion',
    num: '04',
    label: 'Exposición',
    note: 'Entorno externo y nivel de riesgo.',
    x: '84%',
    y: '62%',
    threshold: 0.84,
  },
];

export function ServicePrevencionRiesgosPage({
  onOpenContact,
  onOpenBrochure,
}: ServicePrevencionRiesgosPageProps) {
  const scannerRef = useRef<HTMLElement>(null);
  const pullbackRef = useRef<HTMLElement>(null);
  const [scanPct, setScanPct] = useState(14);
  const [lensSplit, setLensSplit] = useState(52);
  const serviceExcerpt =
    SERVICE_EDITORIAL_PROFILES['prevencion-riesgos'].excerpt;

  // Act 1: X-Ray Architectural Laser Scanner
  const { scrollYProgress: scanProgress } = useScroll({
    target: scannerRef,
    offset: ['start start', 'end end'],
  });
  const scanSmooth = useSpring(scanProgress, { stiffness: 120, damping: 26 });

  useMotionValueEvent(scanSmooth, 'change', (v) => {
    setScanPct(Math.round(14 + v * 86));
  });

  const laserLeft = useTransform(scanSmooth, [0, 1], ['14%', '100%']);
  const xrayClip = useTransform(
    scanSmooth,
    [0, 1],
    ['inset(0% 86% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );

  // Act 2: Sticky Camera Pull-Back Mosaic
  const { scrollYProgress: pullProgress } = useScroll({
    target: pullbackRef,
    offset: ['start start', 'end end'],
  });
  const pullSmooth = useSpring(pullProgress, { stiffness: 105, damping: 24 });

  const centerScale = useTransform(pullSmooth, [0, 0.78], [1.95, 1]);
  const satellitesOpacity = useTransform(pullSmooth, [0.28, 0.78], [0, 1]);
  const satellitesScale = useTransform(pullSmooth, [0.28, 0.78], [0.85, 1]);

  return (
    <div className="w-full">
      {/* ACT 1: X-Ray Architectural Laser Scanner Sticky Hero */}
      <section
        ref={scannerRef}
        className="relative h-[250vh] w-full bg-[#F7F5E4] text-[#170204]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-8 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 md:flex-row md:items-end max-md:gap-2">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                SERVICIO 02 · PREVENCIÓN Y RIESGOS
              </span>
              <h1 className="font-display mt-2 text-[clamp(2.2rem,4.6vw,4.3rem)] max-md:text-[clamp(1.9rem,8vw,2.6rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
                Anticiparse es proteger mejor
                <span className="text-[#C22F29]">.</span>
              </h1>
              <p className="font-sans-editorial mt-3 max-w-2xl text-sm leading-relaxed text-[#4F3F3C] md:text-base max-md:mt-2 max-md:text-[12.5px] max-md:leading-snug">
                {serviceExcerpt}
              </p>
            </div>
            <div className="font-hud text-[11px] tracking-[0.24em] text-[#4F3F3C] uppercase max-md:text-[10px]">
              ESCANEO PERIMETRAL · <span className="text-[#C22F29]">{scanPct}%</span>
            </div>
          </div>

          {/* Central Laser-Scanned Architectural Stage */}
          <div className="relative mx-auto my-auto h-[50vh] w-full max-w-[1360px] overflow-hidden rounded-[36px] shadow-[0_28px_70px_-15px_rgba(23,2,4,0.2)] max-md:h-[34vh] max-md:rounded-[24px]">
            {/* Base Natural Facility Photo */}
            <img
              src={SERVICES_MEDIA.facilityDiagA}
              alt="Instalación industrial bajo análisis preventivo"
              className="h-full w-full object-cover"
            />

            {/* X-Ray Diagnostic Overlay Revealed by Scroll Laser */}
            <motion.div
              style={{ clipPath: xrayClip }}
              className="absolute inset-0 bg-[#170204]"
            >
              <img
                src={SERVICES_MEDIA.facilityDiagA}
                alt="Capa de diagnóstico de vulnerabilidades"
                className="h-full w-full object-cover opacity-55 contrast-125 grayscale"
              />
              {/* Subtle Architectural Diagnostic Vector Overlay */}
              <svg
                viewBox="0 0 1200 500"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <line
                  x1="0"
                  y1="250"
                  x2="1200"
                  y2="250"
                  stroke="#DF3733"
                  strokeOpacity="0.28"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="552"
                  cy="290"
                  r="110"
                  stroke="#DF3733"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <path
                  d="M 264 170 L 552 290 L 816 180 L 1008 310"
                  stroke="#DF3733"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>

              {/* 4 Pulsing Vulnerability Pins */}
              {VULNERABILITY_PINS.map((pin) => {
                const isRevealed = scanPct / 100 >= pin.threshold;
                return (
                  <div
                    key={pin.id}
                    style={{ left: pin.x, top: pin.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                      isRevealed ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 rounded-full bg-[#170204]/90 px-3.5 py-2 text-[#F7F5E4] ring-1 ring-[#DF3733]/70 backdrop-blur-md max-md:gap-1.5 max-md:px-2.5 max-md:py-1">
                      <span className="h-2 w-2 animate-ping rounded-full bg-[#DF3733] max-md:h-1.5 max-md:w-1.5" />
                      <div className="leading-tight">
                        <span className="font-hud block text-[9px] tracking-[0.2em] text-[#DF3733] uppercase max-md:text-[8px] max-md:tracking-[0.14em] whitespace-nowrap">
                          {pin.num} · {pin.label}
                        </span>
                        <span className="font-sans-editorial hidden text-[11px] text-[#BFB8AC] sm:block">
                          {pin.note}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Crimson Vertical Laser Scanline */}
            <motion.div
              style={{ left: laserLeft }}
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#DF3733] shadow-[0_0_24px_4px_rgba(223,55,51,0.75)]"
            />
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#170204]/15 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
            <span>ANÁLISIS FÍSICO · OPERATIVO · ESTRUCTURAL</span>
            <span>DESLIZA PARA ESCANEAR</span>
          </div>
        </div>
      </section>

      {/* ACT 2: Sticky Camera Pull-Back Mosaic */}
      <section
        ref={pullbackRef}
        className="relative h-[270vh] w-full bg-[#170204] text-[#F7F5E4]"
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-10 md:px-14 max-md:pt-20 max-md:pb-18">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
              APLICACIONES CLAVE
            </span>
            <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
              VISIÓN INTEGRAL DE SITIO
            </span>
          </div>

          <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center">
            {/* 4 Surrounding Organic Satellites Revealed as Camera Pulls Back */}
            <motion.div
              style={{ opacity: satellitesOpacity, scale: satellitesScale }}
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <div className="absolute top-[8%] left-[4%] w-56 rounded-[28px] bg-[#220609]/95 p-5 shadow-xl">
                <span className="font-hud text-[9px] tracking-[0.24em] text-[#DF3733] uppercase">
                  01 · PRE-ARRANQUE
                </span>
                <p className="font-display mt-1.5 text-xl font-bold">
                  Nuevos Proyectos
                </p>
              </div>

              <div className="absolute top-[10%] right-[4%] w-56 rounded-[28px] bg-[#220609]/95 p-5 shadow-xl">
                <span className="font-hud text-[9px] tracking-[0.24em] text-[#DF3733] uppercase">
                  02 · AUDITORÍA
                </span>
                <p className="font-display mt-1.5 text-xl font-bold">
                  Zonas Vulnerables
                </p>
              </div>

              <div className="absolute bottom-[10%] left-[6%] w-56 rounded-[28px] bg-[#220609]/95 p-5 shadow-xl">
                <span className="font-hud text-[9px] tracking-[0.24em] text-[#DF3733] uppercase">
                  03 · ESCALAMIENTO
                </span>
                <p className="font-display mt-1.5 text-xl font-bold">
                  Ampliaciones
                </p>
              </div>

              <div className="absolute right-[6%] bottom-[10%] w-60 rounded-[28px] bg-[#C22F29] p-5 shadow-xl">
                <span className="font-hud text-[9px] tracking-[0.24em] text-[#170204] uppercase">
                  04 · ENTREGABLE
                </span>
                <p className="font-display mt-1.5 text-xl font-bold text-[#F7F5E4]">
                  Plan Preventivo Accionable
                </p>
              </div>
            </motion.div>

            {/* Center Zooming Lens Plate */}
            <motion.div
              style={{ scale: centerScale }}
              className="relative z-10 w-[78vw] max-w-md overflow-hidden rounded-[36px] shadow-[0_30px_90px_rgba(0,0,0,0.65)] will-change-transform max-md:w-[54vw] max-md:rounded-[26px]"
            >
              <img
                src={SERVICES_MEDIA.facilityDiagB}
                alt="Plan estratégico de prevención de riesgos"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#170204]/80 via-transparent to-transparent" />
              <p className="font-display absolute inset-x-6 bottom-5 text-center text-lg font-bold text-[#F7F5E4] max-md:inset-x-3 max-md:bottom-3 max-md:text-xs">
                Cada hallazgo se convierte en acción concreta.
              </p>
            </motion.div>
          </div>

          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-3 border-t border-[#4F3F3C]/45 pt-4 font-hud text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase md:hidden">
            <span>01 · NUEVOS PROYECTOS</span>
            <span>02 · ZONAS VULNERABLES</span>
            <span>03 · AMPLIACIONES</span>
            <span>04 · PLAN PREVENTIVO</span>
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Before / After Vulnerability Lens Slider + Portal */}
      <section className="bg-[#F7F5E4] py-24 text-[#170204] md:py-32">
        <div className="mx-auto max-w-[1280px] px-6 md:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                COMPARATIVA VISUAL
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
                De exposición ciega a control preventivo
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#4F3F3C] uppercase">
              ARRASTRA EL COMPARADOR ({lensSplit}%)
            </span>
          </div>

          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[36px] shadow-[0_24px_60px_-15px_rgba(23,2,4,0.2)] max-md:aspect-[4/3] max-md:rounded-[24px]">
            {/* Right: Protected Standard */}
            <img
              src={SERVICES_MEDIA.tacticalHorizon}
              alt="Perímetro protegido con estudio aplicado"
              className="h-full w-full object-cover"
            />
            <span className="absolute right-5 bottom-5 rounded-full bg-[#170204]/90 px-4 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4] uppercase max-md:right-3 max-md:bottom-3 max-md:px-2.5 max-md:py-1 max-md:text-[8px] max-md:tracking-[0.14em]">
              CON ESTUDIO PREVENTIVO
            </span>

            {/* Left: Unassessed Raw View */}
            <div
              style={{ clipPath: `inset(0 ${100 - lensSplit}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src={SERVICES_MEDIA.tacticalHorizon}
                alt="Instalación sin evaluación de riesgo"
                className="h-full w-full object-cover opacity-80 contrast-75 grayscale"
              />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#C22F29] px-4 py-1.5 font-hud text-[10px] tracking-[0.22em] text-[#F7F5E4] uppercase max-md:bottom-3 max-md:left-3 max-md:px-2.5 max-md:py-1 max-md:text-[8px] max-md:tracking-[0.14em]">
                SIN DIAGNÓSTICO
              </span>
            </div>

            {/* Divider Line */}
            <div
              style={{ left: `${lensSplit}%` }}
              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#DF3733]"
            />

            <input
              type="range"
              min={15}
              max={85}
              value={lensSplit}
              onChange={(e) => setLensSplit(Number(e.target.value))}
              aria-label="Comparar antes y después del estudio de prevención"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenContact('Prevención y Riesgos')}
                data-cursor="COTIZAR"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
              >
                <span>AGENDAR ESTUDIO EN SITIO</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <WhatsAppInlineButton
                topic="Estudio de Áreas de Prevención y Riesgos"
                variant="onLight"
              />
            </div>

            <Link
              to="/servicios/revision-de-personal"
              data-cursor="SIGUIENTE"
              className="inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29]"
            >
              <span>03 · REVISIÓN DE PERSONAL →</span>
            </Link>
          </div>
        </div>
      </section>

      <ServiceEditorialAndFaq
        serviceKey="prevencion-riesgos"
        onOpenContact={onOpenContact}
        onOpenBrochure={onOpenBrochure}
      />

      <InfiniteReviewsMarquee focus="prevencion" />
    </div>
  );
}
