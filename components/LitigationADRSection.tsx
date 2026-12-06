"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { 
  MessageSquare, 
  Users, 
  Gavel, 
  HeartHandshake,
  CheckCircle2,
  LucideIcon
} from "lucide-react";

interface ADRPillar {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface LitigationADRSectionProps {
  className?: string;
}

export default function LitigationADRSection({
  className = "",
}: LitigationADRSectionProps) {
  const pillars: ADRPillar[] = [
    {
      id: "negotiation",
      title: "Negotiation",
      description:
        "Early negotiations can often prevent disputes from escalating into formal legal proceedings.",
      icon: MessageSquare,
    },
    {
      id: "mediation",
      title: "Mediation",
      description:
        "Mediation provides parties with an opportunity to resolve disputes through structured discussions facilitated by an independent mediator.",
      icon: Users,
    },
    {
      id: "arbitration",
      title: "Arbitration",
      description:
        "Arbitration allows disputes to be determined privately by an independent arbitrator.",
      icon: Gavel,
    },
    {
      id: "conciliation",
      title: "Conciliation",
      description:
        "Conciliation can help parties reach mutually acceptable solutions without lengthy litigation.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Texture & Ambient Dark Luxury Lighting */}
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
          eyebrow="OUT-OF-COURT DISPUTE RESOLUTION"
          title="Alternative Dispute"
          italicWord="Resolution (ADR)"
          align="center"
          theme="dark"
          subtitle="Not every dispute needs to be resolved in Court. Alternative Dispute Resolution processes often provide faster, more cost-effective outcomes."
          className="mb-14 sm:mb-20"
        />

        {/* 4 ADR Pillars Grid (2x2 Grid Desktop & Tablet, 1 Col Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;

            return (
              <div
                key={pillar.id}
                className="bg-[#260D59]/90 border border-[#C99A3D]/40 hover:border-[#E6B955] p-7 sm:p-8 rounded-2xl transition-all duration-300 shadow-xl backdrop-blur-md relative overflow-hidden group flex flex-col justify-between self-stretch"
              >
                {/* Top Subtle Gold Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Icon & Title Row */}
                  <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#C99A3D]/20">
                    <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/50 text-[#E6B955] flex items-center justify-center flex-shrink-0 shadow-md group-hover:bg-[#4E1F88] transition-colors">
                      <IconComponent className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <h3
                      className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-tight group-hover:text-[#E6B955] transition-colors"
                      style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                    >
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-neutral-200 font-sans font-medium leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Callout Note */}
        <div className="p-6 rounded-2xl bg-[#260D59]/80 border border-[#C99A3D]/40 text-center max-w-4xl mx-auto flex items-center justify-center gap-3 backdrop-blur-md shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-[#E6B955] flex-shrink-0" />
          <p 
            className="text-xs sm:text-sm text-[#E6B955] font-serif italic font-semibold leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
          >
            We regularly assist clients throughout all stages of alternative dispute resolution processes.
          </p>
        </div>
      </div>
    </section>
  );
}
