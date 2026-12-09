import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CONTACT, DANCE_STYLES, reportContactConversion } from '../data/siteData';

export default function TrialModal({ isOpen, selectedStyle, onClose }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [style, setStyle] = useState(selectedStyle || DANCE_STYLES[0].title);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedStyle) {
      setStyle(selectedStyle);
    }
  }, [selectedStyle]);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!address.trim()) {
      nextErrors.address = "Please enter your sector/address or write 'Online'.";
    }
    if (!style) {
      nextErrors.style = 'Please choose a dance style or goal.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const formattedMessage = [
      'Hello Anshika! I would like to book a Private Trial Session with House of Kalakriti.',
      '',
      `Name: ${name.trim()}`,
      `Address / Mode: ${address.trim()}`,
      `Dance Style / Goal: ${style}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    reportContactConversion();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-[#FAF8F5] text-[#1A1A1A] p-6 sm:p-7 shadow-2xl border border-[#C59B27]/30 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trial booking modal"
          className="absolute top-4 right-4 h-8 w-8 rounded-full bg-[#1A1A1A]/8 hover:bg-[#1A1A1A]/15 text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
            House of Kalakriti
          </span>
          <h2 id="trial-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1A1A] mt-1">
            Book Your Private Trial Session
          </h2>
          <p className="text-sm text-[#575049] mt-1.5">
            Home visits in Greater Noida or live online worldwide.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="trial-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
              Full Name
            </label>
            <input
              id="trial-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g., Priya Sharma"
              className="w-full rounded-xl border border-[#D7CFC4] bg-white px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#968E84] focus:outline-none focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20"
            />
            {errors.name && <p className="text-xs text-[#B85D3B] mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="trial-address" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
              Your Address / Sector (or write &lsquo;Online&rsquo;)
            </label>
            <input
              id="trial-address"
              type="text"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
              }}
              placeholder="e.g., Beta 1, Greater Noida or Online"
              className="w-full rounded-xl border border-[#D7CFC4] bg-white px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#968E84] focus:outline-none focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20"
            />
            {errors.address && <p className="text-xs text-[#B85D3B] mt-1">{errors.address}</p>}
          </div>

          <div>
            <label htmlFor="trial-style" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
              Dance Style / Goal
            </label>
            <select
              id="trial-style"
              value={style}
              onChange={(e) => {
                setStyle(e.target.value);
                if (errors.style) setErrors((prev) => ({ ...prev, style: undefined }));
              }}
              className="w-full rounded-xl border border-[#D7CFC4] bg-white px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20"
            >
              {DANCE_STYLES.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
            {errors.style && <p className="text-xs text-[#B85D3B] mt-1">{errors.style}</p>}
          </div>

          <button
            type="submit"
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-sm py-3.5 transition-colors shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send on WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
