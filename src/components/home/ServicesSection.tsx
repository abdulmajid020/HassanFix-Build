"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export function ServicesSection() {
  const [index, setIndex] = useState(0);
  const maxIndex = SERVICES.length - 1;

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section id="btm-hero" className="relative bg-white pt-16 sm:pt-20 overflow-hidden">
      {/* Top Heading Block (.container-small > .heading-wrap) */}
      <div className="relative z-10 w-full max-w-265 mx-auto px-5 sm:px-8">
        <Reveal className="max-w-172.5 mb-12 sm:mb-16">
          <div className="text-sm font-normal uppercase tracking-[2px] text-[#164329] mb-4">
            Our SERVICES
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#164329] leading-[1.15] tracking-tight mb-3">
            Comprehensive Construction Solutions Under One Roof
          </h2>
          <p className="text-[#4E6155] text-sm sm:text-base leading-relaxed">
            Design, surveying, engineering, construction, and finishing—coordinated from start to handover.
          </p>
        </Reveal>
      </div>

      {/* Horizontal Peek Slider + Split Green Banner */}
      <div className="relative pb-20 sm:pb-24">
        {/* Signature .green-banner behind the lower half of cards */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-90 sm:h-100 bg-[#6A9454] z-0"
        />

        <div className="relative z-10 w-full max-w-265 mx-auto px-5 sm:px-8">
          {/* Overflow-visible peek track */}
          <div className="overflow-visible">
            <motion.div
              animate={{ x: `calc(-${index} * (min(420px, 82vw) + 40px))` }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="flex gap-10"
            >
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group shrink-0 w-[82vw] max-w-105 block"
                >
                  {/* Service Photo */}
                  <div className="relative h-60 sm:h-75 w-full overflow-hidden mb-7 bg-[#164329] shadow-md">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 82vw, 420px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Text over Green Banner */}
                  <div className="space-y-3 pr-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[#FAFBF8] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-white/90 leading-6.5 line-clamp-3">
                      {service.description}
                    </p>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>

          {/* Bottom Controls matching .left-arrow / .right-arrow */}
          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous Service"
                className="w-13 h-13 border border-[#FAFBF8] text-[#FAFBF8] hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next Service"
                className="w-13 h-13 bg-[#FAFBF8] text-[#6A9454] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
