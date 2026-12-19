"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/siteData";

const SLIDE_DURATION_MS = 5500;

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setActive((i) => (i <= 0 ? HERO_SLIDES.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i >= HERO_SLIDES.length - 1 ? 0 : i + 1));

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative min-h-190 lg:min-h-screen w-full overflow-hidden bg-[#164329] text-white flex items-center pt-28 pb-16 lg:py-24">
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Kinetic Typography + Solid Bullets */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A4C68E] mb-3">
                  {slide.eyebrow}
                </div>

                <h1 className="text-[40px] sm:text-[54px] lg:text-[64px] leading-[1.06] tracking-[-0.03em] font-bold text-white">
                  {slide.titleLine1}
                  <br />
                  <span className="text-[#A4C68E]">{slide.titleAccent}</span>
                </h1>

                {/* <p className="mt-5 text-[#FAFBF8]/90 text-base sm:text-lg leading-relaxed max-w-lg font-medium">
                  {slide.subtitle}
                </p> */}

                <ul className="mt-6 space-y-2.5">
                  {slide.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-3 text-white text-sm sm:text-base font-semibold"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6A9454] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Deck Controls */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous Slide"
                className="w-11 h-11 rounded-full border border-white/25 hover:border-[#A4C68E] hover:bg-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next Slide"
                className="w-11 h-11 rounded-full bg-[#6A9454] hover:bg-[#557D41] text-white flex items-center justify-center transition-colors shadow-md cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="ml-2 text-xs font-mono font-bold text-[#A4C68E]">
                0{active + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Stacked Photo Deck */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end pr-7 sm:pr-0">
            <div
              onClick={next}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") next();
              }}
              aria-label="Next project photo"
              className="relative w-full max-w-110 sm:max-w-120 h-90 sm:h-115 cursor-pointer select-none"
            >
              {HERO_SLIDES.map((item, idx) => {
                const offset =
                  (idx - active + HERO_SLIDES.length) % HERO_SLIDES.length;
                const isFront = offset === 0;
                const rotateDeg =
                  offset === 0 ? 0 : offset === 1 ? 4 : offset === 2 ? 8 : -3;
                const translateX = offset * 14;
                const translateY = offset * 10;
                const scale = 1 - offset * 0.045;
                const zIndex = HERO_SLIDES.length - offset;

                return (
                  <motion.div
                    key={item.id}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotate: rotateDeg,
                      scale,
                      opacity: offset === 3 ? 0.65 : 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 24,
                    }}
                    style={{ zIndex }}
                    className={`absolute inset-0 rounded-sm overflow-hidden border-2 shadow-2xl ${
                      isFront
                        ? "border-[#A4C68E]/80"
                        : "border-white/20"
                    }`}
                  >
                    <Image
                      src={item.bgImage}
                      alt={`${item.titleLine1} ${item.titleAccent}`}
                      fill
                      sizes="(max-width: 640px) 92vw, 480px"
                      priority={idx === 0}
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(22,67,41,0.75) 100%)",
                      }}
                    />
                    {isFront && (
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white">
                        <span className="bg-[#164329]/90 px-3 py-1.5 rounded-sm border border-[#6A9454]/60">
                          {item.eyebrow}
                        </span>
                        <span className="text-[#A4C68E] hidden sm:inline">
                          Click to flip →
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
