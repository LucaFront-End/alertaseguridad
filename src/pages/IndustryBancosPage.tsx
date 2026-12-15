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

interface IndustryBancosPageProps {
  onOpenContact: (topic?: string) => void;
}

const BANK_LAYERS = [
  {
    roman: 'I',
    code: 'PRESENCIA Y DISCRECIÓN',
    title: 'Traje ejecutivo o uniforme bancario.',
    thesis:
      'Especialistas seleccionados para atención en lobby financiero, exclusas y cajas con trato cortés y presencia imponente.',
    imageUrl: INDUSTRIES_MEDIA.bancosVault,
    pills: ['Traje o Uniforme', 'Vestíbulo y Cajas', 'Trato VIP'],
  },
  {
    roman: 'II',
    code: 'APERTURA Y EXCLUSAS',
    title: 'Protocolos críticos de traslado.',
    thesis:
      'Verificación de entorno previo a apertura y cierre de sucursal, control de zonas restringidas y coordinación con valores.',
    imageUrl: INDUSTRIES_MEDIA.bancosTransfer,
    pills: ['Apertura Segura', 'Exclusas', 'Control de Área'],
  },
  {
    roman: 'III',
    code: 'CONTINUIDAD SIN FALLAS',
    title: 'Respaldo 24/7 y relevo de urgencia.',
    thesis:
      'Monitoreo nocturno 365 días, proyectos temporales por remodelación de sucursal y sustitución inmediata ante cualquier imprevisto.',
    imageUrl: '/images/reviews/review-torre-financiera.jpg',
    pills: ['Cobertura 24/7', 'Remodelaciones', 'Urgencias'],
  },
];

const ATTIRE_MODES = {
  patrimonial: {
    label: 'BANCA PATRIMONIAL · TRAJE EJECUTIVO',
    headline: 'Presencia sastre en salones privados.',
    thesis:
      'Especialistas en traje ejecutivo oscuro con intercomunicación discreta para atender salas patrimoniales, oficinas de inversión y citas VIP.',
    imageUrl: INDUSTRIES_MEDIA.bancosExecutive,
    specs: [
      'Traje oscuro de etiqueta y trato ejecutivo.',
      'Resguardo discreto en salas privadas y juntas patrimoniales.',
      'Continuidad garantizada en horario extendido y urgencias.',
    ],
  },
  sucursal: {
    label: 'SUCURSAL Y CAJEROS · UNIFORME INSTITUCIONAL',
    headline: 'Disuasión visible y control en exclusas.',
    thesis:
      'Guardias certificados en uniforme institucional para salas de atención, zonas de cajeros 24/7, aperturas, cierres y obras temporales.',
    imageUrl: INDUSTRIES_MEDIA.bancosTransfer,
    specs: [
      'Uniforme institucional de alta visibilidad disuasiva.',
      'Protocolo estricto de apertura, cierre y zonas de cajeros.',
      'Cobertura temporal por remodelación y relevos inmediatos.',
    ],
  },
};

