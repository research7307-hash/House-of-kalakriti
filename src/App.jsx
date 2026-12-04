import { useCallback, useEffect, useState } from 'react';
import AboutProofs from './components/AboutProofs';
import ClassFormatsSection from './components/ClassFormatsSection';
import DanceStyles from './components/DanceStyles';
import FAQSection from './components/FAQSection';
import FloatingDocks from './components/FloatingDocks';
import FormatDetailModal from './components/FormatDetailModal';
import Hero from './components/Hero';
import LevelsSection from './components/LevelsSection';
import LocationFooter from './components/LocationFooter';
import Navbar from './components/Navbar';
import StyleDetailModal from './components/StyleDetailModal';
import Testimonials from './components/Testimonials';
import TrialModal from './components/TrialModal';
import { DANCE_STYLES } from './data/siteData';

const SESSION_MODAL_KEY = 'kalakriti_trial_modal_seen';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [activeStyleDetail, setActiveStyleDetail] = useState(null);
  const [activeFormatDetail, setActiveFormatDetail] = useState(null);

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

  const openTrialModal = useCallback(() => {
    setActiveStyleDetail(null);
    setActiveFormatDetail(null);
    setTrialModalOpen(true);
  }, []);

  const closeTrialModal = useCallback(() => {
    setTrialModalOpen(false);
  }, []);

  const openStyleDetail = useCallback((styleObj) => {
    setTrialModalOpen(false);
    setActiveFormatDetail(null);
    setActiveStyleDetail(styleObj);
  }, []);

  const closeStyleDetail = useCallback(() => {
    setActiveStyleDetail(null);
  }, []);

  const openFormatDetail = useCallback((formatObj) => {
    setTrialModalOpen(false);
    setActiveStyleDetail(null);
    setActiveFormatDetail(formatObj);
  }, []);

  const closeFormatDetail = useCallback(() => {
    setActiveFormatDetail(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-[#FAF8F5]">
      <Navbar onOpenTrial={openTrialModal} />
      <FloatingDocks />

      <main>
        <Hero onOpenTrial={openTrialModal} />
        <DanceStyles onSelectStyle={openStyleDetail} />
        <ClassFormatsSection onSelectFormat={openFormatDetail} />
        <LevelsSection />
        <AboutProofs onOpenTrial={openTrialModal} />
        <Testimonials />
        <FAQSection />
      </main>

      <LocationFooter onOpenTrial={openTrialModal} />

      <TrialModal
        isOpen={trialModalOpen}
        selectedStyle={DANCE_STYLES[0].title}
        onClose={closeTrialModal}
      />

      <StyleDetailModal
        style={activeStyleDetail}
        onClose={closeStyleDetail}
      />

      <FormatDetailModal
        format={activeFormatDetail}
        onClose={closeFormatDetail}
      />
    </div>
  );
}
