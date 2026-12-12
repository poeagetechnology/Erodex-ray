
import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import FloatingActions from './components/FloatingActions';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import HowItWorks from './pages/HowItWorks';
import Audience from './pages/Audience';
import HospitalPartners from './pages/HospitalPartners';
import ServiceAreas from './pages/ServiceAreas';
import FAQ from './pages/FAQ';
import Appointment from './pages/Appointment';
import Contact from './pages/Contact';

function App() {
  const pathname =
    window.location.pathname.replace(/\/+$/, '') || '/';

  const presetServiceTitle =
    new URLSearchParams(window.location.search).get('service');

  const pages = {
    '/': <Home />,
    '/about': <About />,
    '/services': <Services />,
    '/how-it-works': <HowItWorks />,
    '/audience': <Audience />,
    '/hospital-partners': <HospitalPartners />,
    '/service-areas': <ServiceAreas />,
    '/faq': <FAQ />,
    '/appointment': (
      <Appointment
        presetService={
          presetServiceTitle
            ? { title: presetServiceTitle }
            : null
        }
      />
    ),
    '/contact': <Contact />,
  };

  const currentPage = pages[pathname] || <Home />;


  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;

      if (!hash) return;

      const targetId = decodeURIComponent(hash.substring(1));

      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    };

    // Initial page load
    scrollToHash();

    // Same page hash changes
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [pathname]);


  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        {currentPage}
      </main>

      <Footer />

      <MobileCta />
      <FloatingActions />

    </MotionConfig>
  );
}

export default App;
