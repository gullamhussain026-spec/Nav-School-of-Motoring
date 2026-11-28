import { memo } from 'react';
import { Phone, CheckCircle2, Info } from 'lucide-react';
import { PHONE_HREF, PHONE_NUMBER, WHATSAPP_HREF } from '../constants/links';
import WhatsAppIcon from './WhatsAppIcon';

function DecemberOfferBanner() {
  return (
    <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl p-6 sm:p-8 lg:p-9">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Offer Details */}
        <div className="lg:col-span-8 text-left min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-amber-400 mb-2">
            <span>Limited Time Promotion</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">Beginners Only</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <a
              href={PHONE_HREF}
              className="text-white underline decoration-amber-400 underline-offset-4 hover:text-amber-300 transition-colors"
            >
              Call for Special Offer
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-white">
              December Special Offer — Beginners Only
            </h2>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-display drop-shadow-[0_0_12px_rgba(251,191,36,0.35)]">
              Call for Prices
            </span>
            <span className="text-sm font-semibold text-slate-300">
              (Beginners Only · Manual &amp; Automatic)
            </span>
          </div>

          <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-4">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 drop-shadow-[0_0_6px_rgba(251,191,36,0.45)]" />
            <p>
              <strong className="text-white">Payment Terms:</strong> Full payment must be made on the first lesson, or can be paid in advance prior to your lesson or booking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              We only provide one-to-one tuition
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Home pick-up &amp; drop-off included
            </span>
          </div>
        </div>

        {/* Right: High-Visibility Glowing Call for Special Offer & WhatsApp Actions */}
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
          <a
            href={PHONE_HREF}
            className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-extrabold text-sm sm:text-base bg-amber-400 hover:bg-amber-300 text-slate-950 cta-glow-amber transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call for Special Offer</span>
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-emerald-600 hover:bg-emerald-500 text-white cta-glow-emerald transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Book on WhatsApp ({PHONE_NUMBER})</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default memo(DecemberOfferBanner);
