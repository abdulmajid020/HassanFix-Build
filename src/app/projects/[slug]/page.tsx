import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Building2, Calendar } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EstimateCtaBanner } from "@/components/home/EstimateCtaBanner";
import { FEATURED_PROJECTS } from "@/data/siteData";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        eyebrow={project.sector}
        title={project.title}
        description={project.summary}
        bgImage={project.image}
      />

      <section className="py-20 bg-white">
        <div className="max-w-345 mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4E6155] hover:text-[#6A9454]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>

            <h2 className="text-3xl font-bold text-[#164329]">Project Scope &amp; Delivery</h2>
            <p className="text-[#4E6155] leading-relaxed">{project.summary}</p>

            <ul className="space-y-3 pt-2">
              {project.scope.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#164329] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6A9454] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAFBF8] border border-[#DCE4DA] rounded-sm p-7 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#164329]">
                Project Fact Sheet
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-[#4E6155]">
                  <Building2 className="w-4 h-4 text-[#6A9454]" />
                  <span>Client: <strong className="text-[#164329]">{project.client}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-[#4E6155]">
                  <MapPin className="w-4 h-4 text-[#6A9454]" />
                  <span>Location: <strong className="text-[#164329]">{project.location}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-[#4E6155]">
                  <Calendar className="w-4 h-4 text-[#6A9454]" />
                  <span>Year: <strong className="text-[#164329]">{project.year}</strong></span>
                </div>
              </div>
            </div>

            <div className="relative h-72 rounded-sm overflow-hidden border border-[#DCE4DA]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <EstimateCtaBanner />
    </>
  );
}
