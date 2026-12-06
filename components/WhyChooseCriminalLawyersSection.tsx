"use client";

import React from "react";
import SectionHeading from "./SectionHeading";
import { 
  ShieldCheck, 
  Clock, 
  Compass, 
  Gavel, 
  MessageSquare, 
  HeartHandshake,
  LucideIcon
} from "lucide-react";

interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface WhyChooseCriminalLawyersSectionProps {
  className?: string;
}

export default function WhyChooseCriminalLawyersSection({
  className = "",
}: WhyChooseCriminalLawyersSectionProps) {
  const reasons: WhyChooseItem[] = [
    {
      id: "experienced-representation",
      number: "01",
      title: "Experienced Criminal Defence Representation",
      description:
        "We provide strategic advice and representation across a broad range of criminal and traffic law matters.",
      icon: ShieldCheck,
    },
    {
      id: "early-intervention",
      number: "02",
      title: "Early Intervention & Legal Guidance",
      description:
        "Obtaining legal advice at the earliest stage can significantly impact the outcome of your matter.",
      icon: Clock,
    },
    {
      id: "practical-solutions",
      number: "03",
      title: "Practical & Strategic Solutions",
      description:
        "We focus on practical legal strategies that minimise risk and help clients make informed decisions.",
      icon: Compass,
    },
    {
      id: "court-advocacy",
      number: "04",
      title: "Court Advocacy",
      description:
        "Our lawyers regularly appear before Courts and Tribunals, providing strong representation throughout legal proceedings.",
      icon: Gavel,
    },
    {
      id: "clear-communication",
      number: "05",
      title: "Clear Communication",
      description:
        "We explain legal processes, risks and options in straightforward language, ensuring clients remain informed throughout their matter.",
      icon: MessageSquare,
    },
    {
      id: "client-focused",
      number: "06",
      title: "Client-Focused Approach",
      description:
        "We understand the stress associated with criminal allegations and work diligently to protect our clients' interests.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
    >
      {/* Background Subtle Geometric Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR ADVANTAGE"
          title="Why Choose"
          italicWord="Bombay Lawyers"
          align="center"
          subtitle="Strategic advocacy, early crisis intervention, and dedicated courtroom representation for criminal and traffic matters."
          className="mb-14 sm:mb-20"
        />

        {/* 6 Reasons Grid Layout (3 Cols Desktop, 2 Cols Tablet, 1 Col Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason) => {
            const IconComponent = reason.icon;

            return (
              <div
                key={reason.id}
                className="bg-white border border-[#1A1A1A]/12 rounded-2xl p-7 sm:p-8 hover:border-[#C99A3D] hover:shadow-[0_20px_40px_rgba(30,10,77,0.12)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden self-stretch"
              >
                {/* Top Subtle Gold Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Row: Icon Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center group-hover:bg-[#34127F] transition-colors shadow-md">
                      <IconComponent className="w-6 h-6 stroke-[1.75]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-bold mb-3 tracking-tight group-hover:text-[#C99A3D] transition-colors"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {reason.description}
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
