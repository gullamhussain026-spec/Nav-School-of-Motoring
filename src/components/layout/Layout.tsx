import { memo, ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from '../FloatingWhatsApp';
import FloatingInstagram from '../FloatingInstagram';

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <>
      <div className="flex flex-col min-h-screen font-sans bg-white">
        <Navbar />
        <main className="flex-grow overflow-x-clip">
          {children}
        </main>
        <Footer />
      </div>

      {/* Fixed bottom-left Instagram button */}
      <div className="fixed left-3.5 sm:left-4 floating-bottom-safe z-40 flex flex-col items-start gap-3.5 pointer-events-none select-none">
        <FloatingInstagram />
      </div>

      {/* Clean floating "WhatsApp Us" button (bottom-right) */}
      <FloatingWhatsApp />
    </>
  );
}

export default memo(Layout);
