import { memo, useState, useCallback, useRef, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, MapPin, ExternalLink, Mail } from 'lucide-react';
import InstagramIcon from '../InstagramIcon';
import TermsModal from '../TermsModal';
import {
  EMAIL_ADDRESS,
  GOOGLE_MAPS_LOCATION_URL,
  INSTAGRAM_URL,
  PHONE_HREF,
  PHONE_NUMBER
} from '../../constants/links';

const NAVIGATION_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'Lessons', href: '/courses' },
  { name: 'Why Choose Us', href: '/why-choose-us' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Areas', href: '/location' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' }
] as const;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const { pathname } = useLocation();
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const hasMeasuredRef = useRef(false);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useLayoutEffect(() => {
    let rafId = 0;

    const updateIndicator = () => {
      const bar = indicatorRef.current;
      const activeEl = linkRefs.current[pathname];
      if (!bar) return;

      if (!activeEl || activeEl.offsetWidth === 0) {
        bar.style.setProperty('--nav-ind-opacity', '0');
        return;
      }

      if (!hasMeasuredRef.current) {
        bar.classList.remove('nav-indicator-animated');
        bar.style.setProperty('--nav-ind-x', `${activeEl.offsetLeft}px`);
        bar.style.setProperty('--nav-ind-scale', `${activeEl.offsetWidth}`);
        bar.style.setProperty('--nav-ind-opacity', '1');
        rafId = requestAnimationFrame(() => {
          bar.classList.add('nav-indicator-animated');
        });
        hasMeasuredRef.current = true;
      } else {
        bar.style.setProperty('--nav-ind-x', `${activeEl.offsetLeft}px`);
        bar.style.setProperty('--nav-ind-scale', `${activeEl.offsetWidth}`);
        bar.style.setProperty('--nav-ind-opacity', '1');
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [pathname]);

  const handleToggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleLogoClick = useCallback(() => {
    setIsOpen(false);
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname]);

  const handleOpenTerms = useCallback(() => {
    setIsOpen(false);
    setIsTermsOpen(true);
  }, []);

  const handleCloseTerms = useCallback(() => {
    setIsTermsOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4 lg:gap-8">
          {/* Zone 1: Clean Single-Line Brand Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight font-display whitespace-nowrap shrink-0"
          >
            Nav School of <span className="text-blue-600">Motoring</span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links (Desktop) with silky sliding indicator */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 relative"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  ref={(el) => {
                    linkRefs.current[item.href] = el;
                  }}
                  to={item.href}
                  className={`text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 py-1.5 ${
                    active
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="nav-active-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-blue-600"
            />
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) + Tablet/Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center justify-center rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 px-5 py-2.5 gap-2 cta-glow-blue transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Call for Prices</span>
            </a>

            <button
              type="button"
              onClick={handleToggleMenu}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white shadow-lg animate-drawer-enter">
          <div className="px-4 pt-3 pb-5 space-y-1.5 max-h-[80vh] overflow-y-auto">
            {NAVIGATION_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3.5 py-3 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                  onClick={handleCloseMenu}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={PHONE_HREF}
                className="sm:col-span-2 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 cta-glow-blue transition-colors"
                onClick={handleCloseMenu}
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call for Prices ({PHONE_NUMBER})</span>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="sm:col-span-2 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                onClick={handleCloseMenu}
              >
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="truncate">{EMAIL_ADDRESS}</span>
              </a>

              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                onClick={handleCloseMenu}
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Find Us on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 transition-colors"
                onClick={handleCloseMenu}
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>

              <button
                type="button"
                onClick={handleOpenTerms}
                className="sm:col-span-2 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer transition-colors"
              >
                <span>Read 48-Hour Cancellation Policy &amp; T&amp;C’s</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isTermsOpen && <TermsModal isOpen={isTermsOpen} onClose={handleCloseTerms} />}
    </header>
  );
}

export default memo(Navbar);
