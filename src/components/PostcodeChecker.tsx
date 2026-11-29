import React, { memo, useState, useMemo, useCallback, useRef } from 'react';
import { MapPin, CheckCircle2, Search, Phone, ArrowRight } from 'lucide-react';
import { PHONE_HREF, PHONE_NUMBER } from '../constants/links';

export type CoverageZone = 'north' | 'south';

interface PostcodeCheckerProps {
  onPostcodeVerified?: (postcode: string, zoneLabel: string) => void;
  className?: string;
}

const ZONE_DATA: Record<
  CoverageZone,
  {
    label: string;
    summary: string;
    postcodes: string;
    areas: readonly string[];
  }
> = {
  north: {
    label: 'North Manchester',
    summary: 'Door-to-door home pick-up & drop-off across North Manchester and nearby test centres.',
    postcodes: 'M3, M4, M7, M8, M9, M25, M27, M40, M45, OL1–OL9',
    areas: [
      'Cheetham Hill',
      'Crumpsall',
      'Prestwich',
      'Blackley',
      'Salford & Swinton',
      'Ancoats & City Centre',
      'Failsworth',
      'Chadderton & Oldham'
    ]
  },
  south: {
    label: 'South Manchester',
    summary: 'Door-to-door home pick-up & drop-off across South Manchester, Stockport, and Trafford.',
    postcodes: 'M12–M23, M31–M33, SK1–SK8, WA14–WA15',
    areas: [
      'West Didsbury',
      'Chorlton',
      'Fallowfield & Withington',
      'Rusholme & Levenshulme',
      'Sale & Stretford',
      'Altrincham',
      'Cheadle & Stockport',
      'Bredbury'
    ]
  }
};

const NORTH_PREFIXES = new Set([
  'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9',
  'M24', 'M25', 'M26', 'M27', 'M28', 'M35', 'M38', 'M40', 'M43', 'M45',
  'OL1', 'OL2', 'OL3', 'OL4', 'OL8', 'OL9', 'BL9'
]);

const SOUTH_PREFIXES = new Set([
  'M11', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19',
  'M20', 'M21', 'M22', 'M23', 'M31', 'M32', 'M33', 'M41', 'M90',
  'SK1', 'SK2', 'SK3', 'SK4', 'SK5', 'SK6', 'SK7', 'SK8',
  'WA14', 'WA15'
]);

function evaluatePostcode(raw: string): {
  status: 'covered' | 'check';
  zone?: CoverageZone;
  title: string;
  detail: string;
} | null {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (!cleaned) return null;

  const match = cleaned.match(/^([A-Z]{1,2}\d{1,2})/);
  if (!match) {
    return {
      status: 'check',
      title: 'Enter a Manchester postcode (e.g. M14, M8, M20, SK3)',
      detail: `Not sure about your area? Call ${PHONE_NUMBER} and Nav will confirm straight away.`
    };
  }

  const outward = match[1];
  if (NORTH_PREFIXES.has(outward)) {
    return {
      status: 'covered',
      zone: 'north',
      title: `Yes — we cover ${outward} (North Manchester)`,
      detail: 'Includes home address pick-up and drop-off for manual and automatic one-to-one lessons.'
    };
  }
  if (SOUTH_PREFIXES.has(outward)) {
    return {
      status: 'covered',
      zone: 'south',
      title: `Yes — we cover ${outward} (South Manchester)`,
      detail: 'Includes home address pick-up and drop-off for manual and automatic one-to-one lessons.'
    };
  }

  return {
    status: 'check',
    title: `We may still cover ${outward}`,
    detail: `Our main areas are North Manchester and South Manchester. Call ${PHONE_NUMBER} to check availability for your exact address.`
  };
}

