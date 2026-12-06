"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Star, 
  TrendingUp, 
  ShieldCheck, 
  PhoneCall, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  ChevronDown,
  Clock,
  Building2,
  AlertTriangle
} from "lucide-react";
import { siteConfig } from "@/lib/data";

interface InsolvencyIntroSectionProps {
  className?: string;
}

export default function InsolvencyIntroSection({ className = "" }: InsolvencyIntroSectionProps) {
  const [activePill, setActivePill] = useState<number>(0);
  const [showFullOverview, setShowFullOverview] = useState<boolean>(false);

  const trustPills = [
    {
      id: 0,
      icon: Star,
      isStars: true,
      title: "5-Star Google Reviews",
      subtext: "★★★★★ Rated Excellence",
      detailTitle: "Trusted Insolvency & Restructuring Counsel",
      detail:
        "Over 100+ verified 5-star Google reviews from business owners, company directors, creditors, and individuals supported through financial restructuring.",
      highlight: "100% Commercially Focused Legal Guidance",
    },
    {
      id: 1,
      icon: TrendingUp,
      isStars: false,
      title: "Business Recovery Solutions",
      subtext: "Restructuring & Preservation",
      detailTitle: "Preserving Value & Commercial Viability",
      detail:
        "Developing tailored business recovery and restructuring options to help businesses navigate cash flow pressures and preserve ongoing value.",
      highlight: "Strategic Restructuring & Debt Resolution",
    },
    {
      id: 2,
      icon: ShieldCheck,
      isStars: false,
      title: "Director Protection Strategies",
      subtext: "Risk Mitigation Counsel",
      detailTitle: "Protecting Directors Against Insolvency Risks",
      detail:
        "Providing clear guidance on director duties, insolvent trading concerns, and personal liability risks during times of corporate distress.",
      highlight: "Comprehensive Director Duty & Liability Advice",
    },
    {
      id: 3,
      icon: Clock,
      isStars: false,
      title: "Urgent Legal Assistance",
      subtext: "Prompt Action & Representation",
      detailTitle: "Urgent Guidance in Times of Financial Uncertainty",
      detail:
        "Financial difficulties often require immediate action. We provide prompt advice and strategic planning when time is of the essence.",
      highlight: "Rapid Response & Strategic Execution",
    },
  ];

  const currentPill = trustPills[activePill];
  const CurrentIcon = currentPill.icon;

  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#FAF8F4] text-[#1E0A4D] relative overflow-hidden border-b border-[#1A1A1A]/10 ${className}`}>
      {/* Background Texture Pattern & Ambient Radial Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-10 mix-blend-multiply">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F4]/90 via-[#F5F1E8]/95 to-[#EAE3D4]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.14)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading & Compact Structured Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#C99A3D]" />
              <span
                className="text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C99A3D] font-bold"
                style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 700 }}
              >
                Insolvency & Liquidation
              </span>
            </div>

            {/* Title */}
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E0A4D] tracking-tight leading-[1.12] mb-6"
              style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
            >
              Strategic Solutions for Businesses and Individuals{" "}
              <span className="italic font-bold text-[#C99A3D]">
                Facing Financial Challenges
              </span>
            </h2>

            {/* Core Introductory Paragraphs */}
            <div
              className="space-y-4 text-sm sm:text-base text-[#555048] font-sans font-medium leading-relaxed mb-6 max-w-2xl"
              style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500 }}
            >
              <p>
                Financial distress can affect businesses, company directors, creditors and individuals at any stage of their financial journey. Whether you are experiencing cash flow difficulties, facing creditor pressure, considering restructuring options or dealing with insolvency proceedings, obtaining timely legal advice is critical.
              </p>
              <p>
                At Bombay Lawyers, we provide practical insolvency and restructuring advice designed to help clients navigate financial challenges, protect their interests and identify the most appropriate path forward. Our team works with businesses, directors, creditors, insolvency practitioners and individuals to develop commercially sensible solutions tailored to their circumstances.
              </p>
            </div>

            {/* Structured Expandable Insights Cards */}
            <div className="w-full max-w-2xl mb-8">
              {showFullOverview ? (
                <div className="space-y-4 animate-fadeIn">
                  {/* Card 1: Key Financial Drivers & Stakeholder Risk */}
                  <div className="bg-white border border-[#C99A3D]/30 p-5 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <AlertTriangle className="w-4 h-4 text-[#C99A3D]" />
                      <h4 
                        className="font-serif text-base font-bold text-[#1E0A4D]"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        Financial Pressures & Stakeholder Obligations
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#555048] font-sans leading-relaxed mb-3">
                      Financial difficulties can arise from a wide range of factors including economic conditions, market changes, cash flow pressures, disputes, regulatory issues and unexpected business challenges.
                    </p>
                    <p className="text-xs sm:text-sm text-[#555048] font-sans leading-relaxed">
                      For businesses, financial distress can threaten operations, stakeholder relationships and long-term viability. For directors, insolvency concerns can create significant legal obligations and personal risks. For creditors, recovering outstanding debts often requires strategic legal action.
                    </p>
                  </div>

                  {/* Card 2: Value Preservation & Urgent Action */}
                  <div className="bg-white border border-[#C99A3D]/30 p-5 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <Building2 className="w-4 h-4 text-[#C99A3D]" />
                      <h4 
                        className="font-serif text-base font-bold text-[#1E0A4D]"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        Commercial Solutions & Urgent Execution
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#555048] font-sans leading-relaxed mb-3">
                      At Bombay Lawyers, we assist clients in navigating complex insolvency and restructuring matters while focusing on practical solutions that preserve value wherever possible. Whether the objective is business recovery, restructuring, debt resolution or formal insolvency processes, our team provides commercially focused advice designed to protect our clients&apos; interests.
                    </p>
                    <p className="text-xs sm:text-sm text-[#555048] font-sans leading-relaxed">
                      We understand that financial difficulties often require urgent action. Our focus is on delivering clear advice, strategic planning and effective representation to help clients make informed decisions during uncertain times.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowFullOverview(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-[#C99A3D] hover:text-[#1E0A4D] transition-colors cursor-pointer pt-2"
                  >
                    <span>Show Less</span>
                    <ChevronDown className="w-3.5 h-3.5 rotate-180" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowFullOverview(true)}
                  className="w-full p-4 rounded-xl bg-white border border-[#C99A3D]/40 hover:border-[#C99A3D] transition-all duration-300 flex items-center justify-between shadow-xs hover:shadow-md cursor-pointer group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1E0A4D]/5 text-[#C99A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955] transition-colors">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-serif text-sm font-bold text-[#1E0A4D] block group-hover:text-[#C99A3D] transition-colors" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                        Read Full Insolvency & Restructuring Overview
                      </span>
                      <span className="text-[11px] text-[#77736B] font-sans">
                        Pressures, director risks, value preservation & urgent response strategies
                      </span>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#C99A3D] group-hover:translate-y-0.5 transition-transform flex-shrink-0" />
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 700 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#1E0A4D] hover:bg-[#4E1F88] text-[#E6B955] text-xs uppercase tracking-[0.18em] font-bold transition-all duration-300 shadow-xl rounded-lg group text-center"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#E6B955] group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </Link>

              <a
                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 700 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#1E0A4D]/30 hover:border-[#1E0A4D] text-[#1E0A4D] hover:bg-[#1E0A4D] hover:text-white text-xs uppercase tracking-[0.18em] font-bold transition-all duration-300 rounded-lg group text-center"
              >
                <PhoneCall className="w-4 h-4 text-[#C99A3D] group-hover:text-white transition-colors flex-shrink-0" />
                <span>Speak to a Lawyer</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Pillars & Active Feature Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Active Highlight Card */}
            <div className="bg-white border-2 border-[#C99A3D] p-6 sm:p-7 rounded-2xl shadow-xl relative overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.15)_0%,transparent_70%)] pointer-events-none" />

              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E0A4D] flex items-center justify-center flex-shrink-0 shadow-md">
                  {currentPill.isStars ? (
                    <Star className="w-5 h-5 fill-[#E6B955] text-[#E6B955]" />
                  ) : (
                    <CurrentIcon className="w-5 h-5 text-[#E6B955]" />
                  )}
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99A3D] font-bold block" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                    FEATURED PRACTICE PILLAR
                  </span>
                  <h3 className="font-serif text-lg text-[#1E0A4D] font-bold leading-tight" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                    {currentPill.detailTitle}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed mb-4" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                {currentPill.detail}
              </p>

              <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C99A3D] flex-shrink-0" />
                  <span className="text-xs font-sans font-semibold text-[#1E0A4D]">
                    {currentPill.highlight}
                  </span>
                </div>
                <Sparkles className="w-4 h-4 text-[#C99A3D] animate-pulse" />
              </div>
            </div>

            {/* 4 Interactive Clickable / Hoverable Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trustPills.map((item) => {
                const isSelected = activePill === item.id;
                const IconComp = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePill(item.id)}
                    onMouseEnter={() => setActivePill(item.id)}
                    className={`text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3 group relative overflow-hidden ${
                      isSelected
                        ? "bg-[#1E0A4D] text-white border-[#C99A3D] shadow-xl translate-y-[-2px]"
                        : "bg-white text-[#1E0A4D] border-[#1A1A1A]/10 hover:border-[#C99A3D]/60 hover:bg-[#FAF8F4]"
                    }`}
                  >
                    {/* Selected Top Accent Line */}
                    {isSelected && (
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D]" />
                    )}

                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors mt-0.5 ${
                      isSelected ? "bg-[#C99A3D] text-[#1E0A4D]" : "bg-[#1E0A4D]/10 text-[#1E0A4D] group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955]"
                    }`}>
                      {item.isStars ? (
                        <Star className={`w-4 h-4 ${isSelected ? "fill-[#1E0A4D]" : "fill-[#C99A3D] text-[#C99A3D]"}`} />
                      ) : (
                        <IconComp className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4
                        className={`font-serif text-xs sm:text-sm font-bold leading-tight mb-0.5 truncate transition-colors ${
                          isSelected ? "text-white" : "text-[#1E0A4D]"
                        }`}
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        {item.title}
                      </h4>
                      <span
                        className={`text-[10px] font-sans font-medium block truncate ${
                          isSelected ? "text-[#E6B955]" : "text-[#C99A3D]"
                        }`}
                      >
                        {item.subtext}
                      </span>
                    </div>

                    <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${
                      isSelected ? "text-[#E6B955] translate-x-1" : "text-neutral-400 group-hover:translate-x-1"
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
