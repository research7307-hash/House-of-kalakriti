import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Sparkles } from 'lucide-react';
import { LIVE_TRIAL_WHATSAPP_URL, trackWhatsAppClick } from '../data/siteData';

export default function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4.5rem)] flex items-center overflow-hidden bg-[#121212]"
    >
      {/* High-res Poster Fallback Always Ready Beneath Video */}
      <img
        src="/hero-poster.jpg"
        alt="House of Kalakriti live online dance training"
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
        poster="/hero-poster.jpg"
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src="/hero-dance.mp4" type="video/mp4" />
      </video>

      {/* Strong Left-to-Right Dark Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(18,18,18,0.96) 0%, rgba(18,18,18,0.85) 45%, rgba(18,18,18,0.38) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/40" />

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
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

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={LIVE_TRIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="btn-champagne-gold inline-flex items-center justify-center gap-2 rounded-full text-sm sm:text-base px-7 py-3.5 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Book Your Trial</span>
            </a>

            <a
              href="#styles"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1C1C]/85 hover:bg-[#C59B27] border border-[#C59B27]/65 hover:border-[#C59B27] text-[#FAF8F5] hover:text-[#121212] font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-200 shadow-lg"
            >
              <span>Explore Dance Styles</span>
              <ArrowDownRight className="w-4 h-4" />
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
