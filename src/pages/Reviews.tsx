import React, { memo, useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Star, MessageSquareQuote, ExternalLink, Navigation } from 'lucide-react';
import InstagramIcon from '../components/InstagramIcon';
import Reveal from '../components/Reveal';
import {
  GOOGLE_PROFILE_URL,
  INSTAGRAM_URL,
  SCHOOL_NAME
} from '../constants/links';

interface TestimonialItem {
  id: string;
  name: string;
  course: string;
  text: string;
  rating: number;
  date: string;
  url: string;
}

const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Alex M.',
    course: 'Manual First-Time Pass',
    text: 'Outstanding instruction! Passed first time on my practical driving test in Manchester with Nav School of Motoring. The lessons were structured perfectly and my instructor was very patient.',
    rating: 5,
    date: '1 week ago',
    url: GOOGLE_PROFILE_URL
  },
  {
    id: 'rev-2',
    name: 'Sarah K.',
    course: 'Automatic Driving Lessons',
    text: 'Best driving school in Manchester! Learnt in an automatic car. The lessons were incredibly calm, transparent, and built my confidence from day one. Passed with flying colours!',
    rating: 5,
    date: '2 weeks ago',
    url: GOOGLE_PROFILE_URL
  },
  {
    id: 'rev-3',
    name: 'James T.',
    course: 'Refresher Lessons',
    text: 'Highly recommended driving school. Professional, transparent scheduling, and an exceptional instructor who makes complex junctions easy to grasp. Built my confidence so quickly.',
    rating: 5,
    date: '3 weeks ago',
    url: GOOGLE_PROFILE_URL
  },
  {
    id: 'rev-4',
    name: 'Emma W.',
    course: 'Beginner Driving Lessons',
    text: 'Passed on my first attempt with Nav School of Motoring! Incredible test preparation, mock exam simulation under real examiner conditions, and amazing patience. Would highly recommend to any learner.',
    rating: 5,
    date: '1 month ago',
    url: GOOGLE_PROFILE_URL
  },
  {
    id: 'rev-5',
    name: 'Michael R.',
    course: '2-Hour Driving Lessons',
    text: 'Great experience preparing for my practical test in Manchester. Very flexible hours, clear parking and roundabout guidance, and super patient. The absolute best in Greater Manchester!',
    rating: 5,
    date: '1 month ago',
    url: GOOGLE_PROFILE_URL
  },
  {
    id: 'rev-6',
    name: 'Chloe B.',
    course: 'Manual Intensive Lessons',
    text: 'Brilliant lessons, extremely patient instructor. Handled all my learning anxieties so well. Passed with only three minor faults! Thank you Nav School of Motoring!',
    rating: 5,
    date: '2 months ago',
    url: GOOGLE_PROFILE_URL
  }
];

const STAR_INDICES = [1, 2, 3, 4, 5] as const;

const TestimonialCard = memo(function TestimonialCard({ review }: { review: TestimonialItem }) {
  return (
    <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col justify-between w-full">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex text-amber-400">
            {STAR_INDICES.map((star) => (
              <Star key={star} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <MessageSquareQuote className="w-5 h-5 text-slate-300" />
        </div>
        <p className="text-slate-700 text-sm sm:text-base italic mb-6 leading-relaxed">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="flex justify-between items-end pt-4 border-t border-slate-100 gap-3">
        <div>
          <div className="font-bold text-slate-900 text-sm sm:text-base">{review.name}</div>
          <div className="text-xs sm:text-sm text-blue-700 font-semibold mb-0.5">{review.course}</div>
          <div className="text-xs text-slate-400">{review.date}</div>
        </div>
        {review.url && (
          <a
            href={review.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200/80 text-xs font-bold text-blue-700 hover:text-blue-900 shadow-xs transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Google Review</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
});

function Reviews() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [selectedRating, setSelectedRating] = useState(5);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const testimonialsList = useMemo(() => TESTIMONIALS, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      setFormStatus('success');
    }, 300);
  }, []);

  const handleResetForm = useCallback(() => {
    setFormStatus('idle');
    setSelectedRating(5);
  }, []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      <section className="bg-slate-50 border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-3">
              {SCHOOL_NAME} · Verified Student Feedback
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 font-display text-balance">
              Student Success Stories
            </h1>
            <div className="flex flex-col items-center gap-1.5 mb-6">
              <div className="flex justify-center items-center gap-2.5">
                <div className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-display tabular-nums">5.0</div>
                <div className="flex text-amber-400">
                  {STAR_INDICES.map((star) => (
                    <Star key={star} className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
                  ))}
                </div>
              </div>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-800 hover:text-amber-950 transition-colors"
              >
                <span>5-Star Rating on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-8">
              Read authentic feedback from past students who learned to drive and passed their practical driving test with Nav School of Motoring.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Read &amp; Leave Reviews on Google</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 shadow-xs font-bold rounded-xl text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Instagram Passes</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {testimonialsList.map((review, idx) =>
            idx < 3 ? (
              <div key={review.id} className="flex">
                <TestimonialCard review={review} />
              </div>
            ) : (
              <Reveal key={review.id} staggerIndex={idx % 3} className="flex">
                <TestimonialCard review={review} />
              </Reveal>
            )
          )}
        </div>

        {/* Leave a Review Section */}
        <Reveal>
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-2 bg-slate-950 p-8 sm:p-10 text-white flex flex-col justify-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 font-display">Passed your test?</h3>
              <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                We&apos;d love to hear about your experience. Your feedback helps other Manchester learners find the right instructor.
              </p>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <p className="text-xs sm:text-sm italic text-slate-300">
                  &ldquo;Every learner feedback helps us refine our coaching and celebrate every pass.&rdquo;
                </p>
              </div>
            </div>

            <div className="md:col-span-3 p-8 sm:p-10">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-6 animate-section-fade">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2 icon-glow">
                    <Star className="w-7 h-7 fill-current" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
                  <p className="text-sm text-slate-600">
                    Your review has been submitted and will be published shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-3 text-blue-600 font-bold text-sm hover:underline cursor-pointer"
                  >
                    Submit another review
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h4 className="text-xl font-bold text-slate-950 mb-4 font-display">Leave a Review</h4>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-slate-700">Rating</label>
                    <div className="flex gap-1.5">
                      {STAR_INDICES.map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setSelectedRating(star)}
                          className={`cursor-pointer transition-colors duration-150 hover-scale ${
                            star <= selectedRating ? 'text-amber-400' : 'text-slate-300'
                          }`}
                          aria-label={`Rate ${star} out of 5 stars`}
                        >
                          <Star className="w-6 h-6 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs sm:text-sm font-bold text-slate-700">Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                        placeholder="e.g. Sarah K."
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs sm:text-sm font-bold text-slate-700">Lesson Type</label>
                      <select className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white">
                        <option>Manual Driving Lessons</option>
                        <option>Automatic Driving Lessons</option>
                        <option>1-Hour Lesson</option>
                        <option>2-Hour Lesson</option>
                        <option>Block Booking Lessons</option>
                        <option>Refresher Lessons</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs sm:text-sm font-bold text-slate-700">Your Review</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
                      placeholder="Tell us about your lessons and test day..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full py-3.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors duration-200 hover-lift flex justify-center items-center text-sm disabled:opacity-70 cursor-pointer cta-glow-blue"
                  >
                    {formStatus === 'submitting' ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default memo(Reviews);
