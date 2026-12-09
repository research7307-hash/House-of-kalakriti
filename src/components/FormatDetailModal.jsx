import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Home, MessageCircle, Sparkles, Video, X } from 'lucide-react';
import { CONTACT, reportContactConversion } from '../data/siteData';

const FORMAT_ICONS = {
  'home-tutoring': Home,
  'live-online': Video,
  'wedding-sangeet': Sparkles,
};

export default function FormatDetailModal({ format, onClose }) {
  useEffect(() => {
    if (!format) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [format, onClose]);

  if (!format) return null;

  const Icon = FORMAT_ICONS[format.id] || Home;
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    format.whatsappText
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="format-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#FAF8F5] text-[#1A1A1A] overflow-hidden shadow-2xl border border-[#C59B27]/35 my-auto animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${format.title} details`}
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-white/10 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Editorial Dark Header */}
        <div className="bg-[#161616] text-[#FAF8F5] px-6 sm:px-7 py-6 pr-14 border-b border-[#C59B27]/25">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/40 px-3 py-1 mb-3">
            <Icon className="w-3.5 h-3.5 text-[#E3BE52]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E3BE52]">
              {format.badge}
            </span>
          </div>

          <h2
            id="format-detail-title"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F5] leading-tight"
          >
            {format.title}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#CFC8BE]">
            {format.modalDetails.subtitle}
          </p>
        </div>

        {/* Plain-Language Breakdown */}
        <div className="p-6 sm:p-7 space-y-4 max-h-[66vh] overflow-y-auto">
          <p className="text-sm sm:text-base font-medium text-[#4A433C] leading-relaxed">
            {format.description}
          </p>

          <div className="grid grid-cols-1 gap-3.5">
            {format.modalDetails.sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-xl bg-[#F3EFEA] border border-[#E4DDD3] p-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#9A7514]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#B85D3B]" />
                  <span>{section.heading}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2D2925]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => reportContactConversion()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E9E52] hover:bg-[#198947] text-white font-semibold text-sm sm:text-base py-3.5 px-6 transition-colors shadow-md"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Enquire on WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
