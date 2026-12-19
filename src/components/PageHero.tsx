import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  bgImage?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  bgImage = "/images/Slide-1.jpeg",
}: PageHeroProps) {
  return (
    <section className="relative min-h-107.5 sm:min-h-125 pt-36 pb-16 sm:pb-20 bg-[#164329] text-white overflow-hidden flex items-end">
      <Image
        src={bgImage}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(22,67,41,0.72) 0%, rgba(22,67,41,0.88) 70%, rgba(22,67,41,0.96) 100%)",
        }}
      />

      {/* .flowout-hero-content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-2 text-xs text-white/65 mb-5">
          <Link href="/" className="hover:text-[#A4C68E] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#A4C68E] font-semibold uppercase tracking-wider">
            {eyebrow}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] max-w-172.5 leading-[1.14] text-[#f9f9f9]">
            {title}
          </h1>

          <div className="lg:max-w-100 lg:ml-10">
            <p className="text-white/85 text-base leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
