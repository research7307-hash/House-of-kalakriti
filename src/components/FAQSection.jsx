import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, LIVE_TRIAL_WHATSAPP_URL, trackWhatsAppClick } from '../data/siteData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      className="bg-[#FAF8F5] text-[#1A1A1A] py-16 sm:py-20 px-6 sm:px-10 lg:px-16 border-t border-[#1A1A1A]/10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A1A1A] mt-2">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#4E4841]">
            Quick answers about our live online dance classes, beginner comfort, and trial sessions.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#F3EFEA] border-[#C59B27]/60 shadow-sm'
                    : 'bg-[#F3EFEA]/70 border-[#1A1A1A]/10 hover:border-[#C59B27]/40'
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] rounded-2xl"
                  >
                    <span className="font-serif text-lg sm:text-xl font-semibold text-[#1A1A1A] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#B85D3B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#3F3A35]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={LIVE_TRIAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick()}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#0E1A12] font-semibold text-sm px-6 py-3 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Book Your Trial on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
