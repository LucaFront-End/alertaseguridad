import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, SendHorizontal, X } from 'lucide-react';
import {
  fetchWixInboxMessages,
  initWixInboxChat,
  postWixInboxMessage,
  registerChatLead,
  type WixInboxRawMessage,
} from '../../lib/wixHeadless';
import { getInitialLandingOrigin, NL_CITY_OPTIONS } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../shared/WhatsAppInlineButton';

interface FloatingAssistDockProps {
  emblemUrl: string;
  whatsappUrl: string;
  phoneDisplay: string;
}

interface SavedChatLead {
  name: string;
  phone: string;
  email: string;
  city: string;
  sourceLanding: string;
}

type ChatStatus = 'checking' | 'setup' | 'online';

const CHAT_CONVO_STORAGE_KEY = 'alerta_wix_chat_convo_id';
const CHAT_CONTACT_STORAGE_KEY = 'alerta_wix_chat_contact_id';
const CHAT_LEAD_STORAGE_KEY = 'alerta_chat_lead';

const QUICK_PROMPTS: Array<{ label: string; text: string }> = [
  {
    label: 'Uniforme o traje',
    text: 'Hola, requiero información para asignar guardias con uniforme táctico o traje ejecutivo.',
  },
  {
    label: 'Proyecto temporal / urgente',
    text: 'Hola, necesito cubrir un proyecto temporal o despliegue con urgencia en Nuevo León.',
  },
  {
    label: 'Cobertura 24/7',
    text: 'Hola, busco cotizar seguridad privada continua 24/7 los 365 días.',
  },
  {
    label: 'Registro REPSE y permiso',
    text: 'Hola, me gustaría confirmar detalles de su registro REPSE y permiso estatal.',
  },
];

function readSavedChatLead(): SavedChatLead | null {
  if (typeof window === 'undefined') return null;
  try {
    const fromLocal = window.localStorage.getItem(CHAT_LEAD_STORAGE_KEY);
    if (fromLocal) return JSON.parse(fromLocal) as SavedChatLead;

    const fromSession = window.sessionStorage.getItem(CHAT_LEAD_STORAGE_KEY);
    if (fromSession) {
      window.localStorage.setItem(CHAT_LEAD_STORAGE_KEY, fromSession);
      return JSON.parse(fromSession) as SavedChatLead;
    }
    return null;
  } catch {
    return null;
  }
}

