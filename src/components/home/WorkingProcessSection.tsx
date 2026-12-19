"use client";

import React from "react";
import { WORKING_PROCESS } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export function WorkingProcessSection() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-345 mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#6A9454]">
            <span className="w-6 h-0.5 bg-[#6A9454]" />
            <span>Our Working Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#164329] leading-[1.15]">
            From Your Idea to a Finished Project
          </h2>
          <p className="text-[#4E6155] text-sm sm:text-base leading-relaxed">
            Four clear steps that keep your build organized and on track.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKING_PROCESS.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.08}
              className="relative p-7 bg-[#FAFBF8] border border-[#DCE4DA] rounded-sm space-y-3 hover:border-[#6A9454]/50 transition-colors"
            >
              <div className="text-4xl font-bold text-[#6A9454]/25 font-mono">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-[#164329]">
                {item.step}. {item.title}
              </h3>
              <p className="text-sm text-[#4E6155] leading-relaxed">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
