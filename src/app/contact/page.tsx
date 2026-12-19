"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { BRAND, SERVICES } from "@/data/siteData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* .contact-section */}
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1fr] gap-12 lg:gap-16 items-start">
            {/* .contact-column */}
            <div className="flex flex-col justify-between space-y-10 lg:pr-4">
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-[2px] text-[#164329]">
                  CONTACT US
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#164329] leading-[1.15] tracking-tight">
                  Let&apos;s start a{" "}
                  <span className="text-[#6A9454]">project together.</span>
                </h2>
                <p className="text-[#4E6155] text-base leading-relaxed">
                  Have a construction project in mind? Need architectural drawings, land surveying,
                  or renovation? Share your details in the form and we&apos;ll be in touch.
                </p>
              </div>

              {/* .contact-information */}
              <div className="space-y-7 pt-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#164329] mb-1.5">
                    Location
                  </h3>
                  <p className="text-[#4E6155] text-base leading-relaxed">
                    {BRAND.location}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#164329] mb-1.5">
                    Email
                  </h3>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-[#4E6155] hover:text-[#6A9454] transition-colors text-base break-all"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="pt-1">
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#6A9454] hover:bg-[#577D44] text-white px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>

            {/* .contact-block-grey */}
            <div className="bg-[#F4F7F3] p-7 sm:p-14">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center space-y-4"
                >
                  <CheckCircle2 className="w-14 h-14 text-[#6A9454] mx-auto" />
                  <h3 className="text-2xl font-bold text-[#164329]">Enquiry Received</h3>
                  <p className="text-sm text-[#4E6155] max-w-md mx-auto">
                    Thank you for contacting Hassan Fix and Build. Our team will review your project
                    details and respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6A9454] hover:underline cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mb-9">
                    <div>
                      <label
                        htmlFor="Full-Name"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="Full-Name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full min-h-14 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none px-6 text-sm font-medium text-[#164329] placeholder:text-[#96a0b5] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="Phone"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="Phone"
                        type="tel"
                        required
                        placeholder="Enter your number"
                        className="w-full min-h-14 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none px-6 text-sm font-medium text-[#164329] placeholder:text-[#96a0b5] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="Email"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="Email"
                        type="email"
                        required
                        placeholder="Enter your email"
                        className="w-full min-h-14 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none px-6 text-sm font-medium text-[#164329] placeholder:text-[#96a0b5] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="Service"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Service Required
                      </label>
                      <select
                        id="Service"
                        className="w-full min-h-14 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none px-6 text-sm font-medium text-[#164329] transition-colors"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.slug} value={service.slug}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="Location"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Project Location
                      </label>
                      <input
                        id="Location"
                        type="text"
                        required
                        placeholder="e.g., Medie, Accra, Ghana"
                        className="w-full min-h-14 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none px-6 text-sm font-medium text-[#164329] placeholder:text-[#96a0b5] transition-colors"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="Message"
                        className="block text-sm font-semibold text-[#164329] mb-2"
                      >
                        Tell Us About Your Project
                      </label>
                      <textarea
                        id="Message"
                        required
                        rows={5}
                        placeholder="What would you like to discuss?"
                        className="w-full min-h-37.5 bg-white border border-white hover:border-[#6A9454] focus:border-[#6A9454] outline-none pt-4 px-6 text-sm font-medium text-[#164329] placeholder:text-[#96a0b5] transition-colors"
                      />
                    </div>
                  </div>

                  {/* .send-button-right */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#6A9454] hover:bg-[#577D44] text-white px-9 py-4 text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* .section04map */}
      <section className="bg-white pb-20 sm:pb-24 overflow-hidden">
        <div className="relative w-full h-100 sm:h-140 bg-[#DCE4DA]">
          <iframe
            title="Hassan Fix and Build — Medie, Accra, Ghana"
            src="https://www.google.com/maps?q=Medie,+Accra,+Ghana&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />
        </div>

        {/* .maptabmenu overlapping bottom of map */}
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 -mt-20 sm:-mt-28">
          <div className="grid grid-cols-1 md:grid-cols-2 shadow-xl border border-[#DCE4DA]">
            <div className="bg-[#f2f2f2] p-8 sm:p-12 flex flex-col justify-between space-y-5">
              <h3 className="text-xl font-semibold uppercase text-[#164329]">
                MEDIE, ACCRA
              </h3>
              <div className="space-y-2 text-sm text-[#164329] leading-relaxed">
                <p>{BRAND.location}</p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-[#6A9454] transition-colors break-all"
                  >
                    {BRAND.email}
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <a
                    href={BRAND.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6A9454] transition-colors"
                  >
                    {BRAND.website}
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-12 flex flex-col justify-between space-y-5">
              <h3 className="text-xl font-semibold uppercase text-[#164329]">
                DIRECT ENQUIRIES
              </h3>
              <div className="space-y-3 text-sm text-[#164329] leading-relaxed">
                <p>
                  Need a site visit, architectural drawings, or a project estimate in Medie,
                  Accra, or surrounding areas?
                </p>
                <div>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#6A9454] font-semibold underline underline-offset-4 hover:text-[#164329] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message us on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
