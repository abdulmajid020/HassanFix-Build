"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function TalentAndInnovationSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#164329] text-white overflow-hidden">
      <Image
        src="/images/ahafo-aerial-shot.webp"
        alt="Hassan Fix and Build Construction Site"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(22,67,41,0.92) 0%, rgba(22,67,41,0.75) 55%, rgba(22,67,41,0.55) 100%)",
        }}
      />

      <div className="relative z-10 max-w-345 mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        <Reveal className="max-w-2xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#A4C68E]">
            Design • Construct • Build Better
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.15]">
            Building Your Vision. Creating Lasting Value.
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 bg-[#6A9454] hover:bg-[#577D44] text-white px-7 py-4 rounded-sm text-xs font-bold uppercase tracking-[0.14em] transition-colors shadow-lg"
          >
            <span>Explore Our Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
