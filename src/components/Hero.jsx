import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Sparkles } from 'lucide-react';
import { LIVE_TRIAL_WHATSAPP_URL, trackWhatsAppClick } from '../data/siteData';

export default function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      id="top"
      className="hero-viewport relative flex items-center overflow-hidden bg-[#11100E]"
    >
      {/* High-res Poster Fallback Always Ready Beneath Video */}
      <img
        src="/hero-poster.webp"
        alt="Live online dance classes at House of Kalakriti"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Autoplaying, Muted, Looping Background Video (fades in once playable) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.webp"
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src="/hero-dance.mp4" type="video/mp4" />
      </video>

      {/* Multi-Stop Eased Left-to-Right Scrim (Seamless Dissolve into #11100E) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(17,16,14,0.97) 0%, rgba(17,16,14,0.92) 22%, rgba(17,16,14,0.82) 38%, rgba(17,16,14,0.62) 54%, rgba(17,16,14,0.40) 72%, rgba(17,16,14,0.24) 88%, rgba(17,16,14,0.16) 100%)',
        }}
      />
      {/* Multi-Stop Eased Top & Bottom Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(17,16,14,0.48) 0%, rgba(17,16,14,0.18) 18%, rgba(17,16,14,0) 38%, rgba(17,16,14,0) 64%, rgba(17,16,14,0.28) 78%, rgba(17,16,14,0.68) 90%, rgba(17,16,14,1) 100%)',
        }}
      />

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
        <div className="max-w-2xl text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/45 bg-[#C59B27]/12 px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#E3BE52]">
              LIVE ONLINE DANCE CLASSES &bull; PERSONAL ATTENTION
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08] text-[#FAF8F5]">
            Learn Dance Live Online From Home
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#DDD6CC] max-w-xl">
            Live online dance classes with personal attention at your own pace for kids, beginners, women, and all age groups.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href={LIVE_TRIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="btn-champagne-gold inline-flex items-center justify-center gap-2 rounded-full text-sm sm:text-base px-6 sm:px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Book Your Trial</span>
            </a>

            <a
              href="#styles"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181613]/90 hover:bg-[#211E1A] border border-[#C59B27]/55 hover:border-[#E6C767] text-[#FAF8F5] hover:text-[#F3E5AB] font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 whitespace-nowrap shadow-[0_6px_20px_rgba(17,16,14,0.45)] hover:shadow-[0_8px_22px_rgba(212,175,55,0.18)] transition-[background-color,border-color,color,box-shadow] duration-200"
            >
              <span>Explore Dance Styles</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Clean Trust Strip Below CTA */}
          <p className="mt-7 pt-5 border-t border-white/12 text-xs sm:text-sm font-medium tracking-wide text-[#D6CFC5]">
            Live Interactive Sessions on Zoom / Meet <span className="text-[#C59B27] mx-1.5">&bull;</span> Flexible Evening &amp; Weekend Slots <span className="text-[#C59B27] mx-1.5">&bull;</span> Personal Attention at Your Own Pace
          </p>
        </div>
      </div>
    </section>
  );
}
