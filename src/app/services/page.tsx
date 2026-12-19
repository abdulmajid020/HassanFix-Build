import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EstimateCtaBanner } from "@/components/home/EstimateCtaBanner";
import { SERVICES } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export default function ServicesPage() {
  return (
    <>
      <section className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <Reveal className="max-w-2xl space-y-3 pb-4">
            <div className="text-xs font-bold uppercase tracking-[2px] text-[#6A9454]">
              Our Services
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#164329] leading-[1.12] tracking-tight">
              Construction &amp; Finishing Services
            </h1>
            <p className="text-sm sm:text-base text-[#4E6155] leading-relaxed">
              Design, surveying, engineering, building, MEP, and finishing handled by one team.
            </p>
          </Reveal>
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.slug}
              delay={Math.min(idx * 0.04, 0.24)}
              className="group grid grid-cols-1 lg:grid-cols-12 border border-[#DCE4DA] bg-white hover:border-[#6A9454]/50 transition-colors overflow-hidden"
            >
              {/* .service-image-large */}
              <div className="relative lg:col-span-5 h-65 sm:h-85 overflow-hidden bg-[#164329]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* .services-text-wrap */}
              <div className="lg:col-span-7 p-7 sm:p-11 flex flex-col justify-center items-start space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6A9454]">
                  {service.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#164329]">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4E6155] leading-relaxed">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1 w-full">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-[#164329]">
                      <CheckCircle2 className="w-4 h-4 text-[#6A9454] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-[#164329] group-hover:bg-[#6A9454] text-white px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <EstimateCtaBanner />
    </>
  );
}
