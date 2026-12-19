import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import { RecentDevelopmentsSection } from "@/components/home/RecentDevelopmentsSection";
import { EstimateCtaBanner } from "@/components/home/EstimateCtaBanner";
import { FEATURED_PROJECTS } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          {/* Side-by-Side Projects List (Text Left, Image Right) */}
          <div className="space-y-14">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 0.06}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[#DCE4DA] pb-14 last:border-b-0 last:pb-0"
              >
                {/* Left: Project Details */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#6A9454]">
                      {project.sector}
                    </span>
                    <div className="h-px flex-1 bg-[#96a0b5]/50 min-w-8" />
                    <span className="text-xs text-[#4E6155] font-medium inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#6A9454]" />
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#164329] group-hover:text-[#6A9454] transition-colors leading-snug">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-xs text-[#4E6155] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#6A9454]" />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-sm sm:text-base text-[#4E6155] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 bg-[#164329] group-hover:bg-[#6A9454] text-white px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      View Project
                    </Link>
                  </div>
                </div>

                {/* Right: Project Image */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative lg:col-span-6 block h-72 sm:h-90 lg:h-100 w-full overflow-hidden bg-[#164329] rounded-sm"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RecentDevelopmentsSection />
      <EstimateCtaBanner />
    </>
  );
}
