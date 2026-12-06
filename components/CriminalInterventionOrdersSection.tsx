"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import {
  ShieldCheck,
  UserCheck,
  AlertTriangle,
  CheckCircle2,
  Sparkles
} from "lucide-react";

interface CriminalInterventionOrdersSectionProps {
  className?: string;
}

export default function CriminalInterventionOrdersSection({
  className = "",
}: CriminalInterventionOrdersSectionProps) {
  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Texture & Ambient Dark Gold Glow */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-15 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#160833] via-[#1E0A4D] to-[#160833] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.15)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="LEGAL PROTECTION & ADVOCACY"
          title="Intervention"
          italicWord="Orders"
          theme="dark"
          align="center"
          className="mb-14 sm:mb-20"
        />

        {/* 3 Staggered Horizontal Rows Using STRICTLY Given Text */}
        <div className="space-y-16 lg:space-y-24">

          {/* ROW 01: Family Violence Intervention Orders (FVIO) */}
          <div className="pb-16 lg:pb-24 border-b border-[#C99A3D]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Number, Title & Overview */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-4">
                <span
                  className="font-serif text-5xl sm:text-6xl text-[#E6B955] font-light opacity-90 leading-none"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  01
                </span>
                <div className="h-8 w-[1px] bg-[#C99A3D]/40" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-[#E6B955] font-semibold"
                  style={{ fontFamily: "var(--font-cinzel), serif" }}
                >
                  FVIO
                </span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-bold tracking-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
              >
                Family Violence Intervention Orders (FVIO)
              </h3>

              <p
                className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                A Family Violence Intervention Order is designed to protect individuals, children and property from family violence involving partners, former partners or family members.
              </p>

              {/* Jurisdictions list */}
              <div className="p-4 rounded-xl bg-[#260D59]/70 border border-[#C99A3D]/30 backdrop-blur-xs">
                <span className="text-[11px] uppercase tracking-wider text-[#E6B955] font-semibold block mb-2 font-sans">
                  These orders may be referred to differently across Australian jurisdictions, including:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-200">
                  {[
                    "Domestic Violence Orders (DVO)",
                    "Protection Orders",
                    "Family Violence Orders",
                    "Violence Restraining Orders",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#E6B955] flex-shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Representation list */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#260D59]/50 border border-[#C99A3D]/25 backdrop-blur-md">
                <h4
                  className="font-serif text-lg sm:text-xl font-semibold text-[#E6B955] mb-5 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  <ShieldCheck className="w-5 h-5 text-[#E6B955]" />
                  <span>Our lawyers assist applicants and respondents with:</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Applications for Intervention Orders",
                    "Responding to Applications",
                    "Variations of Existing Orders",
                    "Revocation Applications",
                    "Court Representation",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#1E0A4D]/80 border border-[#C99A3D]/20 text-xs sm:text-sm text-neutral-200 font-medium flex items-center gap-3 hover:border-[#E6B955]/60 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {/* ROW 02: Personal Safety Intervention Orders (PSIO) - Alternating Right Alignment */}
          <div className="pb-16 lg:pb-24 border-b border-[#C99A3D]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Right Column: Number, Title & Overview (lg:order-2) */}
            <div className="lg:col-span-5 lg:order-2">
              <div className="flex items-center gap-4 mb-4">
                <span
                  className="font-serif text-5xl sm:text-6xl text-[#E6B955] font-light opacity-90 leading-none"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  02
                </span>
                <div className="h-8 w-[1px] bg-[#C99A3D]/40" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-[#E6B955] font-semibold"
                  style={{ fontFamily: "var(--font-cinzel), serif" }}
                >
                  PSIO
                </span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-bold tracking-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
              >
                Personal Safety Intervention Orders (PSIO)
              </h3>

              <p
                className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Personal Safety Intervention Orders are intended to protect individuals from unwanted conduct, threats, harassment or other behaviour by a person who is not a family member.
              </p>
            </div>

            {/* Left Column: We assist with (lg:order-1) */}
            <div className="lg:col-span-7 lg:order-1">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#260D59]/50 border border-[#C99A3D]/25 backdrop-blur-md">
                <h4
                  className="font-serif text-lg sm:text-xl font-semibold text-[#E6B955] mb-5 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  <UserCheck className="w-5 h-5 text-[#E6B955]" />
                  <span>We assist with:</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "New Applications",
                    "Responses to Applications",
                    "Interim Orders",
                    "Final Orders",
                    "Variation Applications",
                    "Revocation Applications",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#1E0A4D]/80 border border-[#C99A3D]/20 text-xs sm:text-sm text-neutral-200 font-medium flex items-center gap-3 hover:border-[#E6B955]/60 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {/* ROW 03: Breaches of Intervention Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Number, Title & Overview */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-4">
                <span
                  className="font-serif text-5xl sm:text-6xl text-[#E6B955] font-light opacity-90 leading-none"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  03
                </span>
                <div className="h-8 w-[1px] bg-[#C99A3D]/40" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-[#E6B955] font-semibold"
                  style={{ fontFamily: "var(--font-cinzel), serif" }}
                >
                  BREACHES
                </span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-bold tracking-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
              >
                Breaches of Intervention Orders
              </h3>

              <p
                className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Breaching an Intervention Order is a criminal offence that may result in serious penalties.Our lawyers provide advice regarding allegations of breaches and represent clients throughout Court proceedings.
              </p>
            </div>

            {/* Right Column: Matters We Handle for Breaches */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#260D59]/80 border border-[#C99A3D]/40 backdrop-blur-md">
                <h4
                  className="font-serif text-lg sm:text-xl font-semibold text-[#E6B955] mb-5 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  <AlertTriangle className="w-5 h-5 text-[#E6B955]" />
                  <span>Consequences may include:</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Criminal Charges",
                    "Fines",
                    "Community Corrections Orders",
                    "Imprisonment",
                    "Criminal Record",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#1E0A4D]/90 border border-[#C99A3D]/30 text-xs sm:text-sm text-neutral-200 font-medium flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
