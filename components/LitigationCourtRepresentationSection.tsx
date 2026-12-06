"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { Building2, ShieldCheck, Landmark } from "lucide-react";

export default function LitigationCourtRepresentationSection() {
  const jurisdictions = [
    "Local Courts",
    "Magistrates' Courts",
    "District Courts",
    "County Courts",
    "Supreme Courts",
    "Federal Court Proceedings",
    "Tribunal Proceedings",
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] border-b border-[#1A1A1A]/10 relative overflow-hidden">
      {/* Background Subtle Watermark Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none z-0">
        <Landmark className="w-[500px] h-[500px] text-[#1E0A4D]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="ADVOCACY & JURISDICTION"
          title="Litigation & Court"
          italicWord="Representation"
          align="center"
          subtitle="Where disputes cannot be resolved through negotiation or mediation, litigation may become necessary."
          className="mb-14 sm:mb-20"
        />

        {/* 2-Column Split Screen: Visual Courtroom Image & Jurisdiction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-7xl mx-auto mb-12">
          {/* Left Column: Visual Image with Luxury Gold Accent Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl border border-[#C99A3D]/30 group">
              <Image
                src="/images/court-representation.webp"
                alt="Victorian & Australian Court Representation & Advocacy"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A4D]/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating Luxury Court Advocacy Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-5 bg-[#1E0A4D]/95 border border-[#C99A3D]/40 text-white rounded-xl backdrop-blur-md shadow-xl flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#C99A3D]/20 border border-[#C99A3D]/50 text-[#E6B955] flex items-center justify-center flex-shrink-0">
                  <Landmark className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <span 
                    className="font-serif text-sm sm:text-base text-[#E6B955] font-bold block leading-tight"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    COURT ADVOCACY & TRIALS
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-neutral-300 font-sans font-medium">
                    State & Federal Jurisdictions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Subheading & Jurisdictions List */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Subheading */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#B39A6B]" />
              <h3
                className="font-serif text-2xl sm:text-3xl text-[#1E0A4D] font-bold tracking-tight"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Our lawyers represent clients in:
              </h3>
            </div>

            {/* Jurisdictions Pills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-8">
              {jurisdictions.map((jurisdiction, index) => (
                <div
                  key={index}
                  className="bg-white border border-[#1A1A1A]/10 hover:border-[#B39A6B] p-4 sm:p-4.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-3.5 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1E0A4D]/5 border border-[#1E0A4D]/10 group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955] text-[#1E0A4D] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Building2 className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span
                    className="font-serif text-base sm:text-lg text-[#1A1A1A] font-semibold group-hover:text-[#1E0A4D] transition-colors leading-snug"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {jurisdiction}
                  </span>
                </div>
              ))}
            </div>

            {/* Concluding Callout Box */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#1E0A4D] text-white border border-[#C99A3D]/40 flex items-center gap-4 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C99A3D]" />
              <ShieldCheck className="w-6 h-6 text-[#E6B955] flex-shrink-0 hidden sm:block" />
              <p
                className="text-xs sm:text-sm text-neutral-100 font-sans font-medium leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                We manage matters from pre-action negotiations through to hearings, trials, appeals and enforcement proceedings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
