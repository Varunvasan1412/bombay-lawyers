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
  ShieldCheck,
  LucideIcon
} from "lucide-react";

interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface InsolvencyProcessSectionProps {
  className?: string;
}

export default function InsolvencyProcessSection({
  className = "",
}: InsolvencyProcessSectionProps) {
  const steps: ProcessStep[] = [
    {
      stepNumber: "01",
      title: "Initial Consultation",
      description: "We assess your financial circumstances, objectives and immediate concerns.",
      icon: Users,
    },
    {
      stepNumber: "02",
      title: "Risk Assessment",
      description: "Our team identifies legal risks, obligations and available options.",
      icon: FileSearch,
    },
    {
      stepNumber: "03",
      title: "Strategic Planning",
      description: "We develop a tailored restructuring, recovery or insolvency strategy.",
      icon: Compass,
    },
    {
      stepNumber: "04",
      title: "Negotiation & Implementation",
      description: "Where appropriate, we negotiate with creditors, stakeholders and relevant parties.",
      icon: Handshake,
    },
    {
      stepNumber: "05",
      title: "Formal Proceedings Support",
      description: "If formal insolvency processes become necessary, we provide ongoing legal guidance and representation.",
      icon: Gavel,
    },
    {
      stepNumber: "06",
      title: "Long-Term Solutions",
      description: "We assist clients in implementing practical solutions that support future stability and growth.",
      icon: ShieldCheck,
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
          eyebrow="STRUCTURED RESOLUTION ROADMAP"
          title="Our Insolvency &"
          italicWord="Restructuring Process"
          theme="dark"
          align="center"
          subtitle="A structured six-step approach ensuring clarity, rigorous assessment, and practical recovery solutions at every stage."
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
