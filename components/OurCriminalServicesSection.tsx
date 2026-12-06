"use client";

import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { 
  ShieldAlert, 
  Car, 
  Search, 
  Scale, 
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  LucideIcon
} from "lucide-react";
import Link from "next/link";

interface ServiceCategory {
  id: string;
  number: string;
  categoryTitle: string;
  eyebrow: string;
  description: string;
  listHeader: string;
  icon: LucideIcon;
  items: string[];
}

interface OurCriminalServicesSectionProps {
  className?: string;
}

export default function OurCriminalServicesSection({
  className = "",
}: OurCriminalServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("charges");

  const serviceCategories: ServiceCategory[] = [
    {
      id: "charges",
      number: "01",
      categoryTitle: "Criminal Charges",
      eyebrow: "CRIMINAL CHARGES PRACTICE",
      description: "We assist clients facing a broad range of criminal allegations, from summary offences through to serious indictable matters.",
      listHeader: "Matters We Handle",
      icon: ShieldAlert,
      items: [
        "Assault Offences",
        "Violent Offences",
        "Domestic Violence Offences",
        "Threats to Harm or Kill",
        "Drug Offences",
        "Firearm Offences",
        "Weapon Offences",
        "Robbery Offences",
        "Theft Offences",
        "Burglary Offences",
        "Fraud Offences",
        "Financial Crime Matters",
        "Tax & Government Benefit Fraud",
        "Sexual Offences",
        "Perjury Matters",
        "Serious Criminal Charges",
      ],
    },
    {
      id: "traffic",
      number: "02",
      categoryTitle: "Traffic & Driving Offences",
      eyebrow: "TRAFFIC & DRIVING PRACTICE",
      description: "Traffic offences can result in licence suspensions, fines, criminal records and imprisonment in certain circumstances.",
      listHeader: "We provide advice and representation for:",
      icon: Car,
      items: [
        "Drink Driving Offences",
        "Drug Driving Offences",
        "Driving Whilst Suspended",
        "Driving Whilst Disqualified",
        "Driving Whilst Unlicensed",
        "Driving an Unregistered Vehicle",
        "Excessive Speed Matters",
        "Careless Driving",
        "Dangerous Driving",
        "Driving Endangering Life",
        "Improper Use of a Motor Vehicle",
      ],
    },
    {
      id: "police",
      number: "03",
      categoryTitle: "Police Interviews & Investigations",
      eyebrow: "INVESTIGATION & BAIL DEFENCE",
      description: "If police request an interview or contact you regarding an investigation, obtaining legal advice before attending can be critical.",
      listHeader: "Our lawyers assist with:",
      icon: Search,
      items: [
        "Pre-Interview Advice",
        "Police Investigations",
        "Search Warrants",
        "Arrest Matters",
        "Bail Applications",
        "Criminal Procedure Advice",
      ],
    },
    {
      id: "appeals",
      number: "04",
      categoryTitle: "Appeals",
      eyebrow: "APPELLATE ADVOCACY",
      description: "We provide advice and representation regarding appeals arising from criminal proceedings.",
      listHeader: "This may include:",
      icon: Scale,
      items: [
        "Appeals from the Magistrates' Court",
        "Appeals to Higher Courts",
        "Sentence Appeals",
        "Conviction Appeals",
      ],
    },
  ];

  const activeCategory = serviceCategories.find((cat) => cat.id === activeTab) || serviceCategories[0];
  const ActiveIcon = activeCategory.icon;

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
    >
      {/* Background Radial Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="CRIMINAL DEFENCE DISCIPLINE"
          title="Our Criminal"
          italicWord="Law Services"
          align="center"
          subtitle="Select a practice discipline from the menu to explore matters, investigations, and representation."
          className="mb-12 sm:mb-16"
        />

        {/* Interactive Side-Nav Explorer Grid (4 Cols Left Nav, 8 Cols Right Stage) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Vertical Navigation Menu */}
          <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
            {serviceCategories.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = activeTab === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between group relative overflow-hidden ${
                    isSelected
                      ? "bg-[#1E0A4D] text-white border-[#C99A3D] shadow-xl translate-x-1"
                      : "bg-white text-[#1E0A4D] border-[#1A1A1A]/10 hover:border-[#C99A3D]/60 hover:bg-white/90"
                  }`}
                >
                  {/* Left Active Accent Bar */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C99A3D]" />
                  )}

                  <div className="flex items-center gap-3.5 min-w-0 pr-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isSelected 
                        ? "bg-[#C99A3D] text-[#1E0A4D]" 
                        : "bg-[#1E0A4D]/10 text-[#1E0A4D] group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955]"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <h4 
                        className={`font-serif text-base sm:text-lg font-bold leading-tight truncate transition-colors ${
                          isSelected ? "text-white" : "text-[#1E0A4D]"
                        }`}
                        style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                      >
                        {cat.categoryTitle}
                      </h4>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${
                    isSelected ? "text-[#E6B955] translate-x-1" : "text-neutral-400 group-hover:translate-x-1"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Featured Stage Panel */}
          <div className="lg:col-span-8">
            <div className="bg-white border-2 border-[#C99A3D]/40 rounded-3xl p-6 sm:p-9 shadow-xl relative overflow-hidden transition-all duration-300">
              {/* Top Gold Bar Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#C99A3D]" />

              {/* Stage Header Row */}
              <div className="pb-6 mb-6 border-b border-[#1A1A1A]/10">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0 shadow-md">
                    <ActiveIcon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <span 
                      className="text-[10px] uppercase tracking-[0.25em] text-[#C99A3D] font-bold block"
                      style={{ fontFamily: "var(--font-cinzel), serif" }}
                    >
                      {activeCategory.eyebrow}
                    </span>
                    <h3
                      className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1E0A4D] font-bold tracking-tight"
                      style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                    >
                      {activeCategory.categoryTitle}
                    </h3>
                  </div>
                </div>

                <p 
                  className="text-xs sm:text-sm md:text-base text-[#555048] font-sans font-medium leading-relaxed mt-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {activeCategory.description}
                </p>
              </div>

              {/* Sub-list Header Banner */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E0A4D] uppercase tracking-wider bg-[#FAF8F4] px-4 py-2 rounded-lg border border-[#1A1A1A]/10 mb-6">
                <span>{activeCategory.listHeader}</span>
              </div>

              {/* Matters List Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeCategory.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#1A1A1A]/08 hover:border-[#C99A3D]/50 hover:bg-white transition-all duration-200 flex items-center gap-3 text-xs sm:text-sm text-[#1E0A4D] font-sans font-medium shadow-2xs"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    <div className="w-5 h-5 rounded-full bg-[#1E0A4D]/10 text-[#1E0A4D] flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3D] stroke-[2.2]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
