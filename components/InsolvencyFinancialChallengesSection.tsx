"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { 
  AlertCircle, 
  TrendingDown, 
  ShieldAlert, 
  DollarSign, 
  FileText, 
  Building2, 
  Users, 
  Scale, 
  HelpCircle, 
  ShieldCheck,
  Landmark
} from "lucide-react";

export default function InsolvencyFinancialChallengesSection() {
  const challenges = [
    { title: "Cash Flow Difficulties", icon: TrendingDown },
    { title: "Creditor Demands", icon: AlertCircle },
    { title: "Debt Recovery Issues", icon: DollarSign },
    { title: "Insolvent Trading Concerns", icon: ShieldAlert },
    { title: "Director Liability Risks", icon: FileText },
    { title: "Business Restructuring", icon: Building2 },
    { title: "Stakeholder Disputes", icon: Users },
    { title: "Financial Distress", icon: HelpCircle },
    { title: "Bankruptcy Concerns", icon: Scale },
    { title: "Formal Insolvency Proceedings", icon: Landmark },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="RISK MITIGATION & RESOLUTION"
          title="Common Financial Challenges"
          italicWord="We Help Resolve"
          align="center"
          subtitle="Businesses and individuals often face complex financial pressures requiring specialist legal guidance."
          className="mb-14 sm:mb-20"
        />

        {/* Two-Column Layout: Image Left + Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* LEFT — Image Panel */}
          <div className="relative">
            {/* Gold Accent Bar */}
            <div className="absolute -left-3 top-10 bottom-10 w-1 bg-gradient-to-b from-[#E6B955] via-[#B39A6B] to-transparent rounded-full hidden lg:block" />

            {/* Main Image */}
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/insolvency-challenges-hero.webp"
                alt="Insolvency lawyer reviewing financial documents"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A4D]/80 via-[#1E0A4D]/20 to-transparent pointer-events-none rounded-2xl" />

              {/* Floating Badge — Bottom */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E6B955] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-[#1E0A4D]" />
                  </div>
                  <div>
                    <p
                      className="font-serif text-base font-semibold text-white leading-snug"
                      style={{ fontFamily: "var(--font-cormorant), serif" }}
                    >
                      Early Intervention Matters
                    </p>
                    <p
                      className="text-xs text-white/75 font-sans mt-0.5 leading-relaxed"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      By acting early, clients often have greater opportunities to preserve value and improve outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Challenges Grid */}
          <div className="flex flex-col justify-start">
            {/* Subheading */}
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-[1px] bg-[#B39A6B]" />
              <h3
                className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-bold tracking-tight"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                We regularly assist with:
              </h3>
              <span className="w-8 h-[1px] bg-[#B39A6B]" />
            </div>

            {/* 10 Challenge Cards Grid — 2 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {challenges.map((item, index) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-[#1A1A1A]/10 hover:border-[#B39A6B] p-4 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-3.5 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#1E0A4D]/5 border border-[#1E0A4D]/10 group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955] text-[#1E0A4D] flex items-center justify-center flex-shrink-0 transition-colors">
                      <IconComp className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <span
                      className="font-serif text-base text-[#1A1A1A] font-semibold group-hover:text-[#1E0A4D] transition-colors leading-snug"
                      style={{ fontFamily: "var(--font-cormorant), serif" }}
                    >
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Footer Callout Banner */}
            <div className="mt-7 p-5 sm:p-6 rounded-xl bg-[#1E0A4D] text-white border border-[#C99A3D]/40 flex items-start gap-4 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C99A3D]" />
              <ShieldCheck className="w-5 h-5 text-[#E6B955] flex-shrink-0 mt-0.5" />
              <p
                className="text-sm text-neutral-100 font-sans font-medium leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                By acting early, clients often have greater opportunities to preserve value and improve outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

