import { memo, useLayoutEffect, useRef, useState, ReactNode } from 'react';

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
        threshold: 0.01,
        rootMargin: '80px 0px 80px 0px'
      }
    );
  }
  return sharedObserver;
}

function isNearOrAboveViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh + 80;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
}

/**
 * Zero-lag once-only reveal:
 * - Elements already in or near the viewport on route mount render immediately visible
 *   before first paint (no 0.5s wait, no double render flash, no will-change hoarding).
 * - Elements below the fold fade in cleanly (150ms ease-out opacity) once only via a
 *   single shared IntersectionObserver with immediate unobserve.
 * - Zero setTimeout timers and zero visibilitychange reflow listeners on browser tab wake-up.
 */
function Reveal({ children, className = '' }: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'pending' | 'instant' | 'revealed'>(() =>
    prefersReducedMotion() ? 'instant' : 'pending'
  );

  useLayoutEffect(() => {
    if (state !== 'pending') return;
    const el = elRef.current;
    if (!el) return;

    if (isNearOrAboveViewport(el)) {
      setState('instant');
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setState('instant');
      return;
    }

    const onIntersect = () => setState('revealed');
    observerCallbacks.set(el, onIntersect);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observerCallbacks.delete(el);
    };
  }, [state]);

  const revealClass =
    state === 'instant'
      ? 'reveal-instant'
      : state === 'revealed'
      ? 'reveal-item reveal-visible'
      : 'reveal-item';

  return (
    <div ref={elRef} className={`${revealClass} ${className}`.trim()}>
      {children}
    </div>
  );
}

export default memo(Reveal);
