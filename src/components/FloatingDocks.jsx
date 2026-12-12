import { MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT,
  LIVE_TRIAL_WHATSAPP_URL,
  trackCallClick,
  trackWhatsAppClick,
} from '../data/siteData';
import { YoutubeIcon } from './SocialIcons';

export default function FloatingDocks() {
  return (
    <>
      {/* Desktop Right-Edge Unified Floating Dock: Call -> WhatsApp -> YouTube */}
      <div
        className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
        aria-label="Quick Contact & Social Actions"
      >
        <a
          href={CONTACT.phoneHref}
          onClick={() => trackCallClick()}
          title={`Call ${CONTACT.phoneDisplay}`}
          aria-label={`Call ${CONTACT.phoneDisplay}`}
          className="group relative h-11 w-11 rounded-full bg-[#2563EB] text-white hover:bg-[#3B82F6] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
        >
          <Phone className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#1A1A1A] border border-white/15 px-2.5 py-1 text-xs text-[#FAF8F5] shadow-md">
            Call {CONTACT.phoneDisplay}
          </span>
        </a>

        <a
          href={LIVE_TRIAL_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick()}
          title="Book Your Trial on WhatsApp"
          aria-label="Book Your Trial on WhatsApp"
          className="group relative h-11 w-11 rounded-full bg-[#25D366] text-[#121212] hover:bg-[#2be06f] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#1A1A1A] border border-white/15 px-2.5 py-1 text-xs text-[#FAF8F5] shadow-md">
            Book Your Trial
          </span>
        </a>

        <a
          href={CONTACT.youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          title="YouTube — @dancexanshika"
          aria-label="Watch House of Kalakriti on YouTube"
          className="group relative h-11 w-11 rounded-full bg-[#1C1C1C]/95 border border-white/15 hover:border-[#FF0000]/70 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
        >
          <YoutubeIcon className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#1A1A1A] border border-white/15 px-2.5 py-1 text-xs text-[#FAF8F5] shadow-md">
            YouTube
          </span>
        </a>
      </div>

      {/* Mobile Bottom Dock: Call -> Book Your Trial (WhatsApp) -> YouTube */}
      <nav
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-full bg-[#141413]/92 backdrop-blur-md border border-white/15 shadow-2xl px-2 py-2 flex items-center justify-between gap-1.5"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={CONTACT.phoneHref}
          onClick={() => trackCallClick()}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-3.5 py-2 text-xs shadow-sm transition-colors shrink-0"
          aria-label="Call"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={LIVE_TRIAL_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick()}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#0E1A12] font-bold px-3.5 py-2 text-xs shadow-md transition-colors whitespace-nowrap"
          aria-label="Book Your Trial on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Book Your Trial</span>
        </a>

        <a
          href={CONTACT.youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EF4444]/18 hover:bg-[#EF4444]/28 border border-[#EF4444]/45 px-3 py-2 text-xs font-medium text-[#FAF8F5] transition-colors shrink-0"
          aria-label="YouTube"
        >
          <span className="h-4 w-4 rounded-full bg-[#EF4444] flex items-center justify-center shrink-0">
            <YoutubeIcon className="w-2.5 h-2.5" />
          </span>
          <span>YouTube</span>
        </a>
      </nav>
    </>
  );
}
