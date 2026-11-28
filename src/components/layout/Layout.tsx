import { memo, ReactNode, useState, useCallback, useRef, type AnimationEvent } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from '../FloatingWhatsApp';
import FloatingInstagram from '../FloatingInstagram';

interface MainStageProps {
  animate: boolean;
  children: ReactNode;
}

const MainStage = memo(function MainStage({ animate, children }: MainStageProps) {
  const [settled, setSettled] = useState(!animate);

  const handleAnimationEnd = useCallback((e: AnimationEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) {
      setSettled(true);
    }
  }, []);

  return (
    <main
      className={`flex-grow overflow-x-clip bg-white ${
        settled ? 'animate-page-settled' : 'animate-page-enter'
      }`}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </main>
  );
});

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const initialPathRef = useRef(pathname);
  const hasNavigatedRef = useRef(false);

  if (pathname !== initialPathRef.current) {
    hasNavigatedRef.current = true;
  }

  return (
    <>
      <div className="flex flex-col min-h-screen font-sans bg-white">
        <Navbar />
        <MainStage key={pathname} animate={hasNavigatedRef.current}>
          {children}
        </MainStage>
        <Footer />
      </div>

      {/* Fixed bottom-left Instagram button */}
      <div className="fixed left-3.5 sm:left-4 floating-bottom-safe z-40 flex flex-col items-start gap-3.5 pointer-events-none select-none">
        <FloatingInstagram />
      </div>

      {/* Clean floating WhatsApp icon button (bottom-right) */}
      <FloatingWhatsApp />
    </>
  );
}

export default memo(Layout);
