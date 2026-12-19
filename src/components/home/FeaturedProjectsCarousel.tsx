"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/siteData";

export function FeaturedProjectsCarousel() {
  const [index, setIndex] = useState(0);
  const project = FEATURED_PROJECTS[index];

  const prev = () =>
    setIndex((i) => (i <= 0 ? FEATURED_PROJECTS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i >= FEATURED_PROJECTS.length - 1 ? 0 : i + 1));

  return (
    <section className="relative bg-[#164329] text-white overflow-hidden">
      <div className="relative min-h-130 sm:min-h-160 flex items-end">
        {/* Background Project Image */}
        <AnimatePresence mode="sync">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.82) 100%)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Clean Bottom Overlay */}
        <div className="relative z-10 max-w-345 w-full mx-auto px-5 sm:px-10 py-10 sm:py-16">
          <AnimatePresence mode="wait">
            <motion.h2
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08] tracking-tight max-w-xl mb-6 sm:mb-8"
            >
              {project.title}
            </motion.h2>
          </AnimatePresence>

          {/* Bottom Action Row: Pill CTA + Circular Arrows */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-white/75 bg-black/25 hover:bg-white hover:text-[#164329] text-white px-6 sm:px-8 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] transition-colors backdrop-blur-xs"
            >
              VIEW PROJECT
            </Link>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous Project"
                className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border border-white/70 bg-black/20 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next Project"
                className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white hover:bg-[#6A9454] text-[#6A9454] hover:text-white flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
