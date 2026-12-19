import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND, SERVICES } from "@/data/siteData";
import { HassanLogo } from "@/components/HassanLogo";

export function Footer() {
  return (
    <footer className="relative bg-[#164329] text-white overflow-hidden border-t border-[#6A9454]/30">
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main 3-Column Index */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand & Location */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <HassanLogo
                layout="stacked"
                tone="onDark"
                className="h-28 sm:h-32 w-auto"
              />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              {BRAND.slogan}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9FD183]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{BRAND.location}</span>
            </div>
          </div>

          {/* Column 2: 11 Services Compact Index */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9FD183]">
              Our Services
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-[#9FD183] transition-colors inline-block"
                  >
                    {s.slug === "woodworking" ? "Woodworking" : s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation & Direct Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9FD183] mb-3">
                Navigation
              </h4>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85">
                <Link href="/" className="hover:text-[#9FD183] transition-colors">
                  Home
                </Link>
                <Link href="/about-us" className="hover:text-[#9FD183] transition-colors">
                  About Us
                </Link>
                <Link href="/services" className="hover:text-[#9FD183] transition-colors">
                  Services
                </Link>
                <Link href="/projects" className="hover:text-[#9FD183] transition-colors">
                  Projects
                </Link>
                <Link href="/contact" className="hover:text-[#9FD183] transition-colors">
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-white/10">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-sm text-white/85 hover:text-[#9FD183] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#9FD183] shrink-0" />
                <span>{BRAND.email}</span>
              </a>

              <div className="pt-1">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#6A9454] hover:bg-[#557D41] text-white px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Edge-to-Edge Watermark */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden select-none pointer-events-none pt-2"
      >
        <div className="text-[11vw] sm:text-[10.2vw] font-extrabold uppercase leading-[0.82] tracking-[-0.04em] text-white/6 whitespace-nowrap text-center">
          HASSAN FIX &amp; BUILD
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#113520]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75 text-center sm:text-left">
          <p>&copy; 2026 Hassan Fix and Build. All Rights Reserved.</p>
          <p className="text-[#9FD183] font-medium tracking-wider uppercase">
            {BRAND.pillars}
          </p>
        </div>
      </div>
    </footer>
  );
}
