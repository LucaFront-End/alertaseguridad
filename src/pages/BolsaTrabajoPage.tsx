import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, MapPin, ShieldCheck } from 'lucide-react';
import { fetchJobVacancies, submitJobApplication } from '../lib/wixHeadless';
import { buildJobSummaryWhatsAppUrl, NL_CITY_OPTIONS } from '../lib/whatsapp';
import { WhatsAppIcon } from '../components/shared/WhatsAppInlineButton';
import type { JobVacancy } from '../types/cms';

const AREAS = ['Todas', 'Operaciones', 'Corporativo', 'Supervisión', 'Monitoreo'] as const;

export function BolsaTrabajoPage() {
  const { pathname } = useLocation();
  const formRef = useRef<HTMLDivElement>(null);

  const [vacancies, setVacancies] = useState<JobVacancy[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>('Todas');
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('Todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Application form fields
  const [vacancyId, setVacancyId] = useState<string>('vac-guardia-intramuros');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<string>('Monterrey');
  const [shiftPreference, setShiftPreference] = useState('Turnos 12x12');
  const [experience, setExperience] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [appRef, setAppRef] = useState<string | null>(null);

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
    const cityOk = selectedCityFilter === 'Todas' || v.city === selectedCityFilter;
    return areaOk && cityOk;
  });

  const activeVacancy =
    vacancies.find((v) => v.id === vacancyId) ?? vacancies[0];

  const handleApplyClick = (vacancy: JobVacancy) => {
    setVacancyId(vacancy.id);
    setCity(vacancy.city);
    setAppRef(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitting(true);

    const result = await submitJobApplication({
      vacancyId,
      vacancyTitle: activeVacancy?.title ?? 'Guardia de Seguridad',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      shiftPreference,
      experience: experience.trim(),
      sourcePage: pathname,
    });

    setSubmitting(false);
    if (result.ok) {
      setAppRef(result.referenceCode);
    }
  };

  const whatsappSummaryUrl = buildJobSummaryWhatsAppUrl({
    vacancyTitle: activeVacancy?.title ?? 'Guardia de Seguridad',
    name,
    phone,
    email,
    city,
    shiftPreference,
    experience,
    referenceCode: appRef ?? undefined,
    sourcePage: pathname,
  });

  return (
    <div className="w-full">
      {/* ACT 1: Clean Light Hero & Recruitment Benefits */}
      <section className="relative bg-[#F7F5E4] px-6 pt-32 pb-20 text-[#170204] md:px-14 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-end gap-10 border-b border-[#170204]/15 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
                BOLSA DE TRABAJO · RECLUTAMIENTO ALERTA
              </span>
              <h1 className="font-display mt-4 text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#170204]">
                Forma parte de un equipo respetado y formal
                <span className="text-[#C22F29]">.</span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="font-sans-editorial text-base leading-relaxed text-[#4F3F3C] md:text-lg">
                Buscamos guardias intramuros, especialistas en traje ejecutivo, supervisores móviles y monitoristas para plantas, escuelas, bancos y corporativos en Monterrey, Pesquería y Allende.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'IMSS 100% desde el Día 1',
                  'Pago Puntual Garantizado',
                  'Uniforme o Traje Sin Costo',
                  'Registro REPSE Vigente',
                ].map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#170204]/18 bg-white/75 px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] text-[#170204] uppercase"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C22F29]" />
                    <span>{perk}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Filters (Jasman-inspired clean directory) */}
          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {AREAS.map((area) => {
                const active = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedArea(area)}
                    className={`rounded-full px-4 py-2 font-hud text-[10.5px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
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

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase mr-1">
                ZONA:
              </span>
              {cityFilterOptions.map((c) => {
                const active = selectedCityFilter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCityFilter(c)}
                    className={`rounded-full px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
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

          {/* Vacancies List */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filtered.map((vacancy) => {
              const isExpanded = expandedId === vacancy.id;
              return (
                <article
                  key={vacancy.id}
                  className="flex flex-col justify-between rounded-[32px] border border-[#170204]/14 bg-white/80 p-7 shadow-[0_20px_50px_-15px_rgba(23,2,4,0.08)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-hud text-[10px] font-semibold tracking-[0.22em] text-[#C22F29] uppercase">
                        {vacancy.code} · {vacancy.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#170204] px-3 py-1 font-hud text-[9.5px] tracking-[0.18em] text-[#F7F5E4] uppercase">
                        <MapPin className="h-3 w-3 text-[#DF3733]" />
                        <span>{vacancy.city}</span>
                      </span>
                    </div>

                    <h2 className="font-display mt-3 text-2xl font-extrabold leading-tight text-[#170204]">
                      {vacancy.title}
                    </h2>

                    <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#4F3F3C]">
                      {vacancy.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-[#170204]/15 bg-[#F7F5E4] px-3 py-1 font-hud text-[9.5px] tracking-[0.16em] text-[#170204] uppercase">
                        {vacancy.shift}
                      </span>
                      <span className="rounded-full border border-[#170204]/15 bg-[#F7F5E4] px-3 py-1 font-hud text-[9.5px] tracking-[0.16em] text-[#170204] uppercase">
                        {vacancy.attire}
                      </span>
                    </div>

                    <p className="font-sans-editorial mt-4 text-xs font-semibold text-[#C22F29]">
                      {vacancy.compensation}
                    </p>

                    {/* Expandable Requirements & Benefits */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : vacancy.id)
                      }
                      className="mt-4 inline-flex items-center gap-1.5 font-hud text-[10px] tracking-[0.2em] text-[#170204] uppercase hover:text-[#C22F29] cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? 'Ocultar requisitos'
                          : 'Ver requisitos y beneficios'}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#170204]/10 pt-4 sm:grid-cols-2">
                        <div>
                          <span className="font-hud text-[9.5px] tracking-[0.2em] text-[#C22F29] uppercase">
                            REQUISITOS
                          </span>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#4F3F3C]">
                            {vacancy.requirements.map((req) => (
                              <li key={req}>• {req}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="font-hud text-[9.5px] tracking-[0.2em] text-[#C22F29] uppercase">
                            OFRECEMOS
                          </span>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#4F3F3C]">
                            {vacancy.benefits.map((ben) => (
                              <li key={ben}>• {ben}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#170204]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => handleApplyClick(vacancy)}
                      data-cursor="POSTULAR"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-5 py-3 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] cursor-pointer"
                    >
                      <span>POSTULARME AHORA</span>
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
                        experience: 'Interés directo desde listado de vacantes',
                        sourcePage: pathname,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#1FAF54] bg-[#25D366]/12 px-4 py-3 font-hud text-[10.5px] font-medium tracking-[0.18em] text-[#137A38] uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WHATSAPP RH</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT 2: Embedded Application Form */}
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
            <p className="font-sans-editorial mt-4 text-base leading-relaxed font-light text-[#BFB8AC]">
              Registra tus datos y nuestro equipo de Reclutamiento en Monterrey agenda tu entrevista para asignación cercana a tu domicilio (incluyendo Apodaca, Pesquería y Allende).
            </p>

            <div className="mt-8 rounded-[28px] border border-[#F7F5E4]/14 bg-[#220609] p-6">
              <span className="font-hud text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                ENTREVISTAS PRESENCIALES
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
            <div className="rounded-[36px] border border-[#F7F5E4]/16 bg-[#220609] p-7 md:p-10">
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
                    Nuestro departamento de Reclutamiento revisará tu solicitud para <span className="text-[#F7F5E4]">{activeVacancy?.title}</span> y te contactará pronto.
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
                      className="mt-2 w-full border-b border-[#4F3F3C] bg-[#220609] py-2.5 text-sm text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                    >
                      {vacancies.map((v) => (
                        <option key={v.id} value={v.id} className="bg-[#170204]">
                          {v.code} · {v.title} ({v.city})
                        </option>
                      ))}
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
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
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
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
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
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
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
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#220609] py-2 text-sm text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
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
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#220609] py-2 text-sm text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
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
                        placeholder="Ej. 2 años en planta industrial / Sin experiencia"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#C22F29] px-7 py-3.5 font-hud text-[11px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] disabled:opacity-50 cursor-pointer"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/55 bg-[#25D366]/10 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.18em] text-[#25D366] uppercase transition-colors hover:bg-[#25D366] hover:text-[#170204]"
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
