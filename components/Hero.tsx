"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full h-[580px] sm:h-[620px] md:h-[580px] lg:h-[calc(100vh-126px)] lg:min-h-[480px] lg:max-h-[720px] 2xl:max-h-[780px] bg-[#160833] text-white overflow-hidden flex items-start md:items-center">
      {/* Background image: ONE <picture> so each device downloads only its own image.
          (Three separate priority images made every device preload all three, slowing mobile.) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <picture>
          <source media="(min-width: 1024px)" srcSet="/images/banner_hero.webp" />
          <source media="(min-width: 768px)" srcSet="/images/Home%20Page%20hero%20image%20-%20tablet.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/Home%20Page%20hero%20image%20-%20mobile.webp"
            alt="Bombay Lawyers, a boutique law firm in Cranbourne, Melbourne"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full hero-banner-img"
          />
        </picture>

        {/* Mobile (<768px): subtle top gradient for hero text contrast */}
        <div className="absolute inset-0 md:hidden bg-gradient-to-b from-[#160833]/85 via-[#160833]/30 to-transparent pointer-events-none" />
        {/* Tablet (768px - 1023px): left-to-right gradient */}
        <div className="absolute inset-0 hidden md:block lg:hidden bg-gradient-to-r from-[#160833] via-[#160833]/70 to-transparent pointer-events-none" />
        {/* Desktop (>=1024px): soft gradient framing arch, pillars and logo */}
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#160833] via-[#160833]/35 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Overlay */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10 pt-10 pb-8 sm:pt-12 sm:pb-10 md:py-6 lg:py-8 my-0 md:my-auto flex flex-col justify-start md:justify-center">
        <div className="max-w-xl flex flex-col justify-center">
          {/* Eyebrow in Cinzel Gold */}
          <span
            className="font-cinzel text-[#E6B955] uppercase tracking-[0.24em] text-xs sm:text-sm font-bold mb-3 block"
            style={{ fontFamily: '"Cinzel", serif', color: '#E6B955', fontWeight: 700 }}
          >
            AUSTRALIAN BOUTIQUE LAW FIRM
          </span>

          {/* Main Title in Cormorant Garamond */}
          <h1
            className="font-serif text-white text-3xl sm:text-4xl lg:text-4xl leading-[1.08] tracking-tight mb-4 font-bold"
            style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
          >
            Your Rights. Our Expertise.
          </h1>

          {/* Gold Accent Underline */}
          <div className="w-12 h-[2px] bg-[#C99A3D] mb-5" />



          {/* Description in Montserrat Medium */}
          <p
            className="font-sans text-white/90 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-medium"
            style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 500 }}
          >
            Providing practical legal solutions and dedicated advice to individuals, families and businesses across Australia.
          </p>

          {/* Outlined Consultation Button in Cinzel */}
          <div>
            <Link
              href="/contact"
              style={{ fontFamily: '"Cinzel", serif' }}
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#C99A3D] text-[#E6B955] hover:bg-[#C99A3D] hover:text-[#160833] font-cinzel text-xs uppercase tracking-[0.2em] font-semibold transition-luxury shadow-lg group"
            >
              <span>Talk to Lawyer</span>
              <ArrowRight className="w-4 h-4 text-[#E6B955] group-hover:text-[#160833] group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
