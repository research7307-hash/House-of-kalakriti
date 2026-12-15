import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Home,
  Maximize2,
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
import { CONTACT, LIVE_TRIAL_WHATSAPP_URL, PROOF_ITEMS, isVideoProof, trackWhatsAppClick } from '../data/siteData';

export default function AboutProofs() {
  const [coachSrc, setCoachSrc] = useState('/proofs/anshika-coach.webp');
  const [coachUnavailable, setCoachUnavailable] = useState(false);
  const [activeProofIndex, setActiveProofIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const lightboxVideoRef = useRef(null);

  // Split proofs into Photos (Card 1) and Videos (Card 2) while keeping full index for lightbox
  const photoProofs = useMemo(
    () =>
      PROOF_ITEMS.map((item, idx) => ({ ...item, originalIndex: idx })).filter(
        (item) => !isVideoProof(item)
      ),
    []
  );
  const videoProofs = useMemo(
    () =>
      PROOF_ITEMS.map((item, idx) => ({ ...item, originalIndex: idx })).filter((item) =>
        isVideoProof(item)
      ),
    []
  );

  // Card 1: Photo slideshow state
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPhotoPaused, setIsPhotoPaused] = useState(false);
  const photoTouchStartX = useRef(null);

  // Card 2: Video carousel state
  const [videoIndex, setVideoIndex] = useState(0);
  const [inlinePlayingIndex, setInlinePlayingIndex] = useState(null);
  const [isVideoCardHovered, setIsVideoCardHovered] = useState(false);
  const cardVideoRefs = useRef([]);
  const videoTouchStartX = useRef(null);

  const activePhoto = photoProofs[photoIndex] || null;
  const activeVideo = videoProofs[videoIndex] || null;

  const activeProof = activeProofIndex !== null ? PROOF_ITEMS[activeProofIndex] : null;
  const activeIsVideo = isVideoProof(activeProof);

  const nextPhoto = useCallback(() => {
    if (!photoProofs.length) return;
    setPhotoIndex((prev) => (prev + 1) % photoProofs.length);
  }, [photoProofs.length]);

  const prevPhoto = useCallback(() => {
    if (!photoProofs.length) return;
    setPhotoIndex((prev) => (prev - 1 + photoProofs.length) % photoProofs.length);
  }, [photoProofs.length]);

  const pauseAllInlineVideos = useCallback(() => {
    cardVideoRefs.current.forEach((vid) => {
      if (vid && !vid.paused) {
        vid.pause();
      }
    });
    setInlinePlayingIndex(null);
  }, []);

  const nextVideo = useCallback(() => {
    if (!videoProofs.length) return;
    pauseAllInlineVideos();
    setVideoIndex((prev) => (prev + 1) % videoProofs.length);
  }, [videoProofs.length, pauseAllInlineVideos]);

  const prevVideo = useCallback(() => {
    if (!videoProofs.length) return;
    pauseAllInlineVideos();
    setVideoIndex((prev) => (prev - 1 + videoProofs.length) % videoProofs.length);
  }, [videoProofs.length, pauseAllInlineVideos]);

  // Card 1 auto-glide every 4s (pauses on hover, touch, or open lightbox/zoom)
  useEffect(() => {
    if (photoProofs.length <= 1 || isPhotoPaused || activeProofIndex !== null) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % photoProofs.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [photoProofs.length, isPhotoPaused, activeProofIndex]);

  const handlePlayInlineVideo = (idx) => {
    cardVideoRefs.current.forEach((vid, i) => {
      if (vid && i !== idx && !vid.paused) {
        vid.pause();
      }
    });
    const target = cardVideoRefs.current[idx];
    if (!target) return;
    target.muted = false;
    target.play().catch(() => {
      // Fallback if browser policy blocks unmuted play without direct gesture
    });
    setInlinePlayingIndex(idx);
  };

  const openLightbox = (originalIndex) => {
    pauseAllInlineVideos();
    setIsZoomed(false);
    setIsVideoPlaying(true);
    setIsVideoMuted(false);
    setActiveProofIndex(originalIndex);
  };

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
      className="bg-[#11100E] text-[#FAF8F5] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Two-Column Instructor Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#C59B27]/35 bg-[#181613] aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-[0_24px_56px_rgba(17,16,14,0.75)]">
              {!coachUnavailable ? (
                <img
                  src={coachSrc}
                  alt="Anshika — Founder & Live Online Dance Coach at House of Kalakriti"
                  loading="lazy"
                  decoding="async"
                  onError={() => {
                    if (coachSrc !== '/instructor.webp') {
                      setCoachSrc('/instructor.webp');
                    } else {
                      setCoachUnavailable(true);
                    }
                  }}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#181613] text-center p-8">
                  <span className="h-20 w-20 rounded-full border border-[#C59B27]/50 flex items-center justify-center font-serif text-3xl text-[#C59B27]">
                    A
                  </span>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#A9A299]">
                    House of Kalakriti
                  </p>
                </div>
              )}
              <div
                className="absolute inset-x-0 bottom-0 p-6 pt-16"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(17,16,14,0) 0%, rgba(17,16,14,0.22) 26%, rgba(17,16,14,0.56) 52%, rgba(17,16,14,0.82) 76%, rgba(17,16,14,0.96) 100%)',
                }}
              >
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
              Hi, I&rsquo;m Anshika&mdash;founder of House of Kalakriti. Over the past 5+ years, I have trained kids, beginners, women, and learners of all age groups across 9 dance and movement styles through live interactive online classes from home.
            </p>
            <p className="mt-4 text-base text-[#BEB7AD] leading-relaxed">
              Beyond online coaching, I have led official dance workshops at NTPC Singrauli (2024) and NTPC Faridabad (2026)&mdash;including choreographing, rehearsing, and managing a complete 60-student stage event from start to finish. Whether you are learning your very first steps or building confidence, every live session is broken down patiently at your own pace.
            </p>

            {/* Trust Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#181613] hover:bg-[#211E1A] border border-white/10 p-4 transition-colors">
                <Award className="w-5 h-5 text-[#C59B27] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  NTPC Workshops (2024 &amp; 2026)
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  Singrauli &amp; Faridabad &bull; Led 60-kid stage event
                </p>
              </div>
              <div className="rounded-xl bg-[#181613] hover:bg-[#211E1A] border border-white/10 p-4 transition-colors">
                <Home className="w-5 h-5 text-[#B85D3B] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  Live Online Personal Coaching
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  Interactive Zoom &amp; Meet sessions at your pace
                </p>
              </div>
              <div className="rounded-xl bg-[#181613] hover:bg-[#211E1A] border border-white/10 p-4 transition-colors">
                <Sparkles className="w-5 h-5 text-[#C59B27] mb-2" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  Kids, Beginners &amp; All Ages
                </p>
                <p className="text-xs text-[#A9A299] mt-1">
                  5+ years step-by-step guidance from home
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={LIVE_TRIAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick()}
                className="btn-champagne-gold inline-flex items-center gap-2 rounded-full text-sm px-7 py-3.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book Your Trial</span>
              </a>
            </div>
          </div>
        </div>

        {/* Compact 2-Card Showcase: Certificates & Stage Photos + Live Performance Clips */}
        <div className="mt-16 sm:mt-20 pt-14 sm:pt-16 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                IN THE STUDIO &amp; ON STAGE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FAF8F5] mt-1.5">
                Workshops, Performances &amp; Student Moments
              </h3>
            </div>
            <p className="text-sm text-[#A9A299]">
              A look inside our classes, community workshops, and milestones along the way.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* CARD 1 (Left): Certificates & Stage Photos Auto-Gliding Slideshow */}
            {activePhoto && (
              <div
                className="rounded-2xl bg-[#181613] border border-white/12 overflow-hidden flex flex-col shadow-[0_18px_48px_rgba(17,16,14,0.6)]"
                onMouseEnter={() => setIsPhotoPaused(true)}
                onMouseLeave={() => setIsPhotoPaused(false)}
                onTouchStart={(e) => {
                  setIsPhotoPaused(true);
                  photoTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  const startX = photoTouchStartX.current;
                  const endX = e.changedTouches[0]?.clientX ?? null;
                  photoTouchStartX.current = null;
                  if (startX !== null && endX !== null) {
                    const deltaX = endX - startX;
                    if (Math.abs(deltaX) > 40) {
                      if (deltaX < 0) nextPhoto();
                      else prevPhoto();
                    }
                  }
                  window.setTimeout(() => setIsPhotoPaused(false), 2500);
                }}
              >
                {/* Card Header */}
                <div className="px-4 sm:px-5 py-3 bg-[#11100E]/55 border-b border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E3BE52]">
                    WORKSHOPS &amp; STAGE MOMENTS
                  </span>
                  <span className="text-xs font-medium text-[#A9A299]">
                    {photoIndex + 1} / {photoProofs.length}
                  </span>
                </div>

                {/* Sliding Photo Track (Right-to-Left Smooth Glide) */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#11100E]">
                  <div
                    className="flex h-full transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${photoIndex * 100}%)` }}
                  >
                    {photoProofs.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openLightbox(item.originalIndex)}
                        aria-label={`Zoom ${item.title}`}
                        className="group relative w-full h-full shrink-0 cursor-zoom-in"
                      >
                        <img
                          src={item.src}
                          alt={`${item.title} — House of Kalakriti dance workshop and stage moment`}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover ${
                            item.imageClass || 'object-center'
                          } group-hover:scale-[1.03] transition-transform duration-500`}
                        />
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(17,16,14,0.16) 0%, rgba(17,16,14,0) 28%, rgba(17,16,14,0) 68%, rgba(17,16,14,0.48) 100%)',
                          }}
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#11100E]/88 border border-[#C59B27]/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FAF8F5] shadow-md">
                          <ZoomIn className="w-3 h-3 text-[#E3BE52]" />
                          <span>Zoom</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Left / Right Arrows */}
                  {photoProofs.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevPhoto();
                        }}
                        aria-label="Previous certificate or photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextPhoto();
                        }}
                        aria-label="Next certificate or photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption, Badge & Pagination Dots */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#C59B27]/12 border border-[#C59B27]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E3BE52]">
                      {activePhoto.tag}
                    </span>
                    <h4 className="text-base sm:text-lg font-semibold text-[#FAF8F5] mt-2 leading-snug">
                      {activePhoto.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#A9A299] mt-1 leading-relaxed line-clamp-2">
                      {activePhoto.caption}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/8">
                    <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Photo slides">
                      {photoProofs.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPhotoIndex(idx)}
                          aria-label={`Show photo ${idx + 1}: ${item.title}`}
                          aria-selected={idx === photoIndex}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === photoIndex
                              ? 'w-6 bg-[#C59B27]'
                              : 'w-2 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(activePhoto.originalIndex)}
                      className="text-xs font-semibold text-[#E3BE52] hover:text-[#FAF8F5] transition-colors cursor-pointer shrink-0"
                    >
                      Inspect Full Size
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CARD 2 (Right): Live Workshops & Performance Clips Carousel */}
            {activeVideo && (
              <div
                className="rounded-2xl bg-[#181613] border border-white/12 overflow-hidden flex flex-col shadow-[0_18px_48px_rgba(17,16,14,0.6)]"
                onMouseEnter={() => setIsVideoCardHovered(true)}
                onMouseLeave={() => setIsVideoCardHovered(false)}
                onTouchStart={(e) => {
                  videoTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  const startX = videoTouchStartX.current;
                  const endX = e.changedTouches[0]?.clientX ?? null;
                  videoTouchStartX.current = null;
                  if (startX !== null && endX !== null) {
                    const deltaX = endX - startX;
                    if (Math.abs(deltaX) > 40) {
                      if (deltaX < 0) nextVideo();
                      else prevVideo();
                    }
                  }
                }}
                data-hovered={isVideoCardHovered ? 'true' : 'false'}
              >
                {/* Card Header */}
                <div className="px-4 sm:px-5 py-3 bg-[#11100E]/55 border-b border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E3BE52]">
                    DANCE &amp; CLASS CLIPS
                  </span>
                  <span className="text-xs font-medium text-[#A9A299]">
                    {videoIndex + 1} / {videoProofs.length}
                  </span>
                </div>

                {/* Video Track */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#11100E]">
                  <div
                    className="flex h-full transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${videoIndex * 100}%)` }}
                  >
                    {videoProofs.map((clip, idx) => {
                      const isPlayingThis = inlinePlayingIndex === idx;
                      return (
                        <div key={clip.id} className="relative w-full h-full shrink-0 bg-[#11100E]">
                          <video
                            ref={(el) => {
                              cardVideoRefs.current[idx] = el;
                            }}
                            src={clip.src}
                            controls={isPlayingThis}
                            playsInline
                            preload="metadata"
                            onPlay={() => setInlinePlayingIndex(idx)}
                            onPause={() => {
                              setInlinePlayingIndex((prev) => (prev === idx ? null : prev));
                            }}
                            onEnded={() => {
                              setInlinePlayingIndex((prev) => (prev === idx ? null : prev));
                            }}
                            className="w-full h-full object-cover"
                          />

                          {!isPlayingThis && (
                            <button
                              type="button"
                              onClick={() => handlePlayInlineVideo(idx)}
                              aria-label={`Play ${clip.title} with sound`}
                              className="group absolute inset-0 bg-[#11100E]/30 hover:bg-[#11100E]/45 transition-colors flex items-center justify-center cursor-pointer"
                            >
                              <span className="h-14 w-14 rounded-full bg-[#11100E]/88 border border-[#C59B27]/75 text-[#E3BE52] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                                <Play className="w-6 h-6 fill-[#E3BE52] ml-0.5" />
                              </span>
                            </button>
                          )}

                          <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#11100E]/88 border border-[#C59B27]/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E3BE52] shadow-md">
                            <Play className="w-3 h-3 fill-[#E3BE52]" />
                            <span>STAGE CLIP</span>
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openLightbox(clip.originalIndex);
                            }}
                            aria-label={`Open ${clip.title} in full view`}
                            className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#11100E]/88 hover:bg-[#C59B27] border border-white/20 text-[#FAF8F5] hover:text-[#11100E] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                          >
                            <Maximize2 className="w-3 h-3" />
                            <span>Expand</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Left / Right Arrows */}
                  {videoProofs.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevVideo();
                        }}
                        aria-label="Previous video clip"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextVideo();
                        }}
                        aria-label="Next video clip"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption, Badge & Pagination Dots */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#C59B27]/12 border border-[#C59B27]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E3BE52]">
                      {activeVideo.tag}
                    </span>
                    <h4 className="text-base sm:text-lg font-semibold text-[#FAF8F5] mt-2 leading-snug">
                      {activeVideo.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#A9A299] mt-1 leading-relaxed line-clamp-2">
                      {activeVideo.caption}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/8">
                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Video slides">
                      {videoProofs.map((clip, idx) => (
                        <button
                          key={clip.id}
                          type="button"
                          onClick={() => {
                            pauseAllInlineVideos();
                            setVideoIndex(idx);
                          }}
                          aria-label={`Show clip ${idx + 1}: ${clip.title}`}
                          aria-selected={idx === videoIndex}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === videoIndex
                              ? 'w-6 bg-[#C59B27]'
                              : 'w-2 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(activeVideo.originalIndex)}
                      className="text-xs font-semibold text-[#E3BE52] hover:text-[#FAF8F5] transition-colors cursor-pointer shrink-0"
                    >
                      Watch in Modal
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox / Inspect Modal (Supports Both Zoomable Images & Interactive Videos) */}
      {activeProof && (
        <div
          className="fixed inset-0 z-50 bg-[#11100E]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeProof.title}
          onClick={() => {
            setActiveProofIndex(null);
            setIsZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#181613] border border-white/15 overflow-hidden shadow-[0_24px_64px_rgba(17,16,14,0.8)] animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Action Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#11100E]/65 border-b border-white/10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
                {activeProof.tag} &bull; {activeProofIndex + 1} / {PROOF_ITEMS.length}
              </span>

              <div className="flex items-center gap-2">
                {!activeIsVideo && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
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
                  className="h-8 w-8 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Media Viewport */}
            <div
              className={`relative bg-[#11100E] flex h-[58vh] sm:h-[66vh] overflow-auto ${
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
                  alt={`${activeProof.title} — House of Kalakriti dance workshop and stage moment`}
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
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#11100E]/82 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Video Controls (when viewing a video proof) */}
            {activeIsVideo && (
              <div className="px-4 sm:px-6 py-2.5 bg-[#11100E]/65 border-t border-white/10 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-[#C59B27] text-[#FAF8F5] hover:text-[#11100E] border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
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
