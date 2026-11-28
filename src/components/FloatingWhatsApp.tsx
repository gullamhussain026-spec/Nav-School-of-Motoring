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
        className="relative pointer-events-auto w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center glow-whatsapp hover-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        title="WhatsApp Us"
        aria-label="WhatsApp Us"
      >
        <WhatsAppIcon className="w-5 h-5 fill-current" />
      </a>
    </div>
  );
}

export default memo(FloatingWhatsApp);
