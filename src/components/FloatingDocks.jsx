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
          className="btn-call-blue group relative h-11 w-11 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105"
        >
          <Phone className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#181613] border border-white/15 px-2.5 py-1 text-xs font-medium text-[#FAF8F5] shadow-[0_8px_20px_rgba(17,16,14,0.65)]">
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
          className="btn-whatsapp-green group relative h-11 w-11 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#181613] border border-white/15 px-2.5 py-1 text-xs font-medium text-[#FAF8F5] shadow-[0_8px_20px_rgba(17,16,14,0.65)]">
            Book Your Trial
          </span>
        </a>

        <a
          href={CONTACT.youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          title="YouTube — @dancexanshika"
          aria-label="Watch House of Kalakriti on YouTube"
          className="group relative h-11 w-11 rounded-full bg-[#181613]/95 hover:bg-[#211E1A] border border-white/15 hover:border-[#FF0000]/70 flex items-center justify-center shadow-[0_6px_18px_rgba(17,16,14,0.55)] transition-transform duration-200 hover:scale-105"
        >
          <YoutubeIcon className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#181613] border border-white/15 px-2.5 py-1 text-xs font-medium text-[#FAF8F5] shadow-[0_8px_20px_rgba(17,16,14,0.65)]">
            YouTube
          </span>
        </a>
      </div>

      {/* Mobile Bottom Dock: Call -> Book Your Trial (WhatsApp) -> YouTube */}
      <nav
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-full bg-[#181613]/94 backdrop-blur-md border border-white/15 shadow-[0_12px_32px_rgba(17,16,14,0.75)] px-2 py-2 flex items-center justify-between gap-1.5"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={CONTACT.phoneHref}
          onClick={() => trackCallClick()}
          className="btn-call-blue inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] shrink-0"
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
          className="btn-whatsapp-green flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] font-bold"
          aria-label="Book Your Trial on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Book Your Trial</span>
        </a>

        <a
          href={CONTACT.youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EF4444]/18 hover:bg-[#EF4444]/28 border border-[#EF4444]/45 px-2.5 py-2 text-[11.5px] font-medium text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0"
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
