import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { submitSecurityInquiry } from '../../lib/wixHeadless';

interface ContactDrawerProps {
  isOpen: boolean;
  initialVertical?: string;
  onClose: () => void;
  whatsappUrl: string;
  phoneDisplay: string;
}

const VERTICAL_OPTIONS = [
  'Fábricas',
  'Escuelas',
  'Bancos',
  'Empresas',
  'Eventos VIP',
  'Comercial',
  'Residencial',
  'Prevención y Riesgos',
];

function normalizeTopic(topic?: string): string {
  if (!topic) return 'Fábricas';
  if (topic === 'Industrial') return 'Fábricas';
  if (topic === 'Empresarial') return 'Empresas';
  return VERTICAL_OPTIONS.includes(topic) ? topic : 'Fábricas';
}

const SCHEME_OPTIONS = [
  'Permanente 24/7',
  'Proyecto Temporal',
  'Urgencia Inmediata',
  'Uniforme Táctico',
  'Traje Ejecutivo',
];

const CITY_OPTIONS = [
  'Monterrey',
  'San Pedro Garza García',
  'Apodaca',
  'Guadalupe',
  'Santa Catarina',
];

export function ContactDrawer({
  isOpen,
  initialVertical,
  onClose,
  whatsappUrl,
  phoneDisplay,
}: ContactDrawerProps) {
  const [vertical, setVertical] = useState(normalizeTopic(initialVertical));
  const [scheme, setScheme] = useState('Permanente 24/7');
  const [city, setCity] = useState('Monterrey');
  const [companyOrName, setCompanyOrName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  useEffect(() => {
    if (!initialVertical) return;
    if (
      VERTICAL_OPTIONS.includes(initialVertical) ||
      initialVertical === 'Industrial' ||
      initialVertical === 'Empresarial'
    ) {
      setVertical(normalizeTopic(initialVertical));
    } else if (SCHEME_OPTIONS.includes(initialVertical)) {
      setScheme(initialVertical);
    } else if (initialVertical === 'Uniforme o Traje') {
      setScheme('Traje Ejecutivo');
    }
  }, [initialVertical]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!companyOrName.trim() || !phone.trim()) return;
    setSubmitting(true);
    const result = await submitSecurityInquiry({
      vertical,
      companyOrName,
      phone,
      city,
      notes: scheme,
    });
    setSubmitting(false);
    if (result.ok) {
      setReferenceCode(result.referenceCode);
    }
  };

  const resetAndClose = () => {
    setReferenceCode(null);
    setCompanyOrName('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-[#170204]/75 backdrop-blur-sm"
          />

          {/* Architectural Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[#4F3F3C] bg-[#170204] p-6 text-[#F7F5E4] md:rounded-l-[32px] md:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#4F3F3C]/50 pb-5">
                <div>
                  <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                    DIAGNÓSTICO TÁCTICO
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#F7F5E4]">
                    Solicitar Cobertura
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Cerrar panel"
                  className="rounded-full border border-[#4F3F3C] p-2.5 text-[#F7F5E4] transition-colors hover:border-[#DF3733] hover:text-[#DF3733]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {referenceCode ? (
                <div className="mt-12 rounded-3xl border border-[#C22F29] bg-[#220609] p-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4]">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="font-hud mt-5 text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                    SOLICITUD REGISTRADA · {referenceCode}
                  </p>
                  <h4 className="font-display mt-2 text-2xl font-bold text-[#F7F5E4]">
                    Protocolo en revisión inmediata.
                  </h4>
                  <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
                    Nuestro Jefe de Operaciones se pondrá en contacto contigo para coordinar el esquema {scheme} en {city} ({vertical}).
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-5 py-3 font-hud text-[11px] tracking-[0.22em] text-[#F7F5E4] uppercase hover:bg-[#DF3733]"
                    >
                      <span>ACELERAR POR WHATSAPP</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="rounded-full border border-[#4F3F3C] px-5 py-3 font-hud text-[11px] tracking-[0.22em] text-[#F7F5E4] uppercase hover:border-[#F7F5E4]"
                    >
                      VOLVER AL SITIO
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                  {/* Sector Selector */}
                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      01 · ESCENARIO DE SEGURIDAD
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {VERTICAL_OPTIONS.map((opt) => {
                        const active = vertical === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setVertical(opt)}
                            className={`rounded-full border px-3.5 py-2.5 text-center font-hud text-[10px] tracking-[0.18em] uppercase transition-colors ${
                              active
                                ? 'border-[#C22F29] bg-[#C22F29] text-[#F7F5E4]'
                                : 'border-[#4F3F3C] text-[#BFB8AC] hover:border-[#F7F5E4]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scheme Selector */}
                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      02 · ESQUEMA Y PORTE
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SCHEME_OPTIONS.map((opt) => {
                        const active = scheme === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setScheme(opt)}
                            className={`rounded-full border px-3.5 py-2 font-hud text-[10px] tracking-[0.18em] uppercase transition-colors ${
                              active
                                ? 'border-[#C22F29] bg-[#C22F29] text-[#F7F5E4]'
                                : 'border-[#4F3F3C]/70 text-[#BFB8AC] hover:border-[#F7F5E4]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* City Selector */}
                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      03 · MUNICIPIO / ZONA
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CITY_OPTIONS.map((c) => {
                        const active = city === c;
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCity(c)}
                            className={`rounded-full border px-3.5 py-2 font-hud text-[10px] tracking-[0.18em] uppercase transition-colors ${
                              active
                                ? 'border-[#DF3733] bg-[#220609] text-[#F7F5E4]'
                                : 'border-[#4F3F3C]/70 text-[#877C74] hover:border-[#BFB8AC]'
                            }`}
                          >
                            {c}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Architectural Inputs */}
                  <div className="space-y-4 border-t border-[#4F3F3C]/50 pt-5">
                    <div>
                      <label
                        htmlFor="alerta-company"
                        className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase"
                      >
                        EMPRESA O NOMBRE COMPLETO
                      </label>
                      <input
                        id="alerta-company"
                        type="text"
                        required
                        value={companyOrName}
                        onChange={(e) => setCompanyOrName(e.target.value)}
                        placeholder="Ej. Parque Industrial Norte / Carlos Garza"
                        className="mt-2 w-full border-b border-[#4F3F3C] bg-transparent py-2.5 text-sm text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="alerta-phone"
                        className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase"
                      >
                        TELÉFONO / WHATSAPP DE CONTACTO
                      </label>
                      <input
                        id="alerta-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+52 (81) ..."
                        className="mt-2 w-full border-b border-[#4F3F3C] bg-transparent py-2.5 text-sm text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[#C22F29] py-4 font-hud text-xs font-medium tracking-[0.24em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] disabled:opacity-50"
                  >
                    <span>
                      {submitting
                        ? 'ENVIANDO PROTOCOLO...'
                        : 'REGISTRAR SOLICITUD'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#4F3F3C]/50 pt-4 font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
              <span>LÍNEA DIRECTA: {phoneDisplay}</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DF3733] hover:underline"
              >
                WHATSAPP ↗
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
