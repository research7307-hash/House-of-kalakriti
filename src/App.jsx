import { useCallback, useEffect, useState } from 'react';
import AboutProofs from './components/AboutProofs';
import DanceStyles from './components/DanceStyles';
import FAQSection from './components/FAQSection';
import FloatingDocks from './components/FloatingDocks';
import Hero from './components/Hero';
import HowItWorksSection from './components/HowItWorksSection';
import LevelsSection from './components/LevelsSection';
import LocationFooter from './components/LocationFooter';
import Navbar from './components/Navbar';
import StyleDetailModal from './components/StyleDetailModal';
import Testimonials from './components/Testimonials';
import TrialModal from './components/TrialModal';
import { TRIAL_STYLE_OPTIONS } from './data/siteData';

const SESSION_MODAL_KEY = 'kalakriti_trial_modal_seen';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [activeStyleDetail, setActiveStyleDetail] = useState(null);

  // Auto-open compact WhatsApp trial modal 2.5 seconds after load (once per session)
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_MODAL_KEY)) return;
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      setTrialModalOpen(true);
      try {
        sessionStorage.setItem(SESSION_MODAL_KEY, '1');
      } catch {
        // Ignore storage access restrictions
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, []);

  const closeTrialModal = useCallback(() => {
    setTrialModalOpen(false);
  }, []);

  const openStyleDetail = useCallback((styleObj) => {
    setTrialModalOpen(false);
    setActiveStyleDetail(styleObj);
  }, []);

  const closeStyleDetail = useCallback(() => {
    setActiveStyleDetail(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-[#FAF8F5]">
      <Navbar />
      <FloatingDocks />

      <main>
        <Hero />
        <DanceStyles onSelectStyle={openStyleDetail} />
        <HowItWorksSection />
        <LevelsSection />
        <AboutProofs />
        <Testimonials />
        <FAQSection />
      </main>

      <LocationFooter />

      <TrialModal
        isOpen={trialModalOpen}
        selectedStyle={TRIAL_STYLE_OPTIONS[0]}
        onClose={closeTrialModal}
      />

      <StyleDetailModal
        style={activeStyleDetail}
        onClose={closeStyleDetail}
      />
    </div>
  );
}
