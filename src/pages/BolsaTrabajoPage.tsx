import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, MapPin } from 'lucide-react';
import { fetchJobVacancies, submitJobApplication } from '../lib/wixHeadless';
import { buildJobSummaryWhatsAppUrl, NL_CITY_OPTIONS } from '../lib/whatsapp';
import { WhatsAppIcon, WhatsAppInlineButton } from '../components/shared/WhatsAppInlineButton';
import type { JobVacancy } from '../types/cms';

const AREAS = [
  'Todas',
  'Operaciones',
  'Corporativo',
  'Supervisión',
  'Monitoreo',
] as const;

const CAREER_TRACKS = [
  {
    index: '01',
    area: 'Operaciones',
    title: 'Guardia Intramuros Táctico',
    shift: 'TURNOS 12x12 y 24x24 · UNIFORME TÁCTICO',
    thesis:
      'Primera línea en fábricas, parques logísticos, escuelas y casetas en Monterrey, Apodaca, Pesquería y Allende.',
    imageUrl: '/images/industries/industry-fabricas-gate.jpg',
  },
  {
    index: '02',
    area: 'Corporativo',
    title: 'Especialista en Traje Ejecutivo',
    shift: 'LUNES A SÁBADO · TRAJE SASTRE',
    thesis:
      'Anfitrionía y control de accesos en torres corporativas, banca patrimonial y eventos VIP en San Pedro Garza García.',
    imageUrl: '/images/industries/industry-empresas-lobby.jpg',
  },
  {
    index: '03',
    area: 'Supervisión',
    title: 'Supervisor Móvil en Patrulla',
    shift: 'RUTA METROPOLITANA · UNIDAD ASIGNADA',
    thesis:
      'Auditorías de campo, visitas aleatorias en turno nocturno, relevos prioritarios y liderazgo de equipos.',
    imageUrl: '/images/services/service-supervision-campo.jpg',
  },
  {
    index: '04',
    area: 'Monitoreo',
    title: 'Monitorista Central 24/7',
    shift: 'CENTRAL CLIMATIZADA · CCTV Y GPS',
    thesis:
      'Coordinación de cámaras activas, seguimiento GPS de patrullas y enlace en vivo ante proyectos temporales y urgencias.',
    imageUrl: '/images/industries/industry-hub-command.jpg',
  },
];

const GENERAL_VACANCY_ID = 'vac-postulacion-general';