function PostcodeChecker({ onPostcodeVerified, className = '' }: PostcodeCheckerProps) {
  const [activeZone, setActiveZone] = useState<CoverageZone>('north');
  const [postcodeInput, setPostcodeInput] = useState('');
  const [checkedQuery, setCheckedQuery] = useState('');
  const zonePanelRef = useRef<HTMLDivElement>(null);

  const zoneInfo = useMemo(() => ZONE_DATA[activeZone], [activeZone]);
  const checkResult = useMemo(() => evaluatePostcode(checkedQuery), [checkedQuery]);

  const animateZoneSwitch = useCallback((direction: 'left' | 'right') => {
    const el = zonePanelRef.current;
    if (!el || typeof el.animate !== 'function') return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    el.getAnimations().forEach((anim) => anim.cancel());
    const offset = direction === 'right' ? 10 : -10;
    el.animate(
      [
        { opacity: 0, transform: `translate3d(${offset}px, 0, 0)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ],
      {
        duration: 320,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    );
  }, []);

  const handleSelectNorth = useCallback(() => {
    setActiveZone((prev) => {
      if (prev !== 'north') animateZoneSwitch('left');
      return 'north';
    });
  }, [animateZoneSwitch]);

  const handleSelectSouth = useCallback(() => {
    setActiveZone((prev) => {
      if (prev !== 'south') animateZoneSwitch('right');
      return 'south';
    });
  }, [animateZoneSwitch]);

  const handleCheckSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = postcodeInput.trim().toUpperCase();
      if (!trimmed) return;
      setCheckedQuery(trimmed);
      const res = evaluatePostcode(trimmed);
      if (res?.zone) {
        setActiveZone(res.zone);
      }
      if (res?.status === 'covered' && onPostcodeVerified) {
        onPostcodeVerified(trimmed, res.zone === 'north' ? 'North Manchester' : 'South Manchester');
      }
    },
    [postcodeInput, onPostcodeVerified]
  );

  const handleAreaSelect = useCallback(
    (area: string) => {
      setPostcodeInput(area);
      if (onPostcodeVerified) {
        onPostcodeVerified(area, ZONE_DATA[activeZone].label);
      }
    },
    [activeZone, onPostcodeVerified]
  );

  return (
    <div className={`bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 overflow-x-clip ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-700 mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Quick Postcode &amp; Area Checker</span>
          </div>
          <h3 className="text-lg font-bold text-slate-950 font-display">
            Check Home Pick-Up Coverage in Manchester
          </h3>
        </div>

        {/* North vs South Manchester Segmented Selector */}
        <div
          role="group"
          aria-label="Select Manchester coverage area"
          className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start md:self-auto shrink-0"
        >
          <button
            type="button"
            onClick={handleSelectNorth}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap ${
              activeZone === 'north'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            North Manchester
          </button>
          <button
            type="button"
            onClick={handleSelectSouth}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap ${
              activeZone === 'south'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            South Manchester
          </button>
        </div>
      </div>

      {/* Postcode Input Row */}
      <form onSubmit={handleCheckSubmit} className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={postcodeInput}
            onChange={(e) => setPostcodeInput(e.target.value)}
            placeholder="Enter your postcode (e.g. M14, M8, M20, SK3)"
            aria-label="Enter Manchester postcode to check coverage"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Check Coverage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Instant Verification Result */}
      {checkResult && (
        <div
          key={checkedQuery}
          className={`mb-4 rounded-xl p-3.5 border text-xs sm:text-sm animate-section-fade ${
            checkResult.status === 'covered'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  checkResult.status === 'covered' ? 'text-emerald-600' : 'text-amber-600'
                }`}
              />
              <div>
                <p className="font-bold">{checkResult.title}</p>
                <p className="text-xs opacity-90 mt-0.5">{checkResult.detail}</p>
              </div>
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors duration-200 whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </a>
          </div>
        </div>
      )}

      {/* Selected Zone Area Details */}
      <div ref={zonePanelRef} className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-bold text-slate-900">{zoneInfo.label} Coverage</span>
          <span className="text-[11px] font-medium text-slate-500 tabular-nums">
            Postcodes: {zoneInfo.postcodes}
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3">{zoneInfo.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {zoneInfo.areas.map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => handleAreaSelect(area)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer whitespace-nowrap"
              title={onPostcodeVerified ? `Select ${area} as pick-up area` : area}
            >
              {area}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(PostcodeChecker);
