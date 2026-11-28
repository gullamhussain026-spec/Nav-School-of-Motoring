import { memo, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface ScrollLocationState {
  scrollBehavior?: ScrollBehavior;
}

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useLayoutEffect(() => {
    const requestedBehavior = (state as ScrollLocationState | null)?.scrollBehavior;
    if (requestedBehavior === 'smooth') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, state]);

  return null;
}

export default memo(ScrollToTop);
