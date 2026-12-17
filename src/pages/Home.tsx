import { memo, useState, useMemo, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Phone,
  CheckCircle2,
  ArrowRight,
  X,
  ZoomIn,
  MapPin,
  ExternalLink,
  Award,
  Tag
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import DecemberOfferBanner from '../components/DecemberOfferBanner';
import CancellationPolicyCard from '../components/CancellationPolicyCard';
import Reveal from '../components/Reveal';
import {
  GOOGLE_MAPS_LOCATION_URL,
  GOOGLE_PROFILE_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  WHATSAPP_NUMBER,
  SCHOOL_NAME
} from '../constants/links';

interface StudentPass {
  id: string;
  name: string;
  reviewer: string;
  lessonType: string;
  rating: number;
  image: string;
  imageAlt: string;
  caption: string;
  fullReview: string;
}

interface HomeLessonOption {
  id: string;
  title: string;
  priceTag: string;
  duration: string;
  kicker: string;
  manualFeature: string;
  autoFeature: string;
  features: readonly string[];
}

interface ResolvedHomeLesson {
  id: string;
  title: string;
  priceTag: string;
  duration: string;
  kicker: string;
  transmissionLabel: string;
  features: readonly string[];
  whatsappHref: string;
}

interface GoogleReviewItem {
  id: string;
  name: string;
  lessonType: string;
  text: string;
  rating: number;
  date: string;
}

const GOOGLE_REVIEWS: readonly GoogleReviewItem[] = [
  {
    id: 'rev-shawna',
    name: 'Shawna .',
    lessonType: 'Manual First-Time Pass',
    text: 'Outstanding instruction! Passed first time on my practical driving test in Manchester with Nav School of Motoring. The lessons were structured perfectly and my instructor was very patient.',
    rating: 5,
    date: '1 week ago'
  },
  {
    id: 'rev-james',
    name: 'James.',
    lessonType: 'Automatic Tuition',
    text: 'Nav made me feel completely at ease from day one. I was nervous about city roundabouts and hill starts, but passed with only 2 minors! Being picked up and dropped off at my home address made it so easy.',
    rating: 5,
    date: '2 weeks ago'
  },
  {
    id: 'rev-charles',
    name: 'Charles.',
    lessonType: '2-Hour Driving Lessons',
    text: 'The 2-hour lesson format really accelerated my learning. Clear explanations, dual-control cars kept me safe, and always picked me up on time from my home address.',
    rating: 5,
    date: '1 month ago'
  }
];

const STUDENT_PASSES: readonly StudentPass[] = [
  {
    id: 'pass-shawna',
    name: 'First-Time Practical Pass',
    reviewer: 'Shawna.',
    lessonType: 'Manual Driving Lessons · Manchester',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9R6K7lczWYBqqAtKKBBNT35KPzPKmFdYrsWK9kedfHKbenK03-RERZBYIv12z4a7NHB0P7l0OnPxZCrQLh6QWiTYfP78lc9AmAxkhAQoBctmHt0VxBySDPNK9WDdSKeUel-etj1=s1360-w1360-h1020-rw',
    imageAlt:
      'Manual driving lessons in Cheetham Hill, Manchester — Shawna celebrating a first-time driving test pass with Nav School of Motoring',
    caption: 'Passed first time in Manchester after calm, structured one-to-one lessons.',
    fullReview:
      'I cannot thank Nav School of Motoring enough! From my very first lesson I felt calm, supported, and never rushed. Everything from tricky Manchester roundabouts to parallel parking was broken down clearly step by step. Being picked up and dropped off right at my home address made fitting lessons around work so easy, and passing my driving test first time still feels amazing. Highly recommend to anyone learning to drive!'
  },
  {
    id: 'pass-charles',
    name: 'Confident Driving Test Pass',
    reviewer: 'Charles.',
    lessonType: 'Automatic Driving Lessons · Manchester',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RRx8b6N9FBsznp00Ra0BUaytwCMxH5_pRu5Z6sjyv6_BYXQ1pFJxgSx5aDnonT_mnnV8LnMiqUkMgh3HcoZVPmZzsG19awXKwhusKmiz_R5Fy3Iyqq9D1L1XETw-PGKnN87z-iaA=s1360-w1360-h1020-rw',
    imageAlt:
      'Automatic driving lessons in North Manchester — Charles celebrating a confident driving test pass with Nav School of Motoring',
    caption: 'Overcame driving nerves and passed with confidence thanks to patient coaching.',
    fullReview:
      'I started as a very nervous beginner and genuinely doubted whether I would ever feel comfortable behind the wheel. My instructor was endlessly patient, encouraging, and always explained things calmly whenever I made a mistake. Every single lesson was strictly one-to-one and focused on building real road confidence. By test day I felt completely ready and passed with only 2 minors—truly the best driving school in Manchester!'
  },
  {
    id: 'pass-alex',
    name: 'Outstanding Test Success',
    reviewer: 'Alex.',
    lessonType: '2-Hour Driving Lessons · Manchester',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Q4MHQcV64nmdwlWVYnTsdGfJovbrYyBho7G-42F0dlIYU13NZYdK6L_bIf-RIwFfymO36mutl39CYxVov1iUvelsXbCHnVQE_i6P8S91DFN2l77kGU5utPtfDANaeW9c-Tro6hLg=s1360-w1360-h1020-rw',
    imageAlt:
      'Manual and automatic driving lessons in Cheetham Hill, Manchester — Alex celebrating a test pass with Nav School of Motoring',
    caption: 'Consistent 2-hour sessions built strong habits and delivered a smooth pass.',
    fullReview:
      'Brilliant experience from start to finish with Nav School of Motoring! Taking 2-hour lessons helped me make fast, steady progress every week, and we practised all the local junctions and real test-style drives until everything felt second nature. Always punctual with home address pick-up and drop-off, clean modern dual-control car, and genuinely cares about getting pupils safely on the road. Five stars all the way!'
  }
];

export const STUDENT_PASS_IMAGE_URLS: readonly string[] = STUDENT_PASSES.map((p) => p.image);

const HOME_LESSON_OPTIONS: readonly HomeLessonOption[] = [
  {
    id: 'home-1hr',
    title: '1-Hour Driving Lesson',
    priceTag: 'Call for Prices',
    duration: 'Flexible 1-Hour Session',
    kicker: 'Flexible',
    manualFeature: 'Manual dual-control car — clutch control, gears & hill starts',
    autoFeature: 'Automatic dual-control car — no clutch or stalling, faster road focus',
    features: [
      'Pick-up and drop-off from your home address.',
      'We only provide one-to-one tuition.',
      'Great for regular weekly progress'
    ]
  },
  {
    id: 'home-2hr',
    title: '2-Hour Driving Lesson',
    priceTag: 'Call for Prices',
    duration: 'Recommended 2-Hour Session',
    kicker: 'Most Popular',
    manualFeature: 'Continuous 120-minute manual practice on local test routes',
    autoFeature: 'Continuous 120-minute automatic practice on local test routes',
    features: [
      'We pick you up from your home address and drop you off at your home address.',
      'Flexible 1-hour, 2-hour, and block booking lessons available',
      'We only provide one-to-one tuition.'
    ]
  },
  {
    id: 'home-refresher',
    title: 'Refresher Lessons',
    priceTag: 'Call for Prices',
    duration: 'Tailored Flexible Hours',
    kicker: 'Confidence Builder',
    manualFeature: 'Manual refresher coaching for gears, parking & motorways',
    autoFeature: 'Automatic refresher coaching for junctions, parking & motorways',
    features: [
      'Ideal for drivers who have recently passed their test or want to rebuild confidence behind the wheel.',
      'We pick you up from your home address and drop you off at your home address.',
      'We only provide one-to-one tuition with patient and helpful instructors'
    ]
  }
];

const FIVE_STARS = [0, 1, 2, 3, 4] as const;

const HomeLessonCard = memo(function HomeLessonCard({ lesson }: { lesson: ResolvedHomeLesson }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 flex flex-col justify-between p-6 sm:p-7 transition-colors duration-200 hover-lift min-w-0 w-full">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm mb-2">
          <p className="font-bold text-blue-700">{lesson.kicker}</p>
          <span className="text-slate-500 font-medium">{lesson.transmissionLabel}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-950 mb-1 font-display">
          {lesson.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mb-5">{lesson.duration}</p>

        <div className="bg-slate-50 px-4 py-3.5 rounded-xl mb-6 border border-slate-200/80">
          <span className="text-xl sm:text-2xl font-extrabold text-blue-700 font-display block">
            {lesson.priceTag}
          </span>
          <span className="text-xs text-slate-500">
            Call or WhatsApp for current rates
          </span>
        </div>

        <ul className="space-y-2.5 mb-7">
          {lesson.features.map((feat, i) => (
            <li key={i} className="flex items-start text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mr-2.5 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-2.5 pt-2">
        <a
          href={PHONE_HREF}
          className="w-full text-center py-3 px-4 rounded-xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 hover-lift flex items-center justify-center gap-2 whitespace-nowrap cta-glow-blue"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call for Rates</span>
        </a>
        <a
          href={lesson.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-3 px-4 rounded-xl font-semibold text-sm bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 shadow-xs transition-colors duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );
});

interface StudentPassCardProps {
  pass: StudentPass;
  isImageFailed: boolean;
  onSelect: (pass: StudentPass) => void;
  onImageError: (id: string) => void;
}

const StudentPassCard = memo(function StudentPassCard({
  pass,
  isImageFailed,
  onSelect,
  onImageError
}: StudentPassCardProps) {
  const handleClick = useCallback(() => onSelect(pass), [onSelect, pass]);
  const handleError = useCallback(() => onImageError(pass.id), [onImageError, pass.id]);

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full max-w-[340px] mx-auto text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:border-blue-300 transition-colors duration-200 hover-lift cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex flex-col"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {!isImageFailed ? (
          <img
            src={pass.image}
            alt={pass.imageAlt}
            width={680}
            height={510}
            referrerPolicy="no-referrer"
            onError={handleError}
            className="w-full h-full object-cover object-[50%_20%] hover-zoom"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 text-slate-600 p-4 text-center">
            <Award className="w-10 h-10 text-blue-600 mb-2" />
            <span className="text-base font-bold text-slate-800">{pass.name}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="text-xs font-bold tracking-wide uppercase">
            Passed First Time
          </span>
          <span className="inline-flex items-center gap-1 bg-slate-950/75 px-2.5 py-1 rounded-lg text-xs font-semibold text-white">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Review</span>
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-0.5 text-amber-500">
              {FIVE_STARS.map((i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {pass.reviewer}
            </span>
          </div>
          <h3 className="font-bold text-slate-950 text-base mb-1 group-hover:text-blue-700 transition-colors duration-200 font-display">
            {pass.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            &ldquo;{pass.caption}&rdquo;
          </p>
        </div>

        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700 group-hover:text-blue-800">
          <span>Read full review</span>
          <ArrowRight className="w-3.5 h-3.5 hover-arrow" />
        </span>
      </div>
    </button>
  );
});

const GoogleReviewCard = memo(function GoogleReviewCard({ review }: { review: GoogleReviewItem }) {
  return (
    <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm hover-lift flex flex-col justify-between w-full">
      <div>
        <div className="flex items-center gap-0.5 text-amber-500 mb-3.5">
          {FIVE_STARS.map((i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm gap-2">
        <div className="min-w-0">
          <strong className="text-slate-950 block font-bold truncate">{review.name}</strong>
          <span className="text-slate-500 text-xs truncate block">{review.lessonType}</span>
        </div>
        <span className="text-slate-400 text-xs whitespace-nowrap shrink-0">{review.date}</span>
      </div>
    </div>
  );
});

interface StudentPassModalProps {
  student: StudentPass;
  onClose: () => void;
}

const StudentPassModal = memo(function StudentPassModal({
  student,
  onClose
}: StudentPassModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        data-lenis-prevent
        className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-black/65 hover:bg-black/85 text-white p-2 rounded-full transition-colors duration-200 cursor-pointer"
          aria-label="Close photo"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 sm:h-72 w-full bg-slate-950 flex items-center justify-center p-2">
          <img
            src={student.image}
            alt={student.imageAlt}
            width={1360}
            height={1020}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-center"
            decoding="async"
          />
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center text-amber-500">
                {FIVE_STARS.map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </span>
              <span className="text-xs font-bold text-emerald-700">
                5-Star Verified Pupil Review
              </span>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {student.lessonType}
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-950 font-display mb-1">
            {student.name} — {student.reviewer}
          </h3>

          <blockquote className="mt-3 mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
            &ldquo;{student.fullReview}&rdquo;
          </blockquote>

          <div className="flex flex-col gap-2.5">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors duration-200"
            >
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>Read All Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={PHONE_HREF}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 hover-lift cta-glow-blue"
              >
                <Phone className="w-4 h-4" />
                <span>Call {PHONE_NUMBER}</span>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors duration-200 hover-lift cta-glow-emerald"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Nav</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

function Home() {
  const [selectedStudent, setSelectedStudent] = useState<StudentPass | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleSelectStudent = useCallback((pass: StudentPass) => {
    setSelectedStudent(pass);
  }, []);

  const handleCloseStudent = useCallback(() => {
    setSelectedStudent(null);
  }, []);

  const handleImageError = useCallback((id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const filteredLessons = useMemo<ResolvedHomeLesson[]>(() => {
    return HOME_LESSON_OPTIONS.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      priceTag: lesson.priceTag,
      duration: lesson.duration,
      kicker: lesson.kicker,
      transmissionLabel: 'Manual & Auto',
      features: ['We provide manual and automatic lessons', ...lesson.features],
      whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Nav School of Motoring! I would like to enquire about ${lesson.title}.`
      )}`
    }));
  }, []);

  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* 1. CLEAN HERO SECTION — Instant above-the-fold render */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-slate-100 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm font-semibold text-slate-500 mb-5">
              <span>{SCHOOL_NAME}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>North &amp; South Manchester</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Nav School of Motoring 5-Star Rating on Google"
                className="inline-flex items-center gap-1.5 text-amber-800 hover:text-amber-950 font-bold transition-colors duration-200"
              >
                <span className="flex items-center text-amber-500">
                  {FIVE_STARS.map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span>5-Star Rating on Google</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-700" />
              </a>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight mb-6 font-display leading-[1.08] text-balance">
              Driving School in Manchester — Pass with{' '}
              <span className="text-blue-600">Confidence</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto text-balance">
              We provide <strong className="text-slate-900">manual and automatic lessons</strong> across North Manchester and South Manchester. We offer flexible{' '}
              <strong className="text-slate-900">1-hour, 2-hour, and block booking lessons</strong>, and{' '}
              <strong className="text-slate-900">we only provide one-to-one tuition</strong>. We pick you up from your home address and drop you off at your home address.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-stretch sm:items-center mb-7">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center px-7 py-4 text-sm sm:text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 hover-lift gap-2.5 whitespace-nowrap cta-glow-blue"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Call for Prices: {PHONE_NUMBER}</span>
              </a>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 text-sm sm:text-base font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 transition-colors duration-200 hover-lift gap-2.5 whitespace-nowrap cta-glow-emerald"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
              <Link
                to="/why-choose-us"
                className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-800 transition-colors duration-200"
              >
                <span>Why Choose Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors duration-200"
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Find Us on Google Maps</span>
              </a>
            </div>
          </div>

          <div className="mt-12">
            <DecemberOfferBanner />
          </div>
        </div>
      </section>

      {/* 2. DRIVING LESSON OPTIONS */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/70 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-7">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1.5">
                Structured One-to-One Tuition
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-2.5 font-display">
                Driving Lesson Options
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600">
                We provide manual and automatic lessons. We offer flexible 1-hour, 2-hour, and block booking lessons, as well as refresher lessons.
              </p>
            </div>
          </Reveal>

          {/* Call for Special Offer Strip */}
          <Reveal className="mb-8">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 shadow-sm px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3 text-sm sm:text-base text-amber-950">
                <div className="w-10 h-10 rounded-xl bg-amber-400/35 text-amber-900 flex items-center justify-center shrink-0">
                  <Tag className="w-4 h-4" />
                </div>
                <span>
                  <strong className="font-bold">Custom deals &amp; block booking rates:</strong> Call Nav directly to ask about our latest special offers.
                </span>
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors duration-200 hover-lift whitespace-nowrap shrink-0 cta-glow-amber"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call for Special Offer</span>
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {filteredLessons.map((lesson, idx) => (
              <Reveal key={lesson.id} staggerIndex={idx} className="flex">
                <HomeLessonCard lesson={lesson} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200/80 text-sm">
            <p className="text-slate-600">
              Suitable for beginner learners, nervous learners, and refresher lessons in dual-control cars.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <span>View Full Lesson Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. REAL PUPILS. REAL PASSES. */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1.5">
              Recent Success Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display mb-2.5">
              Real Pupils. Real Passes.
            </h2>
            <p className="text-sm sm:text-base text-slate-500">
              Tap any photo to read the full 5-star pupil review.
            </p>
          </Reveal>

          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 justify-items-center">
            {STUDENT_PASSES.map((pass, idx) => (
              <Reveal key={pass.id} staggerIndex={idx} className="w-full flex justify-center">
                <StudentPassCard
                  pass={pass}
                  isImageFailed={Boolean(failedImages[pass.id])}
                  onSelect={handleSelectStudent}
                  onImageError={handleImageError}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 5-STAR GOOGLE REVIEWS + COMPACT AREAS & CANCELLATION POLICY */}
      <section className="py-16 sm:py-20 bg-slate-50/50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between mb-9 gap-4">
            <div>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-900 mb-1.5 inline-flex items-center gap-1.5 transition-colors duration-200"
              >
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>5-Star Rating on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                What Our Pupils Say
              </h2>
            </div>

            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-800 font-bold text-sm sm:text-base whitespace-nowrap"
            >
              <span>Read all Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 mb-10">
            {GOOGLE_REVIEWS.map((rev, idx) => (
              <Reveal key={rev.id} staggerIndex={idx} className="flex">
                <GoogleReviewCard review={rev} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mb-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 icon-glow">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 font-display">
                    Areas We Cover
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    We cover North Manchester and South Manchester. We pick you up from your home address and drop you off at your home address.
                  </p>
                  <ul className="flex flex-wrap items-center gap-2 mt-3">
                    {['North Manchester', 'South Manchester', 'Cheetham Hill', 'Crumpsall', 'Prestwich'].map((area) => (
                      <li
                        key={area}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/90"
                      >
                        <MapPin className="w-3 h-3 text-blue-600 shrink-0" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                to="/location"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/70 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Check Postcode &amp; Map</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <CancellationPolicyCard />
          </Reveal>
        </div>
      </section>

      {selectedStudent && (
        <StudentPassModal student={selectedStudent} onClose={handleCloseStudent} />
      )}
    </div>
  );
}

export default memo(Home);
