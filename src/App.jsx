import { useCallback, useState } from 'react';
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

export default function App() {
  const [activeStyleDetail, setActiveStyleDetail] = useState(null);

  const openStyleDetail = useCallback((styleObj) => {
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

      <StyleDetailModal
        style={activeStyleDetail}
        onClose={closeStyleDetail}
      />
    </div>
  );
}
