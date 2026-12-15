import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { submitSecurityInquiry } from '../../lib/wixHeadless';
import {
  buildFormSummaryWhatsAppUrl,
  NL_CITY_OPTIONS,
} from '../../lib/whatsapp';
import { WhatsAppIcon } from '../shared/WhatsAppInlineButton';

interface ContactDrawerProps {
  isOpen: boolean;
  initialVertical?: string;
  initialPromoCode?: string;
  onClose: () => void;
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

export function ContactDrawer({
  isOpen,
  initialVertical,
  initialPromoCode,
  onClose,
  phoneDisplay,
}: ContactDrawerProps) {
  const { pathname } = useLocation();
  const [vertical, setVertical] = useState(normalizeTopic(initialVertical));
  const [scheme, setScheme] = useState('Permanente 24/7');
  const [city, setCity] = useState<string>('Monterrey');
  const [companyOrName, setCompanyOrName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [promoCode, setPromoCode] = useState(initialPromoCode || '');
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

  useEffect(() => {
    if (initialPromoCode) {
      setPromoCode(initialPromoCode);
    }
  }, [initialPromoCode]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!companyOrName.trim() || !phone.trim() || !email.trim()) return;
    setSubmitting(true);
    const result = await submitSecurityInquiry({
      vertical,
      scheme,
      companyOrName,
      phone,
      email,
      city,
      promoCode: promoCode.trim() || undefined,
      notes: scheme,
      sourcePage: pathname,
    });
    setSubmitting(false);
    if (result.ok) {
      setReferenceCode(result.referenceCode);
    }
  };

  const whatsappSummaryUrl = buildFormSummaryWhatsAppUrl({
    vertical,
    scheme,
    city,
    companyOrName,
    phone,
    email,
    promoCode,
    referenceCode: referenceCode ?? undefined,
    sourcePage: pathname,
  });

  const resetAndClose = () => {
    setReferenceCode(null);
    setCompanyOrName('');
    setPhone('');
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-[#170204]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[#4F3F3C] bg-[#170204] p-6 text-[#F7F5E4] md:rounded-l-[32px] md:p-10 max-md:p-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#4F3F3C]/50 pb-5">
                <div>
                  <span className="font-hud text-[10px] tracking-[0.26em] text-[#DF3733] uppercase">
                    DIAGNÓSTICO TÁCTICO · REPSE VIGENTE
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#F7F5E4]">
                    Solicitar Cobertura
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Cerrar panel"
                  className="rounded-full border border-[#4F3F3C] p-2.5 text-[#F7F5E4] transition-colors hover:border-[#DF3733] hover:text-[#DF3733] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {referenceCode ? (
                <div className="mt-10 rounded-3xl border border-[#C22F29] bg-[#220609] p-8">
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
                    Nuestro Jefe de Operaciones se pondrá en contacto contigo al {email} para coordinar el esquema {scheme} en {city} ({vertical}).
                  </p>
                  {promoCode.trim() && (
                    <p className="font-hud mt-3 inline-block rounded-full border border-[#DF3733]/50 bg-[#170204] px-3 py-1 text-[10px] tracking-[0.2em] text-[#DF3733] uppercase">
                      CÓDIGO APLICADO: {promoCode.trim()}
                    </p>
                  )}
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-hud text-[11px] font-semibold tracking-[0.2em] text-[#170204] uppercase transition-colors hover:bg-[#4AE383]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>ENVIAR RESUMEN POR WHATSAPP</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="rounded-full border border-[#4F3F3C] px-5 py-3 font-hud text-[11px] tracking-[0.22em] text-[#F7F5E4] uppercase hover:border-[#F7F5E4] cursor-pointer"
                    >
                      VOLVER AL SITIO
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      01 · INDUSTRIA O SERVICIO
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {VERTICAL_OPTIONS.map((opt) => {
                        const active = vertical === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setVertical(opt)}
                            className={`rounded-full border px-3 py-2 text-center font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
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

                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      02 · ESQUEMA Y PORTE
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SCHEME_OPTIONS.map((opt) => {
                        const active = scheme === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setScheme(opt)}
                            className={`rounded-full border px-3.5 py-2 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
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

                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase">
                      03 · MUNICIPIO / ZONA
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {NL_CITY_OPTIONS.map((c) => {
                        const active = city === c;
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCity(c)}
                            className={`rounded-full border px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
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

                  <div className="space-y-4 border-t border-[#4F3F3C]/50 pt-4">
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
                        placeholder="Ej. Parque Industrial Pesquería / Carlos Garza"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="alerta-phone"
                          className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase"
                        >
                          TELÉFONO / WHATSAPP
                        </label>
                        <input
                          id="alerta-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+52 (81) ..."
                          className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="alerta-email"
                          className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase"
                        >
                          CORREO ELECTRÓNICO
                        </label>
                        <input
                          id="alerta-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nombre@empresa.mx"
                          className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="alerta-promo"
                        className="font-hud block text-[10px] tracking-[0.24em] text-[#BFB8AC] uppercase"
                      >
                        CÓDIGO ESPECIAL (OPCIONAL)
                      </label>
                      <input
                        id="alerta-promo"
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Ej. REPSE-ALERTA"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-3 rounded-full bg-[#C22F29] py-3.5 font-hud text-xs font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] disabled:opacity-50 cursor-pointer"
                    >
                      <span>
                        {submitting
                          ? 'ENVIANDO PROTOCOLO...'
                          : 'REGISTRAR SOLICITUD'}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#25D366]/55 bg-[#25D366]/10 py-3 font-hud text-[11px] font-medium tracking-[0.2em] text-[#25D366] uppercase transition-colors hover:bg-[#25D366] hover:text-[#170204]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>ENVIAR RESUMEN POR WHATSAPP</span>
                    </a>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#4F3F3C]/50 pt-4 font-hud text-[10px] tracking-[0.2em] text-[#877C74] uppercase">
              <span>LÍNEA DIRECTA: {phoneDisplay}</span>
              <span>ORIGEN: {pathname}</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
