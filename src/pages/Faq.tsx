import { memo, useState, useMemo, useCallback } from 'react';
import { Plus, Minus, Phone, Navigation } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import TermsModal from '../components/TermsModal';
import Reveal from '../components/Reveal';
import {
  GOOGLE_MAPS_LOCATION_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  SCHOOL_NAME
} from '../constants/links';

interface FaqEntry {
  id: string;
  q: string;
  a: string;
  hasTermsLink?: boolean;
}

const FAQS: readonly FaqEntry[] = [
  {
    id: 'faq-cancel',
    q: 'What is your cancellation policy? (T&Cs)',
    a: 'Please read the T&C’s: You can cancel as long as you let me know minimum 48 hrs earlier with no charge so at least I can give the slot to someone else. Cancellation within the 48hr window: YOU WILL BE CHARGED of the lesson(s) booked.',
    hasTermsLink: true
  },
  {
    id: 'faq-trans',
    q: 'Do you offer manual and automatic driving lessons?',
    a: 'Yes! We provide manual and automatic lessons across North Manchester and South Manchester. Suitable for beginner learners, nervous learners, and refresher lessons in dual-control cars. Our instructors are patient and helpful when teaching beginners and nervous learners. We only provide one-to-one tuition.'
  },
  {
    id: 'faq-prices',
    q: 'How much are your lessons? (Call for prices)',
    a: 'We offer flexible 1-hour, 2-hour, and block booking lessons in both manual and automatic. Please call 07714 095 402 or message on WhatsApp for our latest competitive prices.'
  },
  {
    id: 'faq-dec',
    q: 'What is your December Special Offer?',
    a: 'Our December Special Offer is for beginners only — please call 07714 095 402 for prices. Full payment must be made on the first lesson, or can be paid in advance prior to your lesson or booking.'
  },
  {
    id: 'faq-pickup',
    q: 'Do you pick up and drop off at my home address?',
    a: 'Yes! We pick you up from your home address and drop you off at your home address across North Manchester and South Manchester.'
  },
  {
    id: 'faq-licence',
    q: 'What do I need before I can start my lessons?',
    a: 'You must hold a valid UK provisional driving licence. On your first lesson, please have your physical licence photo-card ready for inspection.'
  },
  {
    id: 'faq-testcar',
    q: 'Can I hire the tuition car for my practical driving test?',
    a: 'Yes! We provide dual-control car hire for your practical driving test at local Manchester test centres (West Didsbury, Cheetham Hill, Bredbury, Sale, Chadderton, etc.). This includes an essential pre-test warm-up lesson to settle test nerves.'
  },
  {
    id: 'faq-one-to-one',
    q: 'Are lessons strictly one-to-one?',
    a: 'Yes, 100%. We only provide one-to-one tuition at Nav School of Motoring. We never carry other pupils in the car during your lesson.'
  }
];

interface FaqItemProps {
  faq: FaqEntry;
  isOpen: boolean;
  onToggle: (id: string) => void;
  onOpenTerms: () => void;
}

const FaqItem = memo(function FaqItem({
  faq,
  isOpen,
  onToggle,
  onOpenTerms
}: FaqItemProps) {
  const handleToggle = useCallback(() => onToggle(faq.id), [onToggle, faq.id]);

  return (
    <div
      data-nosnippet={faq.id === 'faq-cancel' ? '' : undefined}
      className="bg-white rounded-2xl border border-slate-200 shadow-xs transition-colors duration-200 overflow-hidden"
    >
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        className="w-full py-5 px-6 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
      >
        <span className="text-base sm:text-lg font-bold text-slate-950 font-display">
          {faq.q}
        </span>
        <div
          className={`p-1.5 rounded-full shrink-0 ${
            isOpen ? 'bg-blue-50 text-blue-600' : 'text-slate-400'
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-3 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 animate-section-fade">
          <p>{faq.a}</p>
          {faq.hasTermsLink && (
            <button
              type="button"
              onClick={onOpenTerms}
              className="mt-3 text-xs sm:text-sm text-blue-700 font-bold hover:underline block cursor-pointer"
            >
              View Full Terms &amp; Conditions →
            </button>
          )}
        </div>
      )}
    </div>
  );
});

function Faq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const faqsList = useMemo(() => FAQS, []);

  const handleToggleFaq = useCallback((id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }, []);

  const handleOpenTerms = useCallback(() => setShowTermsModal(true), []);
  const handleCloseTerms = useCallback(() => setShowTermsModal(false), []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* Header */}
      <div className="py-14 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-3">
            {SCHOOL_NAME} · Knowledge &amp; Questions
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 font-display text-balance">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about our manual and automatic lessons,{' '}
            <span data-nosnippet="">48-hour cancellation policy</span>, December Special Offer, and one-to-one tuition.
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="space-y-4 mb-16">
          {faqsList.map((faq, idx) =>
            idx < 3 ? (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openFaqId === faq.id}
                onToggle={handleToggleFaq}
                onOpenTerms={handleOpenTerms}
              />
            ) : (
              <Reveal key={faq.id} staggerIndex={idx % 3}>
                <FaqItem
                  faq={faq}
                  isOpen={openFaqId === faq.id}
                  onToggle={handleToggleFaq}
                  onOpenTerms={handleOpenTerms}
                />
              </Reveal>
            )
          )}
        </div>

        {/* Still Have Questions CTA */}
        <Reveal>
          <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-950 mb-2 font-display">Still have questions?</h2>
            <p className="text-sm sm:text-base text-slate-600 mb-7">
              Call Nav directly or message on WhatsApp. We are always happy to discuss lesson formats, prices, and test availability.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {PHONE_NUMBER}</span>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-emerald"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm rounded-xl border border-slate-200 shadow-xs transition-colors duration-200 whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {showTermsModal && <TermsModal isOpen={showTermsModal} onClose={handleCloseTerms} />}
    </div>
  );
}

export default memo(Faq);
