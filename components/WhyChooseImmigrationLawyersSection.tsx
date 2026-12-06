"use client";

import React, { useState, useEffect } from "react";
import SectionHeading from "./SectionHeading";
import {
  ShieldCheck,
  UserCheck,
  Award,
  MessageSquareText,
  Globe2,
  ChevronLeft,
  ChevronRight,
  LucideIcon
} from "lucide-react";

interface ReasonItem {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface WhyChooseImmigrationLawyersSectionProps {
  className?: string;
}

export default function WhyChooseImmigrationLawyersSection({
  className = "",
}: WhyChooseImmigrationLawyersSectionProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  const reasons: ReasonItem[] = [
    {
      id: 0,
      number: "01",
      title: "Immigration Law & Migration Expertise",
      description:
        "Our team combines legal knowledge with extensive experience in Australian migration matters, helping individuals, families and businesses navigate complex immigration pathways with confidence.",
      icon: ShieldCheck,
    },
    {
      id: 1,
      number: "02",
      title: "MARA Registered Migration Professionals",
      description:
        "Migration advice in Australia is regulated. Working with MARA-registered migration professionals provides assurance that your matter is handled in accordance with professional and ethical standards.",
      icon: ShieldCheck,
    },
    {
      id: 2,
      number: "03",
      title: "Personalised Legal Solutions",
      description:
        "No two immigration matters are the same. We take the time to understand your circumstances and develop a strategy tailored to your goals and long-term objectives.",
      icon: UserCheck,
    },
    {
      id: 3,
      number: "04",
      title: "Proven Track Record",
      description:
        "We have assisted clients across a wide range of immigration matters, including student visas, partner visas, employer-sponsored visas, skilled migration, citizenship applications and complex appeals.",
      icon: Award,
    },
    {
      id: 4,
      number: "05",
      title: "Transparent Communication",
      description:
        "We believe clients should understand every stage of their matter. We provide clear advice, realistic expectations and regular updates throughout the process.",
      icon: MessageSquareText,
    },
    {
      id: 5,
      number: "06",
      title: "Australia-Wide & International Support",
      description:
        "With clients across Australia and internationally, we provide trusted immigration advice regardless of where you are located.",
      icon: Globe2,
    },
  ];

  // Auto advance slide every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reasons.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, reasons.length]);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reasons.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === reasons.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      className={`py-12 sm:py-16 lg:py-24 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Texture & Ambient Subtle Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Header Row with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose"
            italicWord="Bombay Lawyers"
            className="max-w-3xl"
          />

          {/* Slider Navigation Arrows & Step Counter */}
          <div className="flex items-center gap-4 self-start md:self-end flex-shrink-0">
            <span
              className="text-xs uppercase tracking-[0.2em] text-[#C99A3D] font-bold font-sans"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              0{currentIndex + 1} / 0{reasons.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous Slide"
                className="w-10 h-10 rounded-full border border-[#1A1A1A]/15 hover:border-[#C99A3D] text-[#1E0A4D] hover:text-[#C99A3D] hover:bg-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next Slide"
                className="w-10 h-10 rounded-full border border-[#1A1A1A]/15 hover:border-[#C99A3D] text-[#1E0A4D] hover:text-[#C99A3D] hover:bg-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel Track Grid (3 Cards Visible on Desktop, 1 on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {[0, 1, 2].map((offset) => {
            const slideIdx = (currentIndex + offset) % reasons.length;
            const item = reasons[slideIdx];
            const IconComponent = item.icon;
            const isMain = offset === 0;

            return (
              <div
                key={item.id}
                onClick={() => setCurrentIndex(slideIdx)}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-500 cursor-pointer flex flex-col justify-between overflow-hidden border ${isMain
                  ? "bg-white border-2 border-[#C99A3D] shadow-[0_20px_40px_rgba(201,154,61,0.2)] md:-translate-y-2 ring-1 ring-[#C99A3D]/40"
                  : "bg-white/80 border-[#1A1A1A]/10 hover:border-[#C99A3D]/40 hover:bg-white opacity-85 hover:opacity-100"
                  }`}
              >
                {/* Active Top Gold Progress Bar */}
                {isMain && (
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] animate-pulse" />
                )}

                <div>
                  {/* Top Row: Number Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className="text-2xl font-bold font-serif text-[#C99A3D]"
                      style={{ fontFamily: 'var(--font-cormorant), serif' }}
                    >
                      {item.number}
                    </span>

                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${isMain ? "bg-[#1E0A4D] text-[#E6B955] shadow-md" : "bg-[#1E0A4D]/10 text-[#1E0A4D]"
                      }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-serif text-xl sm:text-2xl font-bold tracking-tight mb-4 transition-colors ${isMain ? "text-[#1E0A4D]" : "text-[#1E0A4D]/90"
                      }`}
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Dot Progress Indicators */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {reasons.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="flex items-center justify-center h-6 min-w-6 px-0.5 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-500 ${currentIndex === idx
                ? "w-8 bg-[#C99A3D]"
                : "w-2 bg-[#1A1A1A]/20 hover:bg-[#1A1A1A]/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
