import React from "react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { 
  Globe2, 
  HeartHandshake, 
  Scale, 
  Gavel, 
  Briefcase, 
  RefreshCw, 
  ArrowRight 
} from "lucide-react";

interface WhatWeDoSectionProps {
  className?: string;
}

export default function WhatWeDoSection({ className = "" }: WhatWeDoSectionProps) {
  const practiceAreas = [
    {
      title: "Immigration Law",
      description: "Strategic immigration advice for individuals, families, skilled professionals and businesses.",
      href: "/practice-areas/immigration-law",
      icon: Globe2,
    },
    {
      title: "Family Law",
      description: "Practical guidance for separation, parenting arrangements, property settlements and family-related matters.",
      href: "/practice-areas/family-law",
      icon: HeartHandshake,
    },
    {
      title: "Criminal Law",
      description: "Strong representation for criminal, traffic and intervention order matters.",
      href: "/practice-areas/criminal-law",
      icon: Gavel,
    },
    {
      title: "Litigation & Dispute Resolution",
      description: "Strategic advice and advocacy for commercial, civil and personal disputes.",
      href: "/practice-areas/litigation-dispute-resolution",
      icon: Scale,
    },

    {
      title: "Insolvency & Restructuring",
      description: "Practical solutions for businesses and individuals facing financial challenges.",
      href: "/practice-areas/insolvency-restructuring",
      icon: RefreshCw,
    },
  ];

  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}>
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Comprehensive Legal Services for Individuals, Families and Businesses"
          className="mb-4 sm:mb-6"
        />

        {/* Narrative Description Paragraph */}
        <p 
          className="text-sm sm:text-base md:text-lg text-[#555048] font-sans font-medium leading-relaxed max-w-3xl mb-8 sm:mb-14"
          style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
        >
          Bombay Lawyers provides strategic legal advice across a range of practice areas, helping clients navigate legal challenges with confidence.
        </p>

        {/* 5 Practice Area Cards Grid with Centered Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8">
          {practiceAreas.map((item, idx) => {
            const IconComponent = item.icon;
            const isFourth = idx === 3;
            const isFifth = idx === 4;

            return (
              <div
                key={idx}
                className={`group bg-white border border-[#1A1A1A]/10 hover:border-[#C99A3D] p-6 sm:p-8 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-2xl flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden ${
                  isFourth
                    ? "lg:col-span-2 lg:col-start-2"
                    : isFifth
                    ? "md:col-span-2 lg:col-span-2 md:max-w-md md:mx-auto lg:max-w-none w-full"
                    : "lg:col-span-2"
                }`}
              >
                {/* Subtle Top Accent Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Topic Icon Container */}
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/40 flex items-center justify-center mb-5 sm:mb-6 group-hover:bg-[#4E1F88] transition-colors shadow-md">
                    <IconComponent className="w-6 sm:w-7 h-6 sm:h-7 text-[#E6B955]" />
                  </div>

                  {/* Title */}
                  <h3 
                    className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-bold mb-2.5 sm:mb-3 tracking-tight group-hover:text-[#4E1F88] transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p 
                    className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed mb-6"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] font-bold text-[#1E0A4D] group-hover:text-[#C99A3D] transition-colors pt-4 border-t border-[#1A1A1A]/10"
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C99A3D] group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
