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

function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (motionQuery?.matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.09,
      touchInertiaExponent: 1.6,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      autoRaf: false
    });

    lenisRef.current = lenis;

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(raf);
      }
    };

    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Pause cleanly when leaving browser tab so returning never causes catch-up stutter
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRaf();
        lenis.stop();
      } else {
        lenis.start();
        startRaf();
      }
    };

    const handleMotionPreferenceChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stopRaf();
        lenis.destroy();
        lenisRef.current = null;
      }
    };

    startRaf();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery?.addEventListener('change', handleMotionPreferenceChange);

    return () => {
      stopRaf();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery?.removeEventListener('change', handleMotionPreferenceChange);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (immediate) {
        lenis.scrollTo(0, { immediate: true, force: true });
      } else {
        lenis.scrollTo(0, {
          duration: 0.85,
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
