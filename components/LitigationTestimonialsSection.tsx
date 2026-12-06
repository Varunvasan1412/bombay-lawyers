"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface TestimonialItem {
  id: number;
  title: string;
  quote: string;
  rating: number;
  authorTag: string;
}

interface LitigationTestimonialsSectionProps {
  className?: string;
}

export default function LitigationTestimonialsSection({
  className = "",
}: LitigationTestimonialsSectionProps) {
  const reviews: TestimonialItem[] = [
    {
      id: 1,
      title: "Commercial and Strategic",
      quote:
        "Bombay Lawyers provided practical advice that helped resolve a complex business dispute efficiently and professionally.",
      rating: 5,
      authorTag: "Verified Client • Commercial Dispute",
    },
    {
      id: 2,
      title: "Excellent Litigation Support",
      quote:
        "The team guided us through court proceedings with confidence and clear communication.",
      rating: 5,
      authorTag: "Verified Client • Court Representation",
    },
    {
      id: 3,
      title: "Focused on Results",
      quote:
        "Their strategic approach helped us achieve a favourable outcome while avoiding unnecessary litigation costs.",
      rating: 5,
      authorTag: "Verified Client • Dispute Resolution",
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
      className={`py-16 sm:py-20 lg:py-28 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Pattern & Ambient Radial Gold Lighting */}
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="CLIENT REVIEWS & FEEDBACK"
          title="What Our"
          italicWord="Clients Say"
          theme="dark"
          align="center"
          subtitle="Direct feedback from clients supported through complex commercial litigation and dispute resolution."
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
                    ? "bg-[#260D59] border-[#C99A3D] shadow-[0_20px_40px_rgba(201,154,61,0.25)] md:-translate-y-2 ring-1 ring-[#C99A3D]/50"
                    : "bg-[#160833]/80 border-white/10 hover:border-[#C99A3D]/40 hover:bg-[#260D59]/50 opacity-80 hover:opacity-100"
                }`}
              >
                {/* Active Top Gold Accent Line */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] animate-pulse" />
                )}

                <div>
                  {/* Top Row: 5 Stars Rating & Quote Icon */}
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="flex items-center gap-1 text-[#E6B955]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E6B955] text-[#E6B955]" />
                      ))}
                    </div>

                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isActive ? "bg-[#C99A3D]/20 text-[#E6B955]" : "bg-white/5 text-neutral-400"
                    }`}>
                      <Quote className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Headline Title */}
                  <h3 
                    className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight mb-3 sm:mb-4"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    &ldquo;{item.title}&rdquo;
                  </h3>

                  {/* Quote Review Body */}
                  <p 
                    className="text-xs sm:text-sm text-neutral-200 font-sans font-medium leading-relaxed mb-6"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {item.quote}
                  </p>
                </div>

                {/* Footer Verified Tag */}
                <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E6B955]" />
                  <span className="text-[11px] font-sans font-semibold text-neutral-300">
                    {item.authorTag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls & Slide Indicators Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10 max-w-4xl mx-auto">
          {/* 5-Star Rating Badge */}
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#E6B955]" />
            <span 
              className="text-xs font-sans font-semibold uppercase tracking-wider text-neutral-200"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              ★★★★★ 5-Star Client Reviews & Trusted Advocacy
            </span>
          </div>

          {/* Navigation Arrows & Dot Indicators */}
          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous Testimonial"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C99A3D] text-white hover:text-[#E6B955] flex items-center justify-center transition-all duration-300 bg-white/5 hover:bg-white/10 cursor-pointer"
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
                      ? "w-8 bg-[#E6B955]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next Testimonial"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C99A3D] text-white hover:text-[#E6B955] flex items-center justify-center transition-all duration-300 bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
