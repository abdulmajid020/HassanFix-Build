"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { ABOUT_DROPDOWN, SERVICES_DROPDOWN } from "@/data/siteData";
import { HassanLogo } from "@/components/HassanLogo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "services" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"about" | "services" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const solidNav = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidNav
          ? "bg-[#164329]/95 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-linear-to-b from-[#164329]/80 via-[#164329]/40 to-transparent"
      }`}
    >
      <div className="max-w-345 mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeAll}
          className="flex items-center shrink-0 group"
          aria-label="Hassan Fix and Build Home"
        >
          <HassanLogo
            layout="horizontal"
            tone="onDark"
            className="h-12 sm:h-13 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-8 text-[13px] font-semibold tracking-[0.06em] text-white uppercase">
          <Link
            href="/"
            className={`transition-colors hover:text-[#6A9454] ${
              pathname === "/" ? "text-[#6A9454]" : "text-white/95"
            }`}
          >
            HOME
          </Link>

          {/* ABOUT US Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")}
              className={`flex items-center gap-1.5 py-2 uppercase transition-colors hover:text-[#6A9454] ${
                pathname.startsWith("/about-us") ? "text-[#6A9454]" : "text-white/95"
              }`}
            >
              <span>ABOUT US</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "about" ? "rotate-180 text-[#6A9454]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "about" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-0 top-full pt-2 w-64"
                >
                  <div
                    onClick={closeAll}
                    className="bg-[#164329] border border-white/10 rounded-sm shadow-2xl py-2 overflow-hidden"
                  >
                    {ABOUT_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-xs font-medium tracking-wide text-white/85 hover:text-white hover:bg-[#6A9454]/20 hover:pl-5 transition-all normal-case"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SERVICES Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "services" ? null : "services")}
              className={`flex items-center gap-1.5 py-2 uppercase transition-colors hover:text-[#6A9454] ${
                pathname.startsWith("/services") ? "text-[#6A9454]" : "text-white/95"
              }`}
            >
              <span>OUR SERVICES</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "services" ? "rotate-180 text-[#6A9454]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-0 top-full pt-2 w-68"
                >
                  <div
                    onClick={closeAll}
                    className="bg-[#164329] border border-white/10 rounded-sm shadow-2xl py-2 max-h-[70vh] overflow-y-auto"
                  >
                    {SERVICES_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-xs font-medium tracking-wide text-white/85 hover:text-white hover:bg-[#6A9454]/20 hover:pl-5 transition-all normal-case"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/projects"
            className={`transition-colors hover:text-[#6A9454] ${
              pathname.startsWith("/projects") ? "text-[#6A9454]" : "text-white/95"
            }`}
          >
            OUR PROJECTS
          </Link>
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 bg-[#6A9454] hover:bg-[#577D44] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm transition-all shadow-md hover:shadow-lg"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-sm text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {!solidNav && <div className="h-px w-full bg-white/15" />}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-[#164329] border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3 text-white text-sm font-semibold">
              <Link href="/" onClick={closeAll} className="py-2 border-b border-white/10 hover:text-[#6A9454]">
                HOME
              </Link>

              <div className="border-b border-white/10 pb-2">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "about" ? null : "about")}
                  className="w-full flex items-center justify-between py-2 hover:text-[#6A9454]"
                >
                  <span>ABOUT US</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === "about" ? "rotate-180 text-[#6A9454]" : ""
                    }`}
                  />
                </button>
                {mobileSection === "about" && (
                  <div className="pl-4 flex flex-col gap-2 pt-1 pb-2 text-xs text-white/80 font-normal">
                    {ABOUT_DROPDOWN.map((item) => (
                      <Link key={item.href} href={item.href} onClick={closeAll} className="py-1 hover:text-[#6A9454]">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-b border-white/10 pb-2">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "services" ? null : "services")}
                  className="w-full flex items-center justify-between py-2 hover:text-[#6A9454]"
                >
                  <span>OUR SERVICES</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === "services" ? "rotate-180 text-[#6A9454]" : ""
                    }`}
                  />
                </button>
                {mobileSection === "services" && (
                  <div className="pl-4 flex flex-col gap-2 pt-1 pb-2 text-xs text-white/80 font-normal max-h-56 overflow-y-auto">
                    {SERVICES_DROPDOWN.map((item) => (
                      <Link key={item.href} href={item.href} onClick={closeAll} className="py-1 hover:text-[#6A9454]">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/projects" onClick={closeAll} className="py-2 border-b border-white/10 hover:text-[#6A9454]">
                OUR PROJECTS
              </Link>

              <Link
                href="/contact"
                onClick={closeAll}
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#6A9454] text-white py-3 px-5 rounded-sm font-bold uppercase text-xs tracking-wider"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
