import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EstimateCtaBanner } from "@/components/home/EstimateCtaBanner";
import { SERVICES } from "@/data/siteData";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.description}
        bgImage={service.image}
      />

      <section className="py-20 bg-white">
        <div className="max-w-345 mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4E6155] hover:text-[#6A9454]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Services</span>
            </Link>
            <h2 className="text-3xl font-bold text-[#164329]">
              Key Capabilities &amp; Scope
            </h2>
            <p className="text-[#4E6155] leading-relaxed">
              {service.description} Based in Medie, Accra, Hassan Fix and Build ensures careful
              planning, quality materials, and dependable execution from start to finish.
            </p>
            <ul className="space-y-3 pt-2">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-[#164329] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6A9454] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-80 rounded-sm overflow-hidden border border-[#DCE4DA] shadow-lg">
              <Image
                src={service.image}
                alt={service.category}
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
