/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import RouteSeo from './components/RouteSeo';
import ScrollToTop from './components/ScrollToTop';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Home, { STUDENT_PASS_IMAGE_URLS } from './pages/Home';
import Courses from './pages/Courses';
import WhyChooseUs from './pages/WhyChooseUs';
import Reviews from './pages/Reviews';
import Location from './pages/Location';
import Faq from './pages/Faq';
import Contact from './pages/Contact';

const AppRoutes = memo(function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/why-choose-us" element={<WhyChooseUs />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/location" element={<Location />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
});

export default function App() {
  // Preload homepage student pass images once so switching back to Home has zero image pop-in
  useEffect(() => {
    STUDENT_PASS_IMAGE_URLS.forEach((src) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  return (
    <Router>
      <RouteSeo />
      <SmoothScrollProvider>
        <ScrollToTop />
        <Layout>
          <AppRoutes />
        </Layout>
      </SmoothScrollProvider>
    </Router>
  );
}
