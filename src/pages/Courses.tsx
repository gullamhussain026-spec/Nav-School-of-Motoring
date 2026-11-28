import { memo, useState, useMemo, useCallback } from 'react';
import {
  CheckCircle2,
  Clock,
  Car,
  Phone,
  MapPin,
  ExternalLink,
  Navigation,
  ShieldCheck,
  Tag
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import TermsModal from '../components/TermsModal';
import CancellationPolicyCard from '../components/CancellationPolicyCard';
import DecemberOfferBanner from '../components/DecemberOfferBanner';
import Reveal from '../components/Reveal';
import {
  GOOGLE_MAPS_LOCATION_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  WHATSAPP_NUMBER,
  SCHOOL_NAME
} from '../constants/links';

interface LessonOption {
  id: string;
  name: string;
  priceLabel: string;
  unit: string;
  kicker: string;
  desc: string;
  manualDesc: string;
  autoDesc: string;
  features: readonly string[];
  manualHighlight: string;
  autoHighlight: string;
  typeLabel: string;
  highlight: boolean;
}

interface LessonFeature {
  id: string;
  title: string;
  description: string;
  iconKey: 'clock' | 'car' | 'map';
}

const BASE_LESSON_OPTIONS: readonly LessonOption[] = [
  {
    id: '1-hour-lesson',
    name: '1-Hour Driving Lesson',
    priceLabel: 'Call for Prices',
    unit: 'Flexible 60-minute session',
    kicker: 'Flexible',
    desc: 'Structured 60-minute driving lesson tailored to your skill level. Ideal for steady weekly progress in manual or automatic.',
    manualDesc:
      'Focused 60-minute manual lesson covering clutch control, smooth gear changes, hill starts, and local Manchester junctions.',
    autoDesc:
      'Stress-free 60-minute automatic lesson with no clutch or stalling so you can focus straight on road awareness and junctions.',
    features: [
      'Pick-up and drop-off from your home address.',
      'We only provide one-to-one tuition.',
      'Dual-control modern vehicle'
    ],
    manualHighlight: 'Full manual licence preparation (clutch, gears & hill starts)',
    autoHighlight: 'Smooth automatic dual-control car — ideal for faster confidence',
    typeLabel: 'Manual & Automatic',
    highlight: false
  },
  {
    id: '2-hour-lesson',
    name: '2-Hour Driving Lesson',
    priceLabel: 'Call for Prices',
    unit: 'Most recommended 120-minute format',
    kicker: 'Popular Choice',
    desc: 'Our most popular 120-minute format. Maximises behind-the-wheel time, builds road confidence faster, and covers local test routes.',
    manualDesc:
      'Extended 120-minute manual session giving you twice the time to master roundabouts, clutch control, and Manchester test routes.',
    autoDesc:
      'Extended 120-minute automatic session to accelerate progress through busy Manchester roundabouts, parking, and independent driving.',
    features: [
      'Continuous 120 minutes of active driving',
      'Flexible 1-hour, 2-hour, and block booking lessons available',
      'We pick you up from your home address and drop you off at your home address.'
    ],
    manualHighlight: 'Manual dual-control tuition with real exam-route practice',
    autoHighlight: 'Automatic dual-control tuition with real exam-route practice',
    typeLabel: 'Manual & Automatic',
    highlight: true
  },
  {
    id: 'refresher-lessons',
    name: 'Refresher Lessons',
    priceLabel: 'Call for Prices',
    unit: 'Confidence-building sessions',
    kicker: 'Confidence Booster',
    desc: 'Ideal for drivers who have recently passed their test or want to rebuild confidence behind the wheel on busy Manchester roads.',
    manualDesc:
      'Tailored manual refresher sessions for rebuilding gear confidence, hill starts, bay/parallel parking, and motorway driving.',
    autoDesc:
      'Calm automatic refresher sessions tailored to motorway driving, busy Manchester junctions, and parking confidence.',
    features: [
      'Ideal for drivers who have recently passed their test or want to rebuild confidence behind the wheel.',
      'We pick you up from your home address and drop you off at your home address.',
      'We only provide one-to-one tuition with patient and helpful instructors'
    ],
    manualHighlight: 'Manual dual-control car with calm, patient coaching',
    autoHighlight: 'Automatic dual-control car with calm, patient coaching',
    typeLabel: 'Refresher Lessons',
    highlight: false
  }
];

const LESSON_FEATURES: readonly LessonFeature[] = [
  {
    id: 'flexible-hours',
    iconKey: 'clock',
    title: '1-Hour & 2-Hour Lessons',
    description:
      'We offer flexible 1-hour, 2-hour, and block booking lessons tailored to your schedule and learning pace.'
  },
  {
    id: 'manual-automatic',
    iconKey: 'car',
    title: 'Manual & Automatic Lessons',
    description:
      'Suitable for beginner learners, nervous learners, and refresher lessons in dual-control cars. Our instructors are patient and helpful when teaching beginners and nervous learners. We only provide one-to-one tuition.'
  },
  {
    id: 'home-pickup',
    iconKey: 'map',
    title: 'Home Pick-Up & Drop-Off',
    description:
      'We pick you up from your home address and drop you off at your home address across North Manchester and South Manchester.'
  }
];

interface ResolvedLessonCardData {
  id: string;
  name: string;
  priceLabel: string;
  unit: string;
  kicker: string;
  description: string;
  displayTypeLabel: string;
  features: readonly string[];
  highlight: boolean;
  whatsappHref: string;
}

interface LessonCardProps {
  item: ResolvedLessonCardData;
}

const LessonCard = memo(function LessonCard({ item }: LessonCardProps) {
  return (
    <article
      className={`relative bg-white rounded-2xl border flex flex-col justify-between p-7 pt-9 transition-colors duration-200 w-full ${
        item.highlight
          ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-xl lg:-translate-y-2'
          : 'border-slate-200 shadow-sm hover:border-blue-300 hover-lift'
      }`}
    >
      {/* Permanently visible top badge anchored to relative card container (zero overflow-hidden clipping) */}
      <div
        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap ${
          item.highlight
            ? 'bg-blue-600 text-white badge-glow-blue'
            : 'bg-slate-900 text-white badge-glow-dark'
        }`}
      >
        {item.kicker}
      </div>

      <div>
        <div className="text-xs sm:text-sm font-semibold text-blue-700 mb-2">
          {item.displayTypeLabel}
        </div>

        <h3 className="text-2xl font-bold text-slate-950 mb-2.5 leading-tight font-display">
          {item.name}
        </h3>
        <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
          {item.description}
        </p>

        {/* Rate Display */}
        <div className="mb-6 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-4">
          <div className="text-xs font-semibold text-slate-500">Lesson Rate</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-700 tracking-tight font-display mt-0.5">
            {item.priceLabel}
          </div>
          <div className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            {item.unit}
          </div>
        </div>

        <ul className="space-y-3 mb-7">
          {item.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 drop-shadow-xs" />
              <span className="leading-snug">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
        <a
          href={PHONE_HREF}
          className="w-full text-center py-3 px-4 rounded-xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 hover-lift flex items-center justify-center gap-2 whitespace-nowrap cta-glow-blue"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call for Price &amp; Booking</span>
        </a>
        <a
          href={item.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-3 px-4 rounded-xl font-semibold text-sm bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 shadow-xs transition-colors duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </article>
  );
});

const LessonFeatureCard = memo(function LessonFeatureCard({ feature }: { feature: LessonFeature }) {
  return (
    <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover-lift flex flex-col w-full">
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 icon-glow ${
          feature.iconKey === 'clock'
            ? 'bg-blue-50 text-blue-600 border border-blue-100'
            : feature.iconKey === 'car'
            ? 'bg-indigo-50 text-indigo-600 border border-indigo-100'
            : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
        }`}
      >
        {feature.iconKey === 'clock' && <Clock className="w-6 h-6" />}
        {feature.iconKey === 'car' && <Car className="w-6 h-6" />}
        {feature.iconKey === 'map' && <MapPin className="w-6 h-6" />}
      </div>
      <h4 className="text-xl font-bold text-slate-950 mb-2 font-display">
        {feature.title}
      </h4>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
});

const CoursesCtaBanner = memo(function CoursesCtaBanner() {
  return (
    <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center max-w-5xl mx-auto border border-slate-800 shadow-xl">
      <p className="text-xs sm:text-sm font-semibold text-amber-400 mb-2">
        Custom deals &amp; block booking savings available
      </p>
      <h3 className="text-2xl sm:text-4xl font-extrabold mb-3.5 font-display text-balance">
        Ready to Book Your Driving Lessons?
      </h3>
      <p className="text-slate-300 mb-8 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
        Give Nav a call directly or send a message on WhatsApp. We provide manual and automatic lessons, and we only provide one-to-one tuition. We pick you up from your home address and drop you off at your home address.
      </p>
      <div className="flex flex-wrap gap-3.5 justify-center">
        <a
          href={PHONE_HREF}
          className="inline-flex justify-center items-center gap-2 px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold rounded-xl transition-colors duration-200 hover-lift text-sm sm:text-base whitespace-nowrap cta-glow-amber"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call for Special Offer · {PHONE_NUMBER}</span>
        </a>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors duration-200 hover-lift text-sm sm:text-base whitespace-nowrap cta-glow-emerald"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Chat on WhatsApp</span>
        </a>
        <a
          href={GOOGLE_MAPS_LOCATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center items-center gap-2 px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-xl transition-colors duration-200 border border-slate-700 text-sm sm:text-base whitespace-nowrap"
        >
          <Navigation className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
});

function Courses() {
  const [showTermsModal, setShowTermsModal] = useState(false);

  const handleCloseTerms = useCallback(() => setShowTermsModal(false), []);

  const displayedLessons = useMemo<ResolvedLessonCardData[]>(() => {
    return BASE_LESSON_OPTIONS.map((course) => ({
      id: course.id,
      name: course.name,
      priceLabel: course.priceLabel,
      unit: course.unit,
      kicker: course.kicker,
      description: course.desc,
      displayTypeLabel: course.typeLabel,
      features: ['We provide manual and automatic lessons', ...course.features],
      highlight: course.highlight,
      whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Nav School of Motoring! I would like to enquire about ${course.name}.`
      )}`
    }));
  }, []);

  const featuresList = useMemo(() => LESSON_FEATURES, []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* Clean Page Header */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-14 sm:py-20 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-slate-500 mb-3">
              <span>{SCHOOL_NAME}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Lesson Formats &amp; Pricing</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                One-to-One Tuition
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 font-display text-balance">
              Driving Lesson Options
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed mb-8">
              We provide <strong className="text-slate-900">manual and automatic lessons</strong> across North Manchester and South Manchester. We offer flexible{' '}
              <strong className="text-slate-900">1-hour, 2-hour, and block booking lessons</strong>, plus refresher lessons, and{' '}
              <strong className="text-slate-900">we only provide one-to-one tuition</strong>.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold rounded-xl text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-amber"
              >
                <Tag className="w-4 h-4 shrink-0" />
                <span>Call for Special Offer</span>
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {PHONE_NUMBER}</span>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-emerald"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Quote</span>
              </a>
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 shadow-xs font-semibold rounded-xl text-sm sm:text-base transition-colors duration-200 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Find Us / Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* December Special Offer Banner */}
        <div className="mb-14">
          <DecemberOfferBanner />
        </div>

        {/* Lesson Options Header */}
        <Reveal className="mb-6">
          <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1">
            Structured One-to-One Lessons
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
            Choose Your Lesson Format
          </h2>
        </Reveal>

        {/* High-Visibility Call for Special Offer Strip in Pricing Section */}
        <Reveal className="mb-10">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-400/35 text-amber-900 flex items-center justify-center shrink-0 shadow-xs">
                <Tag className="w-5 h-5" />
              </div>
              <p className="text-sm sm:text-base text-amber-950 font-medium">
                <strong className="font-bold">Looking for a custom block booking or beginner deal?</strong> Speak directly with Nav for our latest offers and availability.
              </p>
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-colors duration-200 hover-lift whitespace-nowrap shrink-0 cta-glow-amber"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call for Special Offer</span>
            </a>
          </div>
        </Reveal>

        {/* Balanced 3-Column Pricing Cards Grid — permanently visible top badges, slightly lifted Popular Choice card on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-7 gap-y-12 md:gap-y-8 pt-5 mb-16 items-stretch">
          {displayedLessons.map((item, idx) => (
            <Reveal key={item.id} staggerIndex={idx} className="flex">
              <LessonCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Why Nav School of Motoring Feature Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {featuresList.map((feature, idx) => (
            <Reveal key={feature.id} staggerIndex={idx} className="flex">
              <LessonFeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>

        {/* 48-Hour Cancellation Policy Notice */}
        <Reveal className="mb-14">
          <CancellationPolicyCard />
        </Reveal>

        {/* Ready to Start CTA Card */}
        <Reveal>
          <CoursesCtaBanner />
        </Reveal>
      </div>

      {showTermsModal && <TermsModal isOpen={showTermsModal} onClose={handleCloseTerms} />}
    </div>
  );
}

export default memo(Courses);
