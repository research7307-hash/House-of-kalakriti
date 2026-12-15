import { useEffect } from 'react';
import { BookOpen, MessageCircle, Sparkles, Users, X } from 'lucide-react';
import { getStyleModalWhatsAppUrl, trackWhatsAppClick } from '../data/siteData';

export default function StyleDetailModal({ style, onClose }) {
  useEffect(() => {
    if (!style) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [style, onClose]);

  if (!style) return null;

  const whatsappUrl = getStyleModalWhatsAppUrl(style.title);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11100E]/82 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="style-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#FAF8F5] text-[#1A1A1A] overflow-hidden shadow-[0_24px_64px_rgba(17,16,14,0.65)] border border-[#C59B27]/35 my-auto animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${style.title} details`}
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-[#11100E]/85 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Large Style Image */}
        <div className="relative h-56 sm:h-72 bg-[#181613] overflow-hidden">
          <img
            src={style.image}
            alt={`${style.title} — live online dance classes at House of Kalakriti`}
            decoding="async"
            className={`w-full h-full object-cover ${style.imageClass || 'object-center'}`}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(17,16,14,0) 0%, rgba(17,16,14,0.14) 38%, rgba(17,16,14,0.45) 66%, rgba(17,16,14,0.78) 84%, rgba(17,16,14,0.94) 100%)',
            }}
          />
          <div className="absolute bottom-5 left-6 right-12">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E3BE52]">
              Live Online Personal Coaching
            </span>
            <h2
              id="style-detail-title"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F5] mt-0.5 leading-tight"
            >
              {style.title}
            </h2>
          </div>
        </div>

        {/* Editorial Breakdown */}
        <div className="p-6 sm:p-7 space-y-4 max-h-[65vh] overflow-y-auto">
          <p className="text-sm sm:text-base font-medium text-[#4A433C]">
            {style.description}
          </p>

          <div className="grid grid-cols-1 gap-3.5">
            <div className="rounded-xl bg-[#F3EFEA] border border-[#E4DDD3] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#B85D3B]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>How It Is Performed</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2D2925]">
                {style.details.howPerformed}
              </p>
            </div>

            <div className="rounded-xl bg-[#F3EFEA] border border-[#E4DDD3] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#9A7514]">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>What You Will Learn in Live Online Sessions</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2D2925]">
                {style.details.whatYouLearn}
              </p>
            </div>

            <div className="rounded-xl bg-[#F3EFEA] border border-[#E4DDD3] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#1A1A1A]">
                <Users className="w-4 h-4 shrink-0 text-[#B85D3B]" />
                <span>Who It Is Best Suited For</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2D2925]">
                {style.details.bestFor}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="btn-whatsapp-green w-full inline-flex items-center justify-center gap-2.5 rounded-full text-sm sm:text-base py-3.5 px-6"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Book Your Trial — {style.title}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
