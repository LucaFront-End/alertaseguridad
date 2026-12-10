import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, SendHorizontal, X } from 'lucide-react';
import { sendWixChatMessage } from '../../lib/wixHeadless';

interface FloatingAssistDockProps {
  emblemUrl: string;
  whatsappUrl: string;
  phoneDisplay: string;
}

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Uniforme o traje',
  'Proyecto temporal / urgente',
  'Cobertura 24/7',
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.94.55 3.82 1.59 5.44L2 22l4.69-1.56A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm5.82 14.12c-.24.69-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.48.12.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.74-.16 1.43Z" />
    </svg>
  );
}

export function FloatingAssistDock({
  emblemUrl,
  whatsappUrl,
  phoneDisplay,
}: FloatingAssistDockProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sessionId] = useState(() => `alerta-web-${Date.now()}`);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      sender: 'agent',
      text: 'Bienvenido a Central ALERTA. ¿En qué servicio o zona operativa podemos apoyarte hoy?',
      timestamp: 'En línea',
    },
  ]);

  const viewportRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!chatOpen || !viewportRef.current) return;
    viewportRef.current.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, sending, chatOpen]);

  const dispatchMessage = async (rawText: string) => {
    const cleanText = rawText.trim();
    if (!cleanText || sending) return;

    const nowLabel = new Date().toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: cleanText,
      timestamp: nowLabel,
    };

    setMessages((prev) => [...prev, userMessage]);
    setDraft('');
    setSending(true);

    const reply = await sendWixChatMessage({
      text: cleanText,
      sessionId,
    });

    setSending(false);
    if (reply.ok) {
      setMessages((prev) => [
        ...prev,
        {
          id: `agent-${Date.now()}`,
          sender: 'agent',
          text: reply.replyText,
          timestamp: reply.timestamp,
        },
      ]);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void dispatchMessage(draft);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
      {/* Floating Live Chat Panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Chat en línea de ALERTA Seguridad"
            className="pointer-events-auto mb-3 w-[calc(100vw-2.5rem)] max-w-[365px] overflow-hidden rounded-[28px] bg-[#170204]/96 backdrop-blur-2xl border border-[#F7F5E4]/16 shadow-[0_28px_70px_rgba(23,2,4,0.72)]"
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
                    Central activa 24/7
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

            {/* Messages Viewport */}
            <div
              ref={viewportRef}
              data-lenis-prevent
              className="max-h-[300px] overflow-y-auto px-4 py-3.5 space-y-3"
            >
              {messages.map((message) => {
                const isUser = message.sender === 'user';
                return (
                  <div
                    key={message.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 font-sans-editorial text-[12.5px] leading-relaxed ${
                        isUser
                          ? 'bg-[#C22F29] text-[#F7F5E4] rounded-br-sm'
                          : 'bg-[#F7F5E4]/10 text-[#F7F5E4]/95 border border-[#F7F5E4]/10 rounded-bl-sm'
                      }`}
                    >
                      {message.text}
                    </div>
                    <span className="mt-1 px-1 font-hud text-[9.5px] tracking-[0.14em] text-[#F7F5E4]/45 uppercase">
                      {message.timestamp}
                    </span>
                  </div>
                );
              })}

              {sending && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm bg-[#F7F5E4]/10 border border-[#F7F5E4]/10 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F7F5E4]/70 animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F7F5E4]/70 animate-bounce [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F7F5E4]/70 animate-bounce [animation-delay:240ms]" />
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Prompts */}
              {messages.length <= 2 && !sending && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void dispatchMessage(prompt)}
                      className="rounded-full border border-[#F7F5E4]/18 bg-[#F7F5E4]/6 px-3 py-1.5 font-sans-editorial text-[11.5px] font-medium text-[#F7F5E4]/90 hover:border-[#DF3733] hover:bg-[#C22F29]/25 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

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
                className="flex-1 rounded-full bg-[#F7F5E4]/8 border border-[#F7F5E4]/14 px-4 py-2 font-sans-editorial text-[12.5px] text-[#F7F5E4] placeholder:text-[#F7F5E4]/45 focus:outline-none focus:border-[#DF3733]"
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
          </motion.section>
        )}
      </AnimatePresence>

      {/* Two Floating Action Controls: WhatsApp + Live Chat */}
      <div className="pointer-events-auto flex items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contactar por WhatsApp al ${phoneDisplay}`}
          data-cursor="WHATSAPP"
          className="group relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white ring-1 ring-[#F7F5E4]/25 shadow-[0_14px_34px_rgba(23,2,4,0.45)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <WhatsAppIcon className="h-6 w-6" />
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
          className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#170204]/95 backdrop-blur-xl border border-[#F7F5E4]/18 hover:border-[#DF3733]/65 text-[#F7F5E4] px-4 sm:px-5 shadow-[0_18px_42px_rgba(23,2,4,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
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
        </button>
      </div>
    </div>
  );
}
