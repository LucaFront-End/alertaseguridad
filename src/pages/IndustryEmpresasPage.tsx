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

interface IndustryEmpresasPageProps {
  onOpenContact: (topic?: string) => void;
}

const TOWER_LEVELS = [
  {
    floor: 'PB',
    code: 'LOBBY Y RECEPCIÓN',
    title: 'Anfitrionía blindada en traje ejecutivo.',
    thesis:
      'Recepción corporativa impecable en traje a la medida: registro digital de visitantes, validación de citas y control de torniquetes ópticos.',
    imageUrl: INDUSTRIES_MEDIA.empresasLobby,
    tags: ['Traje Ejecutivo', 'Torniquetes', 'Atención Directa'],
  },
  {
    floor: 'N2',
    code: 'ACCESOS Y ESTACIONAMIENTOS',
    title: 'Coordinación táctica en uniforme.',
    thesis:
      'Control vehicular de ejecutivos y mensajería, cobertura en andenes corporativos y proyectos temporales para mudanzas o juntas anuales.',
    imageUrl: INDUSTRIES_MEDIA.empresasTower,
    tags: ['Uniforme Táctico', 'Control Vehicular', 'Proyectos Temporales'],
  },
  {
    floor: 'PH',
    code: 'PISO DIRECTIVO 24/7',
    title: 'Continuidad ejecutiva día y noche.',
    thesis:
      'Custodia 24/7 para salas de consejo, centros de datos internos y activaciones con urgencia sin interrumpir el ritmo de trabajo.',
    imageUrl: '/images/reviews/review-torre-financiera.jpg',
    tags: ['Seguridad 24/7', 'Salas Directivas', 'Urgencias'],
  },
];

