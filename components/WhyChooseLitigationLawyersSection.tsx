"use client";

import React from "react";
import SectionHeading from "./SectionHeading";
import { 
  TrendingUp, 
  Clock, 
  Handshake, 
  Gavel, 
  MessageSquare, 
  HeartHandshake,
  LucideIcon
} from "lucide-react";

interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface WhyChooseLitigationLawyersSectionProps {
  className?: string;
}

export default function WhyChooseLitigationLawyersSection({
  className = "",
}: WhyChooseLitigationLawyersSectionProps) {
  const reasons: WhyChooseItem[] = [
    {
      id: "commercially-focused",
      title: "Commercially Focused Solutions",
      description:
        "We understand that disputes often involve broader commercial and personal considerations. Our advice is practical, strategic and outcome-driven.",
      icon: TrendingUp,
    },
    {
      id: "early-resolution",
      title: "Early Dispute Resolution Strategies",
      description:
        "Resolving disputes early can often reduce costs, preserve relationships and minimise business disruption.",
      icon: Clock,
    },
    {
      id: "experienced-negotiation",
      title: "Experienced Negotiation & Mediation",
      description:
        "We regularly assist clients in resolving disputes through negotiation, mediation and alternative dispute resolution processes.",
      icon: Handshake,
    },
    {
      id: "strong-litigation",
      title: "Strong Litigation Capability",
      description:
        "Where litigation becomes necessary, we provide strategic court representation and advocacy.",
      icon: Gavel,
    },
    {
      id: "clear-communication",
      title: "Clear Communication",
      description:
        "We provide straightforward legal advice, ensuring clients understand their options, risks and potential outcomes.",
      icon: MessageSquare,
    },
    {
      id: "client-centred",
      title: "Client-Centred Approach",
      description:
        "We work closely with clients to develop tailored dispute resolution strategies aligned with their objectives.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
    >
      {/* Background Subtle Radial Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR ADVANTAGE"
          title="Why Choose"
          italicWord="Bombay Lawyers"
          align="center"
          subtitle="Commercially focused dispute resolution, early intervention, and strategic litigation capability."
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
