import { memo } from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { FLOATING_WHATSAPP_URL } from '../constants/links';

function FloatingWhatsApp() {
  return (
    <div className="fixed right-3.5 sm:right-4 floating-bottom-safe z-50 pointer-events-none select-none">
      <a
        href={FLOATING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm cta-glow-emerald hover-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 whitespace-nowrap"
        title="WhatsApp Us"
        aria-label="WhatsApp Us"
      >
        <span className="relative flex items-center justify-center shrink-0">
          <WhatsAppIcon className="w-5 h-5 fill-current drop-shadow-xs" />
        </span>
        <span className="leading-none">WhatsApp Us</span>
      </a>
    </div>
  );
}

export default memo(FloatingWhatsApp);
