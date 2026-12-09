import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV_LINKS, reportContactConversion } from '../data/siteData';

export default function Navbar({ onOpenTrial }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#121212]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none py-1"
          aria-label="House of Kalakriti Home"
        >
          {!logoError ? (
            <>
              <img
                src="/logo.png"
                alt="House of Kalakriti — Dance, Movement & Performing Arts"
                onError={() => setLogoError(true)}
                className="h-12 sm:h-14 w-auto object-contain mix-blend-lighten shrink-0 transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="sr-only">HOUSE OF KALAKRITI</span>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-full border border-[#C59B27]/70 bg-[#1A1A1A] flex items-center justify-center font-serif text-lg font-bold text-[#C59B27] shrink-0">
                HK
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#FAF8F5] group-hover:text-[#C59B27] transition-colors">
                  HOUSE OF KALAKRITI
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C59B27]/90 mt-1 hidden sm:block">
                  Private Dance Coaching
                </span>
              </div>
            </div>
          )}
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#E6DFD5] hover:text-[#C59B27] transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Solid Gold Call CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={CONTACT.phoneHref}
            onClick={() => reportContactConversion()}
            className="inline-flex items-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>{CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/15 text-[#FAF8F5] hover:border-[#C59B27] hover:text-[#C59B27] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#181818] border-b border-white/10 px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#FAF8F5] hover:text-[#C59B27] py-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenTrial();
            }}
            className="w-full rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-sm py-3 transition-colors"
          >
            Book a Free Trial
          </button>
        </div>
      )}
    </header>
  );
}
