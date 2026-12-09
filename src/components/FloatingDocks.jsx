import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT, reportContactConversion } from '../data/siteData';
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
          onClick={() => reportContactConversion()}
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
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => reportContactConversion()}
          title="Chat on WhatsApp"
          aria-label="Message on WhatsApp"
          className="group relative h-11 w-11 rounded-full bg-[#25D366] text-[#121212] hover:bg-[#2be06f] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap rounded-md bg-[#1A1A1A] border border-white/15 px-2.5 py-1 text-xs text-[#FAF8F5] shadow-md">
            WhatsApp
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

      {/* Mobile Bottom Dock: Call -> WhatsApp -> YouTube */}
      <nav
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#181818]/95 backdrop-blur-md border border-white/15 shadow-2xl px-2 py-2 flex items-center justify-around"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={CONTACT.phoneHref}
          onClick={() => reportContactConversion()}
          className="flex flex-col items-center gap-1 px-3 py-1 text-[#3B82F6]"
          aria-label="Call"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] font-medium text-[#FAF8F5]">Call</span>
        </a>

        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => reportContactConversion()}
          className="flex flex-col items-center gap-1 px-3 py-1 text-[#25D366]"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px] font-medium text-[#FAF8F5]">WhatsApp</span>
        </a>

        <a
          href={CONTACT.youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 px-3 py-1"
          aria-label="YouTube"
        >
          <YoutubeIcon className="w-5 h-5" />
          <span className="text-[10px] font-medium text-[#E6DFD5]">YouTube</span>
        </a>
      </nav>
    </>
  );
}
