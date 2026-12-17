import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

const SITE_ORIGIN = 'https://www.navschoolofmotoring.co.uk';

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Nav School of Motoring | Driving School in Manchester (Manual & Automatic)',
    description:
      '5-star rated driving school in Cheetham Hill, Manchester (329+ Google reviews). Manual and automatic lessons across North & South Manchester with home pickup.',
    canonical: `${SITE_ORIGIN}/`
  },
  '/courses': {
    title: 'Manual & Automatic Driving Lessons in Manchester | Nav School of Motoring',
    description:
      'Flexible 1-hour, 2-hour, refresher, and block booking manual & automatic driving lessons in Manchester with strict one-to-one tuition and home pickup.',
    canonical: `${SITE_ORIGIN}/courses`
  },
  '/why-choose-us': {
    title: 'Why Choose Nav School of Motoring | 5-Star Manchester Driving School',
    description:
      'Patient, calm one-to-one driving instruction in Manchester. Dual-control manual and automatic cars with door-to-door home pick-up and drop-off.',
    canonical: `${SITE_ORIGIN}/why-choose-us`
  },
  '/reviews': {
    title: '5-Star Google Reviews & Test Passes | Driving School in Manchester',
    description:
      'Read verified 5-star pupil reviews and first-time test passes with Nav School of Motoring across Cheetham Hill, North Manchester, and South Manchester.',
    canonical: `${SITE_ORIGIN}/reviews`
  },
  '/location': {
    title: 'Driving Lessons Cheetham Hill, North & South Manchester | Nav School of Motoring',
    description:
      'Driving lessons with home pickup across Cheetham Hill (M8), Crumpsall, Prestwich, North Manchester, and South Manchester. Check your postcode coverage.',
    canonical: `${SITE_ORIGIN}/location`
  },
  '/faq': {
    title: 'Driving Lesson FAQs Manchester | Nav School of Motoring',
    description:
      'Answers on manual and automatic driving lessons in Manchester, home pickup, local test centres including Cheetham Hill, and one-to-one tuition.',
    canonical: `${SITE_ORIGIN}/faq`
  },
  '/contact': {
    title: 'Book Driving Lessons in Manchester | Contact Nav School of Motoring',
    description:
      'Call 07714 095 402 or WhatsApp Nav School of Motoring in Cheetham Hill, Manchester for current driving lesson prices, offers, and availability.',
    canonical: `${SITE_ORIGIN}/contact`
  }
};

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? ROUTE_META['/'];
    document.title = meta.title;

    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    updateMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', meta.canonical);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', meta.canonical);
    }
  }, [pathname]);

  return null;
}
