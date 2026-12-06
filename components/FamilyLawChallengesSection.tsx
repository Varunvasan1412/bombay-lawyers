import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { CheckCircle2, ShieldCheck, HeartHandshake } from "lucide-react";

interface FamilyLawChallengesSectionProps {
  className?: string;
}

export default function FamilyLawChallengesSection({
  className = "",
}: FamilyLawChallengesSectionProps) {
  const challenges = [
    "Parenting disputes",
    "Child custody arrangements",
    "Property settlements",
    "Financial disagreements",
    "Family violence matters",
    "Relocation disputes",
    "Grandparent access matters",
    "Binding financial agreements",
    "High-conflict separations",
    "Court proceedings",
  ];

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
    >
      {/* Background Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Image Container with Gold Framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C99A3D]/30 group">
              <Image
                src="/images/practice-family.jpg"
                alt="Family Law Counsel & Dispute Resolution"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160833]/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating Glassmorphic Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#1E0A4D]/90 border border-[#C99A3D]/50 text-white rounded-xl backdrop-blur-md shadow-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#C99A3D]/20 border border-[#C99A3D] text-[#E6B955] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-serif text-sm font-bold text-[#E6B955] block">
                    Strategic & Compassionate Counsel
                  </span>
                  <span className="text-xs text-neutral-300 font-sans">
                    Protecting rights & practical resolution
                  </span>
                </div>
              </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#C99A3D]/40 rounded-br-2xl pointer-events-none hidden sm:block" />
          </div>

          {/* Right Column: Content & 10 Challenges Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeading
              eyebrow="PRACTICAL DISPUTE RESOLUTION"
              title="Common Family Law"
              italicWord="Challenges We Help Resolve"
              subtitle="Family law disputes can involve complex legal, financial and emotional considerations."
              className="mb-6"
            />

            <p 
              className="text-sm sm:text-base text-[#555048] font-sans font-medium mb-6"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Our lawyers regularly assist clients with:
            </p>

            {/* 10 Challenges 2-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white border border-[#1A1A1A]/10 hover:border-[#C99A3D] hover:shadow-md transition-all duration-300 flex items-center gap-3 text-xs sm:text-sm text-[#1E0A4D] font-sans font-semibold group"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <div className="w-6 h-6 rounded-full bg-[#1E0A4D]/10 text-[#1E0A4D] group-hover:bg-[#1E0A4D] group-hover:text-[#E6B955] flex items-center justify-center flex-shrink-0 transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3D] group-hover:text-[#E6B955] stroke-[2.2]" />
                  </div>
                  <span>{challenge}</span>
                </div>
              ))}
            </div>

            {/* Closing Certainty & Peace of Mind Callout Box */}
            <div className="p-5 bg-white border border-[#C99A3D]/40 border-l-4 border-l-[#C99A3D] rounded-r-xl shadow-sm flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                <HeartHandshake className="w-4.5 h-4.5" />
              </div>
              <p 
                className="text-xs sm:text-sm text-[#38332B] font-sans font-medium leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                By identifying issues early and developing practical legal strategies, we help clients achieve greater certainty and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
