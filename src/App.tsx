/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo, useState, useCallback, type AnimationEvent } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Courses from './pages/Courses';
import WhyChooseUs from './pages/WhyChooseUs';
import Reviews from './pages/Reviews';
import Location from './pages/Location';
import Faq from './pages/Faq';
import Contact from './pages/Contact';

const AppRoutes = memo(function AppRoutes() {
  const { pathname } = useLocation();
  const [settledPath, setSettledPath] = useState<string>(() => pathname);

  const handleAnimationEnd = useCallback(
    (e: AnimationEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        setSettledPath(pathname);
      }
    },
    [pathname]
  );

  const isSettled = settledPath === pathname;
  const wrapperClass = isSettled
    ? 'animate-page-settled overflow-x-clip'
    : 'animate-page-enter overflow-x-clip';

  return (
    <div key={pathname} className={wrapperClass} onAnimationEnd={handleAnimationEnd}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/location" element={<Location />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
});

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <AppRoutes />
      </Layout>
    </Router>
  );
}
