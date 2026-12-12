import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import {
  CONTACT,
  LIVE_TRIAL_WHATSAPP_URL,
  NAV_LINKS,
  trackCallClick,
  trackWhatsAppClick,
} from '../data/siteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (Date.now() < lockUntilRef.current) return;

      // Sticky header height (~72px) + comfortable visual trigger offset
      const triggerY = 140;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = `#${id}`;
        }
      }

      setActiveHref((prev) => (prev === current ? prev : current));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const releaseClickLock = () => {
      lockUntilRef.current = 0;
    };

    updateActiveSection();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('wheel', releaseClickLock, { passive: true });
    window.addEventListener('touchstart', releaseClickLock, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('wheel', releaseClickLock);
      window.removeEventListener('touchstart', releaseClickLock);
    };
  }, []);

  const handleNavClick = (href) => {
    setActiveHref(href);
    lockUntilRef.current = Date.now() + 650;
  };

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: 'rgba(14, 14, 13, 0.78)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          onClick={() => handleNavClick('')}
          className="flex items-center gap-3 group focus:outline-none py-1 min-w-0 shrink"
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
                  Live Online Dance Classes
                </span>
              </div>
            </div>
          )}
        </a>

        {/* Center: Desktop Smoked-Glass Nav Pill Track */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full p-1"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
          }}
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                style={
                  isActive
                    ? {
                        background: 'rgba(212, 175, 55, 0.16)',
                        border: '1px solid rgba(212, 175, 55, 0.42)',
                        color: '#F8F5EE',
                        boxShadow:
                          'inset 0 0 12px rgba(212, 175, 55, 0.14), 0 0 12px rgba(212, 175, 55, 0.08)',
                        transition: 'all 0.25s ease',
                      }
                    : {
                        border: '1px solid transparent',
                        transition: 'all 0.25s ease',
                      }
                }
                className={`rounded-full px-[14px] py-[6px] text-[13.5px] font-medium whitespace-nowrap ${
                  isActive
                    ? ''
                    : 'text-[rgba(248,245,238,0.75)] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Royal Blue Call Us Pill + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CONTACT.phoneHref}
            onClick={() => trackCallClick()}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors shadow-sm whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Call Us</span>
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

      {/* Mobile Smoked-Glass Drawer (smooth expand/collapse, zero horizontal overflow) */}
      <div
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden">
          <div
            className="px-5 py-5 space-y-4 border-t border-white/10"
            style={{
              background: 'rgba(14, 14, 13, 0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => {
                      handleNavClick(link.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F8F5EE]'
                        : 'text-[rgba(248,245,238,0.82)] hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <a
              href={LIVE_TRIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => {
                setMobileOpen(false);
                trackWhatsAppClick();
              }}
              className="btn-champagne-gold block w-full text-center rounded-full text-sm py-3"
            >
              Book Your Trial
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
