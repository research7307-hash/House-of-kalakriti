import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import {
  CONTACT,
  LIVE_TRIAL_WHATSAPP_URL,
  NAV_LINKS,
  trackCallClick,
  trackWhatsAppClick,
} from '../data/siteData';
import { YoutubeIcon } from './SocialIcons';
import TrialBookingForm from './TrialBookingForm';
import { SMOKED_FORM, SMOKED_GLASS_STYLE } from './trialFormClasses';

export default function LocationFooter() {
  const [legalDoc, setLegalDoc] = useState(null);

  useEffect(() => {
    if (!legalDoc) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [legalDoc]);

  return (
    <footer
      id="contact"
      className="bg-[#121212] text-[#FAF8F5] pt-20 pb-28 md:pb-12 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Two-Column Contact + Inline Smoked-Glass Trial Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-16 border-b border-white/10">
          {/* Left Column: Direct Call, WhatsApp & YouTube */}
          <div className="lg:col-span-7 rounded-2xl bg-[#191919] border border-white/10 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
                START YOUR DANCE JOURNEY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F5] mt-2">
                Book Your Live Online Trial
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#D6CFC5] leading-relaxed max-w-xl">
                Have a question or want to pick your slot right away? Call or message us directly on WhatsApp—we&rsquo;ll help you get started from the comfort of home.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT.phoneHref}
                  onClick={() => trackCallClick()}
                  className="inline-flex items-center gap-2 rounded-full w-fit px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Us</span>
                </a>

                <a
                  href={LIVE_TRIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick()}
                  className="inline-flex items-center gap-2 rounded-full w-fit px-5 py-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-[#0E1A12] font-semibold text-sm transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={CONTACT.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full w-fit px-[18px] py-2.5 bg-[rgba(220,38,38,0.14)] hover:bg-[rgba(220,38,38,0.24)] border border-[rgba(239,68,68,0.35)] hover:border-[rgba(239,68,68,0.6)] text-sm font-medium text-[#FAF8F5] transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4 shrink-0" />
                  <span>{CONTACT.youtubeHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Matching Smoked-Glass Inline Trial Form */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div style={SMOKED_GLASS_STYLE} className={`max-w-[380px] ${SMOKED_FORM.container}`}>
              <span className={SMOKED_FORM.eyebrow}>HOUSE OF KALAKRITI</span>
              <h3 className={SMOKED_FORM.title}>Book Your Trial</h3>

              <TrialBookingForm
                idPrefix="footer-trial"
                cityPlaceholder="e.g., Delhi, Noida, Gurgaon"
                styleLabel="Dance Style"
                styleLineLabel="Dance Style"
                submitLabel="Book Your Trial on WhatsApp"
              />
            </div>
          </div>
        </div>

        {/* Complete Footer */}
        <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <img
              src="/logo.png"
              alt="House of Kalakriti"
              loading="lazy"
              decoding="async"
              className="h-16 w-auto object-contain mix-blend-lighten mb-3"
            />
            <p className="text-[#A9A299] leading-relaxed">
              Live online dance classes crafted around your rhythm, comfort, and personal pace.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B27] mb-3">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[#D6CFC5]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#C59B27] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B27] mb-3">
              CLASS FORMATS
            </h3>
            <ul className="space-y-2.5 text-[#D6CFC5]">
              <li>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-1.5 hover:text-[#C59B27] transition-colors"
                >
                  <span>Live Online Personal Coaching</span>
                </a>
              </li>
              <li>
                <a
                  href="#levels"
                  className="inline-flex items-center gap-1.5 hover:text-[#C59B27] transition-colors"
                >
                  <span>Kids &amp; Beginners Track</span>
                </a>
              </li>
              <li>
                <a
                  href="#styles"
                  className="inline-flex items-center gap-1.5 hover:text-[#C59B27] transition-colors"
                >
                  <span>Women&rsquo;s Dance &amp; Fitness</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B27] mb-3">
              DIRECT CONNECT
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  onClick={() => trackCallClick()}
                  className="inline-flex items-center gap-2 underline underline-offset-4 decoration-white/22 hover:decoration-[#93C5FD]/60 text-[#60A5FA] hover:text-[#93C5FD] transition-all duration-200"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Us &#8599;</span>
                </a>
              </li>
              <li>
                <a
                  href={LIVE_TRIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick()}
                  className="inline-flex items-center gap-2 underline underline-offset-4 decoration-white/22 hover:decoration-[#86EFAC]/60 text-[#4ADE80] hover:text-[#86EFAC] transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us &#8599;</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline underline-offset-4 decoration-white/22 hover:decoration-[#FCA5A5]/60 text-[#F87171] hover:text-[#FCA5A5] transition-all duration-200"
                >
                  <YoutubeIcon className="w-4 h-4 shrink-0" fill="currentColor" />
                  <span>{CONTACT.youtubeHandle} &#8599;</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#918A80]">
          <p>&copy; {new Date().getFullYear()} House of Kalakriti. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#C59B27] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-white/20" aria-hidden="true">&bull;</span>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#C59B27] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">&bull;</span>
            <span className="hidden sm:inline">Live Online Dance Classes &bull; Zoom &amp; Google Meet</span>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div
            style={SMOKED_GLASS_STYLE}
            className={`max-w-md animate-modal-enter ${SMOKED_FORM.container}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              aria-label="Close legal information modal"
              className="absolute top-4 right-4 h-7 w-7 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-[#F8F5EE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2 pr-8">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className={SMOKED_FORM.eyebrow}>HOUSE OF KALAKRITI</span>
            </div>

            <div className="mt-3 flex items-center gap-2 border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  legalDoc === 'privacy'
                    ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#F8F5EE]'
                    : 'text-white/65 hover:text-white border border-transparent'
                }`}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  legalDoc === 'terms'
                    ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#F8F5EE]'
                    : 'text-white/65 hover:text-white border border-transparent'
                }`}
              >
                Terms &amp; Conditions
              </button>
            </div>

            {legalDoc === 'privacy' ? (
              <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#D6CFC5] leading-relaxed">
                <h3 id="legal-modal-title" className="font-serif text-xl font-semibold text-[#F8F5EE]">
                  Privacy Policy
                </h3>
                <p>
                  Details you enter in our trial forms (Name, City, and Dance Preference) are used solely to open your direct WhatsApp enquiry and help schedule your live online dance trial session.
                </p>
                <p>
                  We never sell, rent, or share your contact details with third parties. Standard anonymized analytics and conversion measurement tags may be used only to understand enquiry clicks.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#D6CFC5] leading-relaxed">
                <h3 id="legal-modal-title" className="font-serif text-xl font-semibold text-[#F8F5EE]">
                  Terms &amp; Conditions
                </h3>
                <p>
                  All live online dance sessions are conducted via Zoom or Google Meet, with trial slots and batch timings confirmed directly with Anshika on WhatsApp.
                </p>
                <p>
                  Students should ensure a safe, clear practice space and comfortable footwear/clothing suited to their pace and fitness level. Schedule changes can be requested directly on WhatsApp in advance.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
