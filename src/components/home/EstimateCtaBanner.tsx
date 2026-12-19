"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function EstimateCtaBanner() {
  return (
    <section className="py-20 sm:py-24 bg-[#F4F7F3] border-t border-[#DCE4DA]">
      <div className="max-w-345 mx-auto px-5 sm:px-8">
        <Reveal className="bg-white border border-[#DCE4DA] rounded-sm p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
          <div className="max-w-2xl space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#164329] tracking-tight">
              Let&apos;s Build Something Great Together.
            </h3>
            <p className="text-[#4E6155] text-sm sm:text-base leading-relaxed">
              Need drawings, a site survey, a renovation, or a full build? Talk to our team in Medie, Accra.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/contact" className="btn-six">
              <span className="btn-six-inner text-sm uppercase tracking-wider">
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
