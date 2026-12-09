import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, NAV_LINKS, reportContactConversion } from '../data/siteData';
import { YoutubeIcon } from './SocialIcons';

export default function LocationFooter({ onOpenTrial }) {
  return (
    <footer
      id="contact"
      className="bg-[#121212] text-[#FAF8F5] pt-20 pb-28 md:pb-12 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Location & Direct Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-16 border-b border-white/10">
          {/* Contact Details Panel (7/12 width) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#191919] border border-white/10 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
                Studio Base &amp; Service Area
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F5] mt-2">
                Visit or Book a Home Coach
              </h2>

              <div className="mt-6 flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/35 flex items-center justify-center text-[#C59B27] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
                    Greater Noida Studio Address
                  </p>
                  <p className="text-sm sm:text-base text-[#D6CFC5] mt-1">
                    {CONTACT.address}
                  </p>
                  <a
                    href={CONTACT.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C59B27] hover:text-[#E3BE52] mt-2 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CONTACT.phoneHref}
                  onClick={() => reportContactConversion()}
                  className="flex items-center justify-between rounded-xl bg-[#121212] border border-white/10 hover:border-[#3B82F6]/60 px-4 py-3.5 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-[#FAF8F5]">
                    <Phone className="w-4 h-4 text-[#3B82F6]" />
                    <span>Call Direct</span>
                  </span>
                  <span className="text-sm font-semibold text-[#60A5FA]">{CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => reportContactConversion()}
                  className="flex items-center justify-between rounded-xl bg-[#121212] border border-white/10 hover:border-[#25D366]/60 px-4 py-3.5 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-[#FAF8F5]">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </span>
                  <span className="text-sm font-semibold text-[#25D366]">{CONTACT.whatsappDisplay}</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-[#FF0000]/70 px-4 py-2 text-xs font-medium text-[#E6DFD5] hover:text-[#FAF8F5] transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  <span>{CONTACT.youtubeHandle}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="mt-7 w-full sm:w-auto sm:px-8 rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-sm py-3.5 transition-colors cursor-pointer self-start"
            >
              Book a Free Trial
            </button>
          </div>

          {/* Sleek Compact Embedded Google Map (5/12 width) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#191919] p-4 sm:p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
                  Map &amp; Coverage
                </span>
                <p className="text-sm font-medium text-[#FAF8F5] mt-0.5">
                  Beta 1, Greater Noida
                </p>
              </div>
              <a
                href={CONTACT.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 hover:border-[#C59B27] px-3 py-1 text-[11px] font-medium text-[#E6DFD5] hover:text-[#C59B27] transition-colors"
              >
                <span>Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10 h-56 sm:h-60 bg-[#121212]">
              <iframe
                title="House of Kalakriti Location — 238, Block E, Beta 1, Greater Noida"
                src={CONTACT.mapsEmbedSrc}
                className="w-full h-full border-0 grayscale-[25%] contrast-[1.06] brightness-[0.94]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <p className="text-xs text-[#A9A299] leading-relaxed">
              Private home visits across Greater Noida sectors (Beta, Alpha, Gamma, Delta, Omega &amp; nearby) plus live personal online classes worldwide.
            </p>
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
              Personal home and online dance coaching crafted around your rhythm, comfort, and stage goals.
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
              Class Formats
            </h3>
            <ul className="space-y-2.5 text-[#D6CFC5]">
              <li>Personal Home Coaching — Greater Noida</li>
              <li>Live Private Online Sessions — Worldwide</li>
              <li>Custom Wedding &amp; Sangeet Coaching</li>
              <li>10 Signature Dance Disciplines</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B27] mb-3">
              Direct Connect
            </h3>
            <ul className="space-y-2.5 text-[#D6CFC5]">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  onClick={() => reportContactConversion()}
                  className="hover:text-[#C59B27] transition-colors"
                >
                  Call: {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => reportContactConversion()}
                  className="hover:text-[#C59B27] transition-colors"
                >
                  WhatsApp: {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C59B27] transition-colors"
                >
                  YouTube: {CONTACT.youtubeHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#918A80]">
          <p>&copy; {new Date().getFullYear()} House of Kalakriti. All rights reserved.</p>
          <p>238, Block E, Beta 1, Greater Noida &bull; Home Visits &amp; Live Online</p>
        </div>
      </div>
    </footer>
  );
}
