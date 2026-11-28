import { memo, useMemo } from 'react';
import { MapPin, Navigation, Car, Map as MapIcon, ExternalLink, Phone, CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import InstagramIcon from '../components/InstagramIcon';
import PostcodeChecker from '../components/PostcodeChecker';
import Reveal from '../components/Reveal';
import {
  GOOGLE_MAPS_LOCATION_URL,
  INSTAGRAM_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  WHATSAPP_HREF,
  SCHOOL_NAME
} from '../constants/links';

const SERVICE_DISTRICTS = [
  'We cover North Manchester and South Manchester.',
  'Manchester City Centre & Ancoats',
  'West Didsbury, Chorlton & Fallowfield',
  'Salford, MediaCity & Swinton',
  'Stockport, Cheadle & Bredbury',
  'Sale, Stretford & Altrincham',
  'Cheetham Hill, Crumpsall & Prestwich',
  'Oldham, Chadderton & Failsworth'
] as const;

function Location() {
  const districts = useMemo(() => SERVICE_DISTRICTS, []);

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-3">
              {SCHOOL_NAME} · Business Location &amp; Service Areas
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 font-display text-balance">
              Find Us &amp; Service Areas
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed mb-8">
              We cover North Manchester and South Manchester. We pick you up from your home address and drop you off at your home address, covering all local test routes.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm sm:text-base transition-colors duration-200 hover-lift whitespace-nowrap cta-glow-blue"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-blue-700 border border-slate-200 shadow-xs font-bold rounded-xl text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call: {PHONE_NUMBER}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 shadow-xs font-bold rounded-xl text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="mb-10">
          <PostcodeChecker />
        </Reveal>
        <div className="grid lg:grid-cols-3 gap-7 lg:items-stretch">
          {/* Main Map Card */}
          <Reveal className="lg:col-span-2 flex">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full h-full">
              <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-blue-50 border border-blue-100 text-blue-600 rounded-2xl shrink-0 icon-glow">
                    <MapIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-950 font-display">Manchester Coverage Map</h2>
                    <p className="text-xs sm:text-sm text-slate-500">We pick you up from your home address and drop you off at your home address</p>
                  </div>
                </div>

                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-800 bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-200 transition-colors shrink-0 whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="bg-slate-100 flex-grow min-h-[400px] lg:min-h-[540px] relative">
                <iframe
                  src="https://maps.google.com/maps?q=Nav+School+of+Motoring+Manchester&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  className="border-0 absolute inset-0 w-full h-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nav School of Motoring Location"
                />
              </div>

              <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-medium text-slate-700">
                <span className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Home pick-up &amp; drop-off included
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Manual &amp; Automatic dual-control cars
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  1-Hour, 2-Hour &amp; Block Bookings
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column */}
          <div className="space-y-6">
            <Reveal staggerIndex={0}>
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="inline-flex p-3 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 mb-4 icon-glow">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-2 font-display">
                Official Google Location
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Tap below to open Nav School of Motoring directly on Google Maps for authentic reviews, driving directions, and live navigation.
              </p>

              <div className="flex flex-col gap-2.5">
                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors duration-200 hover-lift flex items-center justify-center gap-2 whitespace-nowrap cta-glow-blue"
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-sm rounded-xl transition-colors border border-slate-200 flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Find Us on Google Maps</span>
                </a>
              </div>
              </div>
            </Reveal>

            <Reveal staggerIndex={1}>
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <Car className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-lg text-slate-950 font-display">
                  Areas Covered
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                We pick you up from your home address and drop you off at your home address at the end of every lesson:
              </p>
              <ul className="space-y-2.5">
                {districts.map((district) => (
                  <li key={district} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{district}</span>
                  </li>
                ))}
              </ul>
              </div>
            </Reveal>

            <Reveal staggerIndex={2}>
              <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xl">
                <h4 className="text-xl font-bold mb-2 font-display">Ready to Book?</h4>
                <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                  Contact Nav directly for lesson rates and earliest test preparation availability.
                </p>
                <div className="space-y-2.5">
                  <a
                    href={PHONE_HREF}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-colors duration-200 hover-lift flex items-center justify-center gap-2 whitespace-nowrap cta-glow-blue"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call: {PHONE_NUMBER}</span>
                  </a>
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-colors duration-200 hover-lift flex items-center justify-center gap-2 whitespace-nowrap cta-glow-emerald"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Nav</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Location);
