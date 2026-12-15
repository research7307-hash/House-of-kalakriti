import { ArrowRight } from 'lucide-react';
import { DANCE_STYLES, getStyleEnquiryWhatsAppUrl, trackWhatsAppClick } from '../data/siteData';

export default function DanceStyles({ onSelectStyle }) {
  return (
    <section id="styles" className="bg-[#11100E] text-[#FAF8F5] py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
            Live Online Disciplines
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F5] mt-2">
            Dance Styles Taught Live Online
          </h2>
          <p className="mt-3 text-base text-[#CFC8BE]">
            Live online classes for kids, beginners, women, and all age groups—tap any card to explore or book your trial on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3.5 sm:gap-5">
          {DANCE_STYLES.map((style) => (
            <article
              key={style.id}
              className="group w-[calc(50%-0.4375rem)] lg:w-[calc(33.333%-0.85rem)] rounded-2xl overflow-hidden bg-[#181613] hover:bg-[#211E1A] border border-white/10 hover:border-[#C59B27]/55 transition-[background-color,border-color] duration-300 flex flex-col justify-between"
            >
              {/* Action 1: Click card image/title/body to open editorial Style Detail Modal */}
              <button
                type="button"
                onClick={() => onSelectStyle(style)}
                className="text-left flex-1 flex flex-col cursor-pointer focus-visible:ring-2 focus-visible:ring-[#E6C767] rounded-t-2xl"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#211E1A]">
                  <img
                    src={style.image}
                    alt={`${style.title} — live online dance classes with personal guidance at House of Kalakriti`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      style.imageClass || 'object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(24,22,19,0) 0%, rgba(24,22,19,0.14) 48%, rgba(24,22,19,0.52) 78%, rgba(24,22,19,0.92) 100%)',
                    }}
                  />
                  <span className="hidden sm:inline-flex opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-3 right-3 rounded-full bg-[#11100E]/88 border border-[#C59B27]/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E3BE52]">
                    View Details
                  </span>
                </div>

                <div className="p-3.5 sm:p-5 pb-2 flex-1">
                  <h3 className="text-xs sm:text-base font-bold uppercase tracking-[0.1em] text-[#FAF8F5] group-hover:text-[#E3BE52] transition-colors leading-snug">
                    {style.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#C7C0B6] leading-relaxed line-clamp-2">
                    {style.description}
                  </p>
                </div>
              </button>

              {/* Action 2: Direct WhatsApp Pill CTA */}
              <div className="px-3.5 sm:px-5 pb-4 mt-auto">
                <div className="pt-[14px] border-t border-[rgba(255,255,255,0.07)]">
                  <a
                    href={getStyleEnquiryWhatsAppUrl(style.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      trackWhatsAppClick();
                    }}
                    className="btn-style-trial"
                  >
                    <span>Book Your Trial</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-[3px]" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
