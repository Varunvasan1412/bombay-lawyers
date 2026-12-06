"use client";

import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { 
  ShieldAlert, 
  Car, 
  UserCheck, 
  Scale, 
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

interface CriminalMattersSectionProps {
  className?: string;
}

export default function CriminalMattersSection({
  className = "",
}: CriminalMattersSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("defence");

  const categories: MatterCategory[] = [
    {
      id: "defence",
      number: "01",
      categoryTitle: "Criminal Defence",
      subtitle: "Strategic defence representation across all levels of summary and indictable criminal offences.",
      icon: ShieldAlert,
      items: [
        "Assault Charges",
        "Drug Offences",
        "Theft & Fraud",
        "Violence Offences",
        "Serious Criminal Matters",
      ],
    },
    {
      id: "traffic",
      number: "02",
      categoryTitle: "Traffic Offences",
      subtitle: "Protecting your licence, record, and mobility through expert representation in traffic proceedings.",
      icon: Car,
      items: [
        "Drink Driving",
        "Drug Driving",
        "Licence Matters",
        "Dangerous Driving",
      ],
    },
    {
      id: "intervention",
      number: "03",
      categoryTitle: "Intervention Orders",
      subtitle: "Comprehensive legal assistance for applicants and respondents in family violence and personal safety orders.",
      icon: UserCheck,
      items: [
        "Family Violence Intervention Orders",
        "Personal Safety Intervention Orders",
        "Variations & Revocations",
        "Alleged Breaches",
      ],
    },
    {
      id: "appeals",
      number: "04",
      categoryTitle: "Appeals",
      subtitle: "Rigorous appellate representation challenging convictions, severe sentences, and lower court rulings.",
      icon: Scale,
      items: [
        "Criminal Appeals",
        "Sentence Appeals",
        "Higher Court Appeals",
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
          title="Criminal & Intervention Order Matters"
          italicWord="We Commonly Handle"
          align="center"
          subtitle="Select a category to view specific offences and legal proceedings managed by our defence lawyers."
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
