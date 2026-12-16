import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, ShieldAlert } from 'lucide-react';
import {
  getLandingBySlug,
  readPrerenderedLanding,
  type DynamicLandingEntry,
} from '../lib/landingService';
import { trackViewContent } from '../lib/metaPixel';
import type { HomePageData } from '../types/cms';
import { HomePage } from './HomePage';

interface DynamicLandingPageProps {
  content: HomePageData;
  onOpenContact: (verticalTitle?: string, city?: string) => void;
  onOpenBrochure?: () => void;
  onLandingChange?: (
    entry: DynamicLandingEntry | null,
    loading: boolean
  ) => void;
}

export function DynamicLandingPage({
  content,
  onOpenContact,
  onOpenBrochure,
  onLandingChange,
}: DynamicLandingPageProps) {
  const { slug = '' } = useParams<{ slug: string }>();
  const [initialPrerendered] = useState<DynamicLandingEntry | null>(() =>
    readPrerenderedLanding(slug)
  );
  const [loading, setLoading] = useState(!initialPrerendered);
  const [landing, setLanding] = useState<DynamicLandingEntry | null>(
    initialPrerendered
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastSerializedRef = useRef<string>(
    initialPrerendered ? JSON.stringify(initialPrerendered) : ''
  );

  const loadLanding = useCallback(
    async (silent = false) => {
      if (!silent) {
        setLoading(true);
        lastSerializedRef.current = '';
        onLandingChange?.(null, true);
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }

      const { entry, error } = await getLandingBySlug(slug);
      const serialized = entry ? JSON.stringify(entry) : 'null';

      if (!silent || serialized !== lastSerializedRef.current) {
        lastSerializedRef.current = serialized;
        setLanding(entry);
        onLandingChange?.(entry, false);
      }

      setErrorMsg(error ?? null);
      if (!silent) {
        setLoading(false);
      }
    },
    [slug, onLandingChange]
  );

  useEffect(() => {
    const prerendered = readPrerenderedLanding(slug);
    if (prerendered) {
      lastSerializedRef.current = JSON.stringify(prerendered);
      setLanding(prerendered);
      setLoading(false);
      onLandingChange?.(prerendered, false);
      void loadLanding(true);
    } else {
      void loadLanding(false);
    }

    const handleFocus = () => {
      void loadLanding(true);
    };
    window.addEventListener('focus', handleFocus);
    return () => {
      window.removeEventListener('focus', handleFocus);
      onLandingChange?.(null, false);
    };
  }, [loadLanding, onLandingChange]);

  useEffect(() => {
    if (!landing) return;
    trackViewContent({
      contentId: landing.slug,
      contentName: landing.title,
      contentCategory: landing.ciudad,
    });
  }, [landing?.slug]);

  if (loading) {
    return (
      <div className="flex min-h-[85vh] w-full flex-col items-center justify-center bg-[#170204] px-6 py-28 text-[#F7F5E4]">
        <div className="mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#F7F5E4]/15 border-t-[#DF3733]" />
        <p className="font-hud text-[11px] tracking-[0.26em] text-[#BFB8AC] uppercase">
          Cargando cobertura regional...
        </p>
      </div>
    );
  }

  if (!landing) {
    return (
      <div className="flex min-h-[82vh] w-full items-center justify-center bg-[#170204] px-6 py-28 text-[#F7F5E4]">
        <div className="w-full max-w-lg rounded-[32px] border border-[#F7F5E4]/14 bg-[#220609] p-8 text-center shadow-[0_28px_70px_rgba(0,0,0,0.55)] sm:p-10">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DF3733]/35 bg-[#170204]">
            <ShieldAlert className="h-6 w-6 text-[#DF3733]" />
          </div>
          <span className="font-hud text-[10px] tracking-[0.24em] text-[#DF3733] uppercase">
            Zona no encontrada · 404
          </span>
          <h1 className="font-display mt-2 text-2xl font-extrabold text-[#F7F5E4] sm:text-3xl">
            Esta landing regional no está disponible
          </h1>
          <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#BFB8AC]">
            La ruta{' '}
            <span className="rounded bg-[#170204] px-2 py-0.5 font-mono text-xs text-[#F7F5E4]">
              /ciudades/{slug}
            </span>{' '}
            no tiene una fila activa en Supabase o fue retirada del catálogo de zonas.
          </p>
          {errorMsg && (
            <p className="mt-3 rounded-xl border border-[#DF3733]/40 bg-[#170204] px-3 py-2 font-mono text-xs text-[#DF3733]">
              {errorMsg}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/zonas"
              className="inline-flex items-center gap-2 rounded-full bg-[#C22F29] px-5 py-3 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:bg-[#DF3733]"
            >
              <MapPin className="h-4 w-4" />
              <span>Explorar zonas en N.L.</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F5E4]/22 px-5 py-3 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors hover:border-[#F7F5E4]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Ir al inicio</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <HomePage
      content={content}
      landing={landing}
      onOpenContact={onOpenContact}
      onOpenBrochure={onOpenBrochure}
    />
  );
}
