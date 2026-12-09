import { ArrowRight } from 'lucide-react';
import { DANCE_STYLES, getStyleEnquiryWhatsAppUrl, reportContactConversion } from '../data/siteData';

export default function DanceStyles({ onSelectStyle }) {
  return (
    <section id="styles" className="bg-[#121212] text-[#FAF8F5] py-20 sm:py-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-14 px-2 sm:px-0">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
            10 Signature Disciplines
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F5] mt-2">
            Dance Styles Taught Privately
          </h2>
          <p className="mt-3 text-base text-[#CFC8BE]">
            Tap any card to explore what you&rsquo;ll learn, or book a style directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {DANCE_STYLES.map((style) => (
            <article
              key={style.id}
              className="group rounded-2xl overflow-hidden bg-[#191919] border border-white/10 hover:border-[#C59B27]/55 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Action 1: Click card image/title/body to open editorial Style Detail Modal */}
              <button
                type="button"
                onClick={() => onSelectStyle(style)}
                className="text-left flex-1 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#222222]">
                  <img
                    src={style.image}
                    alt={style.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      style.imageClass || 'object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-transparent opacity-80" />
                  <span className="hidden sm:inline-flex opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3 rounded-full bg-[#121212]/85 border border-[#C59B27]/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E3BE52]">
                    View Details
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 pb-2 flex-1">
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#FAF8F5] group-hover:text-[#E3BE52] transition-colors leading-snug">
                    {style.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#C7C0B6] leading-relaxed line-clamp-2">
                    {style.description}
                  </p>
                </div>
              </button>

              {/* Action 2: Direct WhatsApp link */}
              <div className="px-3.5 sm:px-4 pb-4 pt-2">
                <a
                  href={getStyleEnquiryWhatsAppUrl(style.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    reportContactConversion();
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#C59B27] hover:text-[#E3BE52] transition-colors"
                >
                  <span>BOOK THIS STYLE</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