export function IndustryBancosPage({
  onOpenContact,
}: IndustryBancosPageProps) {
  const vaultRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const [layerIdx, setLayerIdx] = useState(0);
  const [attire, setAttire] = useState<'patrimonial' | 'sucursal'>(
    'patrimonial'
  );

  // Act 1: Vault Monolith Sliding Doors
  const { scrollYProgress: vaultProgress } = useScroll({
    target: vaultRef,
    offset: ['start start', 'end end'],
  });
  const vaultSmooth = useSpring(vaultProgress, { stiffness: 110, damping: 26 });

  const leftDoorX = useTransform(vaultSmooth, [0, 0.72], ['0%', '-100%']);
  const rightDoorX = useTransform(vaultSmooth, [0, 0.72], ['0%', '100%']);
  const seamOpacity = useTransform(vaultSmooth, [0, 0.3], [1, 0]);
  const revealScale = useTransform(vaultSmooth, [0, 0.85], [1.14, 1]);

  // Act 2: Stepped Diagonal Vault Protocol Deck
  const { scrollYProgress: deckProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(deckProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== layerIdx) setLayerIdx(idx);
  });

  const activeLayer = BANK_LAYERS[layerIdx] ?? BANK_LAYERS[0];
  const activeAttire = ATTIRE_MODES[attire];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky Vault Monolith Sliding Doors */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div
          ref={vaultRef}
          className="relative hidden h-[230vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden">
            {/* Revealed Financial Sanctuary Behind Vault Doors */}
            <motion.img
              src={INDUSTRIES_MEDIA.bancosVault}
              alt="Seguridad privada de grado bancario"
              style={{ scale: revealScale }}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#170204] via-[#170204]/45 to-[#170204]/70" />

            {/* Left Sliding Matte Door */}
            <motion.div
              style={{ x: leftDoorX }}
              className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-[#DF3733]/35 bg-[#170204] pr-10 will-change-transform"
            >
              <span className="font-display text-7xl font-extrabold tracking-tight text-[#F7F5E4]/14 uppercase">
                GRADO
              </span>
            </motion.div>

            {/* Right Sliding Matte Door */}
            <motion.div
              style={{ x: rightDoorX }}
              className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l border-[#DF3733]/35 bg-[#170204] pl-10 will-change-transform"
            >
              <span className="font-display text-7xl font-extrabold tracking-tight text-[#F7F5E4]/14 uppercase">
                BANCARIO
              </span>
            </motion.div>

            {/* Center 1px Crimson Locking Seam */}
            <motion.div
              style={{ opacity: seamOpacity }}
              className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[1px] -translate-x-1/2 bg-[#DF3733]"
            />

            {/* Foreground Telemetry & Headline */}
            <div className="relative z-40 mx-auto flex w-full max-w-[1440px] items-center justify-between px-10 pt-24 lg:px-14">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                INDUSTRIA 03 · BANCOS E INSTITUCIONES FINANCIERAS
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#F7F5E4]/80 uppercase">
                TRAJE EJECUTIVO O UNIFORME · 24/7
              </span>
            </div>

            <div className="relative z-40 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-10 pb-14 lg:px-14">
              <h1 className="font-display max-w-4xl text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                Precisión silenciosa de grado financiero
                <span className="text-[#C22F29]">.</span>
              </h1>
              <div className="mt-8 flex items-center justify-between border-t border-[#F7F5E4]/20 pt-4 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                <span>SUCURSALES · BÓVEDAS · REMODELACIONES TEMPORALES</span>
                <span>DESLIZA PARA ABRIR EXCLUSAS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            INDUSTRIA 03 · BANCOS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Precisión silenciosa de grado financiero
            <span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
            Elementos evaluados en traje ejecutivo o uniforme para sucursales, exclusas, apertura y cierre seguro.
          </p>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px]">
            <img
              src={INDUSTRIES_MEDIA.bancosVault}
              alt="Seguridad privada para bancos"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <button
              type="button"
              onClick={() => onOpenContact('Bancos')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
            >
              <span>COTIZAR SUCURSAL</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <WhatsAppInlineButton
              topic="Seguridad Privada para Bancos"
              variant="onDark"
              className="max-sm:w-full max-sm:justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Stepped Diagonal Vault Protocol Deck (Warm Ivory) */}
      <section className="relative bg-[#F7F5E4] text-[#170204]">
        <div
          ref={deckRef}
          className="relative hidden h-[280vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                PROTOCOLO EN TRES ESCALONES
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                {activeLayer.roman} / III · {activeLayer.code}
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-12">
              {/* Left Active Protocol Details */}
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer.roman}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                  >
                    <span className="font-display text-6xl font-extrabold text-[#C22F29]">
                      {activeLayer.roman}.
                    </span>
                    <h2 className="font-display mt-3 text-4xl leading-[1.02] font-extrabold tracking-tight text-[#170204]">
                      {activeLayer.title}
                    </h2>
                    <p className="font-sans-editorial mt-5 text-base leading-relaxed text-[#4F3F3C]">
                      {activeLayer.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeLayer.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-[#170204]/20 px-4 py-1.5 font-hud text-[10px] tracking-[0.2em] text-[#170204] uppercase"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Stepped Diagonal Stack */}
              <div className="col-span-7 relative h-[54vh]">
                {BANK_LAYERS.map((layer, idx) => {
                  const offsetStep = (idx - layerIdx) * 34;
                  const isFocused = idx === layerIdx;
                  return (
                    <motion.div
                      key={layer.roman}
                      animate={{
                        x: offsetStep,
                        y: offsetStep * 0.65,
                        scale: isFocused ? 1 : 0.94,
                        opacity: idx < layerIdx ? 0.2 : isFocused ? 1 : 0.48,
                        zIndex: isFocused ? 30 : 20 - Math.abs(idx - layerIdx),
                      }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 overflow-hidden rounded-[36px] border border-[#170204]/15 shadow-[0_30px_80px_-15px_rgba(23,2,4,0.28)]"
                    >
                      <img
                        src={layer.imageUrl}
                        alt={layer.title}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stack */}
        <div className="px-6 py-16 md:hidden">
          <div className="mx-auto max-w-[1440px] space-y-8">
            {BANK_LAYERS.map((layer) => (
              <div
                key={layer.roman}
                className="overflow-hidden rounded-[28px] border border-[#170204]/12 bg-white/60 p-5"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={layer.imageUrl}
                    alt={layer.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-hud mt-4 block text-[10px] tracking-[0.22em] text-[#C22F29] uppercase">
                  {layer.roman} · {layer.code}
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold">
                  {layer.title}
                </h2>
                <p className="font-sans-editorial mt-2 text-sm text-[#4F3F3C]">
                  {layer.thesis}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Interactive Dual-Attire Financial Switcher (Obsidian #170204) */}
      <section className="relative bg-[#170204] py-24 text-[#F7F5E4] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F7F5E4]/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                DOS NIVELES DE PORTE FINANCIERO
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
                Elige el perfil según tu inmueble
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#F7F5E4]/18 bg-[#220609] p-1.5">
              {(['patrimonial', 'sucursal'] as const).map((key) => {
                const selected = attire === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAttire(key)}
                    className={`rounded-full px-5 py-2.5 font-hud text-[10px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#C22F29] text-[#F7F5E4]'
                        : 'text-[#BFB8AC] hover:text-[#F7F5E4]'
                    }`}
                  >
                    {ATTIRE_MODES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={attire}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38 }}
              className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[36px] border border-[#F7F5E4]/14 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                  <img
                    src={activeAttire.imageUrl}
                    alt={activeAttire.label}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl leading-[1.06] font-extrabold text-[#F7F5E4] md:text-4xl">
                  {activeAttire.headline}
                </h3>
                <p className="font-sans-editorial mt-4 text-base leading-relaxed font-light text-[#BFB8AC]">
                  {activeAttire.thesis}
                </p>

                <ul className="mt-8 divide-y divide-[#F7F5E4]/14 border-y border-[#F7F5E4]/14">
                  {activeAttire.specs.map((spec, idx) => (
                    <li key={spec} className="flex items-baseline gap-4 py-4">
                      <span className="font-hud text-xs text-[#DF3733]">
                        0{idx + 1}
                      </span>
                      <span className="font-sans-editorial text-sm font-light text-[#F7F5E4]/90 md:text-base">
                        {spec}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenContact('Bancos')}
                      data-cursor="COTIZAR"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                    >
                      <span>COTIZAR SEGURIDAD BANCARIA</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <WhatsAppInlineButton
                      topic="Seguridad Privada para Bancos"
                      variant="onDark"
                    />
                  </div>

                  <Link
                    to="/industrias/empresas"
                    data-cursor="SIGUIENTE"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                  >
                    <span>04 · EMPRESAS →</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <InfiniteReviewsMarquee focus="prevencion" />
    </div>
  );
}
