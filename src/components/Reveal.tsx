import { memo, useEffect, useRef, useState, ReactNode } from 'react';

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
        threshold: 0.06,
        rootMargin: '0px 0px -24px 0px'
      }
    );
  }
  return sharedObserver;
}

function isElementInOrAboveViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh - 12;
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
 * 60fps GPU-only scroll reveal (transform + opacity).
 * - Runs ONCE ONLY (immediately unobserves on reveal so browser tab switches never replay or flicker).
 * - Automatically releases will-change once settled to keep mobile GPU memory low.
 * - Immediately visible when prefers-reduced-motion is enabled.
 */
function Reveal({ children, className = '', staggerIndex = 0 }: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => prefersReducedMotion());
  const [settled, setSettled] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (revealed) return;
    const el = elRef.current;
    if (!el) return;

    const triggerReveal = () => {
      setRevealed(true);
    };

    if (isElementInOrAboveViewport(el)) {
      triggerReveal();
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      triggerReveal();
      return;
    }

    observerCallbacks.set(el, triggerReveal);
    observer.observe(el);

    // Ensure returning from another browser tab cleanly reveals anything already in view without stutter
    const handleVisibilityChange = () => {
      if (!document.hidden && elRef.current && isElementInOrAboveViewport(elRef.current)) {
        observer.unobserve(elRef.current);
        observerCallbacks.delete(elRef.current);
        triggerReveal();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.unobserve(el);
      observerCallbacks.delete(el);
    };
  }, [revealed]);

  useEffect(() => {
    if (!revealed || settled) return;
    const delayMs = Math.min(Math.max(0, staggerIndex), 3) * 70;
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, 560 + delayMs);
    return () => window.clearTimeout(timer);
  }, [revealed, settled, staggerIndex]);

  const cappedIndex = Math.min(Math.max(0, staggerIndex), DELAY_CLASSES.length - 1);
  const delayClass = DELAY_CLASSES[cappedIndex];

  const stateClass = settled
    ? 'reveal-settled'
    : revealed
    ? `reveal-item reveal-visible ${delayClass}`
    : `reveal-item ${delayClass}`;

  return (
    <div ref={elRef} className={`${stateClass} ${className}`.trim()}>
      {children}
    </div>
  );
}

export default memo(Reveal);
