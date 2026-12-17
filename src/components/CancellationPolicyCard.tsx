import { memo, useState, useCallback } from 'react';
import { ShieldAlert, FileText, Phone } from 'lucide-react';
import { PHONE_HREF, PHONE_NUMBER } from '../constants/links';
import TermsModal from './TermsModal';

interface CancellationPolicyCardProps {
  className?: string;
}

function CancellationPolicyCard({ className = '' }: CancellationPolicyCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = useCallback(() => setIsModalOpen(true), []);
  const handleCloseModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <>
      <div
        data-nosnippet=""
        className={`w-full rounded-2xl bg-slate-50 border border-slate-200 shadow-sm p-6 sm:p-7 ${className}`}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
              <ShieldAlert className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-semibold text-red-700 mb-1">
                <span>Please read the T&amp;C’s</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-500">48-Hour Cancellation Policy</span>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                You can cancel as long as you let me know minimum{' '}
                <strong className="text-slate-950 font-bold">48 hrs earlier with no charge</strong>{' '}
                so at least I can give the slot to someone else. Cancellation within the 48hr window{' '}
                <strong className="text-red-700 font-extrabold">YOU WILL BE CHARGED</strong>{' '}
                of the lesson(s) booked.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full lg:w-auto pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200">
            <button
              type="button"
              onClick={handleOpenModal}
              className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 transition-colors border border-slate-200 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Full T&amp;C’s</span>
            </button>

            <a
              href={PHONE_HREF}
              className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call {PHONE_NUMBER}</span>
            </a>
          </div>
        </div>
      </div>

      {isModalOpen && <TermsModal isOpen={isModalOpen} onClose={handleCloseModal} />}
    </>
  );
}

export default memo(CancellationPolicyCard);
