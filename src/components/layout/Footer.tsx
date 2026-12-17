import { memo, useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Phone, Mail, MapPin, ExternalLink, Navigation, ShieldCheck } from 'lucide-react';
import InstagramIcon from '../InstagramIcon';
import WhatsAppIcon from '../WhatsAppIcon';
import TermsModal from '../TermsModal';
import { useSmoothScroll } from '../SmoothScrollProvider';
import {
  GOOGLE_MAPS_LOCATION_URL,
  INSTAGRAM_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  EMAIL_ADDRESS,
  SCHOOL_NAME
} from '../../constants/links';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const [showTermsModal, setShowTermsModal] = useState(false);
  const { pathname } = useLocation();
  const { scrollToTop } = useSmoothScroll();

  const handleOpenTerms = useCallback(() => setShowTermsModal(true), []);
  const handleCloseTerms = useCallback(() => setShowTermsModal(false), []);
  const handleBrandClick = useCallback(() => {
    if (pathname === '/') {
      scrollToTop(false);
    }
  }, [pathname, scrollToTop]);

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="md:col-span-1">
            <Link
              to="/"
              onClick={handleBrandClick}
              className="flex items-center gap-2.5 mb-4 group"
            >
              <div className="bg-blue-600 text-white p-2.5 rounded-xl group-hover:bg-blue-500 transition-colors duration-200 cta-glow-blue">
                <Car className="h-5 w-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display">
                Nav School of <span className="text-blue-500">Motoring</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
              Helping Manchester learners drive with safety and confidence. We provide manual and automatic lessons, and we only provide one-to-one tuition. We pick you up from your home address and drop you off at your home address.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 rounded-xl transition-colors"
                title="Google Maps Location"
              >
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Find Us on Maps</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-300 hover:text-pink-200 bg-pink-950/40 hover:bg-pink-900/50 border border-pink-900/60 px-3 py-2 rounded-xl transition-colors"
                title="Instagram Profile"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-semibold mb-4 text-xs tracking-wide text-slate-300">
              Quick Navigation
            </h2>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Home</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Driving Lesson Options</Link></li>
              <li><Link to="/why-choose-us" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Why Choose Us</Link></li>
              <li><Link to="/reviews" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Student Passes &amp; Reviews</Link></li>
              <li><Link to="/location" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Areas Covered</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">FAQ</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-white font-semibold mb-4 text-xs tracking-wide text-slate-300">
              Contact Nav
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold">Call for Prices</p>
                  <a href={PHONE_HREF} className="text-white font-bold hover:text-blue-400 transition-colors text-sm sm:text-base tabular-nums">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold">WhatsApp Inquiries</p>
                  <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-emerald-400 transition-colors text-xs sm:text-sm">
                    Chat on WhatsApp
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold">Email Us</p>
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="text-white font-medium hover:text-blue-400 transition-colors text-xs sm:text-sm">
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Business Location & Service Area */}
          <div>
            <h2 className="text-white font-semibold mb-4 text-xs tracking-wide text-slate-300">
              Our Location
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0 mt-1" />
                <div className="text-xs text-slate-400 leading-relaxed">
                  We cover North Manchester and South Manchester. We pick you up from your home address and drop you off at your home address.
                </div>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors duration-200 hover-lift w-fit cta-glow-blue"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-2 text-xs text-slate-500">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  One-to-One Tuition Only
                </span>
                Manual &amp; Automatic Dual-Control Cars
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            &copy; {CURRENT_YEAR} {SCHOOL_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              data-nosnippet=""
              onClick={handleOpenTerms}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              48-Hour Cancellation Policy &amp; T&amp;Cs
            </button>
            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors flex items-center gap-1"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors flex items-center gap-1"
            >
              <span>@nav_schoolofmotoring</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {showTermsModal && <TermsModal isOpen={showTermsModal} onClose={handleCloseTerms} />}
    </footer>
  );
}

export default memo(Footer);
