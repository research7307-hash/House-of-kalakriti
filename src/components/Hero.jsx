import { useState } from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';

export default function Hero({ onOpenTrial }) {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4.5rem)] flex items-center overflow-hidden bg-[#121212]"
    >
      {/* High-res Poster Fallback Always Ready Beneath Video */}
      <img
        src="/hero-poster.jpg"
        alt="House of Kalakriti dance training"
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
              PERSONAL HOME COACHING IN GREATER NOIDA &amp; LIVE ONLINE
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-[#FAF8F5]">
            Private Home &amp; Online Dance Classes in Greater Noida
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#DDD6CC] max-w-xl">
            5 years of personalized dance training tailored to your pace, rhythm, and goals—available via private home visits in Greater Noida and live online sessions worldwide.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="inline-flex items-center justify-center rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-200 shadow-lg cursor-pointer"
            >
              Book a Free Trial
            </button>

            <a
              href="#styles"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1C1C]/85 hover:bg-[#C59B27] border border-[#C59B27]/65 hover:border-[#C59B27] text-[#FAF8F5] hover:text-[#121212] font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-200 shadow-lg"
            >
              <span>Explore Dance Styles</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
