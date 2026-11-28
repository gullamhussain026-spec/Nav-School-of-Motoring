import { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  Award,
  Car,
  MapPin,
  Users,
  Phone,
  CheckCircle2,
  Star,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import DecemberOfferBanner from '../components/DecemberOfferBanner';
import CancellationPolicyCard from '../components/CancellationPolicyCard';
import Reveal from '../components/Reveal';
import {
  GOOGLE_PROFILE_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  SCHOOL_NAME
} from '../constants/links';

interface ReasonItem {
  number: string;
  iconKey: 'car' | 'users' | 'clock' | 'map' | 'shield' | 'award';
  title: string;
  subtitle: string;
  description: string;
}

const REASONS: readonly ReasonItem[] = [
  {
    number: '01',
    iconKey: 'car',
    title: 'Manual & Automatic Lessons',
    subtitle: 'Both Transmissions · Dual-Control Cars',
    description:
      'We provide manual and automatic lessons. Suitable for beginner learners, nervous learners, and refresher lessons in dual-control cars. Our instructors are patient and helpful when teaching beginners and nervous learners. We only provide one-to-one tuition.'
  },
  {
    number: '02',
    iconKey: 'users',
    title: 'One-to-One Tuition Only',
    subtitle: '100% Dedicated Attention',
    description:
      'We only provide one-to-one tuition. You will never share your driving lesson with another pupil, ensuring every minute behind the wheel is focused entirely on your progress and road confidence.'
  },
  {
    number: '03',
    iconKey: 'clock',
    title: '1-Hour & 2-Hour Lessons',
    subtitle: 'Flexible Scheduling',
    description:
      'We offer flexible 1-hour, 2-hour, and block booking lessons so you can learn at your own pace and fit driving lessons comfortably around work, college, or family commitments.'
  },
  {
    number: '04',
    iconKey: 'map',
    title: 'Home Pick-Up & Drop-Off',
    subtitle: 'North Manchester & South Manchester',
    description:
      'We cover North Manchester and South Manchester. We pick you up from your home address and drop you off at your home address for complete convenience on every lesson.'
  },
  {
    number: '05',
    iconKey: 'shield',
    title: 'Patient & Helpful Instructors',
    subtitle: '5-Star Rating on Google',
    description:
      'Calm, encouraging coaching designed to remove driving anxiety. Whether you are sitting in the driver seat for the first time or returning for refresher lessons, we progress at a pace that feels comfortable.'
  },
  {
    number: '06',
    iconKey: 'award',
    title: 'Mock Exams & Test Preparation',
    subtitle: 'Practical Test Confidence',
    description:
      'Structured preparation covering local Manchester routes, roundabouts, parallel and bay parking, and independent sat-nav driving under realistic exam conditions.'
  }
];

const ReasonCard = memo(function ReasonCard({ item }: { item: ReasonItem }) {
  return (
    <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:border-blue-300 transition-colors duration-200 hover-lift flex flex-col justify-between w-full">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center icon-glow">
            {item.iconKey === 'car' && <Car className="h-6 w-6 text-blue-600" />}
            {item.iconKey === 'users' && <Users className="h-6 w-6 text-emerald-600" />}
            {item.iconKey === 'clock' && <Clock className="h-6 w-6 text-indigo-600" />}
            {item.iconKey === 'map' && <MapPin className="h-6 w-6 text-rose-600" />}
            {item.iconKey === 'shield' && <ShieldCheck className="h-6 w-6 text-amber-600" />}
            {item.iconKey === 'award' && <Award className="h-6 w-6 text-sky-600" />}
          </div>
          <span className="text-xs font-mono font-bold text-slate-400 tabular-nums">
            {item.number}
          </span>
        </div>

        <p className="text-xs sm:text-sm font-semibold text-blue-700 mb-1">
          {item.subtitle}
        </p>
        <h2 className="text-xl font-bold text-slate-900 mb-2.5 font-display">
          {item.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-700">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>One-to-One Tuition</span>
      </div>
    </div>
  );
});

function WhyChooseUs() {
  const reasonsList = useMemo(() => REASONS, []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* Clean Page Header */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-14 sm:py-20 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-slate-500 mb-3">
            <span>{SCHOOL_NAME}</span>
            <span aria-hidden="true">·</span>
            <span>North &amp; South Manchester</span>
            <span aria-hidden="true">·</span>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-800 font-bold transition-colors duration-200"
            >
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>5-Star Rating on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display text-balance">
            Why Choose {SCHOOL_NAME}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We provide manual and automatic lessons with patient and helpful instructors. We only provide one-to-one tuition, and we pick you up from your home address and drop you off at your home address.
          </p>
        </div>
      </section>

      {/* Core Reasons Grid */}
      <section className="py-14 sm:py-20 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {reasonsList.map((item, idx) =>
              idx < 3 ? (
                <div key={item.number} className="flex">
                  <ReasonCard item={item} />
                </div>
              ) : (
                <Reveal key={item.number} staggerIndex={idx % 3} className="flex">
                  <ReasonCard item={item} />
                </Reveal>
              )
            )}
          </div>

          <Reveal className="mt-14">
            <DecemberOfferBanner />
          </Reveal>

          <Reveal className="mt-8">
            <CancellationPolicyCard />
          </Reveal>

          <Reveal className="mt-12">
            <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-11 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display mb-2">
                  Ready to Start Your Lessons?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                  Call or message Nav today for current prices, availability, or to book our December Special Offer.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <a
                  href={PHONE_HREF}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-emerald"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to="/courses"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm sm:text-base transition-colors duration-200 whitespace-nowrap"
                >
                  <span>View Lesson Options</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default memo(WhyChooseUs);
