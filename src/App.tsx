/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo, useEffect, useRef } from 'react';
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
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const wrapperClass = hasMountedRef.current
    ? 'animate-page-enter overflow-x-clip'
    : 'overflow-x-clip';

  return (
    <div key={pathname} className={wrapperClass}>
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
