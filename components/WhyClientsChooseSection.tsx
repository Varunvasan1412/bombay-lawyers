"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { 
  UserCheck, 
  PhoneCall, 
  Lightbulb, 
  Compass, 
  HeartHandshake, 
  Globe2, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";

interface WhyClientsChooseSectionProps {
  className?: string;
}

export default function WhyClientsChooseSection({ className = "" }: WhyClientsChooseSectionProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const reasons = [
    {
      title: "Personalised Service",
      subtitle: "Tailored advice designed specifically around your unique goals.",
      description:
        "We recognise that no two clients or legal matters are the same. Our advice is tailored to your circumstances, goals and priorities.",
      icon: UserCheck,
      highlight: "Custom roadmap for every legal matter",
    },
    {
      title: "Direct Access to Your Lawyer",
      subtitle: "Unfiltered communication with senior legal practitioners.",
      description:
        "Clients work directly with an experienced legal professional throughout their matter, ensuring continuity and personalised attention.",
      icon: PhoneCall,
      highlight: "Direct phone & email partner access",
    },
    {
      title: "Practical Advice",
      subtitle: "Commercial guidance focused on real-world outcomes.",
      description:
        "We focus on providing clear, straightforward guidance that helps clients make informed decisions.",
      icon: Lightbulb,
      highlight: "Jargon-free & actionable solutions",
    },
    {
      title: "Strategic Thinking",
      subtitle: "Proactive risk mitigation and long-term protection.",
      description:
        "We identify risks, opportunities and solutions that support long-term success.",
      icon: Compass,
      highlight: "Forward-looking strategic counsel",
    },
    {
      title: "Strong Relationships",
      subtitle: "Enduring partnerships built on trust and transparency.",
      description:
        "We value trust and transparency, building long-term relationships with clients who return to us throughout different stages of life and business.",
      icon: HeartHandshake,
      highlight: "Trusted advisors across all life stages",
    },
    {
      title: "Australia-Wide Support",
      subtitle: "Seamless representation across states and international borders.",
      description:
        "We assist individuals, families and businesses across Australia and internationally.",
      icon: Globe2,
      highlight: "Nationwide & international jurisdiction",
    },
  ];

  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#1E0A4D] text-white border-b border-[#C99A3D]/20 relative overflow-hidden ${className}`}>
      {/* Background Pattern Image & Dark Ambient Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-20 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E0A4D] via-[#160833]/95 to-[#1E0A4D] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="WHY CHOOSE US"
          title="Why Clients Choose"
          italicWord="Bombay Lawyers"
          subtitle="Built on trusted advice, direct accessibility, and proven legal strategy."
          theme="dark"
          className="mb-6 sm:mb-10"
        />

        {/* Compact Tab Design Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Compact Tab Buttons Navigation (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-2 sm:gap-2.5">
            {reasons.map((item, idx) => {
              const isSelected = activeTab === idx;
              const IconComponent = item.icon;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-3 sm:p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                    isSelected
                      ? "bg-[#C99A3D] text-[#1E0A4D] border-[#E6B955] shadow-2xl translate-x-1 sm:translate-x-1.5 font-bold"
                      : "bg-[#260D59]/75 text-neutral-200 border-[#C99A3D]/30 hover:border-[#E6B955] hover:bg-[#260D59] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className={`w-7 sm:w-8 h-7 sm:h-8 rounded-lg flex items-center justify-center transition-colors flex-shrink-0 ${
                      isSelected ? "bg-[#1E0A4D] text-[#E6B955]" : "bg-white/10 text-[#E6B955]"
                    }`}>
                      <IconComponent className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    </div>
                    <h4 
                      className="font-serif text-sm sm:text-lg font-bold tracking-tight"
                      style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                    >
                      {item.title}
                    </h4>
                  </div>

                  <ArrowRight className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${
                    isSelected ? "text-[#1E0A4D] translate-x-1" : "text-neutral-400 group-hover:text-white group-hover:translate-x-1"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Tab Content Showcase Card (7 cols) */}
          <div className="lg:col-span-7">
            {(() => {
              const current = reasons[activeTab];
              const IconComponent = current.icon;

              return (
                <div className="bg-[#260D59]/90 backdrop-blur-md text-white border-2 border-[#C99A3D]/60 p-5 sm:p-8 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[280px] sm:min-h-[300px]">
                  {/* Background Subtle Decorative Accent */}
                  <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full border border-[#C99A3D]/25 pointer-events-none" />

                  <div>
                    {/* Icon Header */}
                    <div className="mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/60 flex items-center justify-center shadow-md">
                        <IconComponent className="w-6 h-6 text-[#E6B955]" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 
                      className="font-serif text-2xl sm:text-3xl text-white font-bold mb-1.5 tracking-tight"
                      style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                    >
                      {current.title}
                    </h3>

                    {/* Subtitle */}
                    <p 
                      className="text-sm sm:text-base text-[#E6B955] font-serif italic font-semibold mb-4"
                      style={{ fontFamily: 'var(--font-cormorant), serif' }}
                    >
                      {current.subtitle}
                    </p>

                    {/* Full Description */}
                    <p 
                      className="text-sm sm:text-base text-neutral-200 font-sans font-normal leading-relaxed mb-6 max-w-xl"
                      style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                    >
                      {current.description}
                    </p>
                  </div>

                  {/* Footer Feature Box */}
                  <div className="pt-4 border-t border-[#C99A3D]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#160833]/80 p-4 rounded-xl border border-[#C99A3D]/20">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#E6B955] flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-sans font-semibold text-white">
                        {current.highlight}
                      </span>
                    </div>

                    <Link
                      href="/contact"
                      style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6B955] hover:text-white font-bold transition-colors"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E6B955]" />
                    </Link>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
