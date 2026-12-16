import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AUTHORIZED_META_ADMIN_EMAIL,
  DEFAULT_TRACKING_CONFIG,
  TRACKING_CONFIG_EVENT,
  fetchPublicTrackingConfig,
  loginStrictMetaAdmin,
  logoutMetaAdmin,
  normalizeTrackingConfig,
  saveTrackingConfig,
  startWixAdminOAuthLogin,
  verifyMetaAdminSession,
  type AdminSessionStatus,
  type TrackingConfig,
} from '../lib/trackingService';
import './MetaAdminPage.css';

function hasUnbalancedScriptTags(code: string): boolean {
  const text = String(code || '');
  if (!text.trim()) return false;
  const openCount = (text.match(/<script\b/gi) || []).length;
  const closeCount = (text.match(/<\/script>/gi) || []).length;
  return openCount !== closeCount;
}

function extractPixelIdFromSnippet(snippet: string): string {
  const text = String(snippet || '');
  const initMatch = text.match(/fbq\(\s*['"]init['"]\s*,\s*['"](\d{8,24})['"]/i);
  if (initMatch?.[1]) return initMatch[1];
  const imgMatch = text.match(/facebook\.com\/tr\?id=(\d{8,24})/i);
  if (imgMatch?.[1]) return imgMatch[1];
  return '';
}

const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  id: string;
}> = ({ checked, onChange, label, description, id }) => (
  <label
    htmlFor={id}
    className={`alerta-admin-toggle ${checked ? 'is-checked' : ''}`}
  >
    <div>
      <div className="alerta-admin-toggle-title">{label}</div>
      {description && (
        <div className="alerta-admin-toggle-desc">{description}</div>
      )}
    </div>
    <div className="alerta-admin-switch-wrap">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span aria-hidden="true" className="alerta-admin-switch-track">
        <span className="alerta-admin-switch-knob" />
      </span>
    </div>
  </label>
);

export function MetaAdminPage() {
  const navigate = useNavigate();
  const [checkingSession, setCheckingSession] = useState(true);
  const [session, setSession] = useState<AdminSessionStatus>({
    authorized: false,
    status: 'unauthenticated',
    email: '',
    member: null,
    message: '',
  });

  const [emailInput, setEmailInput] = useState(AUTHORIZED_META_ADMIN_EMAIL);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{
    type: 'error' | 'success' | 'info';
    text: string;
  } | null>(null);

  const [config, setConfig] = useState<TrackingConfig>({
    ...DEFAULT_TRACKING_CONFIG,
  });
  const [configSource, setConfigSource] = useState('cargando');
  const [loadingConfig, setLoadingConfig] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: 'error' | 'success' | 'info';
    text: string;
  } | null>(null);
  const [copiedFeedKey, setCopiedFeedKey] = useState('');
  const [fbqLive, setFbqLive] = useState(
    () => typeof window !== 'undefined' && typeof window.fbq === 'function'
  );

  useEffect(() => {
    const syncFbqState = () => {
      setFbqLive(
        typeof window !== 'undefined' && typeof window.fbq === 'function'
      );
    };
    const timer = window.setTimeout(syncFbqState, 250);
    const onConfigUpdated = () => window.setTimeout(syncFbqState, 150);
    window.addEventListener(TRACKING_CONFIG_EVENT, onConfigUpdated);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(TRACKING_CONFIG_EVENT, onConfigUpdated);
    };
  }, [config.metaEnabled, config.metaPixelId]);

  const handleCopyUrl = async (key: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedFeedKey(key);
      window.setTimeout(
        () => setCopiedFeedKey((prev) => (prev === key ? '' : prev)),
        2200
      );
    } catch {
      // ignore clipboard errors
    }
  };

  const loadConfig = useCallback(async () => {
    setLoadingConfig(true);
    try {
      const res = await fetchPublicTrackingConfig();
      if (res?.config) {
        setConfig(normalizeTrackingConfig(res.config));
        setConfigSource(res.source || 'wix-cms');
      }
    } finally {
      setLoadingConfig(false);
    }
  }, []);

  const refreshAuthAndConfig = useCallback(async () => {
    setCheckingSession(true);
    try {
      const verified = await verifyMetaAdminSession();
      setSession(verified);
      if (verified.authorized) {
        await loadConfig();
      }
    } finally {
      setCheckingSession(false);
    }
  }, [loadConfig]);

  useEffect(() => {
    void refreshAuthAndConfig();
  }, [refreshAuthAndConfig]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    setAuthLoading(true);
    try {
      const result = await loginStrictMetaAdmin({
        email: emailInput,
        password: passwordInput,
      });

      if (!result.success) {
        setAuthFeedback({
          type: 'error',
          text: result.message || 'No fue posible iniciar sesión.',
        });
        return;
      }

      setPasswordInput('');
      await refreshAuthAndConfig();
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOAuthLogin = async () => {
    setAuthFeedback(null);
    setOauthLoading(true);
    try {
      const res = await startWixAdminOAuthLogin('/meta-admin');
      if (!res?.success) {
        setOauthLoading(false);
        setAuthFeedback({
          type: 'info',
          text: 'No se pudo iniciar la redirección hacia Wix Login. Usa tu contraseña de acceso.',
        });
      }
    } catch {
      setOauthLoading(false);
      setAuthFeedback({
        type: 'error',
        text: 'Error al iniciar la redirección de Wix OAuth.',
      });
    }
  };

  const handleLogout = async () => {
    await logoutMetaAdmin();
    setSession({
      authorized: false,
      status: 'unauthenticated',
      email: '',
      member: null,
      message: `Sesión cerrada. Ingresa con ${AUTHORIZED_META_ADMIN_EMAIL}.`,
    });
    setAuthFeedback(null);
    setSaveFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveFeedback(null);
    setSaving(true);
    try {
      const result = await saveTrackingConfig(config);
      if (!result.success) {
        setSaveFeedback({
          type: 'error',
          text: result.message || 'No se pudo guardar la configuración.',
        });
        if (result.status === 401 || result.status === 403) {
          await refreshAuthAndConfig();
        }
        return;
      }

      if (result.config) {
        setConfig(normalizeTrackingConfig(result.config));
        setConfigSource('wix-cms');
      }
      setSaveFeedback({
        type: 'success',
        text: 'Configuración publicada en Wix CMS y aplicada globalmente en todo ALERTA® Seguridad Privada.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAutoExtractPixelId = () => {
    const found =
      extractPixelIdFromSnippet(config.metaCustomCode) ||
      extractPixelIdFromSnippet(config.customHeadCode);
    if (!found) {
      setSaveFeedback({
        type: 'info',
        text: "No se detectó un ID numérico de Pixel (fbq('init', '...')) en los snippets actuales.",
      });
      return;
    }
    setConfig((prev) => ({
      ...prev,
      metaPixelId: found,
      metaEnabled: true,
    }));
    setSaveFeedback({
      type: 'success',
      text: `Pixel ID detectado y cargado: ${found}. Presiona "Guardar y Publicar Globalmente" para aplicarlo.`,
    });
  };

  const handleTestPageView = () => {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
      setSaveFeedback({
        type: 'info',
        text: 'window.fbq aún no está activo. Activa Meta Pixel con tu Pixel ID y guarda primero.',
      });
      return;
    }
    window.fbq('track', 'PageView');
    setSaveFeedback({
      type: 'success',
      text: `Evento de prueba fbq('track', 'PageView') enviado correctamente (Pixel ${
        config.metaPixelId || 'activo'
      }).`,
    });
  };

  const scriptWarnings = useMemo(() => {
    const warnings: string[] = [];
    if (hasUnbalancedScriptTags(config.metaCustomCode)) {
      warnings.push(
        'El bloque de código adicional de Meta tiene etiquetas <script> sin cerrar.'
      );
    }
    if (hasUnbalancedScriptTags(config.customHeadCode)) {
      warnings.push(
        'El bloque de código para <head> tiene etiquetas <script> sin cerrar.'
      );
    }
    if (hasUnbalancedScriptTags(config.customBodyCode)) {
      warnings.push(
        'El bloque de código para <body> tiene etiquetas <script> sin cerrar.'
      );
    }
    return warnings;
  }, [config.metaCustomCode, config.customHeadCode, config.customBodyCode]);

  const siteOrigin =
    typeof window !== 'undefined' &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.startsWith('http://127.')
      ? window.location.origin
      : 'https://alertaseguridad.mx';

  const seoSitemapLinks = [
    {
      key: 'sitemap-index',
      label: 'Sitemap Principal (Índice XML)',
      url: `${siteOrigin}/sitemap.xml`,
    },
    {
      key: 'sitemap-pages',
      label: 'Sitemap Páginas Corporativas',
      url: `${siteOrigin}/sitemap-pages.xml`,
    },
    {
      key: 'sitemap-servicios',
      label: 'Sitemap Servicios Especializados',
      url: `${siteOrigin}/sitemap-servicios.xml`,
    },
    {
      key: 'sitemap-industrias',
      label: 'Sitemap Industrias y Sectores',
      url: `${siteOrigin}/sitemap-industrias.xml`,
    },
    {
      key: 'sitemap-zonas',
      label: 'Sitemap Zonas y Municipios en Supabase (1,740+ Landings Dinámicas)',
      url: `${siteOrigin}/sitemap-zonas.xml`,
    },
    {
      key: 'robots-txt',
      label: 'Archivo Robots.txt',
      url: `${siteOrigin}/robots.txt`,
    },
  ];

  return (
    <div className="alerta-admin-page">
      <div className="alerta-admin-container">
        {/* Top Bar */}
        <div className="alerta-admin-topbar">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="alerta-admin-back"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Volver a ALERTA®
          </button>

          <div className="alerta-admin-lock-badge">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F87171"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Acceso exclusivo: {AUTHORIZED_META_ADMIN_EMAIL}
          </div>
        </div>

        {/* Hero Card */}
        <div className="alerta-admin-hero">
          <div className="alerta-admin-hero-inner">
            <div>
              <span className="alerta-admin-eyebrow">
                ✦ Consola Privada · Meta Pixel &amp; Tracking Global
              </span>
              <h1>Administrador de Meta Pixel y Código Global</h1>
              <p>
                Administra tu Pixel de Meta (Facebook Ads), códigos de Google Tag
                Manager / GA4 / Ads en <code>&lt;head&gt;</code> y{' '}
                <code>&lt;body&gt;</code>, y consulta los sitemaps dinámicos de
                ALERTA® Seguridad Privada.
              </p>
            </div>

            {session.authorized && session.member && (
              <div className="alerta-admin-session-box">
                <div className="alerta-admin-session-label">SESIÓN AUTORIZADA</div>
                <div className="alerta-admin-session-name">
                  {session.member.name}
                </div>
                <div className="alerta-admin-session-email">
                  {session.member.email}
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="alerta-admin-logout-btn"
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Loading State */}
        {checkingSession && (
          <div className="alerta-admin-loading">
            Verificando rol autorizado...
          </div>
        )}

        {/* Auth Gate */}
        {!checkingSession && !session.authorized && (
          <div className="alerta-admin-auth-card">
            {session.status === 'forbidden' ? (
              <div className="alerta-admin-forbidden">
                <div className="alerta-admin-forbidden-title">
                  ⚠ Acceso Denegado · Rol No Autorizado
                </div>
                <p>
                  La sesión actual ({session.email || 'otra cuenta'}) no
                  corresponde al rol autorizado. Solo{' '}
                  <strong>{AUTHORIZED_META_ADMIN_EMAIL}</strong> puede modificar
                  el seguimiento y códigos globales.
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="alerta-admin-submit-btn"
                >
                  Cerrar sesión actual e ingresar con Wix Partner
                </button>
              </div>
            ) : (
              <div>
                <div className="alerta-admin-auth-badge">
                  ✦ Autenticación Requerida
                </div>
                <h2 className="alerta-admin-auth-title">
                  Inicia sesión con tu cuenta administrativa
                </h2>
                <p className="alerta-admin-auth-desc">
                  Ingresa las credenciales autorizadas asociadas a{' '}
                  <strong>{AUTHORIZED_META_ADMIN_EMAIL}</strong>.
                </p>
              </div>
            )}

            {authFeedback && (
              <div
                className={`alerta-admin-alert alerta-admin-alert--${authFeedback.type}`}
              >
                <span>{authFeedback.text}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="alerta-admin-form">
              <div>
                <label htmlFor="alerta-admin-email" className="alerta-admin-label">
                  Usuario / Correo autorizado
                </label>
                <input
                  id="alerta-admin-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={AUTHORIZED_META_ADMIN_EMAIL}
                  className="alerta-admin-input"
                />
              </div>

              <div>
                <label
                  htmlFor="alerta-admin-password"
                  className="alerta-admin-label"
                >
                  Contraseña de acceso
                </label>
                <div className="alerta-admin-password-wrap">
                  <input
                    id="alerta-admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    className="alerta-admin-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? 'Ocultar contraseña' : 'Ver contraseña'
                    }
                    className="alerta-admin-eye-btn"
                  >
                    {showPassword ? (
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="alerta-admin-submit-btn"
              >
                {authLoading ? 'Verificando acceso...' : 'Entrar al Administrador'}
              </button>
            </form>

            <div className="alerta-admin-divider">
              <span />o acceso con Wix OAuth<span />
            </div>

            <button
              type="button"
              onClick={handleOAuthLogin}
              disabled={oauthLoading}
              className="alerta-admin-oauth-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              {oauthLoading
                ? 'Redirigiendo a Wix...'
                : 'Continuar con Google (Wix)'}
            </button>
          </div>
        )}

        {/* Authorized Editor Console */}
        {!checkingSession && session.authorized && (
          <form onSubmit={handleSave} className="alerta-admin-console">
            {/* Status Cards */}
            <div className="alerta-admin-status-grid">
              <div className="alerta-admin-stat-card">
                <div className="alerta-admin-stat-label">Estado Meta Pixel</div>
                <div
                  className={`alerta-admin-stat-val ${
                    config.metaEnabled && config.metaPixelId
                      ? 'is-active'
                      : 'is-muted'
                  }`}
                >
                  ●{' '}
                  {config.metaEnabled && config.metaPixelId
                    ? `Activo (${config.metaPixelId})`
                    : 'Desactivado'}
                </div>
              </div>

              <div className="alerta-admin-stat-card">
                <div className="alerta-admin-stat-label">
                  SDK Meta en Navegador (fbq)
                </div>
                <div
                  className={`alerta-admin-stat-val ${
                    fbqLive ? 'is-active' : 'is-muted'
                  }`}
                >
                  {fbqLive
                    ? '✓ Cargado y escuchando rutas'
                    : 'En espera de activación'}
                </div>
              </div>

              <div className="alerta-admin-stat-card">
                <div className="alerta-admin-stat-label">Sincronización</div>
                <div className="alerta-admin-stat-val">
                  {config.updatedAt
                    ? `Actualizado: ${new Date(
                        config.updatedAt
                      ).toLocaleString('es-MX')}`
                    : `ConfiguracionMeta (${configSource})`}
                </div>
              </div>
            </div>

            {saveFeedback && (
              <div
                className={`alerta-admin-alert alerta-admin-alert--${saveFeedback.type}`}
              >
                <span>{saveFeedback.text}</span>
              </div>
            )}

            {scriptWarnings.length > 0 && (
              <div className="alerta-admin-warning-box">
                <strong>Revisión de sintaxis:</strong>{' '}
                {scriptWarnings.join(' ')}
              </div>
            )}

            {/* Section 1: Meta Pixel */}
            <section className="alerta-admin-card">
              <div className="alerta-admin-card-header">
                <div>
                  <h2 className="alerta-admin-card-title">
                    1. Meta Pixel (Facebook Ads)
                  </h2>
                  <p className="alerta-admin-card-sub">
                    Activa tu Pixel ID oficial con seguimiento automático de{' '}
                    <code>PageView</code> en cada página y landing regional de ALERTA.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAutoExtractPixelId}
                  className="alerta-admin-secondary-btn"
                >
                  ✦ Extraer ID de snippet pegado
                </button>
              </div>

              <ToggleSwitch
                id="alerta-toggle-meta-enabled"
                checked={config.metaEnabled}
                onChange={(val) =>
                  setConfig((prev) => ({ ...prev, metaEnabled: val }))
                }
                label="Activar Meta Pixel en todo el sitio"
                description="Inyecta fbevents.js, inicializa tu Pixel ID y registra PageView + eventos de conversión."
              />

              <div>
                <label
                  htmlFor="alerta-meta-pixel-id"
                  className="alerta-admin-label"
                >
                  Meta Pixel ID (solo dígitos)
                </label>
                <input
                  id="alerta-meta-pixel-id"
                  type="text"
                  inputMode="numeric"
                  value={config.metaPixelId}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      metaPixelId: e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 24),
                    }))
                  }
                  placeholder="Ej. 123456789012345"
                  className="alerta-admin-input alerta-admin-input--mono"
                />
              </div>

              {config.metaPixelId && (
                <div className="alerta-admin-preview-box">
                  <div className="alerta-admin-preview-comment">
                    // Vista previa automática al activar:
                  </div>
                  <div>{`fbq('init', '${config.metaPixelId}');`}</div>
                  <div>{`fbq('track', 'PageView');`}</div>
                </div>
              )}

              <div>
                <label
                  htmlFor="alerta-meta-custom-code"
                  className="alerta-admin-label"
                >
                  Código adicional de Meta (verificación de dominio, eventos o
                  snippet completo)
                </label>
                <textarea
                  id="alerta-meta-custom-code"
                  rows={5}
                  value={config.metaCustomCode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      metaCustomCode: e.target.value,
                    }))
                  }
                  placeholder={
                    '<!-- Ejemplo: <meta name="facebook-domain-verification" content="..." /> o eventos personalizados fbq(...) -->'
                  }
                  className="alerta-admin-textarea alerta-admin-textarea--mono"
                />
              </div>
            </section>

            {/* Section 2: Custom Head & Body Scripts */}
            <section className="alerta-admin-card">
              <div>
                <h2 className="alerta-admin-card-title">
                  2. Código Personalizado Global (&lt;head&gt; y &lt;body&gt;)
                </h2>
                <p className="alerta-admin-card-sub">
                  Agrega etiquetas de Google Tag Manager, Google Analytics 4,
                  Google Ads, TikTok Pixel, verificación de Search Console o
                  scripts adicionales en todo el sitio.
                </p>
              </div>

              <ToggleSwitch
                id="alerta-toggle-custom-enabled"
                checked={config.customEnabled}
                onChange={(val) =>
                  setConfig((prev) => ({ ...prev, customEnabled: val }))
                }
                label="Activar código personalizado en todo el sitio"
                description="Ejecuta los bloques de <head> y <body> para todos los visitantes."
              />

              <div>
                <label
                  htmlFor="alerta-custom-head-code"
                  className="alerta-admin-label"
                >
                  Scripts / Etiquetas en &lt;head&gt;
                </label>
                <textarea
                  id="alerta-custom-head-code"
                  rows={6}
                  value={config.customHeadCode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      customHeadCode: e.target.value,
                    }))
                  }
                  placeholder={
                    '<!-- Pega aquí tu código <script>...</script> o <meta ...> para el <head> -->'
                  }
                  className="alerta-admin-textarea alerta-admin-textarea--mono"
                />
              </div>

              <div>
                <label
                  htmlFor="alerta-custom-body-code"
                  className="alerta-admin-label"
                >
                  Scripts / Noscript en &lt;body&gt;
                </label>
                <textarea
                  id="alerta-custom-body-code"
                  rows={5}
                  value={config.customBodyCode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      customBodyCode: e.target.value,
                    }))
                  }
                  placeholder={
                    '<!-- Pega aquí tu <noscript>...</noscript> o <script>...</script> para el <body> -->'
                  }
                  className="alerta-admin-textarea alerta-admin-textarea--mono"
                />
              </div>
            </section>

            {/* Section 3: Native Conversion Events */}
            <section className="alerta-admin-card">
              <div>
                <h2 className="alerta-admin-card-title">
                  3. Eventos de Conversión Conectados (Pixel + DataLayer)
                </h2>
                <p className="alerta-admin-card-sub">
                  Cada acción relevante de ALERTA® Seguridad Privada dispara
                  automáticamente eventos estándar hacia Meta Pixel y{' '}
                  <code>window.dataLayer</code>.
                </p>
              </div>

              <div className="alerta-admin-events-grid">
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">PageView</div>
                  <div className="alerta-admin-event-desc">
                    Disparo automático en cada cambio de ruta, landing dinámica y recarga.
                  </div>
                </div>
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">ViewContent</div>
                  <div className="alerta-admin-event-desc">
                    Al consultar cualquier landing regional{' '}
                    <code>/ciudades/:slug</code> con ciudad y servicio real.
                  </div>
                </div>
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">Lead · Cotización</div>
                  <div className="alerta-admin-event-desc">
                    Al enviar cualquier formulario de cotización o contacto con folio.
                  </div>
                </div>
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">Lead · Brochure PDF</div>
                  <div className="alerta-admin-event-desc">
                    Al solicitar y descargar el brochure institucional de servicios.
                  </div>
                </div>
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">Contact · Chat en Línea</div>
                  <div className="alerta-admin-event-desc">
                    Al iniciar conversación en vivo conectada con Wix Inbox.
                  </div>
                </div>
                <div className="alerta-admin-event-pill">
                  <div className="alerta-admin-event-name">SubmitApplication</div>
                  <div className="alerta-admin-event-desc">
                    Al registrar una postulación en{' '}
                    <code>/bolsa-de-trabajo</code>.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Dynamic Sitemaps */}
            <section className="alerta-admin-card">
              <div>
                <h2 className="alerta-admin-card-title">
                  4. Enlaces de Sitemaps SEO Dinámicos (Supabase en Vivo)
                </h2>
                <p className="alerta-admin-card-sub">
                  Copia cualquier enlace directamente para Google Search Console o
                  validación de indexación regional.
                </p>
              </div>

              {seoSitemapLinks.map((feed) => (
                <div key={feed.key} className="alerta-admin-feed-item">
                  <div className="alerta-admin-feed-label">{feed.label}</div>
                  <div className="alerta-admin-feed-row">
                    <input
                      type="text"
                      readOnly
                      value={feed.url}
                      onFocus={(e) => e.target.select()}
                      className="alerta-admin-feed-input"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(feed.key, feed.url)}
                      className={`alerta-admin-feed-btn ${
                        copiedFeedKey === feed.key ? 'is-copied' : ''
                      }`}
                    >
                      {copiedFeedKey === feed.key ? '✓ Copiado' : 'Copiar URL'}
                    </button>
                    <a
                      href={feed.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="alerta-admin-feed-btn"
                    >
                      Abrir ↗
                    </a>
                  </div>
                </div>
              ))}
            </section>

            {/* Footer Action Bar */}
            <div className="alerta-admin-actions-bar">
              <div className="alerta-admin-actions-left">
                <button
                  type="button"
                  onClick={loadConfig}
                  disabled={loadingConfig || saving}
                  className="alerta-admin-secondary-btn"
                >
                  {loadingConfig
                    ? 'Recargando...'
                    : '↻ Recargar configuración'}
                </button>

                <button
                  type="button"
                  onClick={handleTestPageView}
                  className="alerta-admin-secondary-btn"
                >
                  ● Probar evento PageView
                </button>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="alerta-admin-publish-btn"
              >
                {saving
                  ? 'Publicando...'
                  : 'Guardar y Publicar Globalmente'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
