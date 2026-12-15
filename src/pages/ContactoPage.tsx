import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Download, Mail, MapPin, Phone } from 'lucide-react';
import { HOME_DATA } from '../data/homeData';
import { submitSecurityInquiry } from '../lib/wixHeadless';
import {
  buildFormSummaryWhatsAppUrl,
  NL_CITY_OPTIONS,
} from '../lib/whatsapp';
import {
  WhatsAppIcon,
  WhatsAppInlineButton,
} from '../components/shared/WhatsAppInlineButton';

interface ContactoPageProps {
  onOpenBrochure?: () => void;
}

const CONTACT_SECTORS = [
  'Seguridad Privada',
  'Prevención y Riesgos',
  'Revisión de Personal',
  'Supervisión Activa',
  'Fábricas',
  'Escuelas',
  'Bancos',
  'Empresas',
  'Eventos VIP',
];

const CONTACT_SCHEMES = [
  'Permanente 24/7',
  'Proyecto Temporal',
  'Urgencia Inmediata',
  'Uniforme Táctico',
  'Traje Ejecutivo',
];

export function ContactoPage({ onOpenBrochure }: ContactoPageProps) {
  const { pathname } = useLocation();
  const { brand } = HOME_DATA;

  const [vertical, setVertical] = useState('Seguridad Privada');
  const [scheme, setScheme] = useState('Permanente 24/7');
  const [city, setCity] = useState<string>('Monterrey');
  const [companyOrName, setCompanyOrName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!companyOrName.trim() || !phone.trim() || !email.trim()) return;
    setSubmitting(true);

    const result = await submitSecurityInquiry({
      vertical,
      scheme,
      companyOrName: companyOrName.trim(),
      phone: phone.trim(),
      email: email.trim(),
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

  return (
    <div className="w-full">
      <section className="relative bg-[#F7F5E4] px-6 pt-32 pb-24 text-[#170204] md:px-14 md:pt-40 md:pb-32 max-md:pt-28 max-md:pb-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Direct Command Contact Hub */}
          <div className="lg:col-span-5">
            <span className="font-hud text-[11px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              CONTACTO DIRECTO · ATENCIÓN 24/7
            </span>
            <h1 className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4.3rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#170204]">
              Diseñemos la protección de tu operación
              <span className="text-[#C22F29]">.</span>
            </h1>
            <p className="font-sans-editorial mt-5 text-base leading-relaxed text-[#4F3F3C]">
              Cobertura continua con registro REPSE vigente en Monterrey, San Pedro, Apodaca, Guadalupe, Santa Catarina, Pesquería y Allende.
            </p>

            <div className="mt-8 space-y-4 border-y border-[#170204]/15 py-6">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C22F29]" />
                <div>
                  <span className="font-hud block text-[9.5px] tracking-[0.22em] text-[#877C74] uppercase">
                    LÍNEA DIRECTA 24/7
                  </span>
                  <a
                    href={`tel:${brand.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="font-display text-xl font-bold text-[#170204] hover:text-[#C22F29]"
                  >
                    {brand.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C22F29]" />
                <div>
                  <span className="font-hud block text-[9.5px] tracking-[0.22em] text-[#877C74] uppercase">
                    CORREO CORPORATIVO
                  </span>
                  <a
                    href={`mailto:${brand.email}`}
                    className="font-display text-lg font-bold text-[#170204] hover:text-[#C22F29]"
                  >
                    {brand.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C22F29]" />
                <div>
                  <span className="font-hud block text-[9.5px] tracking-[0.22em] text-[#877C74] uppercase">
                    BASE CENTRAL MONTERREY
                  </span>
                  <a
                    href={brand.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans-editorial text-sm text-[#4F3F3C] hover:text-[#C22F29]"
                  >
                    {brand.address} ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppInlineButton
                topic="Cotización Directa desde Contacto"
                variant="onLight"
              />
              {onOpenBrochure && (
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#C22F29] hover:text-[#C22F29] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>BROCHURE PDF</span>
                </button>
              )}
              <Link
                to="/bolsa-de-trabajo"
                className="inline-flex items-center gap-2 rounded-full border border-[#170204]/25 px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#170204] uppercase transition-colors hover:border-[#170204]"
              >
                <span>¿BUSCAS EMPLEO? →</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Complete Embedded Quote Form + WhatsApp Summary */}
          <div className="lg:col-span-7">
            <div className="rounded-[36px] bg-[#170204] p-7 text-[#F7F5E4] shadow-[0_32px_90px_rgba(23,2,4,0.22)] md:p-10 max-md:rounded-[28px] max-md:p-5">
              {referenceCode ? (
                <div className="space-y-5 py-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4]">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
                    SOLICITUD REGISTRADA · {referenceCode}
                  </p>
                  <h2 className="font-display text-3xl font-extrabold">
                    Recibimos tu solicitud, {companyOrName}.
                  </h2>
                  <p className="font-sans-editorial text-sm leading-relaxed text-[#BFB8AC]">
                    Enviaremos la propuesta para <span className="text-[#F7F5E4]">{vertical}</span> ({scheme}) en <span className="text-[#F7F5E4]">{city}</span> al correo {email}.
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
                      onClick={() => setReferenceCode(null)}
                      className="rounded-full border border-[#4F3F3C] px-5 py-3.5 font-hud text-[11px] tracking-[0.2em] text-[#F7F5E4] uppercase cursor-pointer"
                    >
                      NUEVA CONSULTA
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
                      01 · SERVICIO O INDUSTRIA
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CONTACT_SECTORS.map((item) => {
                        const active = vertical === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setVertical(item)}
                            className={`rounded-full border px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C22F29] bg-[#C22F29] text-[#F7F5E4]'
                                : 'border-[#4F3F3C] text-[#BFB8AC] hover:border-[#F7F5E4]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase">
                      02 · ESQUEMA Y PORTE
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CONTACT_SCHEMES.map((item) => {
                        const active = scheme === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScheme(item)}
                            className={`rounded-full border px-3.5 py-1.5 font-hud text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C22F29] bg-[#C22F29] text-[#F7F5E4]'
                                : 'border-[#4F3F3C]/70 text-[#BFB8AC] hover:border-[#F7F5E4]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        EMPRESA O NOMBRE COMPLETO
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={companyOrName}
                        onChange={(e) => setCompanyOrName(e.target.value)}
                        placeholder="Ej. Planta Pesquería / Laura Treviño"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        TELÉFONO / WHATSAPP
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+52 (81) ..."
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        CORREO ELECTRÓNICO
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@empresa.mx"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-city"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        CIUDAD / MUNICIPIO
                      </label>
                      <select
                        id="contact-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-[#170204] py-2 text-sm max-md:text-base text-[#F7F5E4] focus:border-[#DF3733] focus:outline-none"
                      >
                        {NL_CITY_OPTIONS.map((c) => (
                          <option key={c} value={c} className="bg-[#170204]">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-promo"
                        className="font-hud block text-[10px] tracking-[0.22em] text-[#BFB8AC] uppercase"
                      >
                        CÓDIGO ESPECIAL
                      </label>
                      <input
                        id="contact-promo"
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Ej. REPSE-ALERTA"
                        className="mt-1.5 w-full border-b border-[#4F3F3C] bg-transparent py-2 text-sm max-md:text-base text-[#F7F5E4] placeholder:text-[#877C74] focus:border-[#DF3733] focus:outline-none uppercase"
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
                        {submitting ? 'REGISTRANDO...' : 'ENVIAR SOLICITUD'}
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
