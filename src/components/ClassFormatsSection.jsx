import { ArrowRight, Check, Home, Sparkles, Video } from 'lucide-react';
import { CLASS_FORMATS, CONTACT, reportContactConversion } from '../data/siteData';

const FORMAT_ICONS = {
  'home-tutoring': Home,
  'live-online': Video,
  'wedding-sangeet': Sparkles,
};

export default function ClassFormatsSection({ onSelectFormat }) {
  return (
    <section
      id="formats"
      className="bg-[#121212] text-[#FAF8F5] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
            FLEXIBLE TRAINING MODES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F5] mt-2 leading-tight">
            Learn Your Way: At Home, Online, or For Your Big Event.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#CFC8BE] leading-relaxed">
            Whether you want a personal tutor visiting your living room in Greater Noida or structured private classes over video call, every format is built around your schedule and comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {CLASS_FORMATS.map((format) => {
            const Icon = FORMAT_ICONS[format.id] || Home;
            const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
              format.whatsappText
            )}`;

            return (
              <article
                key={format.id}
                className="group rounded-2xl bg-[#181818] border border-[#2A2A2A] hover:border-[#C59B27]/50 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300"
              >
                {/* Clickable upper card body / title / badge -> opens Format Detail Modal */}
                <button
                  type="button"
                  onClick={() => onSelectFormat(format)}
                  className="text-left flex-1 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] rounded-xl"
                >
                  <div className="w-full flex items-center justify-between gap-3 mb-5">
                    <span className="inline-block rounded-full px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] bg-white/6 text-[#E3BE52] border border-[#2A2A2A]">
                      {format.badge}
                    </span>
                    <span className="h-9 w-9 rounded-full bg-white/5 text-[#C59B27] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F5] group-hover:text-[#E3BE52] transition-colors leading-snug">
                    {format.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#CBC3B8] leading-relaxed">
                    {format.description}
                  </p>

                  <ul className="mt-6 w-full space-y-3 pt-5 border-t border-[#2A2A2A]">
                    {format.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#E5DFD6] leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-5 text-xs font-medium text-[#C59B27]/85 group-hover:text-[#E3BE52] transition-colors">
                    Click card for full format details &rarr;
                  </span>
                </button>

                {/* Uniform WhatsApp CTA button across all 3 cards */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    reportContactConversion();
                  }}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-xs sm:text-sm px-5 py-3.5 transition-colors shadow-sm"
                >
                  <span>{format.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
