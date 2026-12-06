"use client";

import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { 
  Scale, 
  Baby, 
  Landmark, 
  ShieldAlert, 
  FileText, 
  CheckCircle2,
  LucideIcon
} from "lucide-react";

interface MatterCategory {
  id: string;
  number: string;
  categoryTitle: string;
  subtitle: string;
  icon: LucideIcon;
  items: string[];
}

interface FamilyLawMattersSectionProps {
  className?: string;
}

export default function FamilyLawMattersSection({
  className = "",
}: FamilyLawMattersSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("divorce");

  const categories: MatterCategory[] = [
    {
      id: "divorce",
      number: "01",
      categoryTitle: "Separation & Divorce",
      subtitle: "Guidance through legal separation, divorce proceedings, and statutory obligations.",
      icon: Scale,
      items: [
        "Divorce Applications",
        "Sole Divorce Applications",
        "Joint Divorce Applications",
        "Separation Advice",
      ],
    },
    {
      id: "parenting",
      number: "02",
      categoryTitle: "Parenting Matters",
      subtitle: "Focusing on the best interests, welfare, and ongoing care arrangements for your children.",
      icon: Baby,
      items: [
        "Parenting Agreements",
        "Parenting Orders",
        "Child Custody Arrangements",
        "Relocation Disputes",
        "Schooling & Medical Decisions",
      ],
    },
    {
      id: "financial",
      number: "03",
      categoryTitle: "Financial Matters",
      subtitle: "Achieving equitable property settlements and sustainable financial independence.",
      icon: Landmark,
      items: [
        "Property Settlements",
        "Asset Division",
        "Superannuation Splitting",
        "Spousal Maintenance",
      ],
    },
    {
      id: "violence",
      number: "04",
      categoryTitle: "Family Violence",
      subtitle: "Swift legal support for protection orders and court applications to ensure personal safety.",
      icon: ShieldAlert,
      items: [
        "Intervention Orders",
        "Family Violence Orders",
        "Urgent Court Applications",
      ],
    },
    {
      id: "agreements",
      number: "05",
      categoryTitle: "Financial Agreements",
      subtitle: "Drafting robust binding agreements to protect assets prior to, during, or after marriage.",
      icon: FileText,
      items: [
        "Binding Financial Agreements",
        "Prenuptial Agreements",
        "Post-Separation Agreements",
      ],
    },
  ];

  const activeCategoryObj = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section
      className={`py-12 sm:py-16 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
    >
      {/* Subtle Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="COMPREHENSIVE PRACTICE COVERAGE"
          title="Family Law Matters"
          italicWord="We Commonly Handle"
          align="center"
          subtitle="Select a practice area to view specific matters routinely handled by our team."
          className="mb-8 sm:mb-10"
        />

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mb-8">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = activeTab === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-semibold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? "bg-[#1E0A4D] text-[#E6B955] shadow-md ring-2 ring-[#C99A3D]"
                    : "bg-white border border-[#1A1A1A]/12 text-[#1E0A4D] hover:border-[#C99A3D] hover:bg-[#F5F1E8]"
                }`}
              >
                <span className={`text-xs font-serif font-bold ${isActive ? "text-[#E6B955]" : "text-[#C99A3D]"}`}>
                  {cat.number}
                </span>
                <IconComp className={`w-3.5 h-3.5 ${isActive ? "text-[#E6B955]" : "text-[#C99A3D]"}`} />
                <span>{cat.categoryTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Active Display Card */}
        <div className="bg-white border-2 border-[#C99A3D]/35 rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-300 relative overflow-hidden">
          {/* Subtle Top Gold Bar */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D]" />

          {/* Header Row */}
          <div className="flex items-center gap-3.5 pb-6 mb-6 border-b border-[#1A1A1A]/10">
            <div className="w-11 h-11 rounded-xl bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0 shadow-sm">
              <activeCategoryObj.icon className="w-5.5 h-5.5" />
            </div>
            <h3
              className="font-serif text-2xl sm:text-3xl text-[#1E0A4D] font-bold tracking-tight"
              style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
            >
              {activeCategoryObj.categoryTitle}
            </h3>
          </div>

          {/* Items Grid for Active Tab */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {activeCategoryObj.items.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#FAF8F4] border border-[#1A1A1A]/08 hover:border-[#C99A3D]/50 hover:bg-white transition-all duration-200 flex items-center gap-3 text-xs sm:text-sm text-[#1E0A4D] font-sans font-medium shadow-xs"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                <div className="w-6 h-6 rounded-full bg-[#1E0A4D]/10 text-[#1E0A4D] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3D] stroke-[2.2]" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
