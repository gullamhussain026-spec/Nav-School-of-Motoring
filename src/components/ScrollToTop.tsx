import { memo, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSmoothScroll } from './SmoothScrollProvider';

function ScrollToTop() {
  const { pathname } = useLocation();
  const { scrollToTop, resize } = useSmoothScroll();

  useLayoutEffect(() => {
    scrollToTop(true);
    const rafId = window.requestAnimationFrame(() => {
      resize();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, scrollToTop, resize]);

  return null;
}

export default memo(ScrollToTop);
