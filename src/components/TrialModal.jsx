import { useEffect } from 'react';
import { X } from 'lucide-react';
import TrialBookingForm from './TrialBookingForm';
import { SMOKED_FORM, SMOKED_GLASS_STYLE } from './trialFormClasses';

export default function TrialModal({ isOpen, selectedStyle, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        style={SMOKED_GLASS_STYLE}
        className={`max-w-[380px] animate-modal-enter ${SMOKED_FORM.container}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trial booking modal"
          className="absolute top-4 right-4 h-7 w-7 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-[#F8F5EE] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="pr-8">
          <span className={SMOKED_FORM.eyebrow}>HOUSE OF KALAKRITI</span>
          <h2 id="trial-modal-title" className={SMOKED_FORM.title}>
            Book Your Trial
          </h2>
        </div>

        <TrialBookingForm
          idPrefix="trial"
          initialStyle={selectedStyle}
          cityPlaceholder="e.g., Delhi, Noida, Gurgaon, Mumbai"
          styleLabel="DANCE STYLE / GOAL"
          styleLineLabel="Dance Style / Goal"
          submitLabel="Send on WhatsApp"
          onSubmitted={onClose}
        />
      </div>
    </div>
  );
}
