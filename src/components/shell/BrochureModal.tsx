import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download, FileText, X } from 'lucide-react';
import { submitBrochureLead } from '../../lib/wixHeadless';
import { buildDirectWhatsAppUrl, NL_CITY_OPTIONS } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../shared/WhatsAppInlineButton';

interface BrochureModalProps {
  isOpen: boolean;
  initialCity?: string;
  onClose: () => void;
}

const BROCHURE_PDF_PATH = '/brochure-alerta-seguridad.pdf?v=2027-2';

export function BrochureModal({
  isOpen,
  initialCity,
  onClose,
}: BrochureModalProps) {
  const { pathname } = useLocation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<string>(initialCity || 'Monterrey');
  const [submitting, setSubmitting] = useState(false);
  const [downloadedRef, setDownloadedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialCity && initialCity.trim()) {
      setCity(initialCity.trim());
    }
  }, [initialCity]);

  const hasCustomCity =
    Boolean(initialCity?.trim()) &&
    !(NL_CITY_OPTIONS as readonly string[]).includes(initialCity!.trim());

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = BROCHURE_PDF_PATH;
    link.download = 'Brochure-ALERTA-Seguridad-Privada-2027.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitting(true);

    const result = await submitBrochureLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      sourcePage: pathname,
    });

    setSubmitting(false);
    if (result.ok) {
      try {
        window.sessionStorage.setItem('alerta_brochure_downloaded', '1');
      } catch {
        // Ignore storage errors
      }
      setDownloadedRef(result.referenceCode);
      triggerDownload();
    }
  };

  const resetAndClose = () => {
    setDownloadedRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#170204]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Descargar Brochure de Servicios"
            data-lenis-prevent
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[32px] border border-[#F7F5E4]/16 bg-[#170204] p-7 text-[#F7F5E4] shadow-[0_32px_90px_rgba(0,0,0,0.65)] md:p-9 max-md:max-h-[88dvh] max-md:overflow-y-auto max-md:p-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#4F3F3C]/45 pb-5">
              <div>
                <span className="inline-flex items-center gap-2 font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
                  <FileText className="h-3.5 w-3.5" />
                  <span>DOSSIER CORPORATIVO PDF</span>
                </span>
                <h3 className="font-display mt-1.5 text-2xl font-extrabold text-[#F7F5E4]">
                  Brochure de Servicios
                </h3>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Cerrar modal"
                className="rounded-full border border-[#4F3F3C] p-2 text-[#F7F5E4]/80 hover:border-[#DF3733] hover:text-[#DF3733] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {downloadedRef ? (
              <div className="mt-7 rounded-2xl border border-[#C22F29]/60 bg-[#220609] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="font-hud mt-4 text-[10px] tracking-[0.22em] text-[#DF3733] uppercase">
                  DESCARGA INICIADA · {downloadedRef}
                </p>
                <h4 className="font-display mt-1.5 text-xl font-bold">
                  Gracias, {name}.
                </h4>
                <p className="font-sans-editorial mt-2 text-sm text-[#BFB8AC]">
                  Tu brochure de ALERTA Seguridad Privada ya comenzó a descargarse. Registramos tu origen en <span className="text-[#F7F5E4]">{pathname}</span>.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={BROCHURE_PDF_PATH}
                    download="Brochure-ALERTA-Seguridad-Privada-2027.pdf"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase hover:bg-[#DF3733]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>VOLVER A DESCARGAR PDF</span>
                  </a>

                  <a
                    href={buildDirectWhatsAppUrl('Brochure y Cotización de Servicios')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/12 px-5 py-2.5 font-hud text-[10.5px] font-medium tracking-[0.2em] text-[#25D366] uppercase hover:bg-[#25D366] hover:text-[#170204]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WHATSAPP</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <p className="font-sans-editorial text-sm leading-relaxed text-[#BFB8AC]">
                  Compártenos tus datos para habilitar la descarga inmediata de nuestro catálogo de servicios, modalidades 24/7 y cumplimiento REPSE.
                </p>

                <div>
                  <label
                    htmlFor="brochure-name"
                    className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                  >
                    NOMBRE COMPLETO
                  </label>
                  <input
                    id="brochure-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Sofía Villarreal"
                    className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brochure-phone"
                      className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                    >
                      TELÉFONO
                    </label>
                    <input
                      id="brochure-phone"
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
                      htmlFor="brochure-email"
                      className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                    >
                      CORREO ELECTRÓNICO
                    </label>
                    <input
                      id="brochure-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@empresa.mx"
                      className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74]/70 focus:border-[#DF3733] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brochure-city"
                    className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                  >
                    CIUDAD / MUNICIPIO
                  </label>
                  <select
                    id="brochure-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#170204] py-2 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                  >
                    {hasCustomCity && initialCity && (
                      <option value={initialCity.trim()} className="bg-[#170204]">
                        {initialCity.trim()}
                      </option>
                    )}
                    {NL_CITY_OPTIONS.map((c) => (
                      <option key={c} value={c} className="bg-[#170204]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C22F29] py-3.5 font-hud text-xs font-medium tracking-[0.22em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733] disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {submitting ? 'PREPARANDO PDF...' : 'DESCARGAR BROCHURE PDF'}
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
