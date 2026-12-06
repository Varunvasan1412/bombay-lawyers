"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Scale,
  Gavel,
  Globe2,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { siteConfig } from "@/lib/data";

interface LitigationIntroSectionProps {
  className?: string;
}

export default function LitigationIntroSection({ className = "" }: LitigationIntroSectionProps) {
  const [activePill, setActivePill] = useState<number>(0);

  const trustPills = [
    {
      id: 0,
      icon: Star,
      isStars: true,
      title: "5-Star Google Reviews",
      subtext: "★★★★★ Rated Excellence",
      detailTitle: "Trusted Litigation & Dispute Counsel",
      detail:
        "Over 100+ verified 5-star Google reviews from individuals, businesses, and professionals supported through complex dispute proceedings.",
      highlight: "100% Strategic & Effective Dispute Representation",
    },
    {
      id: 1,
      icon: Scale,
      isStars: false,
      title: "Commercially Focused Advice",
      subtext: "Practical & Strategic",
      detailTitle: "Minimising Risk, Cost & Commercial Disruption",
      detail:
        "Resolving disputes efficiently and commercially to protect your rights while minimising disruption, risk, and unnecessary costs.",
      highlight: "Commercial Risk Mitigation & Tactical Strategy",
    },
    {
      id: 2,
      icon: Gavel,
      isStars: false,
      title: "Court & Tribunal Representation",
      subtext: "Strong Advocacy",
      detailTitle: "Representation Across Courts & ADR Forums",
      detail:
        "Experienced representation in negotiation, mediation, arbitration, and Court proceedings across Australian state and federal jurisdictions.",
      highlight: "Robust Advocacy & Alternative Dispute Resolution",
    },
    {
      id: 3,
      icon: Globe2,
      isStars: false,
      title: "Australia-Wide Service",
      subtext: "Australia & Interstate Coverage",
      detailTitle: "Services Across Australia & Victorian Jurisdictions",
      detail:
        "Strategic litigation and dispute resolution services for individuals, businesses, professionals, and organisations across Melbourne & Victoria.",
      highlight: "Australia & Multi-Jurisdictional Representation",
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#C99A3D]" />
              <span
                className="text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C99A3D] font-bold"
                style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 700 }}
              >
                Litigation & Dispute Resolution Lawyers Melbourne
              </span>
            </div>

            {/* Title */}
            <h2
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#1E0A4D] tracking-tight leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
            >
              Strategic Advice. Strong Advocacy.{" "}
              <span className="italic font-bold text-[#C99A3D]">
                Practical Resolutions.
              </span>
            </h2>

            {/* Description */}
            <div
              className="space-y-4 text-sm sm:text-base md:text-lg text-[#555048] font-sans font-medium leading-relaxed mb-8 max-w-2xl"
              style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500 }}
            >
              <p>
                Disputes can arise unexpectedly and have significant financial, commercial and personal consequences. Whether you are involved in a commercial dispute, contractual disagreement, debt recovery matter or civil litigation proceeding, obtaining experienced legal advice early can help protect your interests and achieve a more favourable outcome.
              </p>
              <p>
                At Bombay Lawyers, we provide strategic litigation and dispute resolution services to individuals, businesses, professionals and organisations across Australia. Our focus is on resolving disputes efficiently and commercially, whether through negotiation, mediation, arbitration or court proceedings.
              </p>
              <p>
                We understand that every dispute is unique. Our team works closely with clients to develop practical legal strategies aimed at protecting their rights while minimising disruption, risk and unnecessary costs.
              </p>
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
                    className={`text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3 group relative overflow-hidden ${isSelected
                      ? "bg-[#1E0A4D] text-white border-[#C99A3D] shadow-xl translate-y-[-2px]"
                      : "bg-white text-[#1E0A4D] border-[#1A1A1A]/10 hover:border-[#C99A3D]/60 hover:bg-[#FAF8F4]"
                      }`}
                  >
                    {/* Selected Top Accent Line */}
                    {isSelected && (
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D]" />
                    )}

                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors mt-0.5 ${isSelected ? "bg-[#C99A3D] text-[#1E0A4D]" : "bg-[#1E0A4D]/10 text-[#1E0A4D] group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955]"
                      }`}>
                      {item.isStars ? (
                        <Star className={`w-4 h-4 ${isSelected ? "fill-[#1E0A4D]" : "fill-[#C99A3D] text-[#C99A3D]"}`} />
                      ) : (
                        <IconComp className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4
                        className={`font-serif text-xs sm:text-sm font-bold leading-tight mb-0.5 truncate transition-colors ${isSelected ? "text-white" : "text-[#1E0A4D]"
                          }`}
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        {item.title}
                      </h4>
                      <span
                        className={`text-[10px] font-sans font-medium block truncate ${isSelected ? "text-[#E6B955]" : "text-[#C99A3D]"
                          }`}
                      >
                        {item.subtext}
                      </span>
                    </div>

                    <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${isSelected ? "text-[#E6B955] translate-x-1" : "text-neutral-400 group-hover:translate-x-1"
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
