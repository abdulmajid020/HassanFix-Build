import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { EstimateCtaBanner } from "@/components/home/EstimateCtaBanner";
import { CORE_VALUES } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export default function AboutUsPage() {
  return (
    <>
      {/* .our-story-grid */}
      <section className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5 text-[#4E6155] text-base leading-6.75">
            <div className="text-xs font-bold uppercase tracking-[2px] text-[#6A9454]">
              About Us
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#164329] leading-[1.12] tracking-tight">
              About Hassan Fix and Build
            </h1>
            <p className="text-[#164329] font-medium">
              Based in Medie, Accra, we handle design, surveying, construction, and finishing for
              residential and commercial clients.
            </p>
            <p>
              We work with homeowners, families, and businesses who want straightforward,
              dependable building and property development.
            </p>
            <p>
              From initial drawings and land surveying to structure, electrical, plumbing, and
              finishing, one coordinated team manages the work.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative h-90 sm:h-110 overflow-hidden border border-[#DCE4DA] shadow-lg bg-[#164329]">
              <Image
                src="/images/About-Us.webp"
                alt="Hassan Fix and Build"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="relative py-20 sm:py-24 bg-[#6A9454]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-9">
          <Reveal className="p-8 sm:p-12 bg-white border border-[#DCE4DA] space-y-4 shadow-xl">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#6A9454]">
              Our Mission
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#164329]">
              Transforming Ideas Into Lasting Spaces
            </h3>
            <p className="text-[#4E6155] leading-6.75">
              To provide reliable, innovative, and quality construction solutions that transform our
              clients&apos; ideas into functional, durable, and beautiful spaces.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="p-8 sm:p-12 bg-[#164329] text-white space-y-4 shadow-xl">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A4C68E]">
              Our Vision
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold">
              A Trusted Name in Ghana&apos;s Construction Industry
            </h3>
            <p className="text-white/80 leading-6.75">
              To become a trusted name in Ghana&apos;s construction industry through quality
              workmanship, professionalism, innovation, and customer satisfaction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* .values-grid */}
      <section id="core-values" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-[2px] text-[#6A9454]">
              Our Core Values
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#164329] leading-[1.15]">
              The Values That Drive Our Work
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#DCE4DA]">
            {CORE_VALUES.map((val, idx) => (
              <Reveal
                key={val.name}
                delay={idx * 0.05}
                className={`p-10 sm:p-12 text-center flex flex-col items-center justify-center space-y-3 border-b md:border-r border-[#DCE4DA] ${
                  idx % 2 === 0 ? "bg-[#f8f8f8]" : "bg-white"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-[#6A9454]/10 text-[#6A9454] flex items-center justify-center mb-1">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#164329]">{val.name}</h3>
                <p className="text-sm text-[#4E6155] leading-relaxed max-w-xs">
                  {val.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EstimateCtaBanner />
    </>
  );
}
