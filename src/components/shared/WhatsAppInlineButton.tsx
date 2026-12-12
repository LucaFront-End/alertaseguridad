import { buildDirectWhatsAppUrl } from '../../lib/whatsapp';

interface WhatsAppInlineButtonProps {
  topic?: string;
  href?: string;
  label?: string;
  variant?: 'onDark' | 'onLight';
  className?: string;
}

export function WhatsAppIcon({ className }: { className?: string }) {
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

export function WhatsAppInlineButton({
  topic,
  href,
  label = 'WHATSAPP',
  variant = 'onDark',
  className = '',
}: WhatsAppInlineButtonProps) {
  const targetUrl = href ?? buildDirectWhatsAppUrl(topic);
  const styleClass =
    variant === 'onDark'
      ? 'border-[#25D366]/55 bg-[#25D366]/12 text-[#25D366] hover:bg-[#25D366] hover:text-[#170204]'
      : 'border-[#1FAF54] bg-[#25D366]/12 text-[#137A38] hover:bg-[#25D366] hover:text-white';

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      data-cursor="WHATSAPP"
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-3.5 font-hud text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer ${styleClass} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
