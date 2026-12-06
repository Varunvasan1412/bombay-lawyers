"use client";

import React from "react";
import SectionHeading from "./SectionHeading";
import { 
  Building2, 
  Briefcase, 
  Scale, 
  FileCheck, 
  User, 
  LucideIcon 
} from "lucide-react";

interface AssistItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface InsolvencySupportingBusinessesSectionProps {
  className?: string;
}

export default function InsolvencySupportingBusinessesSection({
  className = "",
}: InsolvencySupportingBusinessesSectionProps) {
  const assistsList: AssistItem[] = [
    {
      id: "business-owners",
      number: "01",
      title: "Business Owners",
      description: "Managing financial pressure and protecting business interests.",
      icon: Building2,
    },
    {
      id: "company-directors",
      number: "02",
      title: "Company Directors",
      description: "Understanding legal obligations and minimising personal risk.",
      icon: Briefcase,
    },
    {
      id: "creditors",
      number: "03",
      title: "Creditors",
      description: "Recovering debts and protecting commercial positions.",
      icon: Scale,
    },
    {
      id: "insolvency-practitioners",
      number: "04",
      title: "Insolvency Practitioners",
      description: "Supporting formal administration and insolvency processes.",
      icon: FileCheck,
    },
    {
      id: "individuals",
      number: "05",
      title: "Individuals",
      description: "Exploring options for managing personal financial difficulties.",
      icon: User,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 bg-white text-[#1E0A4D] relative overflow-hidden border-b border-[#1A1A1A]/10 ${className}`}
    >
      {/* Background Subtle Radial Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.08)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="STRATEGIC INSOLVENCY SUPPORT"
          title="Supporting Businesses Through"
          italicWord="Financial Challenges"
          subtitle="Financial difficulties often require more than legal advice alone. They require strategic planning, commercial understanding and practical decision-making."
          align="center"
          className="mb-8 sm:mb-10"
        />

        {/* Sub-banner: Our team regularly assists */}
        <div className="flex items-center justify-center gap-3.5 mb-10 sm:mb-12">
          <span className="w-10 sm:w-16 h-[1px] bg-[#C99A3D]" />
          <span 
            className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C99A3D] font-bold"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Our team regularly assists:
          </span>
          <span className="w-10 sm:w-16 h-[1px] bg-[#C99A3D]" />
        </div>

        {/* 5 Cards Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {assistsList.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                className="group bg-[#FAF8F4] border border-[#1A1A1A]/10 hover:border-[#C99A3D] p-6 sm:p-7 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between hover:-translate-y-1.5 relative overflow-hidden"
              >
                {/* Top Gold Accent Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Row: Icon + Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center shadow-md">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span 
                      className="text-xs font-serif font-bold text-[#C99A3D]"
                      style={{ fontFamily: "var(--font-cormorant), serif" }}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-bold mb-3 tracking-tight group-hover:text-[#B39A6B] transition-colors"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
