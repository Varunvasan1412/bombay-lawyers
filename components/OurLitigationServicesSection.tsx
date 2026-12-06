"use client";

import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { 
  Briefcase, 
  FileText, 
  DollarSign, 
  Building2, 
  ShieldAlert, 
  Scale, 
  CheckCircle2,
  ChevronRight,
  LucideIcon
} from "lucide-react";

interface ServiceCategory {
  id: string;
  categoryTitle: string;
  eyebrow: string;
  description: string;
  listHeader: string;
  icon: LucideIcon;
  items: string[];
}

interface OurLitigationServicesSectionProps {
  className?: string;
}

export default function OurLitigationServicesSection({
  className = "",
}: OurLitigationServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("commercial");

  const serviceCategories: ServiceCategory[] = [
    {
      id: "commercial",
      categoryTitle: "Commercial Disputes",
      eyebrow: "COMMERCIAL DISPUTES PRACTICE",
      description: "Commercial disputes can arise between businesses, shareholders, directors, suppliers, customers and business partners.",
      listHeader: "We assist with:",
      icon: Briefcase,
      items: [
        "Contract Disputes",
        "Shareholder Disputes",
        "Partnership Disputes",
        "Business Sale & Purchase Disputes",
        "Franchise Disputes",
        "Director & Shareholder Claims",
        "Commercial Lease Disputes",
      ],
    },
    {
      id: "contractual",
      categoryTitle: "Contractual Disputes",
      eyebrow: "CONTRACTUAL DISPUTES PRACTICE",
      description: "Contracts form the foundation of most business relationships. When disputes arise, prompt legal advice is essential.",
      listHeader: "Our lawyers assist with:",
      icon: FileText,
      items: [
        "Breach of Contract Claims",
        "Contract Enforcement",
        "Contract Interpretation Disputes",
        "Termination Disputes",
        "Supply & Service Agreement Disputes",
      ],
    },
    {
      id: "debt",
      categoryTitle: "Debt Recovery",
      eyebrow: "DEBT RECOVERY PRACTICE",
      description: "Outstanding debts can affect cash flow and business performance.",
      listHeader: "We assist individuals and businesses with:",
      icon: DollarSign,
      items: [
        "Debt Recovery Claims",
        "Letters of Demand",
        "Statutory Demands",
        "Enforcement Proceedings",
        "Negotiated Settlements",
      ],
    },
    {
      id: "property",
      categoryTitle: "Property & Leasing Disputes",
      eyebrow: "PROPERTY & LEASING PRACTICE",
      description: "Property disputes can involve complex legal and commercial issues.",
      listHeader: "We assist with:",
      icon: Building2,
      items: [
        "Commercial Leasing Disputes",
        "Retail Leasing Disputes",
        "Property Ownership Disputes",
        "Development Disputes",
        "Lease Enforcement Matters",
      ],
    },
    {
      id: "negligence",
      categoryTitle: "Professional Negligence Claims",
      eyebrow: "PROFESSIONAL LIABILITY PRACTICE",
      description: "Professionals owe legal duties to their clients and stakeholders.",
      listHeader: "We assist clients with disputes involving:",
      icon: ShieldAlert,
      items: [
        "Professional Negligence Claims",
        "Duty of Care Issues",
        "Financial Loss Claims",
        "Professional Misconduct Matters",
      ],
    },
    {
      id: "consumer",
      categoryTitle: "Consumer & Civil Disputes",
      eyebrow: "CONSUMER & CIVIL PRACTICE",
      description: "Our team assists clients in resolving a broad range of civil disputes.",
      listHeader: "This may include:",
      icon: Scale,
      items: [
        "Consumer Law Claims",
        "Misleading & Deceptive Conduct",
        "Negligence Claims",
        "Property Damage Claims",
        "General Civil Litigation",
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
          eyebrow="LITIGATION & DISPUTE SERVICES"
          title="Our Litigation &"
          italicWord="Dispute Resolution Services"
          align="center"
          subtitle="Comprehensive legal advocacy across commercial disputes, contracts, debt recovery, property leasing, professional negligence, and civil claims."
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
