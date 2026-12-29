"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/catalog";
import { OrnamentDivider } from "./OrnamentDivider";

const AUTOPLAY_MS = 4600;

export function TestimonialsSlider() {
  const count = TESTIMONIALS.length;
  const extended = [
    ...TESTIMONIALS.slice(count - 3),
    ...TESTIMONIALS,
    ...TESTIMONIALS.slice(0, 3),
  ];

  const [current, setCurrent] = useState(3);
  const [isAnimating, setIsAnimating] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const [progressKey, setProgressKey] = useState(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const goNext = useCallback(() => {
    setIsAnimating(true);
    setCurrent((prev) => prev + 1);
    setProgressKey((k) => k + 1);
  }, []);

  const goPrev = useCallback(() => {
    setIsAnimating(true);
    setCurrent((prev) => prev - 1);
    setProgressKey((k) => k + 1);
  }, []);

  const goToReal = (idx: number) => {
    setIsAnimating(true);
    setCurrent(3 + idx);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [goNext, paused]);

  const handleTransitionEnd = () => {
    if (current >= count + 3) {
      setIsAnimating(false);
      setCurrent(current - count);
    } else if (current < 3) {
      setIsAnimating(false);
      setCurrent(current + count);
    }
  };

  useEffect(() => {
    if (!isAnimating) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsAnimating(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isAnimating]);

  const activeRealIndex = ((current - 3) % count + count) % count;
  const slideWidthPct = 100 / visibleCount;
  const translatePct = current * slideWidthPct;

  return (
    <section
      className="w-full bg-[#fcf4f5] py-20 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#b86b77] font-medium mb-2">
            Love Notes
          </p>
          <h2 className="font-serif text-[32px] md:text-[38px] font-normal text-[#1e1617]">
            Words from Our Patrons
          </h2>
          <OrnamentDivider />
        </div>

        {/* Relative Slider Container */}
        <div className="relative group/testimonials">
          <div className="overflow-hidden -mx-3 md:-mx-4 py-2">
            <div
              onTransitionEnd={handleTransitionEnd}
              className="flex will-change-transform"
              style={{
                transform: `translate3d(-${translatePct}%, 0, 0)`,
                transition: isAnimating
                  ? "transform 950ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
              }}
            >
              {extended.map((t, i) => (
                <div
                  key={`${t.id}-${i}`}
                  className="shrink-0 px-3 md:px-4"
                  style={{ width: `${slideWidthPct}%` }}
                >
                  <blockquote className="relative bg-white p-9 border border-[#efdcdc] shadow-[0_8px_28px_rgba(184,107,119,0.07)] flex flex-col justify-between h-full min-h-[250px]">
                    {/* Delicate gold corner flourishes */}
                    <span className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-[#c99738]" aria-hidden="true" />
                    <span className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-[#c99738]" aria-hidden="true" />
                    <span className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-[#c99738]" aria-hidden="true" />
                    <span className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-[#c99738]" aria-hidden="true" />

                    <div>
                      <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-[#c99738] text-[#c99738]"
                            strokeWidth={1}
                          />
                        ))}
                      </div>
                      <p className="font-serif text-[18px] italic text-[#3a2a2e] leading-relaxed mb-6">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="text-[11px] uppercase tracking-[0.16em] text-[#8a7579]">
                      <span className="text-[#b86b77] font-medium">{t.author}</span> — {t.city}
                    </div>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>

          {/* Left / Right Subtle Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#e7c980]/60 text-[#24171a] hover:bg-[#c99738] hover:text-white shadow-md items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#e7c980]/60 text-[#24171a] hover:bg-[#c99738] hover:text-white shadow-md items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Dynamic Island–style Pill Dots */}
        <div className="flex justify-center mt-9">
          <div className="inline-flex items-center gap-2 bg-[#24171a]/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#e7c980]/30 shadow-[0_6px_20px_rgba(36,23,26,0.16)]">
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === activeRealIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goToReal(i)}
                  aria-label={`View review by ${t.author}`}
                  className={`relative h-[6px] rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    isActive
                      ? "w-8 bg-white/25"
                      : "w-[6px] bg-white/45 hover:bg-white/80"
                  }`}
                >
                  {isActive && (
                    <span
                      key={progressKey}
                      className={`block h-full w-full rounded-full bg-gradient-to-r from-[#f4b6c2] to-[#e7c980] ${
                        paused ? "" : "animate-slide-progress"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
