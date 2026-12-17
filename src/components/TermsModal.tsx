import { memo, useEffect } from 'react';
import { X, ShieldAlert, Clock, CheckCircle2, Phone, FileText } from 'lucide-react';
import { PHONE_HREF, PHONE_NUMBER, SCHOOL_NAME } from '../constants/links';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function TermsModal({ isOpen, onClose }: TermsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-nosnippet=""
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
    >
      <div
        data-lenis-prevent
        className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative p-6 sm:p-8 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors cursor-pointer"
          aria-label="Close Terms and Conditions"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 id="terms-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display">
              Terms &amp; Conditions
            </h2>
            <p className="text-xs text-blue-700 font-semibold">{SCHOOL_NAME} · Pupil Agreement</p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-bold text-amber-950 mb-1.5">
                48-Hour Cancellation Policy — Please Read Carefully
              </h3>
              <p className="text-amber-900 text-sm leading-relaxed mb-3">
                You can cancel as long as you let me know a minimum of <strong>48 hours earlier with no charge</strong>, so at least I can give the slot to someone else.
              </p>
              <div className="bg-white border border-amber-200 p-3 rounded-lg">
                <p className="text-red-700 text-xs sm:text-sm font-bold tracking-tight">
                  Cancellation within the 48hr window: YOU WILL BE CHARGED for the lesson(s) booked.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3.5 mb-6 text-sm text-slate-700">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-950">Home Pick-Up &amp; Drop-Off:</strong> We pick you up from your home address and drop you off at your home address across North Manchester and South Manchester.
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-950">Lesson Formats &amp; Tuition:</strong> We provide manual and automatic lessons. We offer flexible 1-hour, 2-hour, and block booking lessons, and we only provide one-to-one tuition. Please call for current prices.
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-950">Provisional Licence:</strong> You must present a valid UK provisional driving licence on your first lesson before driving commences.
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-950">Punctuality:</strong> The instructor will arrive at the scheduled time. If you arrive late, the lesson time cannot be extended beyond the slot to ensure other pupils&apos; lessons run on time.
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <a
            href={PHONE_HREF}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            <span>Call {PHONE_NUMBER}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            I Understand &amp; Agree
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(TermsModal);