export function BolsaTrabajoPage() {
  const { pathname } = useLocation();
  const heroRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const vacanciesRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);

  const [trackIdx, setTrackIdx] = useState(0);
  const [vacancies, setVacancies] = useState<JobVacancy[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>('Todas');
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('Todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Application form fields synced to Bolsadetrabajo
  const [vacancyId, setVacancyId] = useState<string>('vac-guardia-intramuros');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<string>('Monterrey');
  const [shiftPreference, setShiftPreference] = useState('Turnos 12x12');
  const [attirePreference, setAttirePreference] = useState('Uniforme Táctico');
  const [experience, setExperience] = useState('');
  const [cvUrl, setCvUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [appRef, setAppRef] = useState<string | null>(null);

  // Act 1: Sticky Dual-Porte Opening
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });
  const heroSmooth = useSpring(heroProgress, { stiffness: 110, damping: 26 });
  const leftPortraitY = useTransform(heroSmooth, [0, 0.85], ['12%', '-6%']);
  const rightPortraitY = useTransform(heroSmooth, [0, 0.85], ['-12%', '6%']);

  // Act 2: Sticky 4-Path Trajectory Reel
  const { scrollYProgress: trackProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(trackProgress, 'change', (latest) => {
    const idx = Math.min(
      CAREER_TRACKS.length - 1,
      Math.max(0, Math.floor(latest * CAREER_TRACKS.length * 0.999))
    );
    if (idx !== trackIdx) setTrackIdx(idx);
  });

  useEffect(() => {
    fetchJobVacancies().then((list) => {
      setVacancies(list);
      if (list[0]) {
        setVacancyId(list[0].id);
        setExpandedId(list[0].id);
      }
    });
  }, []);

  const cityFilterOptions = [
    'Todas',
    ...Array.from(new Set(vacancies.map((v) => v.city))),
  ];

  const filtered = vacancies.filter((v) => {
    const areaOk = selectedArea === 'Todas' || v.area === selectedArea;
    const cityOk =
      selectedCityFilter === 'Todas' || v.city === selectedCityFilter;
    return areaOk && cityOk;
  });

  const activeVacancy =
    vacancyId === GENERAL_VACANCY_ID
      ? undefined
      : vacancies.find((v) => v.id === vacancyId) ?? vacancies[0];

  const selectedVacancyTitle =
    vacancyId === GENERAL_VACANCY_ID
      ? 'Postulación General / Espontánea'
      : activeVacancy?.title ?? 'Guardia de Seguridad';

  const handleApplyClick = (vacancy: JobVacancy) => {
    setVacancyId(vacancy.id);
    setCity(vacancy.city);
    setAttirePreference(
      vacancy.area === 'Corporativo'
        ? 'Traje Ejecutivo'
        : vacancy.area === 'Supervisión'
          ? 'Supervisión Móvil'
          : 'Uniforme Táctico'
    );
    setAppRef(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterAreaFromTrack = (area: string) => {
    setSelectedArea(area);
    vacanciesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitting(true);

    const result = await submitJobApplication({
      vacancyId,
      vacancyTitle: selectedVacancyTitle,
      area: activeVacancy?.area || 'General',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      shiftPreference,
      attirePreference,
      availability: 'Inmediata',
      experience: experience.trim(),
      cvUrl: cvUrl.trim() || undefined,
      sourcePage: pathname,
    });

    setSubmitting(false);
    if (result.ok) {
      setAppRef(result.referenceCode);
    }
  };

  const whatsappSummaryUrl = buildJobSummaryWhatsAppUrl({
    vacancyTitle: selectedVacancyTitle,
    name,
    phone,
    email,
    city,
    shiftPreference: `${shiftPreference} · ${attirePreference}`,
    experience,
    referenceCode: appRef ?? undefined,
    sourcePage: pathname,
  });

  const activeTrack = CAREER_TRACKS[trackIdx] ?? CAREER_TRACKS[0];

  return (
    <div className="w-full">
      {/* ACT 1: Sticky Dual-Porte Career Opening (Obsidian #170204) */}
      <section className="relative bg-[#170204] text-[#F7F5E4]">
        <div ref={heroRef} className="relative hidden h-[215vh] w-full md:block">
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#F7F5E4]/14 pb-4">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
                BOLSA DE TRABAJO · CARRERA EN ALERTA
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                IMSS 100% DÍA 1 · MONTERREY, PESQUERÍA Y ALLENDE
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-8">
              {/* Left Opposing Capsule: Tactical Uniform */}
              <motion.div
                style={{ y: leftPortraitY }}
                className="col-span-3 will-change-transform"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[28px] border border-[#F7F5E4]/14 shadow-2xl">
                  <img
                    src="/images/services/service-guardia-intramuros.jpg"
                    alt="Guardia con uniforme táctico"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#170204]/85 px-3 py-1 font-hud text-[9px] tracking-[0.18em] text-[#F7F5E4] uppercase backdrop-blur-md">
                    UNIFORME TÁCTICO
                  </span>
                </div>
              </motion.div>

              {/* Center Monumental Typography */}
              <div className="col-span-6 text-center px-4">
                <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#F7F5E4]">
                  Tu disciplina merece respaldo real
                  <span className="text-[#C22F29]">.</span>
                </h1>
                <p className="font-sans-editorial mx-auto mt-5 max-w-lg text-base leading-relaxed font-light text-[#BFB8AC]">
                  Únete a una empresa formal con más de 25 años de trayectoria en Nuevo León, prestaciones de ley completas y oportunidades de ascenso.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      vacanciesRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                  >
                    <span>EXPLORAR VACANTES ↓</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      formRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="rounded-full border border-[#F7F5E4]/26 px-6 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#DF3733] hover:text-[#DF3733] cursor-pointer"
                  >
                    POSTULACIÓN DIRECTA
                  </button>
                </div>
              </div>

              {/* Right Opposing Capsule: Executive Suit */}
              <motion.div
                style={{ y: rightPortraitY }}
                className="col-span-3 will-change-transform"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-b-full rounded-t-[28px] border border-[#F7F5E4]/14 shadow-2xl">
                  <img
                    src="/images/industries/industry-bancos-executive.jpg"
                    alt="Especialista con traje ejecutivo"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-4 right-4 rounded-full bg-[#C22F29]/90 px-3 py-1 font-hud text-[9px] tracking-[0.18em] text-[#F7F5E4] uppercase backdrop-blur-md">
                    TRAJE EJECUTIVO
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Bottom 4 Typographic Commitments */}
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-4 gap-4 border-t border-[#F7F5E4]/14 pt-4 font-hud text-[10px] tracking-[0.2em] text-[#BFB8AC] uppercase">
              <span>01 · IMSS 100% DÍA 1</span>
              <span className="text-center">02 · PAGO PUNTUAL GARANTIZADO</span>
              <span className="text-center">03 · UNIFORME O TRAJE SIN COSTO</span>
              <span className="text-right">04 · ASCENSO A SUPERVISIÓN</span>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="px-6 pt-28 pb-16 md:hidden">
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            BOLSA DE TRABAJO · NUEVO LEÓN
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[0.98] font-extrabold">
            Tu disciplina merece respaldo real
            <span className="text-[#C22F29]">.</span>
          </h1>
          <p className="font-sans-editorial mt-4 text-sm text-[#BFB8AC]">
            IMSS 100% desde el primer día, pago puntual, uniforme o traje sin costo y rutas en Monterrey, Pesquería y Allende.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <img
              src="/images/services/service-guardia-intramuros.jpg"
              alt="Uniforme táctico"
              className="aspect-[4/5] rounded-t-full rounded-b-2xl object-cover"
            />
            <img
              src="/images/industries/industry-bancos-executive.jpg"
              alt="Traje ejecutivo"
              className="aspect-[4/5] rounded-b-full rounded-t-2xl object-cover"
            />
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                vacanciesRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C22F29] px-6 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
            >
              <span>VER VACANTES ACTIVAS ↓</span>
            </button>
            <WhatsAppInlineButton
              topic="Bolsa de Trabajo ALERTA — Nuevo León"
              label="WHATSAPP RECLUTAMIENTO"
              variant="onDark"
              className="w-full justify-center"
            />
          </div>
        </div>
      </section>

      {/* ACT 2: Sticky 4-Path Trajectory Reel (Warm Ivory #F7F5E4) */}
      <section className="relative bg-[#F7F5E4] text-[#170204]">
        <div ref={trackRef} className="relative hidden h-[270vh] w-full md:block">
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-10 pt-24 pb-10 lg:px-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[#170204]/14 pb-4">
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                RUTAS DE CRECIMIENTO PROFESIONAL
              </span>
              <span className="font-hud text-[10px] tracking-[0.24em] text-[#4F3F3C] uppercase">
                {activeTrack.index} / 0{CAREER_TRACKS.length} · {activeTrack.area}
              </span>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-12">
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack.index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                  >
                    <span className="font-display text-6xl font-extrabold text-[#C22F29]">
                      {activeTrack.index}
                    </span>
                    <span className="font-hud mt-3 block text-[10px] tracking-[0.22em] text-[#4F3F3C] uppercase">
                      {activeTrack.shift}
                    </span>
                    <h2 className="font-display mt-2 text-4xl leading-[1.02] font-extrabold tracking-tight text-[#170204]">
                      {activeTrack.title}
                      <span className="text-[#C22F29]">.</span>
                    </h2>
                    <p className="font-sans-editorial mt-4 text-base leading-relaxed text-[#4F3F3C]">
                      {activeTrack.thesis}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleFilterAreaFromTrack(activeTrack.area)}
                      className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#170204]/28 px-6 py-3 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29] cursor-pointer"
                    >
                      <span>FILTRAR VACANTES DE {activeTrack.area}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[44px] shadow-[0_30px_80px_-15px_rgba(23,2,4,0.22)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeTrack.index}
                      src={activeTrack.imageUrl}
                      alt={activeTrack.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-4 gap-4 border-t border-[#170204]/14 pt-4">
              {CAREER_TRACKS.map((tr, idx) => (
                <div key={tr.index} className="flex flex-col gap-2">
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#170204]/15">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx <= trackIdx ? 'w-full bg-[#C22F29]' : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-hud text-[10px] tracking-[0.18em] uppercase ${
                      idx === trackIdx ? 'text-[#170204]' : 'text-[#877C74]'
                    }`}
                  >
                    {tr.index} · {tr.area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Career Tracks Showcase */}
        <div className="px-6 py-16 md:hidden">
          <div className="border-b border-[#170204]/15 pb-5">
            <span className="font-hud text-[10px] font-medium tracking-[0.24em] text-[#C22F29] uppercase">
              RUTAS DE CRECIMIENTO PROFESIONAL
            </span>
            <h2 className="font-display mt-2 text-3xl leading-[1.06] font-extrabold text-[#170204]">
              Cuatro caminos para hacer carrera<span className="text-[#C22F29]">.</span>
            </h2>
          </div>

          <div className="mt-8 space-y-6">
            {CAREER_TRACKS.map((tr) => (
              <article
                key={tr.index}
                className="overflow-hidden rounded-[28px] border border-[#170204]/12 bg-white/65 p-4 shadow-[0_14px_35px_-12px_rgba(23,2,4,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={tr.imageUrl}
                    alt={tr.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#170204]/85 px-3 py-1 font-hud text-[9px] tracking-[0.2em] text-[#F7F5E4] uppercase">
                    {tr.index} · {tr.area}
                  </span>
                </div>
                <span className="font-hud mt-4 block text-[9.5px] tracking-[0.2em] text-[#877C74] uppercase">
                  {tr.shift}
                </span>
                <h3 className="font-display mt-1 text-xl font-extrabold text-[#170204]">
                  {tr.title}
                </h3>
                <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#4F3F3C]">
                  {tr.thesis}
                </p>
                <button
                  type="button"
                  onClick={() => handleFilterAreaFromTrack(tr.area)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-4 py-2 font-hud text-[10px] tracking-[0.18em] text-[#170204] uppercase cursor-pointer"
                >
                  <span>FILTRAR VACANTES DE {tr.area}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C22F29]" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 3: Minimalist Architectural Vacancies Index (#EFECE0) */}
      <section
        ref={vacanciesRef}
        className="relative bg-[#EFECE0] px-6 py-24 text-[#170204] md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#170204]/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                VACANTES DISPONIBLES
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
                Elige tu zona y puesto
                <span className="text-[#C22F29]">.</span>
              </h2>
            </div>

            <span className="font-hud text-[10px] tracking-[0.22em] text-[#4F3F3C] uppercase">
              {filtered.length} VACANTES ACTIVAS
            </span>
          </div>

          {/* Minimalist Filter Strip */}
          <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2 max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1.5 max-md:-mx-6 max-md:px-6 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
              {AREAS.map((area) => {
                const active = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedArea(area)}
                    className={`rounded-full px-4 py-2 font-hud text-[10.5px] tracking-[0.18em] uppercase transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'bg-[#170204] text-[#F7F5E4]'
                        : 'border border-[#170204]/20 text-[#4F3F3C] hover:border-[#C22F29]'
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1.5 max-md:-mx-6 max-md:px-6 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase mr-1 shrink-0">
                MUNICIPIO:
              </span>
              {cityFilterOptions.map((c) => {
                const active = selectedCityFilter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCityFilter(c)}
                    className={`rounded-full px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'bg-[#C22F29] text-[#F7F5E4]'
                        : 'border border-[#170204]/18 text-[#4F3F3C] hover:border-[#170204]'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline Accordion Rows */}
          <div className="mt-10 divide-y divide-[#170204]/14 border-y border-[#170204]/14">
            {filtered.map((vacancy) => {
              const isExpanded = expandedId === vacancy.id;
              return (
                <div key={vacancy.id} className="py-6">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : vacancy.id)
                    }
                    className="flex w-full flex-col justify-between gap-4 text-left md:flex-row md:items-center cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-hud text-[10px] font-semibold tracking-[0.22em] text-[#C22F29] uppercase">
                          {vacancy.code} · {vacancy.area}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#170204] px-3 py-0.5 font-hud text-[9.5px] tracking-[0.16em] text-[#F7F5E4] uppercase">
                          <MapPin className="h-3 w-3 text-[#DF3733]" />
                          <span>{vacancy.city}</span>
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#170204] md:text-3xl">
                        {vacancy.title}
                      </h3>
                      <p className="font-sans-editorial text-xs font-medium text-[#4F3F3C] md:text-sm">
                        {vacancy.shift} · {vacancy.compensation}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-hud text-[10px] tracking-[0.2em] text-[#170204] uppercase">
                        {isExpanded ? 'OCULTAR DETALLE' : 'VER REQUISITOS'}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#C22F29] transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 rounded-[28px] border border-[#170204]/12 bg-white/75 p-6 md:p-8">
                          <p className="font-sans-editorial max-w-3xl text-sm leading-relaxed text-[#4F3F3C] md:text-base">
                            {vacancy.excerpt}
                          </p>

                          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#170204]/10 pt-5 sm:grid-cols-2">
                            <div>
                              <span className="font-hud text-[9.5px] tracking-[0.22em] text-[#C22F29] uppercase">
                                REQUISITOS
                              </span>
                              <ul className="mt-2.5 space-y-1.5 text-sm text-[#4F3F3C]">
                                {vacancy.requirements.map((req) => (
                                  <li key={req}>• {req}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <span className="font-hud text-[9.5px] tracking-[0.22em] text-[#C22F29] uppercase">
                                PRESTACIONES Y RESPALDO
                              </span>
                              <ul className="mt-2.5 space-y-1.5 text-sm text-[#4F3F3C]">
                                {vacancy.benefits.map((ben) => (
                                  <li key={ben}>• {ben}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleApplyClick(vacancy)}
                              data-cursor="POSTULAR"
                              className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-6 py-3 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                            >
                              <span>POSTULARME A ESTA VACANTE</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>

                            <a
                              href={buildJobSummaryWhatsAppUrl({
                                vacancyTitle: vacancy.title,
                                name: '',
                                phone: '',
                                email: '',
                                city: vacancy.city,
                                shiftPreference: vacancy.shift,
                                experience: 'Interés directo desde vacante',
                                sourcePage: pathname,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-[#1FAF54] bg-[#25D366]/12 px-5 py-3 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#137A38] uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>WHATSAPP RH</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT 4: Sculptural Application Stage Connected to Bolsadetrabajo (Obsidian #170204) */}
      <section
        ref={formRef}
        className="relative bg-[#170204] px-6 py-24 text-[#F7F5E4] md:px-14 md:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#DF3733] uppercase">
              POSTULACIÓN DIRECTA · RECURSOS HUMANOS
            </span>
            <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold md:text-5xl">
              Envía tu solicitud en 1 minuto
              <span className="text-[#C22F29]">.</span>
            </h2>

            <div className="mt-8 space-y-5 border-y border-[#F7F5E4]/14 py-6">
              {[
                {
                  n: '01',
                  t: 'Registra tu vacante, municipio y datos de contacto.',
                },
                {
                  n: '02',
                  t: 'Entrevista rápida en Base Central Monterrey o por enlace.',
                },
                {
                  n: '03',
                  t: 'Contratación formal con IMSS al 100% y entrega de uniforme o traje.',
                },
              ].map((step) => (
                <div key={step.n} className="flex items-baseline gap-4">
                  <span className="font-hud text-xs tracking-[0.2em] text-[#DF3733]">
                    {step.n}
                  </span>
                  <p className="font-sans-editorial text-sm text-[#BFB8AC] md:text-base">
                    {step.t}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[28px] border border-[#F7F5E4]/14 bg-[#220609] p-6">
              <span className="font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                OFICINA DE RECLUTAMIENTO
              </span>
              <p className="font-display mt-2 text-lg font-bold text-[#F7F5E4]">
                Base Central Monterrey
              </p>
              <p className="font-sans-editorial mt-1 text-sm text-[#BFB8AC]">
                Ramón Treviño 1840, Col. Terminal, 64580 Monterrey, N.L. · Lunes a Viernes 9:00 a 18:00 hrs.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[36px] border border-[#F7F5E4]/16 bg-[#220609] p-7 md:p-10 max-md:rounded-[28px] max-md:p-5">
              {appRef ? (
                <div className="space-y-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4]">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
                    POSTULACIÓN REGISTRADA · {appRef}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold">
                    Recibimos tu perfil, {name}.
                  </h3>
                  <p className="font-sans-editorial text-sm leading-relaxed text-[#BFB8AC]">
                    Nuestro departamento de Recursos Humanos recibió tu solicitud para{' '}
                    <span className="text-[#F7F5E4]">{selectedVacancyTitle}</span> y te contactará pronto.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-hud text-[11px] font-semibold tracking-[0.2em] text-[#170204] uppercase hover:bg-[#4AE383]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>ENVIAR RESUMEN POR WHATSAPP</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setAppRef(null)}
                      className="rounded-full border border-[#4F3F3C] px-5 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
                    >
                      ENVIAR OTRA POSTULACIÓN
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="job-vacancy"
                      className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                    >
                      VACANTE DE INTERÉS
                    </label>
                    <select
                      id="job-vacancy"
                      value={vacancyId}
                      onChange={(e) => setVacancyId(e.target.value)}
                      className="mt-2 w-full border-b border-[#4F3F3C] bg-[#220609] py-2.5 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                    >
                      {vacancies.map((v) => (
                        <option key={v.id} value={v.id} className="bg-[#170204]">
                          {v.code} · {v.title} ({v.city})
                        </option>
                      ))}
                      <option value={GENERAL_VACANCY_ID} className="bg-[#170204]">
                        GEN · Postulación General / Espontánea
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-name"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        NOMBRE COMPLETO
                      </label>
                      <input
                        id="job-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Roberto Cantú"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="job-phone"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        TELÉFONO / WHATSAPP
                      </label>
                      <input
                        id="job-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+52 (81) ..."
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-email"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        CORREO ELECTRÓNICO
                      </label>
                      <input
                        id="job-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="job-city"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        MUNICIPIO DONDE RADICAS
                      </label>
                      <select
                        id="job-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#220609] py-2 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                      >
                        {NL_CITY_OPTIONS.map((c) => (
                          <option key={c} value={c} className="bg-[#170204]">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-shift"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        TURNO PREFERIDO
                      </label>
                      <select
                        id="job-shift"
                        value={shiftPreference}
                        onChange={(e) => setShiftPreference(e.target.value)}
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#220609] py-2 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                      >
                        <option value="Turnos 12x12" className="bg-[#170204]">
                          Turnos 12x12
                        </option>
                        <option value="Turnos 24x24" className="bg-[#170204]">
                          Turnos 24x24
                        </option>
                        <option value="Turno Diurno Fijo" className="bg-[#170204]">
                          Turno Diurno Fijo
                        </option>
                        <option value="Turno Nocturno" className="bg-[#170204]">
                          Turno Nocturno
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="job-attire"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        PORTE / ÁREA DE INTERÉS
                      </label>
                      <select
                        id="job-attire"
                        value={attirePreference}
                        onChange={(e) => setAttirePreference(e.target.value)}
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#220609] py-2 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                      >
                        <option value="Uniforme Táctico" className="bg-[#170204]">
                          Uniforme Táctico
                        </option>
                        <option value="Traje Ejecutivo" className="bg-[#170204]">
                          Traje Ejecutivo
                        </option>
                        <option value="Supervisión Móvil" className="bg-[#170204]">
                          Supervisión Móvil
                        </option>
                        <option value="Indistinto" className="bg-[#170204]">
                          Indistinto
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-exp"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        EXPERIENCIA PREVIA (BREVE)
                      </label>
                      <input
                        id="job-exp"
                        type="text"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="Ej. 2 años en caseta / Sin experiencia"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="job-cv"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        ENLACE A CV / LINKEDIN (OPCIONAL)
                      </label>
                      <input
                        id="job-cv"
                        type="url"
                        value={cvUrl}
                        onChange={(e) => setCvUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 max-sm:flex-col max-sm:items-stretch">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] disabled:opacity-50 cursor-pointer"
                    >
                      <span>
                        {submitting ? 'ENVIANDO POSTULACIÓN...' : 'ENVIAR POSTULACIÓN'}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/55 bg-[#25D366]/10 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.18em] text-[#25D366] uppercase transition-colors hover:bg-[#25D366] hover:text-[#170204]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>ENVIAR RESUMEN POR WHATSAPP</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
