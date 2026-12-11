import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero, { Marquee } from './components/Hero';
import VisitorHub from './components/VisitorHub';
import ExperienceSection from './components/ExperienceSection';
import ServicesBento from './components/ServicesBento';
import DoorstepSection from './components/DoorstepSection';
import ProcessSection from './components/ProcessSection';
import WhySection from './components/WhySection';
import { AudienceSection, ErodeTopics } from './components/AudienceTopics';
import PartnershipSection from './components/PartnershipSection';
import ServiceAreaSection from './components/ServiceAreaSection';
import FaqSection from './components/FaqSection';
import AppointmentSection from './components/AppointmentSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';

function App() {
  const [presetService, setPresetService] = useState(null);
  const chooseService = (title) => setPresetService({ title, at: Date.now() });

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <VisitorHub />
        <ExperienceSection />
        <ServicesBento onEnquire={chooseService} />
        <DoorstepSection onEnquire={chooseService} />
        <ProcessSection />
        <WhySection />
        <ErodeTopics />
        <AudienceSection />
        <PartnershipSection />
        <ServiceAreaSection />
        <FaqSection />
        <AppointmentSection presetService={presetService} />
        <ContactSection />
      </main>
      <Footer />
      <MobileCta />
    </MotionConfig>
  );
}

export default App;
