import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/axisaData';

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-4 bottom-4 z-60 flex items-center justify-between gap-2 rounded-full border border-hairline-strong bg-surface/92 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
      aria-label="Quick contact actions"
    >
      <a
        href={CONTACT.phonePrimaryHref}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated"
      >
        <Phone className="h-3.5 w-3.5 text-axisa-sky" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-axisa-amber py-2.5 text-xs font-bold text-[var(--axisa-btn-primary-ink)]"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={CONTACT.mapsDirectionsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated"
      >
        <MapPin className="h-3.5 w-3.5 text-axisa-amber" aria-hidden="true" />
        <span>Map</span>
      </a>
    </div>
  );
}
