import { useEffect, useRef, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Home,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CONTACT, PROOF_ITEMS, isVideoProof } from '../data/siteData';

export default function AboutProofs({ onOpenTrial }) {
  const [coachSrc, setCoachSrc] = useState('/proofs/anshika-coach.jpg');
  const [coachUnavailable, setCoachUnavailable] = useState(false);
  const [activeProofIndex, setActiveProofIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const lightboxVideoRef = useRef(null);

  const activeProof = activeProofIndex !== null ? PROOF_ITEMS[activeProofIndex] : null;
  const activeIsVideo = isVideoProof(activeProof);

  const goPrev = () => {
    setIsZoomed(false);
    setIsVideoPlaying(true);
    setActiveProofIndex((prev) => (prev - 1 + PROOF_ITEMS.length) % PROOF_ITEMS.length);
  };

  const goNext = () => {
    setIsZoomed(false);
    setIsVideoPlaying(true);
    setActiveProofIndex((prev) => (prev + 1) % PROOF_ITEMS.length);
  };

  useEffect(() => {
    if (activeProofIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveProofIndex(null);
        setIsZoomed(false);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProofIndex]);

  const togglePlayPause = () => {
    const video = lightboxVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsVideoPlaying(true);
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = lightboxVideoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsVideoMuted(video.muted);
  };

  const replayVideo = () => {
    const video = lightboxVideoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play();
    setIsVideoPlaying(true);
  };

  return (
    <section
      id="about"
      className="bg-[#121212] text-[#FAF8F5] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Two-Column Instructor Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#C59B27]/35 bg-[#1B1B1B] aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-2xl">
              {!coachUnavailable ? (
                <img
                  src={coachSrc}
                  alt="Anshika — Founder & Lead Dance Coach at House of Kalakriti"
                  loading="lazy"
                  decoding="async"
                  onError={() => {
                    if (coachSrc !== '/instructor.jpg') {
                      setCoachSrc('/instructor.jpg');
                    } else {
                      setCoachUnavailable(true);
                    }
                  }}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#181818] text-center p-8">
                  <span className="h-20 w-20 rounded-full border border-[#C59B27]/50 flex items-center justify-center font-serif text-3xl text-[#C59B27]">
                    A
                  </span>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#A9A299]">
                    House of Kalakriti
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-transparent p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
                  Founder &amp; Lead Coach
                </span>
                <p className="font-serif text-2xl font-semibold text-[#FAF8F5] mt-0.5">
                  {CONTACT.instructorName}
                </p>
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
              MEET YOUR COACH
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F5] mt-2 leading-tight">
              5+ Years of Real Stage &amp; Personal Dance Coaching.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#D6CFC5] leading-relaxed">
              Hi, I&rsquo;m Anshika&mdash;founder of House of Kalakriti. Over the past 5+ years, I have trained beginners, kids, and adults across 10 dance and movement styles through personal home tutoring in Greater Noida, live online coaching, and custom wedding sangeet choreography.
            </p>
            <p className="mt-4 text-base text-[#BEB7AD] leading-relaxed">
              Beyond private sessions, I have led official dance workshops at NTPC Singrauli (2024) and NTPC Faridabad (2026)&mdash;including choreographing, rehearsing, and managing a complete 60-student stage event from start to finish. Whether you are preparing a family sangeet routine or learning your very first steps at home, every class is broken down patiently so you feel confident on the floor.
            </p>

            {/* Trust Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#1A1A1A] border border-white/10 p-4">
                <Award className="w-5 h-5 text-[#C59B27] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  NTPC Workshops (2024 &amp; 2026)
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  Singrauli &amp; Faridabad &bull; Led 60-kid stage event
                </p>
              </div>
              <div className="rounded-xl bg-[#1A1A1A] border border-white/10 p-4">
                <Home className="w-5 h-5 text-[#B85D3B] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  Personal Home &amp; Online Coaching
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  Personal tutoring in Greater Noida &amp; live online
                </p>
              </div>
              <div className="rounded-xl bg-[#1A1A1A] border border-white/10 p-4">
                <Sparkles className="w-5 h-5 text-[#C59B27] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  Wedding Sangeet Specialist
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  5+ years custom solo, couple &amp; family routines
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenTrial()}
                className="inline-flex items-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#D4AB37] text-[#121212] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book a Free Trial with Anshika</span>
              </button>
            </div>
          </div>
        </div>

        {/* Real Certificates, Awards & Performance Proofs Gallery */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                Verified Credentials &amp; Live Clips
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FAF8F5] mt-1.5">
                Certificates, Awards &amp; Performance Proofs
              </h3>
            </div>
            <p className="text-sm text-[#A9A299]">
              Click any photo to zoom or clip to watch with sound.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {PROOF_ITEMS.map((proof, index) => {
              const isVideo = isVideoProof(proof);

              return (
                <button
                  key={proof.id}
                  type="button"
                  onClick={() => {
                    setIsZoomed(false);
                    setIsVideoPlaying(true);
                    setIsVideoMuted(false);
                    setActiveProofIndex(index);
                  }}
                  className="group text-left w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] rounded-2xl overflow-hidden bg-[#191919] border border-white/12 hover:border-[#C59B27]/65 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer flex flex-col"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0E0E0E]">
                    {isVideo ? (
                      <>
                        <video
                          src={proof.src}
                          muted
                          loop
                          autoPlay
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#121212]/88 border border-[#C59B27]/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E3BE52] shadow-md">
                          <Play className="w-3 h-3 fill-[#E3BE52]" />
                          <span>VIDEO PROOF</span>
                        </span>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <span className="h-11 w-11 rounded-full bg-[#121212]/80 border border-[#C59B27]/65 text-[#E3BE52] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-lg">
                            <Play className="w-5 h-5 fill-[#E3BE52] ml-0.5" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <img
                          src={proof.src}
                          alt={proof.title}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover ${
                            proof.imageClass || 'object-center'
                          } group-hover:scale-105 transition-transform duration-500`}
                        />
                        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-[#121212]/90 border border-[#C59B27]/50 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F5]">
                            <ZoomIn className="w-3.5 h-3.5 text-[#C59B27]" />
                            <span>Inspect</span>
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
                      {proof.tag}
                    </span>
                    <h4 className="text-sm font-semibold text-[#FAF8F5] mt-1 leading-snug">
                      {proof.title}
                    </h4>
                    <p className="text-xs text-[#A9A299] mt-1.5 leading-relaxed">
                      {proof.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox / Inspect Modal (Supports Both Zoomable Images & Interactive Videos) */}
      {activeProof && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeProof.title}
          onClick={() => {
            setActiveProofIndex(null);
            setIsZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#191919] border border-white/15 overflow-hidden shadow-2xl animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Action Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#141414] border-b border-white/10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
                {activeProof.tag} &bull; {activeProofIndex + 1} / {PROOF_ITEMS.length}
              </span>

              <div className="flex items-center gap-2">
                {!activeIsVideo && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {isZoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5" />
                        <span>Reset Zoom</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom In</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActiveProofIndex(null);
                    setIsZoomed(false);
                  }}
                  aria-label="Close lightbox"
                  className="h-8 w-8 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Media Viewport */}
            <div
              className={`relative bg-[#0B0B0B] flex h-[58vh] sm:h-[66vh] overflow-auto ${
                isZoomed && !activeIsVideo
                  ? 'items-start justify-start p-4'
                  : 'items-center justify-center'
              }`}
            >
              {activeIsVideo ? (
                <video
                  key={activeProof.src}
                  ref={lightboxVideoRef}
                  src={activeProof.src}
                  controls
                  autoPlay
                  playsInline
                  muted={isVideoMuted}
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                  onEnded={() => setIsVideoPlaying(false)}
                  className="max-h-full max-w-full w-auto object-contain"
                />
              ) : (
                <img
                  src={activeProof.src}
                  alt={activeProof.title}
                  decoding="async"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  title={isZoomed ? 'Click to reset zoom' : 'Click to zoom in'}
                  className={`select-none transition-all duration-200 ${
                    isZoomed
                      ? 'w-[170%] max-w-none h-auto cursor-zoom-out'
                      : 'max-h-full max-w-full w-auto object-contain cursor-zoom-in'
                  }`}
                />
              )}

              {/* Side Prev / Next Overlay Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous proof"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#121212]/80 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next proof"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#121212]/80 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Video Controls (when viewing a video proof) */}
            {activeIsVideo && (
              <div className="px-4 sm:px-6 py-2.5 bg-[#151515] border-t border-white/10 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  {isVideoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  {isVideoMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Unmute Sound</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Mute Sound</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={replayVideo}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#121212] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
              </div>
            )}

            {/* Caption & Previous / Next Footer Controls */}
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF8F5]">
                  {activeProof.title}
                </h4>
                <p className="text-sm text-[#BDB5AA] mt-0.5">{activeProof.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-[#C59B27] px-4 py-2 text-xs font-semibold text-[#FAF8F5] hover:text-[#C59B27] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-[#C59B27] px-4 py-2 text-xs font-semibold text-[#FAF8F5] hover:text-[#C59B27] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