function readStoredConversationId(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(CHAT_CONVO_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function extractMessageText(msg: WixInboxRawMessage): string {
  return (
    msg.content?.basic?.items?.[0]?.text ||
    msg.content?.basic?.text ||
    msg.text ||
    ''
  );
}

function isVisitorMessage(msg: WixInboxRawMessage): boolean {
  const dir = msg.direction || '';
  return (
    dir === 'PARTICIPANT_TO_BUSINESS' ||
    dir === 'visitor' ||
    Boolean(msg.id?.startsWith('temp-'))
  );
}

function formatMessageTime(rawDate?: string): string {
  if (!rawDate) {
    return new Date().toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) return 'Ahora';
  return date.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function FloatingAssistDock({
  emblemUrl,
  whatsappUrl,
  phoneDisplay,
}: FloatingAssistDockProps) {
  const { pathname } = useLocation();
  const initialLead = readSavedChatLead();
  const initialConvoId = readStoredConversationId();

  const [chatOpen, setChatOpen] = useState(false);
  const [lead, setLead] = useState<SavedChatLead | null>(initialLead);
  const [conversationId, setConversationId] = useState<string>(initialConvoId);
  const [chatStatus, setChatStatus] = useState<ChatStatus>(() =>
    initialConvoId ? 'checking' : 'setup'
  );

  // Pre-chat registration fields (pre-filled if previous lead exists)
  const [leadName, setLeadName] = useState(initialLead?.name || '');
  const [leadPhone, setLeadPhone] = useState(initialLead?.phone || '');
  const [leadEmail, setLeadEmail] = useState(initialLead?.email || '');
  const [leadCity, setLeadCity] = useState<string>(
    initialLead?.city || 'Monterrey'
  );
  const [registering, setRegistering] = useState(false);
  const [initError, setInitError] = useState('');

  const [inboxMessages, setInboxMessages] = useState<WixInboxRawMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);
  const seenBusinessCountRef = useRef<number | null>(null);

  const syncConversationMessages = useCallback(
    async (convoId: string, markAsRead: boolean) => {
      const list = await fetchWixInboxMessages(convoId);
      if (sendingRef.current) return;

      setInboxMessages(list);
      const businessCount = list.filter((m) => !isVisitorMessage(m)).length;

      if (markAsRead) {
        seenBusinessCountRef.current = businessCount;
        setUnreadCount(0);
      } else if (seenBusinessCountRef.current === null) {
        seenBusinessCountRef.current = businessCount;
      } else if (businessCount > seenBusinessCountRef.current) {
        setUnreadCount(businessCount - seenBusinessCountRef.current);
      }
    },
    []
  );

  // Verify stored Wix Inbox conversation on mount
  useEffect(() => {
    if (!initialConvoId) return;
    let active = true;

    fetchWixInboxMessages(initialConvoId)
      .then((list) => {
        if (!active) return;
        setInboxMessages(list);
        seenBusinessCountRef.current = list.filter(
          (m) => !isVisitorMessage(m)
        ).length;
        setChatStatus('online');
      })
      .catch((err: unknown) => {
        if (!active) return;
        const status = (err as { status?: number })?.status;
        if (status === 404 || status === 400 || !status) {
          try {
            window.localStorage.removeItem(CHAT_CONVO_STORAGE_KEY);
            window.localStorage.removeItem(CHAT_CONTACT_STORAGE_KEY);
          } catch {
            // Ignore storage errors
          }
          setConversationId('');
        }
        setChatStatus('setup');
      });

    return () => {
      active = false;
    };
  }, [initialConvoId]);

  // Clear unread counter when opening chat
  useEffect(() => {
    if (!chatOpen) return;
    const businessCount = inboxMessages.filter(
      (m) => !isVisitorMessage(m)
    ).length;
    seenBusinessCountRef.current = businessCount;
    setUnreadCount(0);
  }, [chatOpen, inboxMessages]);

  // Close with Escape
  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatOpen]);

  // Auto-scroll message viewport
  useEffect(() => {
    if (!chatOpen || !viewportRef.current) return;
    viewportRef.current.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [inboxMessages, sending, chatOpen, chatStatus]);

  // Poll Wix Inbox every 4s while chat window is open and online
  useEffect(() => {
    if (!chatOpen || chatStatus !== 'online' || !conversationId) return;

    const interval = window.setInterval(() => {
      if (sendingRef.current) return;
      void syncConversationMessages(conversationId, true).catch(() => {
        // Ignore transient polling failures
      });
    }, 4000);

    return () => window.clearInterval(interval);
  }, [chatOpen, chatStatus, conversationId, syncConversationMessages]);

  const handleLeadSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!leadName.trim() || !leadPhone.trim() || !leadEmail.trim()) return;

    setRegistering(true);
    setInitError('');
    setSendError('');

    const sourceLanding = getInitialLandingOrigin();
    const cleanName = leadName.trim();
    const cleanPhone = leadPhone.trim();
    const cleanEmail = leadEmail.trim();

    // Backup lead in Contactopersonalizado CMS non-blockingly
    void registerChatLead({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      city: leadCity,
      sourceLanding,
      currentPage: pathname,
    });

    try {
      const { conversationId: newConvoId, contactId } = await initWixInboxChat({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        city: leadCity,
        sourceLanding,
        currentPage: pathname,
      });

      const savedLead: SavedChatLead = {
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        city: leadCity,
        sourceLanding,
      };

      try {
        window.localStorage.setItem(CHAT_CONVO_STORAGE_KEY, newConvoId);
        if (contactId) {
          window.localStorage.setItem(CHAT_CONTACT_STORAGE_KEY, contactId);
        }
        const serializedLead = JSON.stringify(savedLead);
        window.localStorage.setItem(CHAT_LEAD_STORAGE_KEY, serializedLead);
        window.sessionStorage.setItem(CHAT_LEAD_STORAGE_KEY, serializedLead);
      } catch {
        // Ignore storage errors
      }

      setLead(savedLead);
      setConversationId(newConvoId);
      setChatStatus('online');

      try {
        await syncConversationMessages(newConvoId, true);
      } catch {
        // Conversation already initialized even if initial list fetch is delayed
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No pudimos conectar con Central ALERTA en este momento.';
      setInitError(msg);
    } finally {
      setRegistering(false);
    }
  };

  const dispatchMessage = async (rawText: string) => {
    const cleanText = rawText.trim();
    if (!cleanText || sending || !conversationId) return;

    setSendError('');
    setDraft('');
    setSending(true);
    sendingRef.current = true;

    const tempId = `temp-${Date.now()}`;
    const optimisticMsg: WixInboxRawMessage = {
      id: tempId,
      direction: 'PARTICIPANT_TO_BUSINESS',
      visibility: 'BUSINESS_AND_PARTICIPANT',
      createdAt: new Date().toISOString(),
      content: {
        basic: {
          items: [{ text: cleanText }],
        },
      },
    };

    setInboxMessages((prev) => [...prev, optimisticMsg]);

    try {
      await postWixInboxMessage(conversationId, cleanText);
      sendingRef.current = false;
      await syncConversationMessages(conversationId, true);
    } catch (err) {
      sendingRef.current = false;
      setInboxMessages((prev) => prev.filter((m) => m.id !== tempId));
      setDraft(cleanText);
      setSendError(
        err instanceof Error
          ? err.message
          : 'No se pudo entregar el mensaje. Intenta de nuevo.'
      );
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void dispatchMessage(draft);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-none max-md:bottom-4 max-md:right-3.5">
      {/* Floating Live Chat Panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Chat en línea de ALERTA Seguridad"
            className="pointer-events-auto mb-3 w-[calc(100vw-2.5rem)] max-w-[375px] overflow-hidden rounded-[28px] bg-[#170204]/96 backdrop-blur-2xl border border-[#F7F5E4]/16 shadow-[0_28px_70px_rgba(23,2,4,0.72)] max-md:w-[calc(100vw-1.75rem)] max-md:max-h-[calc(100dvh-9.5rem)] max-md:flex max-md:flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#F7F5E4]/12 px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F5E4]/10 border border-[#F7F5E4]/15">
                  <img
                    src={emblemUrl}
                    alt="ALERTA"
                    className="h-5 w-5 object-contain brightness-0 invert"
                  />
                  <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-[#170204]" />
                </div>
                <div className="min-w-0">
                  <p className="font-sans-editorial text-[13.5px] font-semibold text-[#F7F5E4] truncate">
                    ALERTA · Chat en Línea
                  </p>
                  <p className="font-sans-editorial text-[11px] text-[#F7F5E4]/65">
                    {chatStatus === 'online'
                      ? 'Conectado con Central ALERTA'
                      : 'Central activa 24/7'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Cerrar chat"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7F5E4]/16 text-[#F7F5E4]/80 hover:bg-[#F7F5E4]/10 hover:text-[#F7F5E4] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {chatStatus === 'checking' && (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12">
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#DF3733] border-t-transparent" />
                <p className="font-sans-editorial text-[12.5px] text-[#BFB8AC]">
                  Conectando con Central ALERTA...
                </p>
              </div>
            )}

            {chatStatus === 'setup' && (
              /* Pre-Chat Lead Gate saving Nombre, Teléfono, Correo, Ciudad & Landing de Origen */
              <form
                onSubmit={handleLeadSubmit}
                data-lenis-prevent
                className="p-4 space-y-3 max-md:overflow-y-auto"
              >
                <p className="font-sans-editorial text-[12.5px] leading-relaxed text-[#BFB8AC]">
                  Antes de iniciar conversación directa con un asesor operativo, compártenos tus datos de contacto:
                </p>

                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Nombre completo *"
                  aria-label="Nombre completo"
                  className="w-full rounded-xl bg-[#F7F5E4]/8 border border-[#F7F5E4]/14 px-3.5 py-2.5 font-sans-editorial text-[12.5px] max-md:text-base text-[#F7F5E4] placeholder:text-[#F7F5E4]/45 focus:outline-none focus:border-[#DF3733]"
                />

                <input
                  type="tel"
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="Teléfono / WhatsApp *"
                  aria-label="Teléfono"
                  className="w-full rounded-xl bg-[#F7F5E4]/8 border border-[#F7F5E4]/14 px-3.5 py-2.5 font-sans-editorial text-[12.5px] max-md:text-base text-[#F7F5E4] placeholder:text-[#F7F5E4]/45 focus:outline-none focus:border-[#DF3733]"
                />

                <input
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Correo electrónico *"
                  aria-label="Correo electrónico"
                  className="w-full rounded-xl bg-[#F7F5E4]/8 border border-[#F7F5E4]/14 px-3.5 py-2.5 font-sans-editorial text-[12.5px] max-md:text-base text-[#F7F5E4] placeholder:text-[#F7F5E4]/45 focus:outline-none focus:border-[#DF3733]"
                />

                <select
                  value={leadCity}
                  onChange={(e) => setLeadCity(e.target.value)}
                  aria-label="Ciudad o municipio"
                  className="w-full rounded-xl bg-[#220609] border border-[#F7F5E4]/14 px-3.5 py-2.5 font-sans-editorial text-[12.5px] max-md:text-base text-[#F7F5E4] focus:outline-none focus:border-[#DF3733]"
                >
                  {NL_CITY_OPTIONS.map((cityOption) => (
                    <option
                      key={cityOption}
                      value={cityOption}
                      className="bg-[#170204]"
                    >
                      {cityOption}
                    </option>
                  ))}
                </select>

                {initError && (
                  <div className="rounded-xl border border-[#DF3733]/45 bg-[#220609] p-3 space-y-2">
                    <p className="font-sans-editorial text-[11.5px] text-[#F7F5E4]/90">
                      {initError}
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-hud text-[10px] tracking-[0.18em] text-[#25D366] uppercase hover:text-[#4AE383]"
                    >
                      <span>Continuar directo por WhatsApp</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={registering}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-[#C22F29] hover:bg-[#DF3733] py-2.5 font-hud text-[11px] font-medium tracking-[0.2em] text-[#F7F5E4] uppercase transition-colors disabled:opacity-55 cursor-pointer"
                >
                  <span>
                    {registering ? 'CONECTANDO...' : 'INICIAR CHAT EN LÍNEA'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}

            {chatStatus === 'online' && (
              <>
                {/* Messages Viewport */}
                <div
                  ref={viewportRef}
                  data-lenis-prevent
                  className="max-h-[290px] overflow-y-auto px-4 py-3.5 space-y-3"
                >
                  {/* Pinned Welcome Greeting */}
                  <div className="flex flex-col items-start">
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#F7F5E4]/10 text-[#F7F5E4]/95 border border-[#F7F5E4]/10 px-3.5 py-2.5 font-sans-editorial text-[12.5px] leading-relaxed">
                      Hola {lead?.name || 'bienvenido'}, estás en línea con Central ALERTA ({lead?.city || 'Monterrey'}). Escríbenos tu requerimiento y un asesor te responderá por esta ventana.
                    </div>
                    <span className="mt-1 px-1 font-hud text-[9.5px] tracking-[0.14em] text-[#F7F5E4]/45 uppercase">
                      Central ALERTA · En línea
                    </span>
                  </div>

                  {inboxMessages.map((message, idx) => {
                    const text = extractMessageText(message);
                    if (!text) return null;
                    const isUser = isVisitorMessage(message);
                    const timeLabel = formatMessageTime(
                      message.createdDate ||
                        message.createdAt ||
                        message._createdDate
                    );

                    return (
                      <div
                        key={message.id || `msg-${idx}`}
                        className={`flex flex-col ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 font-sans-editorial text-[12.5px] leading-relaxed ${
                            isUser
                              ? 'bg-[#C22F29] text-[#F7F5E4] rounded-br-sm'
                              : 'bg-[#F7F5E4]/10 text-[#F7F5E4]/95 border border-[#F7F5E4]/10 rounded-bl-sm'
                          }`}
                        >
                          {text}
                        </div>
                        <span className="mt-1 px-1 font-hud text-[9.5px] tracking-[0.14em] text-[#F7F5E4]/45 uppercase">
                          {isUser ? timeLabel : `Central ALERTA · ${timeLabel}`}
                        </span>
                      </div>
                    );
                  })}

                  {sending && (
                    <div className="flex items-end">
                      <span className="font-hud text-[9.5px] tracking-[0.14em] text-[#F7F5E4]/55 uppercase">
                        Enviando a Central ALERTA...
                      </span>
                    </div>
                  )}

                  {inboxMessages.length === 0 && !sending && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt.label}
                          type="button"
                          onClick={() => void dispatchMessage(prompt.text)}
                          className="rounded-full border border-[#F7F5E4]/18 bg-[#F7F5E4]/6 px-3 py-1.5 font-sans-editorial text-[11.5px] font-medium text-[#F7F5E4]/90 hover:border-[#DF3733] hover:bg-[#C22F29]/25 transition-colors cursor-pointer"
                        >
                          {prompt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {sendError && (
                  <div className="border-t border-[#DF3733]/35 bg-[#220609] px-4 py-1.5 font-sans-editorial text-[11px] text-[#DF3733]">
                    {sendError}
                  </div>
                )}

                {/* Direct WhatsApp Hand-off Strip */}
                <div className="flex items-center justify-between border-t border-[#F7F5E4]/10 bg-[#F7F5E4]/[0.03] px-4 py-2">
                  <span className="font-sans-editorial text-[11px] text-[#F7F5E4]/60">
                    ¿Despliegue urgente?
                  </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans-editorial text-[11.5px] font-semibold text-[#25D366] hover:text-[#4AE383] transition-colors"
                  >
                    <span>Ir a WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                {/* Input Form */}
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-[#F7F5E4]/12 p-3"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Escribe tu mensaje..."
                    aria-label="Escribe tu mensaje"
                    className="flex-1 rounded-full bg-[#F7F5E4]/8 border border-[#F7F5E4]/14 px-4 py-2 font-sans-editorial text-[12.5px] max-md:text-base text-[#F7F5E4] placeholder:text-[#F7F5E4]/45 focus:outline-none focus:border-[#DF3733]"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim() || sending}
                    aria-label="Enviar mensaje"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C22F29] text-[#F7F5E4] hover:bg-[#DF3733] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <SendHorizontal className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Two Floating Action Controls: WhatsApp + Live Chat */}
      <div className="pointer-events-auto flex items-center gap-3 max-md:gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contactar por WhatsApp al ${phoneDisplay}`}
          data-cursor="WHATSAPP"
          className="group relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white ring-1 ring-[#F7F5E4]/25 shadow-[0_14px_34px_rgba(23,2,4,0.45)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer max-md:h-11 max-md:w-11"
        >
          <WhatsAppIcon className="h-6 w-6 max-md:h-5 max-md:w-5" />
          <span className="pointer-events-none absolute bottom-full right-0 mb-2.5 hidden whitespace-nowrap rounded-full bg-[#170204]/95 border border-[#F7F5E4]/16 px-3 py-1 font-sans-editorial text-[11.5px] font-medium text-[#F7F5E4] opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:block">
            WhatsApp · {phoneDisplay}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? 'Cerrar chat en línea' : 'Abrir chat en línea'}
          data-cursor="CHAT"
          className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#170204]/95 backdrop-blur-xl border border-[#F7F5E4]/18 hover:border-[#DF3733]/65 text-[#F7F5E4] px-4 sm:px-5 shadow-[0_18px_42px_rgba(23,2,4,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer max-md:h-11 max-md:px-3.5 max-md:gap-2"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF3733] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#DF3733]" />
          </span>
          {chatOpen ? (
            <X className="h-4 w-4 text-[#F7F5E4]" />
          ) : (
            <MessageCircle className="h-4 w-4 text-[#F7F5E4]" />
          )}
          <span className="font-sans-editorial text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap">
            <span className="hidden sm:inline">Chat en línea</span>
            <span className="sm:hidden">Chat</span>
          </span>
          {!chatOpen && unreadCount > 0 && (
            <span className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#DF3733] px-1.5 font-hud text-[10px] font-semibold text-[#F7F5E4]">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
