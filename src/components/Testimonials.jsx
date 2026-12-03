import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const scrollToIndex = (targetIndex) => {
    const wrapped = (targetIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActiveIndex(wrapped);

    const track = trackRef.current;
    if (!track) return;
    const targetCard = track.children[wrapped];
    if (targetCard) {
      track.scrollTo({
        left: targetCard.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft } = track;
    let closestIndex = 0;
    let minDistance = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const distance = Math.abs(child.offsetLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  return (
    <section id="reviews" className="bg-[#FAF8F5] text-[#1A1A1A] py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
              Student Stories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A1A1A] mt-2">
              Trusted Across Greater Noida &amp; Online
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4E4841]">
              Real progress from private home-visit learners, wedding couples, and online students.
            </p>
          </div>

          {/* Mobile Carousel Controls */}
          <div className="flex md:hidden items-center gap-2 self-start">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous testimonial"
              className="h-10 w-10 rounded-full border border-[#1A1A1A]/20 hover:border-[#C59B27] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next testimonial"
              className="h-10 w-10 rounded-full border border-[#1A1A1A]/20 hover:border-[#C59B27] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Card Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>

        {/* Mobile Native Touch-Scrollable Carousel */}
        <div className="md:hidden">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="w-[88%] shrink-0 snap-center flex">
                <TestimonialCard item={item} className="w-full" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-5">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`View review by ${item.name}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-6 bg-[#C59B27]' : 'w-2 bg-[#1A1A1A]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item, className = '' }) {
  return (
    <article
      className={`rounded-2xl bg-[#F3EFEA] border border-[#1A1A1A]/8 p-7 sm:p-8 flex flex-col justify-between shadow-sm ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-1 text-[#C59B27]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C59B27]" />
            ))}
          </div>
          <Quote className="w-6 h-6 text-[#B85D3B]/45" />
        </div>

        <p className="text-[15px] sm:text-base leading-relaxed text-[#2A2622]">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#1A1A1A]/10">
        <p className="font-serif text-xl font-semibold text-[#1A1A1A]">{item.name}</p>
        <p className="text-xs font-medium text-[#6C635A] mt-0.5">{item.location}</p>
        <span className="inline-block mt-2.5 rounded-full bg-[#EAE0D5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7B3920]">
          {item.format} &bull; {item.style}
        </span>
      </div>
    </article>
  );
}
