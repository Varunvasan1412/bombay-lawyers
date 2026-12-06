"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { 
  Users, 
  FileSearch, 
  Compass, 
  Handshake, 
  Gavel, 
  CheckCircle2,
  LucideIcon
} from "lucide-react";

interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface LitigationProcessSectionProps {
  className?: string;
}

export default function LitigationProcessSection({
  className = "",
}: LitigationProcessSectionProps) {
  const steps: ProcessStep[] = [
    {
      stepNumber: "01",
      title: "Initial Consultation",
      description: "We assess the dispute, identify key issues and understand your objectives.",
      icon: Users,
    },
    {
      stepNumber: "02",
      title: "Case Assessment",
      description: "Our lawyers review relevant documentation, evidence and legal risks.",
      icon: FileSearch,
    },
    {
      stepNumber: "03",
      title: "Strategy Development",
      description: "We develop a dispute resolution strategy focused on achieving the most practical and commercially sensible outcome.",
      icon: Compass,
    },
    {
      stepNumber: "04",
      title: "Negotiation & ADR",
      description: "Where appropriate, we pursue negotiations, mediation or alternative dispute resolution.",
      icon: Handshake,
    },
    {
      stepNumber: "05",
      title: "Litigation & Representation",
      description: "If court proceedings become necessary, we provide strategic representation and advocacy.",
      icon: Gavel,
    },
    {
      stepNumber: "06",
      title: "Resolution & Enforcement",
      description: "We assist with settlements, judgments and enforcement actions where required.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Pattern & Ambient Gold Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-15 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#160833] via-[#1E0A4D] to-[#160833] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.16)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="STRATEGIC DISPUTE ROADMAP"
          title="Our Litigation"
          italicWord="Process"
          theme="dark"
          align="center"
          subtitle="A structured six-step approach ensuring clarity, rigorous assessment, and commercially focused advocacy at every stage."
          className="mb-14 sm:mb-20"
        />

        {/* 6 Steps Grid (3 Cols Desktop, 2 Cols Tablet, 1 Col Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;

            return (
              <div
                key={idx}
                className="group bg-[#260D59]/90 border border-[#C99A3D]/40 hover:border-[#E6B955] p-7 sm:p-8 rounded-2xl transition-all duration-300 shadow-xl flex flex-col justify-between hover:-translate-y-1.5 backdrop-blur-md relative overflow-hidden"
              >
                {/* Subtle Top Gold Accent Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Step Header: Step Number Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span 
                      className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#E6B955] bg-[#1E0A4D] px-3 py-1 rounded-md border border-[#C99A3D]/40"
                      style={{ fontFamily: "var(--font-cinzel), serif" }}
                    >
                      Step {step.stepNumber}
                    </span>

                    <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/50 flex items-center justify-center group-hover:bg-[#4E1F88] transition-colors shadow-md">
                      <IconComponent className="w-6 h-6 text-[#E6B955]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-serif text-xl sm:text-2xl text-white font-bold mb-3 tracking-tight group-hover:text-[#E6B955] transition-colors"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-neutral-300 font-sans font-normal leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {step.description}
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
