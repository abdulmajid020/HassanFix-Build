"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RECENT_DEVELOPMENTS } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export function RecentDevelopmentsSection() {
  const [index, setIndex] = useState(0);
  const maxIndex = RECENT_DEVELOPMENTS.length - 1;

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section id="developments" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-345 mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#164329] tracking-tight">
            Recent and Ongoing Developments
          </h2>
        </Reveal>

        {/* Mobile Carousel (peek next card + circular arrow) */}
        <div className="relative md:hidden">
          <div className="overflow-visible">
            <motion.div
              animate={{ x: `calc(-${index} * (76vw + 16px))` }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="flex gap-4"
            >
              {RECENT_DEVELOPMENTS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group relative shrink-0 w-[76vw] h-105 overflow-hidden bg-[#164329] block"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="76vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.72) 100%)",
                    }}
                  />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="text-base font-bold leading-snug">{item.title}</h3>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous Development"
              className="w-11 h-11 rounded-full bg-[#164329] hover:bg-[#6A9454] text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next Development"
              className="w-11 h-11 rounded-full bg-[#164329] hover:bg-[#6A9454] text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Clean Portrait Grid */}
        <div className="hidden md:grid grid-cols-3 gap-7">
          {RECENT_DEVELOPMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                href={item.href}
                className="group relative block h-112 bg-[#164329] overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.72) 100%)",
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-lg font-bold leading-snug group-hover:text-[#9FD183] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
