"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface TestimonialItem {
  id: number;
  title: string;
  quote: string;
  rating: number;
  authorTag: string;
}

interface FamilyLawTestimonialsSectionProps {
  className?: string;
}

export default function FamilyLawTestimonialsSection({
  className = "",
}: FamilyLawTestimonialsSectionProps) {
  const reviews: TestimonialItem[] = [
    {
      id: 1,
      title: "Professional and Compassionate",
      quote:
        "The team provided clear advice during a difficult separation and helped us reach a fair outcome without unnecessary conflict.",
      rating: 5,
      authorTag: "Verified Client • Separation & Divorce",
    },
    {
      id: 2,
      title: "Supportive Every Step of the Way",
      quote:
        "We felt informed and supported throughout our parenting matter. Their guidance helped us focus on what was best for our children.",
      rating: 5,
      authorTag: "Verified Client • Parenting & Custody",
    },
    {
      id: 3,
      title: "Practical and Results-Focused",
      quote:
        "Bombay Lawyers helped us resolve a complex property settlement efficiently and professionally.",
      rating: 5,
      authorTag: "Verified Client • Property Settlement",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Auto-advance timer every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, reviews.length]);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      className={`py-16 sm:py-20 lg:py-28 bg-[#FAF8F4] text-[#1E0A4D] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Ambient Radial Gold Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.1)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="CLIENT REVIEWS & FEEDBACK"
          title="What Our"
          italicWord="Clients Say"
          align="center"
          subtitle="Real experiences from individuals and families supported through complex legal proceedings."
          className="mb-12 sm:mb-16"
        />

        {/* 3 Testimonial Cards Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8 sm:mb-12">
          {reviews.map((item, idx) => {
            const isActive = currentIndex === idx;

            return (
              <div
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-500 cursor-pointer flex flex-col justify-between overflow-hidden border ${
                  isActive
                    ? "bg-white border-2 border-[#C99A3D] shadow-[0_20px_40px_rgba(201,154,61,0.2)] md:-translate-y-2 ring-1 ring-[#C99A3D]/40"
                    : "bg-white/80 border-[#1A1A1A]/10 hover:border-[#C99A3D]/40 hover:bg-white opacity-85 hover:opacity-100"
                }`}
              >
                {/* Active Top Gold Accent Line */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] animate-pulse" />
                )}

                <div>
                  {/* Top Row: 5 Stars Rating & Quote Icon */}
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="flex items-center gap-1 text-[#C99A3D]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C99A3D] text-[#C99A3D]" />
                      ))}
                    </div>

                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isActive ? "bg-[#1E0A4D] text-[#E6B955]" : "bg-[#1E0A4D]/10 text-[#1E0A4D]"
                    }`}>
                      <Quote className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Headline Title */}
                  <h3 
                    className="font-serif text-xl sm:text-2xl font-bold text-[#1E0A4D] tracking-tight mb-3 sm:mb-4"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    &ldquo;{item.title}&rdquo;
                  </h3>

                  {/* Quote Review Body */}
                  <p 
                    className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed mb-6"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {item.quote}
                  </p>
                </div>

                {/* Footer Verified Tag */}
                <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3D]" />
                  <span className="text-[11px] font-sans font-semibold text-[#1E0A4D]">
                    {item.authorTag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls & Slide Indicators Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#1A1A1A]/10 max-w-4xl mx-auto">
          {/* 5-Star Rating Badge */}
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C99A3D]" />
            <span 
              className="text-xs font-sans font-semibold uppercase tracking-wider text-[#1E0A4D]"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              ★★★★★ 5-Star Client Reviews & Trusted Legal Counsel
            </span>
          </div>

          {/* Navigation Arrows & Dot Indicators */}
          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous Testimonial"
              className="w-10 h-10 rounded-full border border-[#1A1A1A]/15 hover:border-[#C99A3D] text-[#1E0A4D] hover:text-[#C99A3D] hover:bg-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Pill Indicators */}
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="flex items-center justify-center h-6 min-w-6 px-0.5 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-500 ${
                    currentIndex === idx
                      ? "w-8 bg-[#C99A3D]"
                      : "w-2 bg-[#1A1A1A]/20 hover:bg-[#1A1A1A]/40"
                  }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next Testimonial"
              className="w-10 h-10 rounded-full border border-[#1A1A1A]/15 hover:border-[#C99A3D] text-[#1E0A4D] hover:text-[#C99A3D] hover:bg-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