export function IndustryEmpresasPage({
  onOpenContact,
}: IndustryEmpresasPageProps) {
  const splitRef = useRef<HTMLDivElement>(null);
  const elevatorRef = useRef<HTMLDivElement>(null);
  const [floorIdx, setFloorIdx] = useState(0);

  // Act 1: Dual-Horizon Split Canvas
  const { scrollYProgress: splitProgress } = useScroll({
    target: splitRef,
    offset: ['start start', 'end end'],
  });
  const splitSmooth = useSpring(splitProgress, { stiffness: 110, damping: 26 });

  const frameY = useTransform(splitSmooth, [0, 1], ['14%', '-8%']);
  const frameRadius = useTransform(splitSmooth, [0, 0.75], [48, 28]);

  // Act 2: Vertical Tower Elevator Shaft
  const { scrollYProgress: elevProgress } = useScroll({
    target: elevatorRef,
    offset: ['start start', 'end end'],
  });
  const elevSmooth = useSpring(elevProgress, { stiffness: 120, damping: 26 });
  const shaftY = useTransform(elevSmooth, [0, 1], ['82%', '12%']);

  useMotionValueEvent(elevProgress, 'change', (latest) => {
    const idx = Math.min(2, Math.max(0, Math.floor(latest * 3 * 0.999)));
    if (idx !== floorIdx) setFloorIdx(idx);
  });

  const activeFloor = TOWER_LEVELS[floorIdx] ?? TOWER_LEVELS[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky Dual-Horizon Split Canvas */}
      <section className="relative">
        <div
          ref={splitRef}
          className="relative hidden h-[225vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden">
            {/* Dual Split Horizon Backdrop */}
            <div className="pointer-events-none absolute inset-0 flex flex-col">
              <div className="h-[54%] w-full bg-[#F7F5E4]" />
              <div className="h-[46%] w-full bg-[#170204]" />
            </div>

            {/* Top Ivory Typography */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-10 pt-24 text-[#170204] lg:px-14">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                INDUSTRIA 04 · EMPRESAS Y CORPORATIVOS
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                TRAJE EJECUTIVO O UNIFORME · 24/7
              </span>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-10 lg:px-14">
              <h1 className="font-display max-w-4xl text-center text-[clamp(2.3rem,4.8vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
                Tu sede corporativa, impecable y blindada
                <span className="text-[#C22F29]">.</span>
              </h1>

              <motion.div
                style={{ y: frameY, borderRadius: frameRadius }}
                className="relative mt-6 h-[46vh] w-full max-w-[960px] overflow-hidden shadow-[0_36px_90px_rgba(0,0,0,0.45)] will-change-transform"
              >
                <img
                  src={INDUSTRIES_MEDIA.empresasLobby}
                  alt="Seguridad privada en lobby corporativo"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-10 pb-8 font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase lg:px-14">
              <span>ANFITRIONÍA Y CONTROL DE ACCESOS</span>
              <span>DESLIZA PARA SUBIR POR EL EDIFICIO</span>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="bg-[#170204] px-6 pt-28 pb-16 text-[#F7F5E4] md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            INDUSTRIA 04 · EMPRESAS
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Tu sede corporativa, impecable y blindada
            <span className="text-[#C22F29]">.</span>
          </h1>
          <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[28px]">
            <img
              src={INDUSTRIES_MEDIA.empresasLobby}
              alt="Seguridad corporativa para empresas"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Vertical Tower Elevator Shaft (Obsidian #170204) */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div
          ref={elevatorRef}
          className="relative hidden h-[280vh] w-full md:block"
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                NIVELES CORPORATIVOS CUBIERTOS
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                PISO {activeFloor.floor} · {activeFloor.code}
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-10">
              {/* Vertical Elevator Shaft Indicator */}
              <div className="col-span-2 flex flex-col items-center">
                <div className="relative h-[44vh] w-[2px] bg-[#4F3F3C]/50">
                  <motion.div
                    style={{ top: shaftY }}
                    className="absolute left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C22F29] font-display text-sm font-bold text-[#F7F5E4] shadow-lg"
                  >
                    {activeFloor.floor}
                  </motion.div>
                </div>
              </div>

              {/* Center Visual Window */}
              <div className="col-span-5">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[36px] border border-[#F7F5E4]/14 shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeFloor.floor}
                      src={activeFloor.imageUrl}
                      alt={activeFloor.title}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Floor Details */}
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFloor.floor}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                  >
                    <span className="font-hud text-xs tracking-[0.26em] text-[#DF3733] uppercase">
                      NIVEL {activeFloor.floor} · {activeFloor.code}
                    </span>
                    <h2 className="font-display mt-3 text-4xl leading-[1.04] font-extrabold text-[#F7F5E4]">
                      {activeFloor.title}
                    </h2>
                    <p className="font-sans-editorial mt-5 text-base leading-relaxed font-light text-[#BFB8AC]">
                      {activeFloor.thesis}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeFloor.tags.map((tag) => (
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
          </div>
        </div>

        {/* Mobile Cards + Bottom CTA */}
        <div className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] space-y-8 md:hidden">
            {TOWER_LEVELS.map((lvl) => (
              <div
                key={lvl.floor}
                className="overflow-hidden rounded-[28px] border border-[#F7F5E4]/14 bg-[#220609] p-5"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={lvl.imageUrl}
                    alt={lvl.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-hud mt-4 block text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                  NIVEL {lvl.floor} · {lvl.code}
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold">{lvl.title}</h2>
                <p className="font-sans-editorial mt-2 text-sm text-[#BFB8AC]">
                  {lvl.thesis}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#F7F5E4]/14 pt-10 md:px-4">
            <button
              type="button"
              onClick={() => onOpenContact('Empresas')}
              data-cursor="COTIZAR"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
            >
              <span>COTIZAR SEGURIDAD EMPRESARIAL</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <Link
              to="/industrias/eventos"
              data-cursor="SIGUIENTE"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/25 px-6 py-4 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
            >
              <span>05 · EVENTOS →</span>
            </Link>
          </div>
        </div>
      </section>

      <InfiniteReviewsMarquee focus="supervision" />
    </div>
  );
}
