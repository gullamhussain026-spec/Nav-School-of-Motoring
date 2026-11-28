import {
  memo,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent
} from 'react';

type RevealCallback = () => void;

const observerCallbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px'
      }
    );
  }
  return sharedObserver;
}

function isAlreadyInViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh + 48;
}

const DELAY_CLASSES = [
  'reveal-delay-0',
  'reveal-delay-1',
  'reveal-delay-2',
  'reveal-delay-3'
] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
}

/**
 * 60fps once-only scroll reveal (480ms cubic-bezier(0.22, 1, 0.36, 1), 16px slide + opacity):
 * - Content already in the viewport on route mount shows immediately (zero delay on tab switch).
 * - Below-the-fold sections reveal ONCE ONLY with capped 70ms stagger (0/70/140/210ms) and
 *   immediately unobserve so browser tab switching never replays, flickers, or hides content.
 * - Scopes will-change strictly to the active transition and releases via onTransitionEnd
 *   (zero setTimeout timers, zero visibilitychange reflow listeners).
 */
function Reveal({ children, className = '', staggerIndex = 0 }: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'pending' | 'revealing' | 'settled'>(() =>
    prefersReducedMotion() ? 'settled' : 'pending'
  );

  useLayoutEffect(() => {
    if (state !== 'pending') return;
    const el = elRef.current;
    if (!el) return;

    if (isAlreadyInViewport(el)) {
      setState('settled');
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setState('settled');
      return;
    }

    const onIntersect = () => setState('revealing');
    observerCallbacks.set(el, onIntersect);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observerCallbacks.delete(el);
    };
  }, [state]);

  const handleTransitionEnd = useCallback(
    (e: TransitionEvent<HTMLDivElement>) => {
      if (state === 'revealing' && e.target === e.currentTarget && e.propertyName === 'opacity') {
        setState('settled');
      }
    },
    [state]
  );

  const cappedIndex = Math.min(Math.max(0, staggerIndex), DELAY_CLASSES.length - 1);
  const delayClass = DELAY_CLASSES[cappedIndex];

  const revealClass =
    state === 'settled'
      ? 'reveal-settled'
      : state === 'revealing'
      ? `reveal-item reveal-visible ${delayClass}`
      : `reveal-item ${delayClass}`;

  return (
    <div
      ref={elRef}
      className={`${revealClass} ${className}`.trim()}
      onTransitionEnd={handleTransitionEnd}
    >
      {children}
    </div>
  );
}

export default memo(Reveal);
