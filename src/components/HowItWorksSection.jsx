import { Home, MessageCircle, Sparkles, Video } from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  LIVE_TRIAL_WHATSAPP_URL,
  trackWhatsAppClick,
} from '../data/siteData';

const STEP_ICONS = {
  'book-trial': MessageCircle,
  'personal-guidance': Video,
  'learn-from-home': Home,
};

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#121212] text-[#FAF8F5] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
            SIMPLE ONLINE PROCESS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F5] mt-2 leading-tight">
            How Live Online Classes Work
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#CFC8BE] leading-relaxed">
            No commute, no crowded batches—just clear, step-by-step live coaching from the comfort of home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.id] || Sparkles;

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-[#181818] border border-[#2A2A2A] hover:border-[#C59B27]/50 p-7 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="inline-block rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] bg-[#C59B27]/12 text-[#E3BE52] border border-[#C59B27]/35">
                      {item.step}
                    </span>
                    <span className="h-10 w-10 rounded-full bg-white/5 text-[#F8F5EE] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F5] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#CBC3B8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href={LIVE_TRIAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#0E1A12] font-semibold text-sm sm:text-base px-7 py-3.5 transition-colors shadow-lg"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Book Your Trial</span>
          </a>
        </div>
      </div>
    </section>
  );
}
