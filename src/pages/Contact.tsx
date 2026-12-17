import React, { memo, useState, useCallback, useRef, useEffect } from 'react';
import { Phone, Mail, Send, CheckCircle2, ExternalLink, MapPin, Navigation } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import InstagramIcon from '../components/InstagramIcon';
import TermsModal from '../components/TermsModal';
import CancellationPolicyCard from '../components/CancellationPolicyCard';
import PostcodeChecker from '../components/PostcodeChecker';
import Reveal from '../components/Reveal';
import {
  EMAIL_ADDRESS,
  GOOGLE_MAPS_LOCATION_URL,
  INSTAGRAM_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  SCHOOL_NAME
} from '../constants/links';

const ContactInfoSidebar = memo(function ContactInfoSidebar() {
  return (
    <div className="lg:col-span-2 space-y-5">
      {/* Phone Card */}
      <Reveal staggerIndex={0}>
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-3.5 text-blue-600 icon-glow">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-950 mb-1 font-display">Call for Prices &amp; Offers</h2>
          <p className="text-slate-500 mb-4 text-xs sm:text-sm">Fastest way to get current rates &amp; special offers.</p>
          <a
            href={PHONE_HREF}
            className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors duration-200 hover-lift text-sm whitespace-nowrap cta-glow-blue"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>{PHONE_NUMBER}</span>
          </a>
        </div>
      </Reveal>

      {/* WhatsApp Card */}
      <Reveal staggerIndex={1}>
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mb-3.5 text-emerald-600 icon-glow">
            <WhatsAppIcon className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-950 mb-1 font-display">WhatsApp Instructor</h2>
          <p className="text-slate-500 mb-4 text-xs sm:text-sm">Quick replies for booking requests &amp; postcode queries.</p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors duration-200 hover-lift text-sm whitespace-nowrap cta-glow-emerald"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </Reveal>

      {/* Email Card */}
      <Reveal staggerIndex={2}>
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center mb-3.5 text-slate-700 icon-glow">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-950 mb-1 font-display">Email Us</h2>
          <p className="text-slate-500 mb-4 text-xs sm:text-sm">Send lesson or booking enquiries directly by email.</p>
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold rounded-xl transition-colors text-xs sm:text-sm break-all"
          >
            <Mail className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{EMAIL_ADDRESS}</span>
          </a>
        </div>
      </Reveal>

      {/* Google Location Card */}
      <Reveal staggerIndex={0}>
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-3.5 text-blue-600 icon-glow">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-950 mb-1 font-display">Business Location</h2>
          <p className="text-slate-500 mb-4 text-xs sm:text-sm">Find Nav School of Motoring directly on Google Maps.</p>

          <div className="w-full flex flex-col gap-2.5">
            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors duration-200 hover-lift text-xs sm:text-sm whitespace-nowrap cta-glow-blue"
            >
              <Navigation className="w-4 h-4 shrink-0" />
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>

            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex justify-center items-center gap-1.5 py-2.5 px-4 border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors text-xs sm:text-sm whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Find Us</span>
            </a>
          </div>
        </div>
      </Reveal>

      {/* Instagram Profile Card */}
      <Reveal staggerIndex={1}>
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm transition-colors duration-200 hover-lift flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-pink-50 border border-pink-100 rounded-2xl flex items-center justify-center mb-3.5 text-[#E1306C] icon-glow">
            <InstagramIcon className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-950 mb-1 font-display">Instagram</h2>
          <p className="text-slate-500 mb-4 text-xs sm:text-sm">Follow @nav_schoolofmotoring for passes &amp; updates.</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-bold rounded-xl hover:opacity-95 shadow-md transition-opacity duration-200 hover-lift text-xs sm:text-sm whitespace-nowrap"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            <span>Visit Instagram Profile</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </Reveal>
    </div>
  );
});

function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [transmission, setTransmission] = useState<'manual' | 'automatic'>('manual');
  const [duration, setDuration] = useState<'1hr' | '2hr'>('2hr');
  const [pickupAddress, setPickupAddress] = useState('');
  const [selectedZone, setSelectedZone] = useState<'North Manchester' | 'South Manchester'>('North Manchester');
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handlePostcodeVerified = useCallback((value: string, zoneLabel: string) => {
    setPickupAddress(value);
    if (zoneLabel === 'North Manchester' || zoneLabel === 'South Manchester') {
      setSelectedZone(zoneLabel);
    }
  }, []);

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

  const handleReset = useCallback(() => setFormStatus('idle'), []);
  const handleOpenTerms = useCallback(() => setShowTermsModal(true), []);
  const handleCloseTerms = useCallback(() => setShowTermsModal(false), []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* Header */}
      <div className="py-14 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-3">
            {SCHOOL_NAME} · Bookings &amp; Location
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 font-display text-balance">
            Get in Touch with Nav
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            We provide <strong className="text-slate-900">manual and automatic lessons</strong> with flexible{' '}
            <strong className="text-slate-900">1-hour, 2-hour, and block booking lessons</strong>. We only provide one-to-one tuition, and we pick you up from your home address and drop you off at your home address.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        {/* Postcode & North/South Manchester Coverage Checker */}
        <div className="mb-8">
          <PostcodeChecker onPostcodeVerified={handlePostcodeVerified} />
        </div>

        <Reveal className="mb-10">
          <CancellationPolicyCard />
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <ContactInfoSidebar />

          {/* Contact & Booking Request Form */}
          <Reveal className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-10 h-full">
            <div className="mb-6">
              <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1">
                Direct Booking Enquiry
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-2 font-display">
                Request Lesson Availability
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Fill out the details below. We offer flexible 1-hour, 2-hour, and block booking lessons, and we pick you up from your home address and drop you off at your home address.
              </p>
            </div>

            {formStatus === 'success' ? (
              <div className="py-12 flex flex-col items-center justify-center text-center bg-slate-50 rounded-2xl p-8 border border-slate-200 animate-section-fade">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 icon-glow">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-950 mb-2 font-display">Enquiry Received!</h3>
                <p className="text-slate-600 mb-6 text-sm sm:text-base max-w-md">
                  Thank you! Nav will get in touch shortly with current lesson prices and available slots for {pickupAddress || selectedZone}.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-colors duration-200 hover-lift cursor-pointer cta-glow-blue"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Quick Manchester Zone Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Manchester Area</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedZone('North Manchester')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedZone === 'North Manchester'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      North Manchester
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedZone('South Manchester')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedZone === 'South Manchester'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      South Manchester
                    </button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Patel"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 07123 456 789"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Pick-up Address / Postcode</label>
                    <input
                      type="text"
                      required
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      placeholder="e.g. M14 6XN or Street name"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. yourname@outlook.com"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Lesson Options Selectors */}
                <div className="grid md:grid-cols-2 gap-5 pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Transmission</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTransmission('manual')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          transmission === 'manual'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Manual
                      </button>
                      <button
                        type="button"
                        onClick={() => setTransmission('automatic')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          transmission === 'automatic'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Automatic
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Lesson Duration</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDuration('1hr')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          duration === '1hr'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        1-Hour Lesson
                      </button>
                      <button
                        type="button"
                        onClick={() => setDuration('2hr')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          duration === '2hr'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        2-Hour Lesson
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <label className="text-xs font-bold text-slate-700">Additional Notes (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us if you have any upcoming test dates, would like the December Special Offer, or have previous driving experience..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm resize-none"
                  />
                </div>

                <div className="pt-2">
                  <label data-nosnippet="" className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-xs text-slate-600 leading-snug">
                      I have read and agree to the{' '}
                      <button
                        type="button"
                        onClick={handleOpenTerms}
                        className="text-blue-700 underline font-semibold cursor-pointer"
                      >
                        48-hour cancellation policy
                      </button>
                      : Cancellations require minimum 48 hours notice with no charge; cancellations within 48 hours are charged.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors duration-200 hover-lift flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50 cursor-pointer cta-glow-blue"
                >
                  <Send className="w-4 h-4" />
                  <span>{formStatus === 'submitting' ? 'Submitting Enquiry...' : 'Submit Booking Request'}</span>
                </button>
              </form>
            )}
            </div>
          </Reveal>
        </div>
      </div>

      {showTermsModal && <TermsModal isOpen={showTermsModal} onClose={handleCloseTerms} />}
    </div>
  );
}

export default memo(Contact);
