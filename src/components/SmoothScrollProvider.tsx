import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode
} from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  resize: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: (immediate = false) => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: immediate ? 'instant' : 'smooth'
    });
  },
  resize: () => {}
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

function shouldUseSmoothScroll(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  // Never attach JS scroll/touch listeners on mobile, tablets (<= 1024px), coarse touch pointers, or reduced-motion devices
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileOrTablet = window.matchMedia('(max-width: 1024px)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  return !isReducedMotion && !isMobileOrTablet && !isCoarsePointer;
}

function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportQuery = window.matchMedia('(max-width: 1024px)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    let rafId = 0;

    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const destroyLenis = () => {
      stopRaf();
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const raf = (time: number) => {
      lenisRef.current?.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (!rafId && lenisRef.current && !document.hidden) {
        rafId = window.requestAnimationFrame(raf);
      }
    };

    const syncEngine = () => {
      if (!shouldUseSmoothScroll()) {
        destroyLenis();
        return;
      }

      if (!lenisRef.current) {
        lenisRef.current = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 0.95,
          autoRaf: false
        });
      }

      startRaf();
    };

    const handleVisibilityChange = () => {
      if (!lenisRef.current) return;
      if (document.hidden) {
        stopRaf();
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
        startRaf();
      }
    };

    syncEngine();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', syncEngine);
    viewportQuery.addEventListener('change', syncEngine);
    pointerQuery.addEventListener('change', syncEngine);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', syncEngine);
      viewportQuery.removeEventListener('change', syncEngine);
      pointerQuery.removeEventListener('change', syncEngine);
      destroyLenis();
    };
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (immediate) {
        lenis.scrollTo(0, { immediate: true, force: true });
      } else {
        lenis.scrollTo(0, {
          duration: 0.8,
          easing: (t) => 1 - Math.pow(1 - t, 4)
        });
      }
    }
    if (immediate) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } else if (!lenis) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  const value = useMemo(
    () => ({ scrollToTop, resize }),
    [scrollToTop, resize]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export default memo(SmoothScrollProvider);
