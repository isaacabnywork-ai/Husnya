"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/catalog";

const AUTOPLAY_MS = 4600;

export function HeroCarousel() {
  const count = HERO_SLIDES.length;
  // Clone 3 slides at the end and 3 at the start for a truly seamless infinite loop
  const extendedSlides = [
    ...HERO_SLIDES.slice(count - 3),
    ...HERO_SLIDES,
    ...HERO_SLIDES.slice(0, 3),
  ];

  // Start at index 3 (the real slide 0)
  const [current, setCurrent] = useState(3);
  const [isAnimating, setIsAnimating] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const [progressKey, setProgressKey] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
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

  const goToReal = (realIdx: number) => {
    setIsAnimating(true);
    setCurrent(3 + realIdx);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [goNext, paused]);

  // Invisible instant jump when reaching cloned edges
  const handleTransitionEnd = () => {
    if (current >= count + 3) {
      setIsAnimating(false);
      setCurrent(current - count);
    } else if (current < 3) {
      setIsAnimating(false);
      setCurrent(current + count);
    }
  };

  // Re-enable animation on the very next frame after seamless jump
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
      aria-label="Featured Collections Seamless Carousel"
      className="relative w-full overflow-hidden bg-[#24171a] group/carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Seamless Infinite Horizontal Track */}
      <div
        ref={trackRef}
        onTransitionEnd={handleTransitionEnd}
        className="flex will-change-transform"
        style={{
          transform: `translate3d(-${translatePct}%, 0, 0)`,
          transition: isAnimating
            ? "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
        }}
      >
        {extendedSlides.map((slide, idx) => (
          <div
            key={`${slide.id}-${idx}`}
            className="shrink-0 relative overflow-hidden h-[540px] lg:h-[640px] border-r border-[#e7c980]/20"
            style={{ width: `${slideWidthPct}%` }}
          >
            <Link href={slide.ctaHref} className="group block w-full h-full relative">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx >= 3 && idx <= 5}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectPosition: slide.imagePosition || "center 18%" }}
                className="object-cover animate-ken-burns transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Soft vignette for depth & luxury contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#24171a]/65 via-transparent to-[#24171a]/10 transition-opacity duration-500" />

              {/* Delicate gold inset frame on hover */}
              <div className="absolute inset-3 border border-[#e7c980]/0 group-hover:border-[#e7c980]/45 transition-all duration-500 pointer-events-none" />

              {/* Elegant Blush-Plum Caption Bar (lifted above pill on mobile only) */}
              <div className="absolute inset-x-5 bottom-16 md:bottom-5 bg-[#24171a]/70 backdrop-blur-[3px] border border-[#e7c980]/30 py-3.5 md:py-4 px-5 text-center text-white translate-y-1 opacity-95 md:opacity-0 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#e7c980] mb-1">
                  {slide.eyebrow}
                </p>
                <h2 className="font-serif text-[23px] font-normal tracking-[0.02em] leading-snug text-[#fff8f8]">
                  {slide.title}
                </h2>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Subtle Hover Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#24171a]/55 hover:bg-[#c99738] border border-[#e7c980]/40 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#24171a]/55 hover:bg-[#c99738] border border-[#e7c980]/40 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
      </button>

      {/* Dynamic Island–style Pill Progress Dots */}
      <div className="absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#24171a]/75 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#e7c980]/30 shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-500">
        {HERO_SLIDES.map((s, i) => {
          const isActive = i === activeRealIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goToReal(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`relative h-[6px] rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                isActive
                  ? "w-9 bg-white/25"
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
    </section>
  );
}
